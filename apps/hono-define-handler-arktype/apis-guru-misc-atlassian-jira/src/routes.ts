import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const ActorInputBeanSchema = type({
  'group?': type('string[]').describe(
    'The name of the group to add as a default actor. This parameter cannot be used with the `groupId` parameter. As a group\'s name can change,use of `groupId` is recommended. This parameter accepts a comma-separated list. For example, `"group":["project-admin", "jira-developers"]`.',
  ),
  'groupId?': type('string[]').describe(
    'The ID of the group to add as a default actor. This parameter cannot be used with the `group` parameter This parameter accepts a comma-separated list. For example, `"groupId":["77f6ab39-e755-4570-a6ae-2d7a8df0bcb8", "0c011f85-69ed-49c4-a801-3b18d0f771bc"]`.',
  ),
  'user?': type('string[]').describe(
    'The account IDs of the users to add as default actors. This parameter accepts a comma-separated list. For example, `"user":["5b10a2844c20165700ede21g", "5b109f2e9729b51b54dc274d"]`.',
  ),
  '+': 'reject',
})

export type ActorInputBean = typeof ActorInputBeanSchema.infer

export const ActorsMapSchema = type({
  'group?': type('string[]').describe(
    "The name of the group to add. This parameter cannot be used with the `groupId` parameter. As a group's name can change, use of `groupId` is recommended.",
  ),
  'groupId?': type('string[]').describe(
    'The ID of the group to add. This parameter cannot be used with the `group` parameter.',
  ),
  'user?': type('string[]').describe('The user account ID of the user to add.'),
  '+': 'reject',
})

export type ActorsMap = typeof ActorsMapSchema.infer

export const AddFieldBeanSchema = type({
  fieldId: type('string').describe('The ID of the field to add.'),
  '+': 'reject',
})

export type AddFieldBean = typeof AddFieldBeanSchema.infer

export const AddGroupBeanSchema = type({
  name: type('string').describe('The name of the group.'),
  '+': 'delete',
})

export type AddGroupBean = typeof AddGroupBeanSchema.infer

export const NotificationSchemeEventTypeIdSchema = type({
  id: type('string').describe('The ID of the notification scheme event.'),
  '+': 'delete',
}).describe('The ID of an event that is being mapped to notifications.')

export type NotificationSchemeEventTypeId = typeof NotificationSchemeEventTypeIdSchema.infer

export const NotificationSchemeNotificationDetailsSchema = type({
  notificationType: type('string').describe(
    'The notification type, e.g `CurrentAssignee`, `Group`, `EmailAddress`.',
  ),
  'parameter?': type('string').describe(
    'The value corresponding to the specified notification type.',
  ),
  '+': 'delete',
}).describe('Details of a notification within a notification scheme.')

export type NotificationSchemeNotificationDetails =
  typeof NotificationSchemeNotificationDetailsSchema.infer

export const NotificationSchemeEventDetailsSchema = type({
  event: NotificationSchemeEventTypeIdSchema.describe('The ID of the event.'),
  notifications: type(NotificationSchemeNotificationDetailsSchema)
    .array()
    .describe('The list of notifications mapped to a specified event.'),
  '+': 'delete',
}).describe('Details of a notification scheme event.')

export type NotificationSchemeEventDetails = typeof NotificationSchemeEventDetailsSchema.infer

export const AddNotificationsDetailsSchema = type({
  notificationSchemeEvents: type(NotificationSchemeEventDetailsSchema)
    .array()
    .describe('The list of notifications which should be added to the notification scheme.'),
  '+': 'delete',
}).describe('Details of notifications which should be added to the notification scheme.')

export type AddNotificationsDetails = typeof AddNotificationsDetailsSchema.infer

export const AnnouncementBannerConfigurationSchema = type({
  'hashId?': type('string').describe(
    'Hash of the banner data. The client detects updates by comparing hash IDs.',
  ),
  'isDismissible?': type('boolean').describe(
    'Flag indicating if the announcement banner can be dismissed by the user.',
  ),
  'isEnabled?': type('boolean').describe(
    'Flag indicating if the announcement banner is enabled or not.',
  ),
  'message?': type('string').describe('The text on the announcement banner.'),
  'visibility?': type("'PUBLIC' | 'PRIVATE'").describe('Visibility of the announcement banner.'),
  '+': 'reject',
}).describe('Announcement banner configuration.')

export type AnnouncementBannerConfiguration = typeof AnnouncementBannerConfigurationSchema.infer

export const AnnouncementBannerConfigurationUpdateSchema = type({
  'isDismissible?': type('boolean').describe(
    'Flag indicating if the announcement banner can be dismissed by the user.',
  ),
  'isEnabled?': type('boolean').describe(
    'Flag indicating if the announcement banner is enabled or not.',
  ),
  'message?': type('string').describe('The text on the announcement banner.'),
  'visibility?': type('string').describe(
    'Visibility of the announcement banner. Can be public or private.',
  ),
  '+': 'reject',
}).describe('Configuration of the announcement banner.')

export type AnnouncementBannerConfigurationUpdate =
  typeof AnnouncementBannerConfigurationUpdateSchema.infer

export const ApplicationSchema = type({
  'name?': type('string').describe(
    'The name of the application. Used in conjunction with the (remote) object icon title to display a tooltip for the link\'s icon. The tooltip takes the format "\\[application name\\] icon title". Blank items are excluded from the tooltip title. If both items are blank, the icon tooltop displays as "Web Link". Grouping and sorting of links may place links without an application name last.',
  ),
  'type?': type('string').describe(
    'The name-spaced type of the application, used by registered rendering apps.',
  ),
  '+': 'delete',
}).describe('The application the linked item is in.')

export type Application = typeof ApplicationSchema.infer

export const ApplicationPropertySchema = type({
  'allowedValues?': type('string[]').describe('The allowed values, if applicable.'),
  'defaultValue?': type('string').describe('The default value of the application property.'),
  'desc?': type('string').describe('The description of the application property.'),
  'example?': 'string',
  'id?': type('string').describe(
    'The ID of the application property. The ID and key are the same.',
  ),
  'key?': type('string').describe(
    'The key of the application property. The ID and key are the same.',
  ),
  'name?': type('string').describe('The name of the application property.'),
  'type?': type('string').describe('The data type of the application property.'),
  'value?': type('string').describe('The new value.'),
  '+': 'reject',
}).describe('Details of an application property.')

export type ApplicationProperty = typeof ApplicationPropertySchema.infer

export const GroupNameSchema = type({
  'groupId?': type('string | null').describe(
    'The ID of the group, which uniquely identifies the group across all Atlassian products. For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*.',
  ),
  'name?': type('string').describe('The name of group.'),
  'self?': type('string.url').describe('The URL for these group details.'),
  '+': 'reject',
}).describe('Details about a group.')

export type GroupName = typeof GroupNameSchema.infer

export const ApplicationRoleSchema = type({
  'defaultGroups?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      "The groups that are granted default access for this application role. As a group's name can change, use of `defaultGroupsDetails` is recommended to identify a groups.",
    ),
  'defaultGroupsDetails?': type(GroupNameSchema)
    .array()
    .describe('The groups that are granted default access for this application role.'),
  'defined?': type('boolean').describe('Deprecated.'),
  'groupDetails?': type(GroupNameSchema)
    .array()
    .describe('The groups associated with the application role.'),
  'groups?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      "The groups associated with the application role. As a group's name can change, use of `groupDetails` is recommended to identify a groups.",
    ),
  'hasUnlimitedSeats?': 'boolean',
  'key?': type('string').describe('The key of the application role.'),
  'name?': type('string').describe('The display name of the application role.'),
  'numberOfSeats?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum count of users on your license.',
  ),
  'platform?': type('boolean').describe(
    'Indicates if the application role belongs to Jira platform (`jira-core`).',
  ),
  'remainingSeats?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The count of users remaining on your license.',
  ),
  'selectedByDefault?': type('boolean').describe(
    'Determines whether this application role should be selected by default on user creation.',
  ),
  'userCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of users counting against your license.',
  ),
  'userCountDescription?': type('string').describe(
    'The [type of users](https://confluence.atlassian.com/x/lRW3Ng) being counted against your license.',
  ),
  '+': 'reject',
}).describe('Details of an application role.')

export type ApplicationRole = typeof ApplicationRoleSchema.infer

export const FieldConfigurationToIssueTypeMappingSchema = type({
  fieldConfigurationId: type('string').describe('The ID of the field configuration.'),
  issueTypeId: type('string').describe(
    'The ID of the issue type or *default*. When set to *default* this field configuration issue type item applies to all issue types without a field configuration. An issue type can be included only once in a request.',
  ),
  '+': 'reject',
}).describe('The field configuration to issue type mapping.')

export type FieldConfigurationToIssueTypeMapping =
  typeof FieldConfigurationToIssueTypeMappingSchema.infer

export const AssociateFieldConfigurationsWithIssueTypesRequestSchema = type({
  mappings: type(FieldConfigurationToIssueTypeMappingSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Field configuration to issue type mappings.'),
  '+': 'reject',
}).describe('Details of a field configuration to issue type mappings.')

export type AssociateFieldConfigurationsWithIssueTypesRequest =
  typeof AssociateFieldConfigurationsWithIssueTypesRequestSchema.infer

export const AssociatedItemBeanSchema = type({
  'id?': type('string').describe('The ID of the associated record.'),
  'name?': type('string').describe('The name of the associated record.'),
  'parentId?': type('string').describe('The ID of the associated parent record.'),
  'parentName?': type('string').describe('The name of the associated parent record.'),
  'typeName?': type('string').describe('The type of the associated record.'),
  '+': 'reject',
}).describe('Details of an item associated with the changed record.')

export type AssociatedItemBean = typeof AssociatedItemBeanSchema.infer

export const AvatarUrlsBeanSchema = type({
  '16x16?': type('string.url').describe("The URL of the item's 16x16 pixel avatar."),
  '24x24?': type('string.url').describe("The URL of the item's 24x24 pixel avatar."),
  '32x32?': type('string.url').describe("The URL of the item's 32x32 pixel avatar."),
  '48x48?': type('string.url').describe("The URL of the item's 48x48 pixel avatar."),
  '+': 'reject',
})

export type AvatarUrlsBean = typeof AvatarUrlsBeanSchema.infer

export const UserDetailsSchema = type({
  'accountId?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
    ),
  'accountType?': type('string').describe(
    "The type of account represented by this user. This will be one of 'atlassian' (normal users), 'app' (application user) or 'customer' (Jira Service Desk customer user)",
  ),
  'active?': type('boolean').describe('Whether the user is active.'),
  'avatarUrls?': AvatarUrlsBeanSchema.describe('The avatars of the user.'),
  'displayName?': type('string').describe(
    'The display name of the user. Depending on the user’s privacy settings, this may return an alternative value.',
  ),
  'emailAddress?': type('string').describe(
    'The email address of the user. Depending on the user’s privacy settings, this may be returned as null.',
  ),
  'key?': type('string').describe(
    'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  'name?': type('string').describe(
    'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  'self?': type('string').describe('The URL of the user.'),
  'timeZone?': type('string').describe(
    "The time zone specified in the user's profile. Depending on the user’s privacy settings, this may be returned as null.",
  ),
  '+': 'reject',
}).describe(
  "User details permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
)

export type UserDetails = typeof UserDetailsSchema.infer

export const AttachmentSchema = type({
  'author?': UserDetailsSchema.describe('Details of the user who added the attachment.'),
  'content?': type('string').describe('The content of the attachment.'),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The datetime the attachment was created.'),
  'filename?': type('string').describe('The file name of the attachment.'),
  'id?': type('string').describe('The ID of the attachment.'),
  'mimeType?': type('string').describe('The MIME type of the attachment.'),
  'self?': type('string').describe('The URL of the attachment details response.'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The size of the attachment.'),
  'thumbnail?': type('string').describe('The URL of a thumbnail representing the attachment.'),
  '+': 'delete',
}).describe('Details about an attachment.')

export type Attachment = typeof AttachmentSchema.infer

export const AttachmentArchiveEntrySchema = type({
  'abbreviatedName?': 'string',
  'entryIndex?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'mediaType?': 'string',
  'name?': 'string',
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type AttachmentArchiveEntry = typeof AttachmentArchiveEntrySchema.infer

export const AttachmentArchiveSchema = type({
  'entries?': type(AttachmentArchiveEntrySchema).array(),
  'moreAvailable?': 'boolean',
  'totalEntryCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalNumberOfEntriesAvailable?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type AttachmentArchive = typeof AttachmentArchiveSchema.infer

export const AttachmentArchiveImplSchema = type({
  'entries?': type(AttachmentArchiveEntrySchema)
    .array()
    .describe('The list of the items included in the archive.'),
  'totalEntryCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of items in the archive.',
  ),
  '+': 'reject',
})

export type AttachmentArchiveImpl = typeof AttachmentArchiveImplSchema.infer

export const AttachmentArchiveItemReadableSchema = type({
  'index?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The position of the item within the archive.'),
  'label?': type('string').describe('The label for the archive item.'),
  'mediaType?': type('string').describe('The MIME type of the archive item.'),
  'path?': type('string').describe('The path of the archive item.'),
  'size?': type('string').describe('The size of the archive item.'),
  '+': 'reject',
}).describe('Metadata for an item in an attachment archive.')

export type AttachmentArchiveItemReadable = typeof AttachmentArchiveItemReadableSchema.infer

export const AttachmentArchiveMetadataReadableSchema = type({
  'entries?': type(AttachmentArchiveItemReadableSchema)
    .array()
    .describe('The list of the items included in the archive.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the attachment.'),
  'mediaType?': type('string').describe('The MIME type of the attachment.'),
  'name?': type('string').describe('The name of the archive file.'),
  'totalEntryCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items included in the archive.'),
  '+': 'reject',
}).describe('Metadata for an archive (for example a zip) and its contents.')

export type AttachmentArchiveMetadataReadable = typeof AttachmentArchiveMetadataReadableSchema.infer

export const ListWrapperCallbackApplicationRoleSchema = type({ '+': 'reject' })

export type ListWrapperCallbackApplicationRole =
  typeof ListWrapperCallbackApplicationRoleSchema.infer

export const SimpleListWrapperApplicationRoleSchema = type({
  'callback?': ListWrapperCallbackApplicationRoleSchema,
  'items?': type(ApplicationRoleSchema).array(),
  'max-results?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pagingCallback?': ListWrapperCallbackApplicationRoleSchema,
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SimpleListWrapperApplicationRole = typeof SimpleListWrapperApplicationRoleSchema.infer

export const ListWrapperCallbackGroupNameSchema = type({ '+': 'reject' })

export type ListWrapperCallbackGroupName = typeof ListWrapperCallbackGroupNameSchema.infer

export const SimpleListWrapperGroupNameSchema = type({
  'callback?': ListWrapperCallbackGroupNameSchema,
  'items?': type(GroupNameSchema).array(),
  'max-results?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pagingCallback?': ListWrapperCallbackGroupNameSchema,
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SimpleListWrapperGroupName = typeof SimpleListWrapperGroupNameSchema.infer

export const UserSchema = type({
  'accountId?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*. Required in requests.',
    ),
  'accountType?': type("'atlassian' | 'app' | 'customer' | 'unknown'").describe(
    'The user account type. Can take the following values:\n\n *  `atlassian` regular Atlassian user account\n *  `app` system account used for Connect applications and OAuth to represent external systems\n *  `customer` Jira Service Desk account representing an external service desk',
  ),
  'active?': type('boolean').describe('Whether the user is active.'),
  'applicationRoles?': SimpleListWrapperApplicationRoleSchema.describe(
    'The application roles the user is assigned to.',
  ),
  'avatarUrls?': AvatarUrlsBeanSchema.describe('The avatars of the user.'),
  'displayName?': type('string').describe(
    'The display name of the user. Depending on the user’s privacy setting, this may return an alternative value.',
  ),
  'emailAddress?': type('string').describe(
    'The email address of the user. Depending on the user’s privacy setting, this may be returned as null.',
  ),
  'expand?': type('string').describe(
    'Expand options that include additional user details in the response.',
  ),
  'groups?': SimpleListWrapperGroupNameSchema.describe('The groups that the user belongs to.'),
  'key?': type('string').describe(
    'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  'locale?': type('string').describe(
    'The locale of the user. Depending on the user’s privacy setting, this may be returned as null.',
  ),
  'name?': type('string').describe(
    'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  'self?': type('string.url').describe('The URL of the user.'),
  'timeZone?': type('string').describe(
    "The time zone specified in the user's profile. Depending on the user’s privacy setting, this may be returned as null.",
  ),
  '+': 'reject',
}).describe(
  "A user with details as permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
)

export type User = typeof UserSchema.infer

export const AttachmentMetadataSchema = type({
  'author?': UserSchema.describe('Details of the user who attached the file.'),
  'content?': type('string').describe('The URL of the attachment.'),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The datetime the attachment was created.'),
  'filename?': type('string').describe('The name of the attachment file.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the attachment.'),
  'mimeType?': type('string').describe('The MIME type of the attachment.'),
  'properties?': type({ '[string]': 'unknown' }).describe(
    'Additional properties of the attachment.',
  ),
  'self?': type('string.url').describe('The URL of the attachment metadata details.'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The size of the attachment.'),
  'thumbnail?': type('string').describe('The URL of a thumbnail representing the attachment.'),
  '+': 'reject',
}).describe('Metadata for an issue attachment.')

export type AttachmentMetadata = typeof AttachmentMetadataSchema.infer

export const AttachmentSettingsSchema = type({
  'enabled?': type('boolean').describe('Whether the ability to add attachments is enabled.'),
  'uploadLimit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The maximum size of attachments permitted, in bytes.'),
  '+': 'reject',
}).describe("Details of the instance's attachment settings.")

export type AttachmentSettings = typeof AttachmentSettingsSchema.infer

export const ChangedValueBeanSchema = type({
  'changedFrom?': type('string').describe('The value of the field before the change.'),
  'changedTo?': type('string').describe('The value of the field after the change.'),
  'fieldName?': type('string').describe('The name of the field changed.'),
  '+': 'reject',
}).describe('Details of names changed in the record event.')

export type ChangedValueBean = typeof ChangedValueBeanSchema.infer

export const AuditRecordBeanSchema = type({
  'associatedItems?': type(AssociatedItemBeanSchema)
    .array()
    .describe('The list of items associated with the changed record.'),
  'authorKey?': type('string').describe(
    'Deprecated, use `authorAccountId` instead. The key of the user who created the audit record.',
  ),
  'category?': type('string').describe(
    'The category of the audit record. For a list of these categories, see the help article [Auditing in Jira applications](https://confluence.atlassian.com/x/noXKM).',
  ),
  'changedValues?': type(ChangedValueBeanSchema)
    .array()
    .describe('The list of values changed in the record event.'),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time on which the audit record was created.'),
  'description?': type('string').describe('The description of the audit record.'),
  'eventSource?': type('string').describe('The event the audit record originated from.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the audit record.'),
  'objectItem?': AssociatedItemBeanSchema,
  'remoteAddress?': type('string').describe(
    'The URL of the computer where the creation of the audit record was initiated.',
  ),
  'summary?': type('string').describe('The summary of the audit record.'),
  '+': 'reject',
}).describe('An audit record.')

export type AuditRecordBean = typeof AuditRecordBeanSchema.infer

export const AuditRecordsSchema = type({
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The requested or default limit on the number of audit items to be returned.',
  ),
  'offset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of audit items skipped before the first item in this list.',
  ),
  'records?': type(AuditRecordBeanSchema).array().describe('The list of audit items.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total number of audit items returned.'),
  '+': 'reject',
}).describe('Container for a list of audit records.')

export type AuditRecords = typeof AuditRecordsSchema.infer

export const AutoCompleteSuggestionSchema = type({
  'displayName?': type('string').describe(
    'The display name of a suggested item. If `fieldValue` or `predicateValue` are provided, the matching text is highlighted with the HTML bold tag.',
  ),
  'value?': type('string').describe('The value of a suggested item.'),
  '+': 'reject',
}).describe('A field auto-complete suggestion.')

export type AutoCompleteSuggestion = typeof AutoCompleteSuggestionSchema.infer

export const AutoCompleteSuggestionsSchema = type({
  'results?': type(AutoCompleteSuggestionSchema).array().describe('The list of suggested item.'),
  '+': 'reject',
}).describe('The results from a JQL query.')

export type AutoCompleteSuggestions = typeof AutoCompleteSuggestionsSchema.infer

export const AvailableDashboardGadgetSchema = type({
  'moduleKey?': type('string').describe('The module key of the gadget type.'),
  title: type('string').describe('The title of the gadget.'),
  'uri?': type('string').describe('The URI of the gadget type.'),
  '+': 'reject',
}).describe('The details of the available dashboard gadget.')

export type AvailableDashboardGadget = typeof AvailableDashboardGadgetSchema.infer

export const AvailableDashboardGadgetsResponseSchema = type({
  gadgets: type(AvailableDashboardGadgetSchema).array().describe('The list of available gadgets.'),
  '+': 'reject',
}).describe('The list of available gadgets.')

export type AvailableDashboardGadgetsResponse = typeof AvailableDashboardGadgetsResponseSchema.infer

export const AvatarSchema = type({
  'fileName?': type('string').describe(
    'The file name of the avatar icon. Returned for system avatars.',
  ),
  id: type('string').describe('The ID of the avatar.'),
  'isDeletable?': type('boolean').describe('Whether the avatar can be deleted.'),
  'isSelected?': type('boolean').describe(
    "Whether the avatar is used in Jira. For example, shown as a project's avatar.",
  ),
  'isSystemAvatar?': type('boolean').describe('Whether the avatar is a system avatar.'),
  'owner?': type('string').describe(
    'The owner of the avatar. For a system avatar the owner is null (and nothing is returned). For non-system avatars this is the appropriate identifier, such as the ID for a project or the account ID for a user.',
  ),
  'urls?': type({ '[string]': 'string.url' }).describe('The list of avatar icon URLs.'),
  '+': 'delete',
}).describe('Details of an avatar.')

export type Avatar = typeof AvatarSchema.infer

export const AvatarsSchema = type({
  'custom?': type(AvatarSchema).array().describe('Custom avatars list.'),
  'system?': type(AvatarSchema).array().describe('System avatars list.'),
  '+': 'reject',
}).describe('Details about system and custom avatars.')

export type Avatars = typeof AvatarsSchema.infer

export const CustomFieldOptionCreateSchema = type({
  'disabled?': type('boolean').describe('Whether the option is disabled.'),
  'optionId?': type('string').describe(
    'For cascading options, the ID of the custom field object containing the cascading option.',
  ),
  value: type('string').describe('The value of the custom field option.'),
  '+': 'reject',
}).describe('Details of a custom field option to create.')

export type CustomFieldOptionCreate = typeof CustomFieldOptionCreateSchema.infer

export const BulkCustomFieldOptionCreateRequestSchema = type({
  'options?': type(CustomFieldOptionCreateSchema).array().describe('Details of options to create.'),
  '+': 'reject',
}).describe('Details of the options to create for a custom field.')

export type BulkCustomFieldOptionCreateRequest =
  typeof BulkCustomFieldOptionCreateRequestSchema.infer

export const CustomFieldOptionUpdateSchema = type({
  'disabled?': type('boolean').describe('Whether the option is disabled.'),
  id: type('string').describe('The ID of the custom field option.'),
  'value?': type('string').describe('The value of the custom field option.'),
  '+': 'reject',
}).describe('Details of a custom field option for a context.')

export type CustomFieldOptionUpdate = typeof CustomFieldOptionUpdateSchema.infer

export const BulkCustomFieldOptionUpdateRequestSchema = type({
  'options?': type(CustomFieldOptionUpdateSchema)
    .array()
    .describe('Details of the options to update.'),
  '+': 'reject',
}).describe('Details of the options to update for a custom field.')

export type BulkCustomFieldOptionUpdateRequest =
  typeof BulkCustomFieldOptionUpdateRequestSchema.infer

export const BulkIssueIsWatchingSchema = type({
  'issuesIsWatching?': type({ '[string]': 'boolean' }).describe(
    'The map of issue ID to boolean watch status.',
  ),
  '+': 'reject',
}).describe('A container for the watch status of a list of issues.')

export type BulkIssueIsWatching = typeof BulkIssueIsWatchingSchema.infer

export const IssueFilterForBulkPropertySetSchema = type({
  'currentValue?': type('unknown').describe(
    'The value of properties to perform the bulk operation on.',
  ),
  'entityIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of issues to perform the bulk operation on.'),
  'hasProperty?': type('boolean').describe(
    'Whether the bulk operation occurs only when the property is present on or absent from an issue.',
  ),
  '+': 'reject',
}).describe('Bulk operation filter details.')

export type IssueFilterForBulkPropertySet = typeof IssueFilterForBulkPropertySetSchema.infer

export const BulkIssuePropertyUpdateRequestSchema = type({
  'expression?': type('string').describe(
    'EXPERIMENTAL. The Jira expression to calculate the value of the property. The value of the expression must be an object that can be converted to JSON, such as a number, boolean, string, list, or map. The context variables available to the expression are `issue` and `user`. Issues for which the expression returns a value whose JSON representation is longer than 32768 characters are ignored.',
  ),
  'filter?': IssueFilterForBulkPropertySetSchema.describe('The bulk operation filter.'),
  'value?': type('unknown').describe(
    'The value of the property. The value must be a [valid](https://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.',
  ),
  '+': 'reject',
}).describe('Bulk issue property update request details.')

export type BulkIssuePropertyUpdateRequest = typeof BulkIssuePropertyUpdateRequestSchema.infer

export const ErrorCollectionSchema = type({
  'errorMessages?': type('string[]').describe(
    'The list of error messages produced by this operation. For example, "input parameter \'key\' must be provided"',
  ),
  'errors?': type({ '[string]': 'string' }).describe(
    'The list of errors by parameter returned by the operation. For example,"projectKey": "Project keys must start with an uppercase letter, followed by one or more uppercase alphanumeric characters."',
  ),
  'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).describe('Error messages from an operation.')

export type ErrorCollection = typeof ErrorCollectionSchema.infer

export const BulkOperationErrorResultSchema = type({
  'elementErrors?': ErrorCollectionSchema,
  'failedElementNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type BulkOperationErrorResult = typeof BulkOperationErrorResultSchema.infer

export const BulkProjectPermissionGrantsSchema = type({
  issues: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('IDs of the issues the user has the permission for.'),
  permission: type('string').describe('A project permission,'),
  projects: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('IDs of the projects the user has the permission for.'),
  '+': 'reject',
}).describe(
  'List of project permissions and the projects and issues those permissions grant access to.',
)

export type BulkProjectPermissionGrants = typeof BulkProjectPermissionGrantsSchema.infer

export const BulkPermissionGrantsSchema = type({
  globalPermissions: type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of permissions granted to the user.'),
  projectPermissions: type(BulkProjectPermissionGrantsSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'List of project permissions and the projects and issues those permissions provide access to.',
    ),
  '+': 'reject',
}).describe('Details of global and project permissions granted to the user.')

export type BulkPermissionGrants = typeof BulkPermissionGrantsSchema.infer

export const BulkProjectPermissionsSchema = type({
  'issues?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of issue IDs.'),
  permissions: type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of project permissions.'),
  'projects?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of project IDs.'),
  '+': 'reject',
}).describe('Details of project permissions and associated issues and projects to look up.')

export type BulkProjectPermissions = typeof BulkProjectPermissionsSchema.infer

export const BulkPermissionsRequestBeanSchema = type({
  'accountId?': type('string').describe('The account ID of a user.'),
  'globalPermissions?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Global permissions to look up.'),
  'projectPermissions?': type(BulkProjectPermissionsSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Project permissions with associated projects and issues to look up.'),
  '+': 'reject',
}).describe(
  'Details of global permissions to look up and project permissions with associated projects and issues to look up.',
)

export type BulkPermissionsRequestBean = typeof BulkPermissionsRequestBeanSchema.infer

export const ChangeDetailsSchema = type({
  'field?': type('string').describe('The name of the field changed.'),
  'fieldId?': type('string').describe('The ID of the field changed.'),
  'fieldtype?': type('string').describe('The type of the field changed.'),
  'from?': type('string').describe('The details of the original value.'),
  'fromString?': type('string').describe('The details of the original value as a string.'),
  'to?': type('string').describe('The details of the new value.'),
  '+': 'reject',
}).describe('A change item.')

export type ChangeDetails = typeof ChangeDetailsSchema.infer

export const ChangeFilterOwnerSchema = type({
  accountId: type('string').describe('The account ID of the new owner.'),
  '+': 'reject',
}).describe('The account ID of the new owner.')

export type ChangeFilterOwner = typeof ChangeFilterOwnerSchema.infer

export const EntityPropertySchema = type({
  'key?': type('string').describe('The key of the property. Required on create and update.'),
  'value?': type('unknown').describe('The value of the property. Required on create and update.'),
  '+': 'reject',
}).describe(
  'An entity property, for more information see [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/).',
)

export type EntityProperty = typeof EntityPropertySchema.infer

export const ChangedWorklogSchema = type({
  'properties?': type(EntityPropertySchema)
    .array()
    .describe('Details of properties associated with the change.'),
  'updatedTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The datetime of the change.'),
  'worklogId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the worklog.'),
  '+': 'reject',
}).describe('Details of a changed worklog.')

export type ChangedWorklog = typeof ChangedWorklogSchema.infer

export const ChangedWorklogsSchema = type({
  'lastPage?': 'boolean',
  'nextPage?': type('string.url').describe('The URL of the next list of changed worklogs.'),
  'self?': type('string.url').describe('The URL of this changed worklogs list.'),
  'since?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The datetime of the first worklog item in the list.'),
  'until?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The datetime of the last worklog item in the list.'),
  'values?': type(ChangedWorklogSchema).array().describe('Changed worklog list.'),
  '+': 'reject',
}).describe('List of changed worklogs.')

export type ChangedWorklogs = typeof ChangedWorklogsSchema.infer

export const HistoryMetadataParticipantSchema = type({
  'avatarUrl?': type('string').describe(
    'The URL to an avatar for the user or system associated with a history record.',
  ),
  'displayName?': type('string').describe(
    'The display name of the user or system associated with a history record.',
  ),
  'displayNameKey?': type('string').describe(
    'The key of the display name of the user or system associated with a history record.',
  ),
  'id?': type('string').describe('The ID of the user or system associated with a history record.'),
  'type?': type('string').describe(
    'The type of the user or system associated with a history record.',
  ),
  'url?': type('string').describe(
    'The URL of the user or system associated with a history record.',
  ),
  '+': 'delete',
}).describe('Details of user or system associated with a issue history metadata item.')

export type HistoryMetadataParticipant = typeof HistoryMetadataParticipantSchema.infer

export const HistoryMetadataSchema = type({
  'activityDescription?': type('string').describe('The activity described in the history record.'),
  'activityDescriptionKey?': type('string').describe(
    'The key of the activity described in the history record.',
  ),
  'actor?': HistoryMetadataParticipantSchema.describe(
    'Details of the user whose action created the history record.',
  ),
  'cause?': HistoryMetadataParticipantSchema.describe(
    'Details of the cause that triggered the creation the history record.',
  ),
  'description?': type('string').describe('The description of the history record.'),
  'descriptionKey?': type('string').describe('The description key of the history record.'),
  'emailDescription?': type('string').describe(
    'The description of the email address associated the history record.',
  ),
  'emailDescriptionKey?': type('string').describe(
    'The description key of the email address associated the history record.',
  ),
  'extraData?': type({ '[string]': 'string' }).describe(
    'Additional arbitrary information about the history record.',
  ),
  'generator?': HistoryMetadataParticipantSchema.describe(
    'Details of the system that generated the history record.',
  ),
  'type?': type('string').describe('The type of the history record.'),
  '+': 'delete',
}).describe('Details of issue history metadata.')

export type HistoryMetadata = typeof HistoryMetadataSchema.infer

export const ChangelogSchema = type({
  'author?': UserDetailsSchema.describe('The user who made the change.'),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date on which the change took place.'),
  'historyMetadata?': HistoryMetadataSchema.describe(
    'The history metadata associated with the changed.',
  ),
  'id?': type('string').describe('The ID of the changelog.'),
  'items?': type(ChangeDetailsSchema).array().describe('The list of items changed.'),
  '+': 'reject',
}).describe('A changelog.')

export type Changelog = typeof ChangelogSchema.infer

export const ColumnItemSchema = type({
  'label?': type('string').describe('The issue navigator column label.'),
  'value?': type('string').describe('The issue navigator column value.'),
  '+': 'reject',
}).describe('Details of an issue navigator column item.')

export type ColumnItem = typeof ColumnItemSchema.infer

export const VisibilitySchema = type({
  'identifier?': type('string | null').describe(
    'The ID of the group or the name of the role that visibility of this item is restricted to.',
  ),
  'type?': type("'group' | 'role'").describe(
    'Whether visibility of this item is restricted to a group or role.',
  ),
  'value?': type('string').describe(
    'The name of the group or role that visibility of this item is restricted to. Please note that the name of a group is mutable, to reliably identify a group use `identifier`.',
  ),
  '+': 'delete',
}).describe('The group or role to which this item is visible.')

export type Visibility = typeof VisibilitySchema.infer

export const CommentSchema = type({
  'author?': UserDetailsSchema.describe('The ID of the user who created the comment.'),
  'body?': type('unknown').describe(
    'The comment text in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/).',
  ),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time at which the comment was created.'),
  'id?': type('string').describe('The ID of the comment.'),
  'jsdAuthorCanSeeRequest?': type('boolean').describe(
    'Whether the comment was added from an email sent by a person who is not part of the issue. See [Allow external emails to be added as comments on issues](https://support.atlassian.com/jira-service-management-cloud/docs/allow-external-emails-to-be-added-as-comments-on-issues/)for information on setting up this feature.',
  ),
  'jsdPublic?': type('boolean').describe(
    "Whether the comment is visible in Jira Service Desk. Defaults to true when comments are created in the Jira Cloud Platform. This includes when the site doesn't use Jira Service Desk or the project isn't a Jira Service Desk project and, therefore, there is no Jira Service Desk for the issue to be visible on. To create a comment with its visibility in Jira Service Desk set to false, use the Jira Service Desk REST API [Create request comment](https://developer.atlassian.com/cloud/jira/service-desk/rest/#api-rest-servicedeskapi-request-issueIdOrKey-comment-post) operation.",
  ),
  'properties?': type(EntityPropertySchema)
    .array()
    .describe('A list of comment properties. Optional on create and update.'),
  'renderedBody?': type('string').describe('The rendered version of the comment.'),
  'self?': type('string').describe('The URL of the comment.'),
  'updateAuthor?': UserDetailsSchema.describe('The ID of the user who updated the comment last.'),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time at which the comment was updated last.'),
  'visibility?': VisibilitySchema.describe(
    'The group or role to which this comment is visible. Optional on create and update.',
  ),
  '+': 'delete',
}).describe('A comment.')

export type Comment = typeof CommentSchema.infer

export const ComponentIssuesCountSchema = type({
  'issueCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The count of issues assigned to a component.'),
  'self?': type('string.url').describe('The URL for this count of issues for a component.'),
  '+': 'reject',
}).describe('Count of issues assigned to a component.')

export type ComponentIssuesCount = typeof ComponentIssuesCountSchema.infer

export const ComponentWithIssueCountSchema = type({
  'assignee?': UserSchema.describe(
    'The details of the user associated with `assigneeType`, if any. See `realAssignee` for details of the user assigned to issues created with this component.',
  ),
  'assigneeType?': type(
    "'PROJECT_DEFAULT' | 'COMPONENT_LEAD' | 'PROJECT_LEAD' | 'UNASSIGNED'",
  ).describe(
    'The nominal user type used to determine the assignee for issues created with this component. See `realAssigneeType` for details on how the type of the user, and hence the user, assigned to issues is determined. Takes the following values:\n\n *  `PROJECT_LEAD` the assignee to any issues created with this component is nominally the lead for the project the component is in.\n *  `COMPONENT_LEAD` the assignee to any issues created with this component is nominally the lead for the component.\n *  `UNASSIGNED` an assignee is not set for issues created with this component.\n *  `PROJECT_DEFAULT` the assignee to any issues created with this component is nominally the default assignee for the project that the component is in.',
  ),
  'description?': type('string').describe('The description for the component.'),
  'id?': type('string').describe('The unique identifier for the component.'),
  'isAssigneeTypeValid?': type('boolean').describe(
    'Whether a user is associated with `assigneeType`. For example, if the `assigneeType` is set to `COMPONENT_LEAD` but the component lead is not set, then `false` is returned.',
  ),
  'issueCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count of issues for the component.'),
  'lead?': UserSchema.describe("The user details for the component's lead user."),
  'name?': type('string').describe('The name for the component.'),
  'project?': type('string').describe('The key of the project to which the component is assigned.'),
  'projectId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Not used.'),
  'realAssignee?': UserSchema.describe(
    'The user assigned to issues created with this component, when `assigneeType` does not identify a valid assignee.',
  ),
  'realAssigneeType?': type(
    "'PROJECT_DEFAULT' | 'COMPONENT_LEAD' | 'PROJECT_LEAD' | 'UNASSIGNED'",
  ).describe(
    'The type of the assignee that is assigned to issues created with this component, when an assignee cannot be set from the `assigneeType`. For example, `assigneeType` is set to `COMPONENT_LEAD` but no component lead is set. This property is set to one of the following values:\n\n *  `PROJECT_LEAD` when `assigneeType` is `PROJECT_LEAD` and the project lead has permission to be assigned issues in the project that the component is in.\n *  `COMPONENT_LEAD` when `assignee`Type is `COMPONENT_LEAD` and the component lead has permission to be assigned issues in the project that the component is in.\n *  `UNASSIGNED` when `assigneeType` is `UNASSIGNED` and Jira is configured to allow unassigned issues.\n *  `PROJECT_DEFAULT` when none of the preceding cases are true.',
  ),
  'self?': type('string.url').describe(
    'The URL for this count of the issues contained in the component.',
  ),
  '+': 'reject',
}).describe('Details about a component with a count of the issues it contains.')

export type ComponentWithIssueCount = typeof ComponentWithIssueCountSchema.infer

export const JqlQueryFieldEntityPropertySchema = type({
  entity: type('string').describe('The object on which the property is set.'),
  key: type('string').describe('The key of the property.'),
  path: type('string').describe('The path in the property value to query.'),
  'type?': type("'number' | 'string' | 'text' | 'date' | 'user'").describe(
    'The type of the property value extraction. Not available if the extraction for the property is not registered on the instance with the [Entity property](https://developer.atlassian.com/cloud/jira/platform/modules/entity-property/) module.',
  ),
}).describe('Details of an entity property.')

export type JqlQueryFieldEntityProperty = typeof JqlQueryFieldEntityPropertySchema.infer

export const JqlQueryFieldSchema = type({
  'encodedName?': type('string').describe(
    'The encoded name of the field, which can be used directly in a JQL query.',
  ),
  name: type('string').describe('The name of the field.'),
  'property?': type(JqlQueryFieldEntityPropertySchema)
    .array()
    .describe(
      'When the field refers to a value in an entity property, details of the entity property value.',
    ),
  '+': 'reject',
}).describe(
  'A field used in a JQL query. See [Advanced searching - fields reference](https://confluence.atlassian.com/x/dAiiLQ) for more information about fields in JQL queries.',
)

export type JqlQueryField = typeof JqlQueryFieldSchema.infer

export const ValueOperandSchema = type({
  'encodedValue?': type('string').describe(
    'Encoded value, which can be used directly in a JQL query.',
  ),
  value: type('string').describe('The operand value.'),
}).describe('An operand that is a user-provided value.')

export type ValueOperand = typeof ValueOperandSchema.infer

export const FunctionOperandSchema = type({
  arguments: type('string[]').describe('The list of function arguments.'),
  'encodedOperand?': type('string').describe(
    'Encoded operand, which can be used directly in a JQL query.',
  ),
  function: type('string').describe('The name of the function.'),
}).describe(
  'An operand that is a function. See [Advanced searching - functions reference](https://confluence.atlassian.com/x/dwiiLQ) for more information about JQL functions.',
)

export type FunctionOperand = typeof FunctionOperandSchema.infer

export const KeywordOperandSchema = type({
  keyword: type("'empty'").describe('The keyword that is the operand value.'),
}).describe(
  'An operand that is a JQL keyword. See [Advanced searching - keywords reference](https://confluence.atlassian.com/jiracorecloud/advanced-searching-keywords-reference-765593717.html#Advancedsearching-keywordsreference-EMPTYEMPTY) for more information about operand keywords.',
)

export type KeywordOperand = typeof KeywordOperandSchema.infer

export const JqlQueryUnitaryOperandSchema = type(type(ValueOperandSchema).or(FunctionOperandSchema))
  .or(KeywordOperandSchema)
  .describe('An operand that can be part of a list operand.')

export type JqlQueryUnitaryOperand = typeof JqlQueryUnitaryOperandSchema.infer

export const ListOperandSchema = type({
  'encodedOperand?': type('string').describe(
    'Encoded operand, which can be used directly in a JQL query.',
  ),
  values: type(JqlQueryUnitaryOperandSchema).array().describe('The list of operand values.'),
}).describe('An operand that is a list of values.')

export type ListOperand = typeof ListOperandSchema.infer

export const JqlQueryClauseOperandSchema = type(
  type(type(ListOperandSchema).or(ValueOperandSchema)).or(FunctionOperandSchema),
)
  .or(KeywordOperandSchema)
  .describe('Details of an operand in a JQL clause.')

export type JqlQueryClauseOperand = typeof JqlQueryClauseOperandSchema.infer

export const FieldValueClauseSchema = type({
  field: JqlQueryFieldSchema,
  operand: JqlQueryClauseOperandSchema,
  operator: type(
    "'=' | '!=' | '>' | '<' | '>=' | '<=' | 'in' | 'not in' | '~' | '~=' | 'is' | 'is not'",
  ).describe('The operator between the field and operand.'),
}).describe('A clause that asserts the current value of a field. For example, `summary ~ test`.')

export type FieldValueClause = typeof FieldValueClauseSchema.infer

export const JqlQueryClauseTimePredicateSchema = type({
  operand: JqlQueryClauseOperandSchema,
  operator: type("'before' | 'after' | 'from' | 'to' | 'on' | 'during' | 'by'").describe(
    'The operator between the field and the operand.',
  ),
}).describe('A time predicate for a temporal JQL clause.')

export type JqlQueryClauseTimePredicate = typeof JqlQueryClauseTimePredicateSchema.infer

export const FieldWasClauseSchema = type({
  field: JqlQueryFieldSchema,
  operand: JqlQueryClauseOperandSchema,
  operator: type("'was' | 'was in' | 'was not in' | 'was not'").describe(
    'The operator between the field and operand.',
  ),
  predicates: type(JqlQueryClauseTimePredicateSchema)
    .array()
    .describe('The list of time predicates.'),
}).describe(
  'A clause that asserts a previous value of a field. For example, `status WAS "Resolved" BY currentUser() BEFORE "2019/02/02"`. See [WAS](https://confluence.atlassian.com/x/dgiiLQ#Advancedsearching-operatorsreference-WASWAS) for more information about the WAS operator.',
)

export type FieldWasClause = typeof FieldWasClauseSchema.infer

export const FieldChangedClauseSchema = type({
  field: JqlQueryFieldSchema,
  operator: type("'changed'").describe('The operator applied to the field.'),
  predicates: type(JqlQueryClauseTimePredicateSchema)
    .array()
    .describe('The list of time predicates.'),
}).describe(
  'A clause that asserts whether a field was changed. For example, `status CHANGED AFTER startOfMonth(-1M)`.See [CHANGED](https://confluence.atlassian.com/x/dgiiLQ#Advancedsearching-operatorsreference-CHANGEDCHANGED) for more information about the CHANGED operator.',
)

export type FieldChangedClause = typeof FieldChangedClauseSchema.infer

export const CompoundClauseSchema = scope({
  FieldValueClauseSchema: FieldValueClauseSchema,
  FieldWasClauseSchema: FieldWasClauseSchema,
  FieldChangedClauseSchema: FieldChangedClauseSchema,
  JqlQueryClauseSchema: [
    'CompoundClauseSchema | FieldValueClauseSchema | FieldWasClauseSchema | FieldChangedClauseSchema',
    '@',
    'A JQL query clause.',
  ],
  CompoundClauseSchema: [
    {
      clauses: ['JqlQueryClauseSchema[]', '@', 'The list of nested clauses.'],
      operator: ["'and' | 'or' | 'not'", '@', 'The operator between the clauses.'],
    },
    '@',
    'A JQL query clause that consists of nested clauses. For example, `(labels in (urgent, blocker) OR lastCommentedBy = currentUser()). Note that, where nesting is not defined, the parser nests JQL clauses based on the operator precedence. For example, "A OR B AND C" is parsed as "(A OR B) AND C". See Setting the precedence of operators for more information about precedence in JQL queries.`',
  ],
}).export().CompoundClauseSchema

export type CompoundClause = typeof CompoundClauseSchema.infer

export const JqlQueryClauseSchema = scope({
  FieldValueClauseSchema: FieldValueClauseSchema,
  FieldWasClauseSchema: FieldWasClauseSchema,
  FieldChangedClauseSchema: FieldChangedClauseSchema,
  JqlQueryClauseSchema: [
    'CompoundClauseSchema | FieldValueClauseSchema | FieldWasClauseSchema | FieldChangedClauseSchema',
    '@',
    'A JQL query clause.',
  ],
  CompoundClauseSchema: [
    {
      clauses: ['JqlQueryClauseSchema[]', '@', 'The list of nested clauses.'],
      operator: ["'and' | 'or' | 'not'", '@', 'The operator between the clauses.'],
    },
    '@',
    'A JQL query clause that consists of nested clauses. For example, `(labels in (urgent, blocker) OR lastCommentedBy = currentUser()). Note that, where nesting is not defined, the parser nests JQL clauses based on the operator precedence. For example, "A OR B AND C" is parsed as "(A OR B) AND C". See Setting the precedence of operators for more information about precedence in JQL queries.`',
  ],
}).export().JqlQueryClauseSchema

export type JqlQueryClause = typeof JqlQueryClauseSchema.infer

export const TimeTrackingConfigurationSchema = type({
  defaultUnit: type("'minute' | 'hour' | 'day' | 'week'").describe(
    'The default unit of time applied to logged time.',
  ),
  timeFormat: type("'pretty' | 'days' | 'hours'").describe(
    "The format that will appear on an issue's *Time Spent* field.",
  ),
  workingDaysPerWeek: type('number').describe('The number of days in a working week.'),
  workingHoursPerDay: type('number').describe('The number of hours in a working day.'),
  '+': 'reject',
}).describe('Details of the time tracking configuration.')

export type TimeTrackingConfiguration = typeof TimeTrackingConfigurationSchema.infer

export const ConfigurationSchema = type({
  'attachmentsEnabled?': type('boolean').describe(
    'Whether the ability to add attachments to issues is enabled.',
  ),
  'issueLinkingEnabled?': type('boolean').describe(
    'Whether the ability to link issues is enabled.',
  ),
  'subTasksEnabled?': type('boolean').describe(
    'Whether the ability to create subtasks for issues is enabled.',
  ),
  'timeTrackingConfiguration?': TimeTrackingConfigurationSchema.describe(
    'The configuration of time tracking.',
  ),
  'timeTrackingEnabled?': type('boolean').describe(
    'Whether the ability to track time is enabled. This property is deprecated.',
  ),
  'unassignedIssuesAllowed?': type('boolean').describe(
    'Whether the ability to create unassigned issues is enabled. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.',
  ),
  'votingEnabled?': type('boolean').describe(
    'Whether the ability for users to vote on issues is enabled. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.',
  ),
  'watchingEnabled?': type('boolean').describe(
    'Whether the ability for users to watch issues is enabled. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.',
  ),
  '+': 'reject',
}).describe('Details about the configuration of Jira.')

export type Configuration = typeof ConfigurationSchema.infer

export const ConnectCustomFieldValueSchema = type({
  _type: type(
    "'StringIssueField' | 'NumberIssueField' | 'RichTextIssueField' | 'SingleSelectIssueField' | 'MultiSelectIssueField' | 'TextIssueField'",
  ).describe('The type of custom field.'),
  fieldID: type('number.integer').describe('The custom field ID.'),
  issueID: type('number.integer').describe('The issue ID.'),
  'number?': type('number').describe(
    'The value of number type custom field when `_type` is `NumberIssueField`.',
  ),
  'optionID?': type('string').describe(
    'The value of single select and multiselect custom field type when `_type` is `SingleSelectIssueField` or `MultiSelectIssueField`.',
  ),
  'richText?': type('string').describe(
    'The value of richText type custom field when `_type` is `RichTextIssueField`.',
  ),
  'string?': type('string').describe(
    'The value of string type custom field when `_type` is `StringIssueField`.',
  ),
  'text?': type('string').describe(
    'The value of of text custom field type when `_type` is `TextIssueField`.',
  ),
}).describe('A list of custom field details.')

export type ConnectCustomFieldValue = typeof ConnectCustomFieldValueSchema.infer

export const ConnectCustomFieldValuesSchema = type({
  'updateValueList?': type(ConnectCustomFieldValueSchema)
    .array()
    .describe('The list of custom field update details.'),
  '+': 'reject',
}).describe('Details of updates for a custom field.')

export type ConnectCustomFieldValues = typeof ConnectCustomFieldValuesSchema.infer

export const ConnectModuleSchema = type({}).describe(
  'A [Connect module](https://developer.atlassian.com/cloud/jira/platform/about-jira-modules/) in the same format as in the\n[app descriptor](https://developer.atlassian.com/cloud/jira/platform/app-descriptor/).',
)

export type ConnectModule = typeof ConnectModuleSchema.infer

export const ConnectModulesSchema = type({
  modules: type(ConnectModuleSchema)
    .array()
    .describe(
      'A list of app modules in the same format as the `modules` property in the\n[app descriptor](https://developer.atlassian.com/cloud/jira/platform/app-descriptor/).',
    ),
})

export type ConnectModules = typeof ConnectModulesSchema.infer

export const RuleConfigurationSchema = type({
  'disabled?': type('boolean').describe('EXPERIMENTAL: Whether the rule is disabled.'),
  'tag?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'EXPERIMENTAL: A tag used to filter rules in [Get workflow transition rule configurations](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-workflow-transition-rules/#api-rest-api-3-workflow-rule-config-get).',
    ),
  value: type('string').describe(
    'Configuration of the rule, as it is stored by the Connect app on the rule configuration page.',
  ),
  '+': 'reject',
}).describe('A rule configuration.')

export type RuleConfiguration = typeof RuleConfigurationSchema.infer

export const WorkflowTransitionSchema = type({
  id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The transition ID.',
  ),
  name: type('string').describe('The transition name.'),
  '+': 'reject',
}).describe('A workflow transition.')

export type WorkflowTransition = typeof WorkflowTransitionSchema.infer

export const ConnectWorkflowTransitionRuleSchema = type({
  configuration: RuleConfigurationSchema,
  id: type('string').describe('The ID of the transition rule.'),
  key: type('string').describe('The key of the rule, as defined in the Connect app descriptor.'),
  'transition?': WorkflowTransitionSchema,
  '+': 'reject',
}).describe('A workflow transition rule.')

export type ConnectWorkflowTransitionRule = typeof ConnectWorkflowTransitionRuleSchema.infer

export const ProjectFeatureSchema = type({
  'feature?': type('string').describe('The key of the feature.'),
  'imageUri?': type('string').describe('URI for the image representing the feature.'),
  'localisedDescription?': type('string').describe(
    'Localized display description for the feature.',
  ),
  'localisedName?': type('string').describe('Localized display name for the feature.'),
  'prerequisites?': type('string[]').describe(
    'List of keys of the features required to enable the feature.',
  ),
  'projectId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the project.'),
  'state?': type("'ENABLED' | 'DISABLED' | 'COMING_SOON'").describe(
    'The state of the feature. When updating the state of a feature, only ENABLED and DISABLED are supported. Responses can contain all values',
  ),
  'toggleLocked?': type('boolean').describe('Whether the state of the feature can be updated.'),
  '+': 'reject',
}).describe('Details of a project feature.')

export type ProjectFeature = typeof ProjectFeatureSchema.infer

export const ContainerForProjectFeaturesSchema = type({
  'features?': type(ProjectFeatureSchema).array().describe('The project features.'),
  '+': 'reject',
}).describe('The list of features on a project.')

export type ContainerForProjectFeatures = typeof ContainerForProjectFeaturesSchema.infer

export const RegisteredWebhookSchema = type({
  'createdWebhookId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the webhook. Returned if the webhook is created.'),
  'errors?': type(
    type('string').describe('Error messages specifying why the webhook creation failed.'),
  )
    .array()
    .describe('Error messages specifying why the webhook creation failed.'),
  '+': 'reject',
}).describe(
  "ID of a registered webhook or error messages explaining why a webhook wasn't registered.",
)

export type RegisteredWebhook = typeof RegisteredWebhookSchema.infer

export const ContainerForRegisteredWebhooksSchema = type({
  'webhookRegistrationResult?': type(RegisteredWebhookSchema)
    .array()
    .describe('A list of registered webhooks.'),
  '+': 'reject',
}).describe(
  'Container for a list of registered webhooks. Webhook details are returned in the same order as the request.',
)

export type ContainerForRegisteredWebhooks = typeof ContainerForRegisteredWebhooksSchema.infer

export const ContainerForWebhookIDsSchema = type({
  webhookIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('A list of webhook IDs.'),
  )
    .array()
    .describe('A list of webhook IDs.'),
  '+': 'reject',
}).describe('Container for a list of webhook IDs.')

export type ContainerForWebhookIDs = typeof ContainerForWebhookIDsSchema.infer

export const UpdatedProjectCategorySchema = type({
  'description?': type('string').describe('The name of the project category.'),
  'id?': type('string').describe('The ID of the project category.'),
  'name?': type('string').describe('The description of the project category.'),
  'self?': type('string').describe('The URL of the project category.'),
  '+': 'reject',
}).describe('A project category.')

export type UpdatedProjectCategory = typeof UpdatedProjectCategorySchema.infer

export const ProjectDetailsSchema = type({
  'avatarUrls?': AvatarUrlsBeanSchema.describe("The URLs of the project's avatars."),
  'id?': type('string').describe('The ID of the project.'),
  'key?': type('string').describe('The key of the project.'),
  'name?': type('string').describe('The name of the project.'),
  'projectCategory?': UpdatedProjectCategorySchema.describe('The category the project belongs to.'),
  'projectTypeKey?': type("'software' | 'service_desk' | 'business'").describe(
    'The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes) of the project.',
  ),
  'self?': type('string').describe('The URL of the project details.'),
  'simplified?': type('boolean').describe('Whether or not the project is simplified.'),
  '+': 'reject',
}).describe('Details about a project.')

export type ProjectDetails = typeof ProjectDetailsSchema.infer

export const ScopeSchema = type({
  'project?': ProjectDetailsSchema.describe('The project the item has scope in.'),
  'type?': type("'PROJECT' | 'TEMPLATE'").describe('The type of scope.'),
  '+': 'delete',
}).describe(
  'The projects the item is associated with. Indicated for items associated with [next-gen projects](https://confluence.atlassian.com/x/loMyO).',
)

export type Scope = typeof ScopeSchema.infer

export const IssueTypeDetailsSchema = type({
  'avatarId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("The ID of the issue type's avatar."),
  'description?': type('string').describe('The description of the issue type.'),
  'entityId?': type('string.uuid').describe('Unique ID for next-gen projects.'),
  'hierarchyLevel?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Hierarchy level of the issue type.',
  ),
  'iconUrl?': type('string').describe("The URL of the issue type's avatar."),
  'id?': type('string').describe('The ID of the issue type.'),
  'name?': type('string').describe('The name of the issue type.'),
  'scope?': ScopeSchema.describe(
    'Details of the next-gen projects the issue type is available in.',
  ),
  'self?': type('string').describe('The URL of these issue type details.'),
  'subtask?': type('boolean').describe('Whether this issue type is used to create subtasks.'),
  '+': 'reject',
}).describe('Details about an issue type.')

export type IssueTypeDetails = typeof IssueTypeDetailsSchema.infer

export const WorkflowSchemeSchema = type({
  'defaultWorkflow?': type('string').describe(
    'The name of the default workflow for the workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira. If `defaultWorkflow` is not specified when creating a workflow scheme, it is set to *Jira Workflow (jira)*.',
  ),
  'description?': type('string').describe('The description of the workflow scheme.'),
  'draft?': type('boolean').describe('Whether the workflow scheme is a draft or not.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the workflow scheme.'),
  'issueTypeMappings?': type({ '[string]': 'string' }).describe(
    'The issue type to workflow mappings, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
  ),
  'issueTypes?': type({ '[string]': IssueTypeDetailsSchema }).describe(
    'The issue types available in Jira.',
  ),
  'lastModified?': type('string').describe(
    'The date-time that the draft workflow scheme was last modified. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.',
  ),
  'lastModifiedUser?': UserSchema.describe(
    'The user that last modified the draft workflow scheme. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.',
  ),
  'name?': type('string').describe(
    'The name of the workflow scheme. The name must be unique. The maximum length is 255 characters. Required when creating a workflow scheme.',
  ),
  'originalDefaultWorkflow?': type('string').describe(
    'For draft workflow schemes, this property is the name of the default workflow for the original workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira.',
  ),
  'originalIssueTypeMappings?': type({ '[string]': 'string' }).describe(
    'For draft workflow schemes, this property is the issue type to workflow mappings for the original workflow scheme, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
  ),
  'self?': 'string.url',
  'updateDraftIfNeeded?': type('boolean').describe(
    'Whether to create or update a draft workflow scheme when updating an active workflow scheme. An active workflow scheme is a workflow scheme that is used by at least one project. The following examples show how this property works:\n\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `true`: If a draft workflow scheme exists, it is updated. Otherwise, a draft workflow scheme is created.\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `false`: An error is returned, as active workflow schemes cannot be updated.\n *  Update an inactive workflow scheme with `updateDraftIfNeeded` set to `true`: The workflow scheme is updated, as inactive workflow schemes do not require drafts to update.\n\nDefaults to `false`.',
  ),
  '+': 'reject',
}).describe('Details about a workflow scheme.')

export type WorkflowScheme = typeof WorkflowSchemeSchema.infer

export const WorkflowSchemeAssociationsSchema = type({
  projectIds: type('string[]').describe('The list of projects that use the workflow scheme.'),
  workflowScheme: WorkflowSchemeSchema.describe('The workflow scheme.'),
  '+': 'reject',
}).describe('A workflow scheme along with a list of projects that use it.')

export type WorkflowSchemeAssociations = typeof WorkflowSchemeAssociationsSchema.infer

export const ContainerOfWorkflowSchemeAssociationsSchema = type({
  values: type(WorkflowSchemeAssociationsSchema)
    .array()
    .describe('A list of workflow schemes together with projects they are associated with.'),
  '+': 'reject',
}).describe(
  'A container for a list of workflow schemes together with the projects they are associated with.',
)

export type ContainerOfWorkflowSchemeAssociations =
  typeof ContainerOfWorkflowSchemeAssociationsSchema.infer

export const ContextSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the context.'),
  'name?': type('string').describe('The name of the context.'),
  'scope?': ScopeSchema.describe('The scope of the context.'),
  '+': 'reject',
}).describe('A context.')

export type Context = typeof ContextSchema.infer

export const ContextForProjectAndIssueTypeSchema = type({
  contextId: type('string').describe('The ID of the custom field context.'),
  issueTypeId: type('string').describe('The ID of the issue type.'),
  projectId: type('string').describe('The ID of the project.'),
  '+': 'reject',
}).describe('The project and issue type mapping with a matching custom field context.')

export type ContextForProjectAndIssueType = typeof ContextForProjectAndIssueTypeSchema.infer

export const ContextualConfigurationSchema = type({
  'configuration?': type('unknown').describe('The field configuration.'),
  fieldContextId: type('string').describe(
    'The ID of the field context the configuration is associated with.',
  ),
  id: type('string').describe('The ID of the configuration.'),
  'schema?': type('unknown').describe('The field value schema.'),
  '+': 'reject',
}).describe('Details of the contextual configuration for a custom field.')

export type ContextualConfiguration = typeof ContextualConfigurationSchema.infer

export const JQLQueryWithUnknownUsersSchema = type({
  'convertedQuery?': type('string').describe(
    "The converted query, with accountIDs instead of user identifiers, or 'unknown' for users that could not be found",
  ),
  'originalQuery?': type('string').describe('The original query, for reference'),
  '+': 'reject',
}).describe('JQL queries that contained users that could not be found')

export type JQLQueryWithUnknownUsers = typeof JQLQueryWithUnknownUsersSchema.infer

export const ConvertedJQLQueriesSchema = type({
  'queriesWithUnknownUsers?': type(JQLQueryWithUnknownUsersSchema)
    .array()
    .describe(
      'List of queries containing user information that could not be mapped to an existing user',
    ),
  'queryStrings?': type('string[]').describe(
    'The list of converted query strings with account IDs in place of user identifiers.',
  ),
  '+': 'reject',
}).describe('The converted JQL queries.')

export type ConvertedJQLQueries = typeof ConvertedJQLQueriesSchema.infer

export const CreateCustomFieldContextSchema = type({
  'description?': type('string').describe('The description of the context.'),
  'id?': type('string').describe('The ID of the context.'),
  'issueTypeIds?': type('string[]').describe(
    'The list of issue types IDs for the context. If the list is empty, the context refers to all issue types.',
  ),
  name: type('string').describe('The name of the context.'),
  'projectIds?': type('string[]').describe(
    'The list of project IDs associated with the context. If the list is empty, the context is global.',
  ),
  '+': 'reject',
}).describe('The details of a created custom field context.')

export type CreateCustomFieldContext = typeof CreateCustomFieldContextSchema.infer

export const CreateNotificationSchemeDetailsSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('The description of the notification scheme.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The name of the notification scheme. Must be unique (case-insensitive).'),
  'notificationSchemeEvents?': type(NotificationSchemeEventDetailsSchema)
    .array()
    .describe('The list of notifications which should be added to the notification scheme.'),
  '+': 'delete',
}).describe('Details of an notification scheme.')

export type CreateNotificationSchemeDetails = typeof CreateNotificationSchemeDetailsSchema.infer

export const CreatePriorityDetailsSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The description of the priority.'),
  'iconUrl?': type(
    "'/images/icons/priorities/blocker.png' | '/images/icons/priorities/critical.png' | '/images/icons/priorities/high.png' | '/images/icons/priorities/highest.png' | '/images/icons/priorities/low.png' | '/images/icons/priorities/lowest.png' | '/images/icons/priorities/major.png' | '/images/icons/priorities/medium.png' | '/images/icons/priorities/minor.png' | '/images/icons/priorities/trivial.png'",
  ).describe(
    'The URL of an icon for the priority. Accepted protocols are HTTP and HTTPS. Built in icons can also be used.',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('The name of the priority. Must be unique.'),
  statusColor: type('string').describe(
    'The status color of the priority in 3-digit or 6-digit hexadecimal format.',
  ),
  '+': 'delete',
}).describe('Details of an issue priority.')

export type CreatePriorityDetails = typeof CreatePriorityDetailsSchema.infer

export const CreateProjectDetailsSchema = type({
  'assigneeType?': type("'PROJECT_LEAD' | 'UNASSIGNED'").describe(
    'The default assignee when creating issues for this project.',
  ),
  'avatarId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("An integer value for the project's avatar."),
  'categoryId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "The ID of the project's category. A complete list of category IDs is found using the [Get all project categories](#api-rest-api-3-projectCategory-get) operation.",
    ),
  'description?': type('string').describe('A brief description of the project.'),
  'fieldConfigurationScheme?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the field configuration scheme for the project. Use the [Get all field configuration schemes](#api-rest-api-3-fieldconfigurationscheme-get) operation to get a list of field configuration scheme IDs. If you specify the field configuration scheme you cannot specify the project template key.',
    ),
  'issueSecurityScheme?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the issue security scheme for the project, which enables you to control who can and cannot view issues. Use the [Get issue security schemes](#api-rest-api-3-issuesecurityschemes-get) resource to get all issue security scheme IDs.',
    ),
  'issueTypeScheme?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the issue type scheme for the project. Use the [Get all issue type schemes](#api-rest-api-3-issuetypescheme-get) operation to get a list of issue type scheme IDs. If you specify the issue type scheme you cannot specify the project template key.',
    ),
  'issueTypeScreenScheme?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the issue type screen scheme for the project. Use the [Get all issue type screen schemes](#api-rest-api-3-issuetypescreenscheme-get) operation to get a list of issue type screen scheme IDs. If you specify the issue type screen scheme you cannot specify the project template key.',
    ),
  key: type('string').describe(
    'Project keys must be unique and start with an uppercase letter followed by one or more uppercase alphanumeric characters. The maximum length is 10 characters.',
  ),
  'lead?': type('string').describe(
    'This parameter is deprecated because of privacy changes. Use `leadAccountId` instead. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. The user name of the project lead. Either `lead` or `leadAccountId` must be set when creating a project. Cannot be provided with `leadAccountId`.',
  ),
  'leadAccountId?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The account ID of the project lead. Either `lead` or `leadAccountId` must be set when creating a project. Cannot be provided with `lead`.',
    ),
  name: type('string').describe('The name of the project.'),
  'notificationScheme?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the notification scheme for the project. Use the [Get notification schemes](#api-rest-api-3-notificationscheme-get) resource to get a list of notification scheme IDs.',
    ),
  'permissionScheme?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the permission scheme for the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to see a list of all permission scheme IDs.',
    ),
  'projectTemplateKey?': type
    .enumerated(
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
    )
    .describe(
      'A predefined configuration for a project. The type of the `projectTemplateKey` must match with the type of the `projectTypeKey`.',
    ),
  'projectTypeKey?': type("'software' | 'service_desk' | 'business'").describe(
    "The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes), which defines the application-specific feature set. If you don't specify the project template you have to specify the project type.",
  ),
  'url?': type('string').describe(
    'A link to information about this project, such as project documentation',
  ),
  'workflowScheme?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the workflow scheme for the project. Use the [Get all workflow schemes](#api-rest-api-3-workflowscheme-get) operation to get a list of workflow scheme IDs. If you specify the workflow scheme you cannot specify the project template key.',
    ),
  '+': 'reject',
}).describe('Details about the project.')

export type CreateProjectDetails = typeof CreateProjectDetailsSchema.infer

export const CreateResolutionDetailsSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The description of the resolution.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('The name of the resolution. Must be unique (case-insensitive).'),
  '+': 'delete',
}).describe('Details of an issue resolution.')

export type CreateResolutionDetails = typeof CreateResolutionDetailsSchema.infer

export const UiModificationContextDetailsSchema = type({
  'id?': type('string').describe('The ID of the UI modification context.'),
  'isAvailable?': type('boolean').describe(
    'Whether a context is available. For example, when a project is deleted the context becomes unavailable.',
  ),
  issueTypeId: type('string').describe('The issue type ID of the context.'),
  projectId: type('string').describe('The project ID of the context.'),
  viewType: type('string').describe(
    'The view type of the context. Only `GIC` (Global Issue Create) is supported.',
  ),
  '+': 'reject',
}).describe(
  "The details of a UI modification's context, which define where to activate the UI modification.",
)

export type UiModificationContextDetails = typeof UiModificationContextDetailsSchema.infer

export const CreateUiModificationDetailsSchema = type({
  'contexts?': type(UiModificationContextDetailsSchema)
    .array()
    .describe('List of contexts of the UI modification. The maximum number of contexts is 1000.'),
  'data?': type('string').describe(
    'The data of the UI modification. The maximum size of the data is 50000 characters.',
  ),
  'description?': type('string').describe(
    'The description of the UI modification. The maximum length is 255 characters.',
  ),
  name: type('string').describe(
    'The name of the UI modification. The maximum length is 255 characters.',
  ),
  '+': 'reject',
}).describe('The details of a UI modification.')

export type CreateUiModificationDetails = typeof CreateUiModificationDetailsSchema.infer

export const CreateUpdateRoleRequestBeanSchema = type({
  'description?': type('string').describe(
    'A description of the project role. Required when fully updating a project role. Optional when creating or partially updating a project role.',
  ),
  'name?': type('string').describe(
    'The name of the project role. Must be unique. Cannot begin or end with whitespace. The maximum length is 255 characters. Required when creating a project role. Optional when partially updating a project role.',
  ),
  '+': 'reject',
})

export type CreateUpdateRoleRequestBean = typeof CreateUpdateRoleRequestBeanSchema.infer

export const CreateWorkflowConditionSchema = scope({
  CreateWorkflowConditionSchema: [
    {
      'conditions?': ['CreateWorkflowConditionSchema[]', '@', 'The list of workflow conditions.'],
      'configuration?': [
        { '[string]': ['unknown', '@', 'EXPERIMENTAL. The configuration of the transition rule.'] },
        '@',
        'EXPERIMENTAL. The configuration of the transition rule.',
      ],
      'operator?': ["'AND' | 'OR'", '@', 'The compound condition operator.'],
      'type?': ['string', '@', 'The type of the transition rule.'],
      '+': 'reject',
    },
    '@',
    'A workflow transition condition.',
  ],
}).export().CreateWorkflowConditionSchema

export type CreateWorkflowCondition = typeof CreateWorkflowConditionSchema.infer

export const CreateWorkflowStatusDetailsSchema = type({
  id: type('string').describe('The ID of the status.'),
  'properties?': type({ '[string]': 'string' }).describe('The properties of the status.'),
  '+': 'reject',
}).describe('The details of a transition status.')

export type CreateWorkflowStatusDetails = typeof CreateWorkflowStatusDetailsSchema.infer

export const CreateWorkflowTransitionRuleSchema = type({
  'configuration?': type({
    '[string]': type('unknown').describe('EXPERIMENTAL. The configuration of the transition rule.'),
  }).describe('EXPERIMENTAL. The configuration of the transition rule.'),
  type: type('string').describe('The type of the transition rule.'),
  '+': 'reject',
}).describe('A workflow transition rule.')

export type CreateWorkflowTransitionRule = typeof CreateWorkflowTransitionRuleSchema.infer

export const CreateWorkflowTransitionRulesDetailsSchema = type({
  'conditions?': CreateWorkflowConditionSchema.describe('The workflow conditions.'),
  'postFunctions?': type(CreateWorkflowTransitionRuleSchema)
    .array()
    .describe(
      'The workflow post functions.\n\n**Note:** The default post functions are always added to the *initial* transition, as in:\n\n    "postFunctions": [\n        {\n            "type": "IssueCreateFunction"\n        },\n        {\n            "type": "IssueReindexFunction"\n        },\n        {\n            "type": "FireIssueEventFunction",\n            "configuration": {\n                "event": {\n                    "id": "1",\n                    "name": "issue_created"\n                }\n            }\n        }\n    ]\n\n**Note:** The default post functions are always added to the *global* and *directed* transitions, as in:\n\n    "postFunctions": [\n        {\n            "type": "UpdateIssueStatusFunction"\n        },\n        {\n            "type": "CreateCommentFunction"\n        },\n        {\n            "type": "GenerateChangeHistoryFunction"\n        },\n        {\n            "type": "IssueReindexFunction"\n        },\n        {\n            "type": "FireIssueEventFunction",\n            "configuration": {\n                "event": {\n                    "id": "13",\n                    "name": "issue_generic"\n                }\n            }\n        }\n    ]',
    ),
  'validators?': type(CreateWorkflowTransitionRuleSchema)
    .array()
    .describe(
      'The workflow validators.\n\n**Note:** The default permission validator is always added to the *initial* transition, as in:\n\n    "validators": [\n        {\n            "type": "PermissionValidator",\n            "configuration": {\n                "permissionKey": "CREATE_ISSUES"\n            }\n        }\n    ]',
    ),
  '+': 'reject',
}).describe('The details of a workflow transition rules.')

export type CreateWorkflowTransitionRulesDetails =
  typeof CreateWorkflowTransitionRulesDetailsSchema.infer

export const CreateWorkflowTransitionScreenDetailsSchema = type({
  id: type('string').describe('The ID of the screen.'),
  '+': 'reject',
}).describe('The details of a transition screen.')

export type CreateWorkflowTransitionScreenDetails =
  typeof CreateWorkflowTransitionScreenDetailsSchema.infer

export const CreateWorkflowTransitionDetailsSchema = type({
  'description?': type('string').describe(
    'The description of the transition. The maximum length is 1000 characters.',
  ),
  'from?': type('string[]').describe('The statuses the transition can start from.'),
  name: type('string').describe('The name of the transition. The maximum length is 60 characters.'),
  'properties?': type({ '[string]': 'string' }).describe('The properties of the transition.'),
  'rules?': CreateWorkflowTransitionRulesDetailsSchema.describe('The rules of the transition.'),
  'screen?': CreateWorkflowTransitionScreenDetailsSchema.describe('The screen of the transition.'),
  to: type('string').describe('The status the transition goes to.'),
  type: type("'global' | 'initial' | 'directed'").describe('The type of the transition.'),
  '+': 'reject',
}).describe('The details of a workflow transition.')

export type CreateWorkflowTransitionDetails = typeof CreateWorkflowTransitionDetailsSchema.infer

export const CreateWorkflowDetailsSchema = type({
  'description?': type('string').describe(
    'The description of the workflow. The maximum length is 1000 characters.',
  ),
  name: type('string').describe(
    'The name of the workflow. The name must be unique. The maximum length is 255 characters. Characters can be separated by a whitespace but the name cannot start or end with a whitespace.',
  ),
  statuses: type(CreateWorkflowStatusDetailsSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'The statuses of the workflow. Any status that does not include a transition is added to the workflow without a transition.',
    ),
  transitions: type(CreateWorkflowTransitionDetailsSchema)
    .array()
    .describe(
      "The transitions of the workflow. For the request to be valid, these transitions must:\n\n *  include one *initial* transition.\n *  not use the same name for a *global* and *directed* transition.\n *  have a unique name for each *global* transition.\n *  have a unique 'to' status for each *global* transition.\n *  have unique names for each transition from a status.\n *  not have a 'from' status on *initial* and *global* transitions.\n *  have a 'from' status on *directed* transitions.\n\nAll the transition statuses must be included in `statuses`.",
    ),
  '+': 'reject',
}).describe('The details of a workflow.')

export type CreateWorkflowDetails = typeof CreateWorkflowDetailsSchema.infer

export const WarningCollectionSchema = type({ 'warnings?': 'string[]', '+': 'reject' })

export type WarningCollection = typeof WarningCollectionSchema.infer

export const NestedResponseSchema = type({
  'errorCollection?': ErrorCollectionSchema,
  'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'warningCollection?': WarningCollectionSchema,
  '+': 'reject',
})

export type NestedResponse = typeof NestedResponseSchema.infer

export const CreatedIssueSchema = type({
  'id?': type('string').describe('The ID of the created issue or subtask.'),
  'key?': type('string').describe('The key of the created issue or subtask.'),
  'self?': type('string').describe('The URL of the created issue or subtask.'),
  'transition?': NestedResponseSchema.describe(
    'The response code and messages related to any requested transition.',
  ),
  'watchers?': NestedResponseSchema.describe(
    'The response code and messages related to any requested watchers.',
  ),
  '+': 'reject',
}).describe('Details about a created issue or subtask.')

export type CreatedIssue = typeof CreatedIssueSchema.infer

export const CreatedIssuesSchema = type({
  'errors?': type(BulkOperationErrorResultSchema)
    .array()
    .describe('Error details for failed issue creation requests.'),
  'issues?': type(CreatedIssueSchema).array().describe('Details of the issues created.'),
  '+': 'reject',
}).describe('Details about the issues created and the errors for requests that failed.')

export type CreatedIssues = typeof CreatedIssuesSchema.infer

export const UserContextVariableSchema = type({
  accountId: type('string').describe('The account ID of the user.'),
  type: type('string').describe('Type of custom context variable.'),
}).describe(
  'A [user](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#user) specified as an Atlassian account ID.',
)

export type UserContextVariable = typeof UserContextVariableSchema.infer

export const IssueContextVariableSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The issue ID.'),
  'key?': type('string').describe('The issue key.'),
  type: type('string').describe('Type of custom context variable.'),
}).describe(
  'An [issue](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue) specified by ID or key. All the fields of the issue object are available in the Jira expression.',
)

export type IssueContextVariable = typeof IssueContextVariableSchema.infer

export const JsonContextVariableSchema = type({
  type: type('string').describe('Type of custom context variable.'),
  'value?': type({}).describe('A JSON object containing custom content.'),
}).describe('A JSON object with custom content.')

export type JsonContextVariable = typeof JsonContextVariableSchema.infer

export const CustomContextVariableSchema = type(
  type(type(UserContextVariableSchema).and({ type: "'user'" })).or(
    type(IssueContextVariableSchema).and({ type: "'issue'" }),
  ),
).or(type(JsonContextVariableSchema).and({ type: "'json'" }))

export type CustomContextVariable = typeof CustomContextVariableSchema.infer

export const CustomFieldConfigurationsSchema = type({
  configurations: type(type(ContextualConfigurationSchema).array())
    .and(type('1 <= unknown[] <= 1000'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The list of custom field configuration details.'),
  '+': 'reject',
}).describe('Details of configurations for a custom field.')

export type CustomFieldConfigurations = typeof CustomFieldConfigurationsSchema.infer

export const CustomFieldContextSchema = type({
  description: type('string').describe('The description of the context.'),
  id: type('string').describe('The ID of the context.'),
  isAnyIssueType: type('boolean').describe('Whether the context apply to all issue types.'),
  isGlobalContext: type('boolean').describe('Whether the context is global.'),
  name: type('string').describe('The name of the context.'),
  '+': 'reject',
}).describe('The details of a custom field context.')

export type CustomFieldContext = typeof CustomFieldContextSchema.infer

export const CustomFieldContextDefaultValueCascadingOptionSchema = type({
  'cascadingOptionId?': type('string').describe('The ID of the default cascading option.'),
  contextId: type('string').describe('The ID of the context.'),
  optionId: type('string').describe('The ID of the default option.'),
  type: 'string',
}).describe('The default value for a cascading select custom field.')

export type CustomFieldContextDefaultValueCascadingOption =
  typeof CustomFieldContextDefaultValueCascadingOptionSchema.infer

export const CustomFieldContextDefaultValueMultipleOptionSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  optionIds: type(type('string').describe('The list of IDs of the default options.'))
    .array()
    .describe('The list of IDs of the default options.'),
  type: 'string',
}).describe('The default value for a multi-select custom field.')

export type CustomFieldContextDefaultValueMultipleOption =
  typeof CustomFieldContextDefaultValueMultipleOptionSchema.infer

export const CustomFieldContextDefaultValueSingleOptionSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  optionId: type('string').describe('The ID of the default option.'),
  type: 'string',
}).describe('The default value for a single select custom field.')

export type CustomFieldContextDefaultValueSingleOption =
  typeof CustomFieldContextDefaultValueSingleOptionSchema.infer

export const UserFilterSchema = type({
  enabled: type('boolean').describe('Whether the filter is enabled.'),
  'groups?': type(
    type('string').describe(
      'User groups autocomplete suggestion users must belong to. If not provided, the default values are used. A maximum of 10 groups can be provided.',
    ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'User groups autocomplete suggestion users must belong to. If not provided, the default values are used. A maximum of 10 groups can be provided.',
    ),
  'roleIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'Roles that autocomplete suggestion users must belong to. If not provided, the default values are used. A maximum of 10 roles can be provided.',
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Roles that autocomplete suggestion users must belong to. If not provided, the default values are used. A maximum of 10 roles can be provided.',
    ),
}).describe('Filter for a User Picker (single) custom field.')

export type UserFilter = typeof UserFilterSchema.infer

export const CustomFieldContextSingleUserPickerDefaultsSchema = type({
  accountId: type('string').describe('The ID of the default user.'),
  contextId: type('string').describe('The ID of the context.'),
  type: 'string',
  userFilter: UserFilterSchema,
}).describe('Defaults for a User Picker (single) custom field.')

export type CustomFieldContextSingleUserPickerDefaults =
  typeof CustomFieldContextSingleUserPickerDefaultsSchema.infer

export const CustomFieldContextDefaultValueMultiUserPickerSchema = type({
  accountIds: type(type('string').describe('The IDs of the default users.'))
    .array()
    .describe('The IDs of the default users.'),
  contextId: type('string').describe('The ID of the context.'),
  type: 'string',
}).describe('The default value for a User Picker (multiple) custom field.')

export type CustomFieldContextDefaultValueMultiUserPicker =
  typeof CustomFieldContextDefaultValueMultiUserPickerSchema.infer

export const CustomFieldContextDefaultValueSingleGroupPickerSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  groupId: type('string').describe('The ID of the the default group.'),
  type: 'string',
}).describe('The default value for a group picker custom field.')

export type CustomFieldContextDefaultValueSingleGroupPicker =
  typeof CustomFieldContextDefaultValueSingleGroupPickerSchema.infer

export const CustomFieldContextDefaultValueMultipleGroupPickerSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  groupIds: type(type('string').describe('The IDs of the default groups.'))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The IDs of the default groups.'),
  type: 'string',
}).describe('The default value for a multiple group picker custom field.')

export type CustomFieldContextDefaultValueMultipleGroupPicker =
  typeof CustomFieldContextDefaultValueMultipleGroupPickerSchema.infer

export const CustomFieldContextDefaultValueDateSchema = type({
  'date?': type('string').describe(
    'The default date in ISO format. Ignored if `useCurrent` is true.',
  ),
  type: 'string',
  'useCurrent?': type('boolean').describe('Whether to use the current date.'),
}).describe('The default value for a Date custom field.')

export type CustomFieldContextDefaultValueDate =
  typeof CustomFieldContextDefaultValueDateSchema.infer

export const CustomFieldContextDefaultValueDateTimeSchema = type({
  'dateTime?': type('string').describe(
    'The default date-time in ISO format. Ignored if `useCurrent` is true.',
  ),
  type: 'string',
  'useCurrent?': type('boolean').describe('Whether to use the current date.'),
}).describe('The default value for a date time custom field.')

export type CustomFieldContextDefaultValueDateTime =
  typeof CustomFieldContextDefaultValueDateTimeSchema.infer

export const CustomFieldContextDefaultValueURLSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  type: 'string',
  url: type('string').describe('The default URL.'),
}).describe('The default value for a URL custom field.')

export type CustomFieldContextDefaultValueURL = typeof CustomFieldContextDefaultValueURLSchema.infer

export const CustomFieldContextDefaultValueProjectSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  projectId: type('string').describe('The ID of the default project.'),
  type: 'string',
}).describe('The default value for a project custom field.')

export type CustomFieldContextDefaultValueProject =
  typeof CustomFieldContextDefaultValueProjectSchema.infer

export const CustomFieldContextDefaultValueFloatSchema = type({
  number: type('number').describe('The default floating-point number.'),
  type: 'string',
}).describe('Default value for a float (number) custom field.')

export type CustomFieldContextDefaultValueFloat =
  typeof CustomFieldContextDefaultValueFloatSchema.infer

export const CustomFieldContextDefaultValueLabelsSchema = type({
  labels: type(type('string').describe('The default labels value.'))
    .array()
    .describe('The default labels value.'),
  type: 'string',
}).describe('Default value for a labels custom field.')

export type CustomFieldContextDefaultValueLabels =
  typeof CustomFieldContextDefaultValueLabelsSchema.infer

export const CustomFieldContextDefaultValueTextFieldSchema = type({
  'text?': type('string').describe('The default text. The maximum length is 254 characters.'),
  type: 'string',
}).describe('The default text for a text custom field.')

export type CustomFieldContextDefaultValueTextField =
  typeof CustomFieldContextDefaultValueTextFieldSchema.infer

export const CustomFieldContextDefaultValueTextAreaSchema = type({
  'text?': type('string').describe('The default text. The maximum length is 32767 characters.'),
  type: 'string',
}).describe('The default text for a text area custom field.')

export type CustomFieldContextDefaultValueTextArea =
  typeof CustomFieldContextDefaultValueTextAreaSchema.infer

export const CustomFieldContextDefaultValueReadOnlySchema = type({
  'text?': type('string').describe('The default text. The maximum length is 255 characters.'),
  type: 'string',
}).describe('The default text for a read only custom field.')

export type CustomFieldContextDefaultValueReadOnly =
  typeof CustomFieldContextDefaultValueReadOnlySchema.infer

export const CustomFieldContextDefaultValueSingleVersionPickerSchema = type({
  type: 'string',
  versionId: type('string').describe('The ID of the default version.'),
  'versionOrder?': type('string').describe(
    'The order the pickable versions are displayed in. If not provided, the released-first order is used. Available version orders are `"releasedFirst"` and `"unreleasedFirst"`.',
  ),
}).describe('The default value for a version picker custom field.')

export type CustomFieldContextDefaultValueSingleVersionPicker =
  typeof CustomFieldContextDefaultValueSingleVersionPickerSchema.infer

export const CustomFieldContextDefaultValueMultipleVersionPickerSchema = type({
  type: 'string',
  versionIds: type(type('string').describe('The IDs of the default versions.'))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The IDs of the default versions.'),
  'versionOrder?': type('string').describe(
    'The order the pickable versions are displayed in. If not provided, the released-first order is used. Available version orders are `"releasedFirst"` and `"unreleasedFirst"`.',
  ),
}).describe('The default value for a multiple version picker custom field.')

export type CustomFieldContextDefaultValueMultipleVersionPicker =
  typeof CustomFieldContextDefaultValueMultipleVersionPickerSchema.infer

export const CustomFieldContextDefaultValueForgeStringFieldSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  'text?': type('string').describe('The default text. The maximum length is 254 characters.'),
  type: 'string',
}).describe('The default text for a Forge string custom field.')

export type CustomFieldContextDefaultValueForgeStringField =
  typeof CustomFieldContextDefaultValueForgeStringFieldSchema.infer

export const CustomFieldContextDefaultValueForgeMultiStringFieldSchema = type({
  type: 'string',
  'values?': type(
    type('string').describe(
      'List of string values. The maximum length for a value is 254 characters.',
    ),
  )
    .array()
    .describe('List of string values. The maximum length for a value is 254 characters.'),
}).describe('The default text for a Forge collection of strings custom field.')

export type CustomFieldContextDefaultValueForgeMultiStringField =
  typeof CustomFieldContextDefaultValueForgeMultiStringFieldSchema.infer

export const CustomFieldContextDefaultValueForgeObjectFieldSchema = type({
  'object?': type({}).describe('The default JSON object.'),
  type: 'string',
}).describe('The default value for a Forge object custom field.')

export type CustomFieldContextDefaultValueForgeObjectField =
  typeof CustomFieldContextDefaultValueForgeObjectFieldSchema.infer

export const CustomFieldContextDefaultValueForgeDateTimeFieldSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  'dateTime?': type('string').describe(
    'The default date-time in ISO format. Ignored if `useCurrent` is true.',
  ),
  type: 'string',
  'useCurrent?': type('boolean').describe('Whether to use the current date.'),
}).describe('The default value for a Forge date time custom field.')

export type CustomFieldContextDefaultValueForgeDateTimeField =
  typeof CustomFieldContextDefaultValueForgeDateTimeFieldSchema.infer

export const CustomFieldContextDefaultValueForgeGroupFieldSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  groupId: type('string').describe('The ID of the the default group.'),
  type: 'string',
}).describe('The default value for a Forge group custom field.')

export type CustomFieldContextDefaultValueForgeGroupField =
  typeof CustomFieldContextDefaultValueForgeGroupFieldSchema.infer

export const CustomFieldContextDefaultValueForgeMultiGroupFieldSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  groupIds: type(type('string').describe('The IDs of the default groups.'))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The IDs of the default groups.'),
  type: 'string',
}).describe('The default value for a Forge collection of groups custom field.')

export type CustomFieldContextDefaultValueForgeMultiGroupField =
  typeof CustomFieldContextDefaultValueForgeMultiGroupFieldSchema.infer

export const CustomFieldContextDefaultValueForgeNumberFieldSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  number: type('number').describe('The default floating-point number.'),
  type: 'string',
}).describe('Default value for a Forge number custom field.')

export type CustomFieldContextDefaultValueForgeNumberField =
  typeof CustomFieldContextDefaultValueForgeNumberFieldSchema.infer

export const CustomFieldContextDefaultValueForgeUserFieldSchema = type({
  accountId: type('string').describe('The ID of the default user.'),
  contextId: type('string').describe('The ID of the context.'),
  type: 'string',
  userFilter: UserFilterSchema,
}).describe('Defaults for a Forge user custom field.')

export type CustomFieldContextDefaultValueForgeUserField =
  typeof CustomFieldContextDefaultValueForgeUserFieldSchema.infer

export const CustomFieldContextDefaultValueForgeMultiUserFieldSchema = type({
  accountIds: type(type('string').describe('The IDs of the default users.'))
    .array()
    .describe('The IDs of the default users.'),
  contextId: type('string').describe('The ID of the context.'),
  type: 'string',
}).describe('Defaults for a Forge collection of users custom field.')

export type CustomFieldContextDefaultValueForgeMultiUserField =
  typeof CustomFieldContextDefaultValueForgeMultiUserFieldSchema.infer

export const CustomFieldContextDefaultValueSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      CustomFieldContextDefaultValueCascadingOptionSchema,
                                                    ).and({ type: "'option.cascading'" }),
                                                  ).or(
                                                    type(
                                                      CustomFieldContextDefaultValueMultipleOptionSchema,
                                                    ).and({ type: "'option.multiple'" }),
                                                  ),
                                                ).or(
                                                  type(
                                                    CustomFieldContextDefaultValueSingleOptionSchema,
                                                  ).and({ type: "'option.single'" }),
                                                ),
                                              ).or(
                                                type(
                                                  CustomFieldContextSingleUserPickerDefaultsSchema,
                                                ).and({ type: "'single.user.select'" }),
                                              ),
                                            ).or(
                                              type(
                                                CustomFieldContextDefaultValueMultiUserPickerSchema,
                                              ).and({ type: "'multi.user.select'" }),
                                            ),
                                          ).or(
                                            type(
                                              CustomFieldContextDefaultValueSingleGroupPickerSchema,
                                            ).and({ type: "'grouppicker.single'" }),
                                          ),
                                        ).or(
                                          type(
                                            CustomFieldContextDefaultValueMultipleGroupPickerSchema,
                                          ).and({ type: "'grouppicker.multiple'" }),
                                        ),
                                      ).or(
                                        type(CustomFieldContextDefaultValueDateSchema).and({
                                          type: "'datepicker'",
                                        }),
                                      ),
                                    ).or(
                                      type(CustomFieldContextDefaultValueDateTimeSchema).and({
                                        type: "'datetimepicker'",
                                      }),
                                    ),
                                  ).or(
                                    type(CustomFieldContextDefaultValueURLSchema).and({
                                      type: "'url'",
                                    }),
                                  ),
                                ).or(
                                  type(CustomFieldContextDefaultValueProjectSchema).and({
                                    type: "'project'",
                                  }),
                                ),
                              ).or(
                                type(CustomFieldContextDefaultValueFloatSchema).and({
                                  type: "'float'",
                                }),
                              ),
                            ).or(
                              type(CustomFieldContextDefaultValueLabelsSchema).and({
                                type: "'labels'",
                              }),
                            ),
                          ).or(
                            type(CustomFieldContextDefaultValueTextFieldSchema).and({
                              type: "'textfield'",
                            }),
                          ),
                        ).or(
                          type(CustomFieldContextDefaultValueTextAreaSchema).and({
                            type: "'textarea'",
                          }),
                        ),
                      ).or(
                        type(CustomFieldContextDefaultValueReadOnlySchema).and({
                          type: "'readonly'",
                        }),
                      ),
                    ).or(
                      type(CustomFieldContextDefaultValueSingleVersionPickerSchema).and({
                        type: "'version.single'",
                      }),
                    ),
                  ).or(
                    type(CustomFieldContextDefaultValueMultipleVersionPickerSchema).and({
                      type: "'version.multiple'",
                    }),
                  ),
                ).or(
                  type(CustomFieldContextDefaultValueForgeStringFieldSchema).and({
                    type: "'forge.string'",
                  }),
                ),
              ).or(
                type(CustomFieldContextDefaultValueForgeMultiStringFieldSchema).and({
                  type: "'forge.string.list'",
                }),
              ),
            ).or(
              type(CustomFieldContextDefaultValueForgeObjectFieldSchema).and({
                type: "'forge.object'",
              }),
            ),
          ).or(
            type(CustomFieldContextDefaultValueForgeDateTimeFieldSchema).and({
              type: "'forge.datetime'",
            }),
          ),
        ).or(
          type(CustomFieldContextDefaultValueForgeGroupFieldSchema).and({ type: "'forge.group'" }),
        ),
      ).or(
        type(CustomFieldContextDefaultValueForgeMultiGroupFieldSchema).and({
          type: "'forge.group.list'",
        }),
      ),
    ).or(
      type(CustomFieldContextDefaultValueForgeNumberFieldSchema).and({ type: "'forge.number'" }),
    ),
  ).or(type(CustomFieldContextDefaultValueForgeUserFieldSchema).and({ type: "'forge.user'" })),
).or(
  type(CustomFieldContextDefaultValueForgeMultiUserFieldSchema).and({ type: "'forge.user.list'" }),
)

export type CustomFieldContextDefaultValue = typeof CustomFieldContextDefaultValueSchema.infer

export const CustomFieldContextDefaultValueUpdateSchema = type({
  'defaultValues?': type(CustomFieldContextDefaultValueSchema).array(),
  '+': 'reject',
}).describe('Default values to update.')

export type CustomFieldContextDefaultValueUpdate =
  typeof CustomFieldContextDefaultValueUpdateSchema.infer

export const CustomFieldContextOptionSchema = type({
  disabled: type('boolean').describe('Whether the option is disabled.'),
  id: type('string').describe('The ID of the custom field option.'),
  'optionId?': type('string').describe(
    'For cascading options, the ID of the custom field option containing the cascading option.',
  ),
  value: type('string').describe('The value of the custom field option.'),
  '+': 'reject',
}).describe('Details of the custom field options for a context.')

export type CustomFieldContextOption = typeof CustomFieldContextOptionSchema.infer

export const CustomFieldContextProjectMappingSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  'isGlobalContext?': type('boolean').describe('Whether context is global.'),
  'projectId?': type('string').describe('The ID of the project.'),
  '+': 'reject',
}).describe('Details of a context to project association.')

export type CustomFieldContextProjectMapping = typeof CustomFieldContextProjectMappingSchema.infer

export const CustomFieldContextUpdateDetailsSchema = type({
  'description?': type('string').describe(
    'The description of the custom field context. The maximum length is 255 characters.',
  ),
  'name?': type('string').describe(
    'The name of the custom field context. The name must be unique. The maximum length is 255 characters.',
  ),
  '+': 'reject',
}).describe('Details of a custom field context.')

export type CustomFieldContextUpdateDetails = typeof CustomFieldContextUpdateDetailsSchema.infer

export const CustomFieldCreatedContextOptionsListSchema = type({
  'options?': type(CustomFieldContextOptionSchema)
    .array()
    .describe('The created custom field options.'),
  '+': 'reject',
}).describe('A list of custom field options for a context.')

export type CustomFieldCreatedContextOptionsList =
  typeof CustomFieldCreatedContextOptionsListSchema.infer

export const CustomFieldDefinitionJsonBeanSchema = type({
  'description?': type('string').describe(
    'The description of the custom field, which is displayed in Jira.',
  ),
  name: type('string').describe(
    'The name of the custom field, which is displayed in Jira. This is not the unique identifier.',
  ),
  'searcherKey?': type(
    "'com.atlassian.jira.plugin.system.customfieldtypes:cascadingselectsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:daterange' | 'com.atlassian.jira.plugin.system.customfieldtypes:datetimerange' | 'com.atlassian.jira.plugin.system.customfieldtypes:exactnumber' | 'com.atlassian.jira.plugin.system.customfieldtypes:exacttextsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:grouppickersearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:labelsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:multiselectsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:numberrange' | 'com.atlassian.jira.plugin.system.customfieldtypes:projectsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:textsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:userpickergroupsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:versionsearcher'",
  ).describe(
    "The searcher defines the way the field is searched in Jira. For example, *com.atlassian.jira.plugin.system.customfieldtypes:grouppickersearcher*.  \nThe search UI (basic search and JQL search) will display different operations and values for the field, based on the field searcher. You must specify a searcher that is valid for the field type, as listed below (abbreviated values shown):\n\n *  `cascadingselect`: `cascadingselectsearcher`\n *  `datepicker`: `daterange`\n *  `datetime`: `datetimerange`\n *  `float`: `exactnumber` or `numberrange`\n *  `grouppicker`: `grouppickersearcher`\n *  `importid`: `exactnumber` or `numberrange`\n *  `labels`: `labelsearcher`\n *  `multicheckboxes`: `multiselectsearcher`\n *  `multigrouppicker`: `multiselectsearcher`\n *  `multiselect`: `multiselectsearcher`\n *  `multiuserpicker`: `userpickergroupsearcher`\n *  `multiversion`: `versionsearcher`\n *  `project`: `projectsearcher`\n *  `radiobuttons`: `multiselectsearcher`\n *  `readonlyfield`: `textsearcher`\n *  `select`: `multiselectsearcher`\n *  `textarea`: `textsearcher`\n *  `textfield`: `textsearcher`\n *  `url`: `exacttextsearcher`\n *  `userpicker`: `userpickergroupsearcher`\n *  `version`: `versionsearcher`\n\nIf no searcher is provided, the field isn't searchable. However, [Forge custom fields](https://developer.atlassian.com/platform/forge/manifest-reference/modules/#jira-custom-field-type--beta-) have a searcher set automatically, so are always searchable.",
  ),
  type: type('string').describe(
    'The type of the custom field. These built-in custom field types are available:\n\n *  `cascadingselect`: Enables values to be selected from two levels of select lists (value: `com.atlassian.jira.plugin.system.customfieldtypes:cascadingselect`)\n *  `datepicker`: Stores a date using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:datepicker`)\n *  `datetime`: Stores a date with a time component (value: `com.atlassian.jira.plugin.system.customfieldtypes:datetime`)\n *  `float`: Stores and validates a numeric (floating point) input (value: `com.atlassian.jira.plugin.system.customfieldtypes:float`)\n *  `grouppicker`: Stores a user group using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:grouppicker`)\n *  `importid`: A read-only field that stores the ID the issue had in the system it was imported from (value: `com.atlassian.jira.plugin.system.customfieldtypes:importid`)\n *  `labels`: Stores labels (value: `com.atlassian.jira.plugin.system.customfieldtypes:labels`)\n *  `multicheckboxes`: Stores multiple values using checkboxes (value: ``)\n *  `multigrouppicker`: Stores multiple user groups using a picker control (value: ``)\n *  `multiselect`: Stores multiple values using a select list (value: `com.atlassian.jira.plugin.system.customfieldtypes:multicheckboxes`)\n *  `multiuserpicker`: Stores multiple users using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:multigrouppicker`)\n *  `multiversion`: Stores multiple versions from the versions available in a project using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:multiversion`)\n *  `project`: Stores a project from a list of projects that the user is permitted to view (value: `com.atlassian.jira.plugin.system.customfieldtypes:project`)\n *  `radiobuttons`: Stores a value using radio buttons (value: `com.atlassian.jira.plugin.system.customfieldtypes:radiobuttons`)\n *  `readonlyfield`: Stores a read-only text value, which can only be populated via the API (value: `com.atlassian.jira.plugin.system.customfieldtypes:readonlyfield`)\n *  `select`: Stores a value from a configurable list of options (value: `com.atlassian.jira.plugin.system.customfieldtypes:select`)\n *  `textarea`: Stores a long text string using a multiline text area (value: `com.atlassian.jira.plugin.system.customfieldtypes:textarea`)\n *  `textfield`: Stores a text string using a single-line text box (value: `com.atlassian.jira.plugin.system.customfieldtypes:textfield`)\n *  `url`: Stores a URL (value: `com.atlassian.jira.plugin.system.customfieldtypes:url`)\n *  `userpicker`: Stores a user using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:userpicker`)\n *  `version`: Stores a version using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:version`)\n\nTo create a field based on a [Forge custom field type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/#jira-custom-field-type--beta-), use the ID of the Forge custom field type as the value. For example, `ari:cloud:ecosystem::extension/e62f20a2-4b61-4dbe-bfb9-9a88b5e3ac84/548c5df1-24aa-4f7c-bbbb-3038d947cb05/static/my-cf-type-key`.',
  ),
  '+': 'reject',
})

export type CustomFieldDefinitionJsonBean = typeof CustomFieldDefinitionJsonBeanSchema.infer

export const CustomFieldOptionSchema = type({
  'self?': type('string.url').describe('The URL of these custom field option details.'),
  'value?': type('string').describe('The value of the custom field option.'),
  '+': 'reject',
}).describe('Details of a custom option for a field.')

export type CustomFieldOption = typeof CustomFieldOptionSchema.infer

export const CustomFieldReplacementSchema = type({
  'customFieldId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the custom field in which to replace the version number.'),
  'moveTo?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The version number to use as a replacement for the deleted version.'),
  '+': 'reject',
}).describe('Details about the replacement for a deleted version.')

export type CustomFieldReplacement = typeof CustomFieldReplacementSchema.infer

export const CustomFieldUpdatedContextOptionsListSchema = type({
  'options?': type(CustomFieldOptionUpdateSchema)
    .array()
    .describe('The updated custom field options.'),
  '+': 'reject',
}).describe('A list of custom field options for a context.')

export type CustomFieldUpdatedContextOptionsList =
  typeof CustomFieldUpdatedContextOptionsListSchema.infer

export const CustomFieldValueUpdateSchema = type({
  issueIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('The list of issue IDs.'),
  value: type('unknown').describe(
    'The value for the custom field. The value must be compatible with the [custom field type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/#data-types) as follows:\n\n *  `string` the value must be a string.\n *  `number` the value must be a number.\n *  `datetime` the value must be a string that represents a date in the ISO format or the simplified extended ISO format. For example, `"2023-01-18T12:00:00-03:00"` or `"2023-01-18T12:00:00.000Z"`. However, the milliseconds part is ignored.\n *  `user` the value must be an object that contains the `accountId` field.\n *  `group` the value must be an object that contains the group `name` or `groupId` field. Because group names can change, we recommend using `groupId`.\n\nA list of appropriate values must be provided if the field is of the `list` [collection type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/#collection-types).',
  ),
  '+': 'reject',
}).describe('A list of issue IDs and the value to update a custom field to.')

export type CustomFieldValueUpdate = typeof CustomFieldValueUpdateSchema.infer

export const CustomFieldValueUpdateDetailsSchema = type({
  'updates?': type(CustomFieldValueUpdateSchema)
    .array()
    .describe('The list of custom field update details.'),
  '+': 'reject',
}).describe('Details of updates for a custom field.')

export type CustomFieldValueUpdateDetails = typeof CustomFieldValueUpdateDetailsSchema.infer

export const ProjectComponentSchema = type({
  'assignee?': UserSchema.describe(
    'The details of the user associated with `assigneeType`, if any. See `realAssignee` for details of the user assigned to issues created with this component.',
  ),
  'assigneeType?': type(
    "'PROJECT_DEFAULT' | 'COMPONENT_LEAD' | 'PROJECT_LEAD' | 'UNASSIGNED'",
  ).describe(
    'The nominal user type used to determine the assignee for issues created with this component. See `realAssigneeType` for details on how the type of the user, and hence the user, assigned to issues is determined. Can take the following values:\n\n *  `PROJECT_LEAD` the assignee to any issues created with this component is nominally the lead for the project the component is in.\n *  `COMPONENT_LEAD` the assignee to any issues created with this component is nominally the lead for the component.\n *  `UNASSIGNED` an assignee is not set for issues created with this component.\n *  `PROJECT_DEFAULT` the assignee to any issues created with this component is nominally the default assignee for the project that the component is in.\n\nDefault value: `PROJECT_DEFAULT`.  \nOptional when creating or updating a component.',
  ),
  'description?': type('string').describe(
    'The description for the component. Optional when creating or updating a component.',
  ),
  'id?': type('string').describe('The unique identifier for the component.'),
  'isAssigneeTypeValid?': type('boolean').describe(
    'Whether a user is associated with `assigneeType`. For example, if the `assigneeType` is set to `COMPONENT_LEAD` but the component lead is not set, then `false` is returned.',
  ),
  'lead?': UserSchema.describe("The user details for the component's lead user."),
  'leadAccountId?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      "The accountId of the component's lead user. The accountId uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.",
    ),
  'leadUserName?': type('string').describe(
    'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  'name?': type('string').describe(
    'The unique name for the component in the project. Required when creating a component. Optional when updating a component. The maximum length is 255 characters.',
  ),
  'project?': type('string').describe(
    "The key of the project the component is assigned to. Required when creating a component. Can't be updated.",
  ),
  'projectId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the project the component is assigned to.'),
  'realAssignee?': UserSchema.describe(
    'The user assigned to issues created with this component, when `assigneeType` does not identify a valid assignee.',
  ),
  'realAssigneeType?': type(
    "'PROJECT_DEFAULT' | 'COMPONENT_LEAD' | 'PROJECT_LEAD' | 'UNASSIGNED'",
  ).describe(
    'The type of the assignee that is assigned to issues created with this component, when an assignee cannot be set from the `assigneeType`. For example, `assigneeType` is set to `COMPONENT_LEAD` but no component lead is set. This property is set to one of the following values:\n\n *  `PROJECT_LEAD` when `assigneeType` is `PROJECT_LEAD` and the project lead has permission to be assigned issues in the project that the component is in.\n *  `COMPONENT_LEAD` when `assignee`Type is `COMPONENT_LEAD` and the component lead has permission to be assigned issues in the project that the component is in.\n *  `UNASSIGNED` when `assigneeType` is `UNASSIGNED` and Jira is configured to allow unassigned issues.\n *  `PROJECT_DEFAULT` when none of the preceding cases are true.',
  ),
  'self?': type('string.url').describe('The URL of the component.'),
  '+': 'reject',
}).describe('Details about a project component.')

export type ProjectComponent = typeof ProjectComponentSchema.infer

export const ProjectInsightSchema = type({
  'lastIssueUpdateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last issue update time.'),
  'totalIssueCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total issue count.'),
  '+': 'reject',
}).describe('Additional details about a project.')

export type ProjectInsight = typeof ProjectInsightSchema.infer

export const SimplifiedHierarchyLevelSchema = type({
  'aboveLevelId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the level above this one in the hierarchy. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
    ),
  'belowLevelId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the level below this one in the hierarchy. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
    ),
  'externalUuid?': type('string.uuid').describe(
    'The external UUID of the hierarchy level. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
  ),
  'hierarchyLevelNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the hierarchy level. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
    ),
  'issueTypeIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('The issue types available in this hierarchy level.'),
  'level?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The level of this item in the hierarchy.',
  ),
  'name?': type('string').describe('The name of this hierarchy level.'),
  'projectConfigurationId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the project configuration. This property is deprecated, see [Change oticen: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
    ),
  '+': 'reject',
})

export type SimplifiedHierarchyLevel = typeof SimplifiedHierarchyLevelSchema.infer

export const HierarchySchema = type({
  'baseLevelId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the base level. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
    ),
  'levels?': type(SimplifiedHierarchyLevelSchema)
    .array()
    .describe('Details about the hierarchy level.'),
  '+': 'reject',
}).describe('The project issue type hierarchy.')

export type Hierarchy = typeof HierarchySchema.infer

export const ProjectLandingPageInfoSchema = type({
  'attributes?': type({ '[string]': 'string' }),
  'boardId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'boardName?': 'string',
  'projectKey?': 'string',
  'projectType?': 'string',
  'queueCategory?': 'string',
  'queueId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'queueName?': 'string',
  'simpleBoard?': 'boolean',
  'simplified?': 'boolean',
  'url?': 'string',
  '+': 'reject',
})

export type ProjectLandingPageInfo = typeof ProjectLandingPageInfoSchema.infer

export const ProjectPermissionsSchema = type({
  'canEdit?': type('boolean').describe('Whether the logged user can edit the project.'),
  '+': 'reject',
}).describe('Permissions which a user has on a project.')

export type ProjectPermissions = typeof ProjectPermissionsSchema.infer

export const ProjectCategorySchema = type({
  'description?': type('string').describe('The description of the project category.'),
  'id?': type('string').describe('The ID of the project category.'),
  'name?': type('string').describe(
    'The name of the project category. Required on create, optional on update.',
  ),
  'self?': type('string.url').describe('The URL of the project category.'),
  '+': 'reject',
}).describe('A project category.')

export type ProjectCategory = typeof ProjectCategorySchema.infer

export const VersionIssuesStatusSchema = type({
  'done?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count of issues with status *done*.'),
  'inProgress?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count of issues with status *in progress*.'),
  'toDo?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count of issues with status *to do*.'),
  'unmapped?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count of issues with a status other than *to do*, *in progress*, and *done*.'),
  '+': 'delete',
}).describe('Counts of the number of issues in various statuses.')

export type VersionIssuesStatus = typeof VersionIssuesStatusSchema.infer

export const SimpleLinkSchema = type({
  'href?': 'string',
  'iconClass?': 'string',
  'id?': 'string',
  'label?': 'string',
  'styleClass?': 'string',
  'title?': 'string',
  'weight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).describe('Details about the operations available in this version.')

export type SimpleLink = typeof SimpleLinkSchema.infer

export const VersionSchema = type({
  'archived?': type('boolean').describe(
    'Indicates that the version is archived. Optional when creating or updating a version.',
  ),
  'description?': type('string').describe(
    'The description of the version. Optional when creating or updating a version.',
  ),
  'expand?': type('string').describe(
    'Use [expand](em>#expansion) to include additional information about version in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `operations` Returns the list of operations available for this version.\n *  `issuesstatus` Returns the count of issues in this version for each of the status categories *to do*, *in progress*, *done*, and *unmapped*. The *unmapped* property contains a count of issues with a status other than *to do*, *in progress*, and *done*.\n\nOptional for create and update.',
  ),
  'id?': type('string').describe('The ID of the version.'),
  'issuesStatusForFixVersion?': VersionIssuesStatusSchema.describe(
    'If the expand option `issuesstatus` is used, returns the count of issues in this version for each of the status categories *to do*, *in progress*, *done*, and *unmapped*. The *unmapped* property contains a count of issues with a status other than *to do*, *in progress*, and *done*.',
  ),
  'moveUnfixedIssuesTo?': type('string.url').describe(
    'The URL of the self link to the version to which all unfixed issues are moved when a version is released. Not applicable when creating a version. Optional when updating a version.',
  ),
  'name?': type('string').describe(
    'The unique name of the version. Required when creating a version. Optional when updating a version. The maximum length is 255 characters.',
  ),
  'operations?': type(SimpleLinkSchema)
    .array()
    .describe(
      'If the expand option `operations` is used, returns the list of operations available for this version.',
    ),
  'overdue?': type('boolean').describe('Indicates that the version is overdue.'),
  'project?': type('string').describe('Deprecated. Use `projectId`.'),
  'projectId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the project to which this version is attached. Required when creating a version. Not applicable when updating a version.',
    ),
  'releaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The release date of the version. Expressed in ISO 8601 format (yyyy-mm-dd). Optional when creating or updating a version.',
  ),
  'released?': type('boolean').describe(
    'Indicates that the version is released. If the version is released a request to release again is ignored. Not applicable when creating a version. Optional when updating a version.',
  ),
  'self?': type('string.url').describe('The URL of the version.'),
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The start date of the version. Expressed in ISO 8601 format (yyyy-mm-dd). Optional when creating or updating a version.',
  ),
  'userReleaseDate?': type('string').describe(
    "The date on which work on this version is expected to finish, expressed in the instance's *Day/Month/Year Format* date format.",
  ),
  'userStartDate?': type('string').describe(
    "The date on which work on this version is expected to start, expressed in the instance's *Day/Month/Year Format* date format.",
  ),
  '+': 'reject',
}).describe('Details about a project version.')

export type Version = typeof VersionSchema.infer

export const ProjectSchema = type({
  'archived?': type('boolean').describe('Whether the project is archived.'),
  'archivedBy?': UserSchema.describe('The user who archived the project.'),
  'archivedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the project was archived.'),
  'assigneeType?': type("'PROJECT_LEAD' | 'UNASSIGNED'").describe(
    'The default assignee when creating issues for this project.',
  ),
  'avatarUrls?': AvatarUrlsBeanSchema.describe("The URLs of the project's avatars."),
  'components?': type(ProjectComponentSchema)
    .array()
    .describe('List of the components contained in the project.'),
  'deleted?': type('boolean').describe('Whether the project is marked as deleted.'),
  'deletedBy?': UserSchema.describe('The user who marked the project as deleted.'),
  'deletedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the project was marked as deleted.'),
  'description?': type('string').describe('A brief description of the project.'),
  'email?': type('string').describe('An email address associated with the project.'),
  'expand?': type('string').describe(
    'Expand options that include additional project details in the response.',
  ),
  'favourite?': type('boolean').describe('Whether the project is selected as a favorite.'),
  'id?': type('string').describe('The ID of the project.'),
  'insight?': ProjectInsightSchema.describe('Insights about the project.'),
  'isPrivate?': type('boolean').describe('Whether the project is private.'),
  'issueTypeHierarchy?': HierarchySchema.describe('The issue type hierarchy for the project.'),
  'issueTypes?': type(IssueTypeDetailsSchema)
    .array()
    .describe('List of the issue types available in the project.'),
  'key?': type('string').describe('The key of the project.'),
  'landingPageInfo?': ProjectLandingPageInfoSchema.describe('The project landing page info.'),
  'lead?': UserSchema.describe('The username of the project lead.'),
  'name?': type('string').describe('The name of the project.'),
  'permissions?': ProjectPermissionsSchema.describe('User permissions on the project'),
  'projectCategory?': ProjectCategorySchema.describe('The category the project belongs to.'),
  'projectTypeKey?': type("'software' | 'service_desk' | 'business'").describe(
    'The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes) of the project.',
  ),
  'properties?': type({ '[string]': 'unknown' }).describe('Map of project properties'),
  'retentionTillDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the project is deleted permanently.'),
  'roles?': type({ '[string]': 'string.url' }).describe(
    'The name and self URL for each role defined in the project. For more information, see [Create project role](#api-rest-api-3-role-post).',
  ),
  'self?': type('string.url').describe('The URL of the project details.'),
  'simplified?': type('boolean').describe('Whether the project is simplified.'),
  'style?': type("'classic' | 'next-gen'").describe('The type of the project.'),
  'url?': type('string').describe(
    'A link to information about this project, such as project documentation.',
  ),
  'uuid?': type('string.uuid').describe('Unique ID for next-gen projects.'),
  'versions?': type(VersionSchema)
    .array()
    .describe(
      'The versions defined in the project. For more information, see [Create version](#api-rest-api-3-version-post).',
    ),
  '+': 'reject',
}).describe('Details about a project.')

export type Project = typeof ProjectSchema.infer

export const ProjectRoleGroupSchema = type({
  'displayName?': type('string').describe('The display name of the group.'),
  'groupId?': type('string').describe('The ID of the group.'),
  'name?': type('string').describe(
    "The name of the group. As a group's name can change, use of `groupId` is recommended to identify the group.",
  ),
  '+': 'reject',
}).describe('Details of the group associated with the role.')

export type ProjectRoleGroup = typeof ProjectRoleGroupSchema.infer

export const ProjectRoleUserSchema = type({
  'accountId?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*. Returns *unknown* if the record is deleted and corrupted, for example, as the result of a server import.',
    ),
  '+': 'reject',
}).describe('Details of the user associated with the role.')

export type ProjectRoleUser = typeof ProjectRoleUserSchema.infer

export const RoleActorSchema = type({
  'actorGroup?': ProjectRoleGroupSchema,
  'actorUser?': ProjectRoleUserSchema,
  'avatarUrl?': type('string.url').describe('The avatar of the role actor.'),
  'displayName?': type('string').describe(
    "The display name of the role actor. For users, depending on the user’s privacy setting, this may return an alternative value for the user's name.",
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the role actor.'),
  'name?': type('string').describe(
    'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  'type?': type("'atlassian-group-role-actor' | 'atlassian-user-role-actor'").describe(
    'The type of role actor.',
  ),
  '+': 'reject',
}).describe('Details about a user assigned to a project role.')

export type RoleActor = typeof RoleActorSchema.infer

export const ProjectRoleSchema = type({
  'actors?': type(RoleActorSchema).array().describe('The list of users who act in this role.'),
  'admin?': type('boolean').describe('Whether this role is the admin role for the project.'),
  'currentUserRole?': type('boolean').describe('Whether the calling user is part of this role.'),
  'default?': type('boolean').describe('Whether this role is the default role for the project'),
  'description?': type('string').describe('The description of the project role.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the project role.'),
  'name?': type('string').describe('The name of the project role.'),
  'roleConfigurable?': type('boolean').describe(
    'Whether the roles are configurable for this project.',
  ),
  'scope?': ScopeSchema.describe(
    'The scope of the role. Indicated for roles associated with [next-gen projects](https://confluence.atlassian.com/x/loMyO).',
  ),
  'self?': type('string.url').describe('The URL the project role details.'),
  'translatedName?': type('string').describe('The translated name of the project role.'),
  '+': 'reject',
}).describe('Details about the roles in a project.')

export type ProjectRole = typeof ProjectRoleSchema.infer

export const UserBeanAvatarUrlsSchema = type({
  '16x16?': type('string.url').describe("The URL of the user's 16x16 pixel avatar."),
  '24x24?': type('string.url').describe("The URL of the user's 24x24 pixel avatar."),
  '32x32?': type('string.url').describe("The URL of the user's 32x32 pixel avatar."),
  '48x48?': type('string.url').describe("The URL of the user's 48x48 pixel avatar."),
  '+': 'reject',
})

export type UserBeanAvatarUrls = typeof UserBeanAvatarUrlsSchema.infer

export const UserBeanSchema = type({
  'accountId?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
    ),
  'active?': type('boolean').describe('Whether the user is active.'),
  'avatarUrls?': UserBeanAvatarUrlsSchema.describe('The avatars of the user.'),
  'displayName?': type('string').describe(
    'The display name of the user. Depending on the user’s privacy setting, this may return an alternative value.',
  ),
  'key?': type('string').describe(
    'This property is deprecated in favor of `accountId` because of privacy changes. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.  \nThe key of the user.',
  ),
  'name?': type('string').describe(
    'This property is deprecated in favor of `accountId` because of privacy changes. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.  \nThe username of the user.',
  ),
  'self?': type('string.url').describe('The URL of the user.'),
  '+': 'reject',
})

export type UserBean = typeof UserBeanSchema.infer

export const SharePermissionSchema = type({
  'group?': GroupNameSchema.describe(
    "The group that the filter is shared with. For a request, specify the `groupId` or `name` property for the group. As a group's name can change, use of `groupId` is recommended.",
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier of the share permission.'),
  'project?': ProjectSchema.describe(
    'The project that the filter is shared with. This is similar to the project object returned by [Get project](#api-rest-api-3-project-projectIdOrKey-get) but it contains a subset of the properties, which are: `self`, `id`, `key`, `assigneeType`, `name`, `roles`, `avatarUrls`, `projectType`, `simplified`.  \nFor a request, specify the `id` for the project.',
  ),
  'role?': ProjectRoleSchema.describe(
    'The project role that the filter is shared with.  \nFor a request, specify the `id` for the role. You must also specify the `project` object and `id` for the project that the role is in.',
  ),
  type: type(
    "'user' | 'group' | 'project' | 'projectRole' | 'global' | 'loggedin' | 'authenticated' | 'project-unknown'",
  ).describe(
    'The type of share permission:\n\n *  `user` Shared with a user.\n *  `group` Shared with a group. If set in a request, then specify `sharePermission.group` as well.\n *  `project` Shared with a project. If set in a request, then specify `sharePermission.project` as well.\n *  `projectRole` Share with a project role in a project. This value is not returned in responses. It is used in requests, where it needs to be specify with `projectId` and `projectRoleId`.\n *  `global` Shared globally. If set in a request, no other `sharePermission` properties need to be specified.\n *  `loggedin` Shared with all logged-in users. Note: This value is set in a request by specifying `authenticated` as the `type`.\n *  `project-unknown` Shared with a project that the user does not have access to. Cannot be set in a request.',
  ),
  'user?': UserBeanSchema.describe(
    'The user account ID that the filter is shared with. For a request, specify the `accountId` property for the user.',
  ),
  '+': 'reject',
}).describe('Details of a share permission for the filter.')

export type SharePermission = typeof SharePermissionSchema.infer

export const DashboardSchema = type({
  'automaticRefreshMs?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The automatic refresh interval for the dashboard in milliseconds.'),
  'description?': 'string',
  'editPermissions?': type(SharePermissionSchema)
    .array()
    .describe('The details of any edit share permissions for the dashboard.'),
  'id?': type('string').describe('The ID of the dashboard.'),
  'isFavourite?': type('boolean').describe(
    'Whether the dashboard is selected as a favorite by the user.',
  ),
  'isWritable?': type('boolean').describe(
    'Whether the current user has permission to edit the dashboard.',
  ),
  'name?': type('string').describe('The name of the dashboard.'),
  'owner?': UserBeanSchema.describe('The owner of the dashboard.'),
  'popularity?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of users who have this dashboard as a favorite.'),
  'rank?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The rank of this dashboard.',
  ),
  'self?': type('string.url').describe('The URL of these dashboard details.'),
  'sharePermissions?': type(SharePermissionSchema)
    .array()
    .describe('The details of any view share permissions for the dashboard.'),
  'systemDashboard?': type('boolean').describe(
    'Whether the current dashboard is system dashboard.',
  ),
  'view?': type('string').describe('The URL of the dashboard.'),
  '+': 'reject',
}).describe('Details of a dashboard.')

export type Dashboard = typeof DashboardSchema.infer

export const DashboardDetailsSchema = type({
  'description?': type('string').describe('The description of the dashboard.'),
  editPermissions: type(SharePermissionSchema)
    .array()
    .describe('The edit permissions for the dashboard.'),
  name: type('string').describe('The name of the dashboard.'),
  sharePermissions: type(SharePermissionSchema)
    .array()
    .describe('The share permissions for the dashboard.'),
  '+': 'reject',
}).describe('Details of a dashboard.')

export type DashboardDetails = typeof DashboardDetailsSchema.infer

export const DashboardGadgetPositionSchema = type({
  'The column position of the gadget.':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'The row position of the gadget.': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).describe('Details of a gadget position.')

export type DashboardGadgetPosition = typeof DashboardGadgetPositionSchema.infer

export const DashboardGadgetSchema = type({
  color: type(
    "'blue' | 'red' | 'yellow' | 'green' | 'cyan' | 'purple' | 'gray' | 'white'",
  ).describe(
    'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
  ),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the gadget instance.'),
  'moduleKey?': type('string').describe('The module key of the gadget type.'),
  position: DashboardGadgetPositionSchema.describe('The position of the gadget.'),
  title: type('string').describe('The title of the gadget.'),
  'uri?': type('string').describe('The URI of the gadget type.'),
  '+': 'reject',
}).describe('Details of a gadget.')

export type DashboardGadget = typeof DashboardGadgetSchema.infer

export const DashboardGadgetResponseSchema = type({
  gadgets: type(DashboardGadgetSchema).array().describe('The list of gadgets.'),
  '+': 'reject',
}).describe('The list of gadgets on the dashboard.')

export type DashboardGadgetResponse = typeof DashboardGadgetResponseSchema.infer

export const DashboardGadgetSettingsSchema = type({
  'color?': type('string').describe(
    'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
  ),
  'ignoreUriAndModuleKeyValidation?': type('boolean').describe(
    "Whether to ignore the validation of module key and URI. For example, when a gadget is created that is a part of an application that isn't installed.",
  ),
  'moduleKey?': type('string').describe(
    "The module key of the gadget type. Can't be provided with `uri`.",
  ),
  'position?': DashboardGadgetPositionSchema.describe(
    'The position of the gadget. When the gadget is placed into the position, other gadgets in the same column are moved down to accommodate it.',
  ),
  'title?': type('string').describe('The title of the gadget.'),
  'uri?': type('string').describe(
    "The URI of the gadget type. Can't be provided with `moduleKey`.",
  ),
  '+': 'reject',
}).describe('Details of the settings for a dashboard gadget.')

export type DashboardGadgetSettings = typeof DashboardGadgetSettingsSchema.infer

export const DashboardGadgetUpdateRequestSchema = type({
  'color?': type('string').describe(
    'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
  ),
  'position?': DashboardGadgetPositionSchema.describe('The position of the gadget.'),
  'title?': type('string').describe('The title of the gadget.'),
  '+': 'reject',
}).describe('The details of the gadget to update.')

export type DashboardGadgetUpdateRequest = typeof DashboardGadgetUpdateRequestSchema.infer

export const DefaultShareScopeSchema = type({
  scope: type("'GLOBAL' | 'AUTHENTICATED' | 'PRIVATE'").describe(
    'The scope of the default sharing for new filters and dashboards:\n\n *  `AUTHENTICATED` Shared with all logged-in users.\n *  `GLOBAL` Shared with all logged-in users. This shows as `AUTHENTICATED` in the response.\n *  `PRIVATE` Not shared with any users.',
  ),
  '+': 'reject',
}).describe('Details of the scope of the default sharing for new filters and dashboards.')

export type DefaultShareScope = typeof DefaultShareScopeSchema.infer

export const DefaultWorkflowSchema = type({
  'updateDraftIfNeeded?': type('boolean').describe(
    'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new default workflow. Defaults to `false`.',
  ),
  workflow: type('string').describe('The name of the workflow to set as the default workflow.'),
  '+': 'reject',
}).describe('Details about the default workflow.')

export type DefaultWorkflow = typeof DefaultWorkflowSchema.infer

export const DeleteAndReplaceVersionBeanSchema = type({
  'customFieldReplacementList?': type(CustomFieldReplacementSchema)
    .array()
    .describe(
      'An array of custom field IDs (`customFieldId`) and version IDs (`moveTo`) to update when the fields contain the deleted version.',
    ),
  'moveAffectedIssuesTo?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the version to update `affectedVersion` to when the field contains the deleted version.',
    ),
  'moveFixIssuesTo?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the version to update `fixVersion` to when the field contains the deleted version.',
    ),
  '+': 'reject',
})

export type DeleteAndReplaceVersionBean = typeof DeleteAndReplaceVersionBeanSchema.infer

export const DeprecatedWorkflowSchema = type({
  'default?': 'boolean',
  'description?': type('string').describe('The description of the workflow.'),
  'lastModifiedDate?': type('string').describe('The datetime the workflow was last modified.'),
  'lastModifiedUser?': type('string').describe(
    'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  'lastModifiedUserAccountId?': type('string').describe(
    'The account ID of the user that last modified the workflow.',
  ),
  'name?': type('string').describe('The name of the workflow.'),
  'scope?': ScopeSchema.describe('The scope where this workflow applies'),
  'steps?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of steps included in the workflow.',
  ),
  '+': 'reject',
}).describe('Details about a workflow.')

export type DeprecatedWorkflow = typeof DeprecatedWorkflowSchema.infer

export const EntityPropertyDetailsSchema = type({
  entityId: type('number').describe('The entity property ID.'),
  key: type('string').describe('The entity property key.'),
  value: type('string').describe('The new value of the entity property.'),
})

export type EntityPropertyDetails = typeof EntityPropertyDetailsSchema.infer

export const ErrorMessageSchema = type({
  message: type('string').describe('The error message.'),
  '+': 'reject',
})

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const JsonTypeBeanSchema = type({
  'configuration?': type({ '[string]': 'unknown' }).describe(
    'If the field is a custom field, the configuration of the field.',
  ),
  'custom?': type('string').describe('If the field is a custom field, the URI of the field.'),
  'customId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('If the field is a custom field, the custom ID of the field.'),
  'items?': type('string').describe(
    'When the data type is an array, the name of the field items within the array.',
  ),
  'system?': type('string').describe('If the field is a system field, the name of the field.'),
  type: type('string').describe('The data type of the field.'),
  '+': 'reject',
}).describe('The schema of a field.')

export type JsonTypeBean = typeof JsonTypeBeanSchema.infer

export const FieldDetailsSchema = type({
  'clauseNames?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'The names that can be used to reference the field in an advanced search. For more information, see [Advanced searching - fields reference](https://confluence.atlassian.com/x/gwORLQ).',
    ),
  'custom?': type('boolean').describe('Whether the field is a custom field.'),
  'id?': type('string').describe('The ID of the field.'),
  'key?': type('string').describe('The key of the field.'),
  'name?': type('string').describe('The name of the field.'),
  'navigable?': type('boolean').describe(
    'Whether the field can be used as a column on the issue navigator.',
  ),
  'orderable?': type('boolean').describe(
    'Whether the content of the field can be used to order lists.',
  ),
  'schema?': JsonTypeBeanSchema.describe('The data schema for the field.'),
  'scope?': ScopeSchema.describe('The scope of the field.'),
  'searchable?': type('boolean').describe('Whether the content of the field can be searched.'),
  '+': 'reject',
}).describe('Details about a field.')

export type FieldDetails = typeof FieldDetailsSchema.infer

export const EventNotificationSchema = type({
  'emailAddress?': type('string').describe('The email address.'),
  'expand?': type('string').describe(
    'Expand options that include additional event notification details in the response.',
  ),
  'field?': FieldDetailsSchema.describe('The custom user or group field.'),
  'group?': GroupNameSchema.describe('The specified group.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the notification.'),
  'notificationType?': type(
    "'CurrentAssignee' | 'Reporter' | 'CurrentUser' | 'ProjectLead' | 'ComponentLead' | 'User' | 'Group' | 'ProjectRole' | 'EmailAddress' | 'AllWatchers' | 'UserCustomField' | 'GroupCustomField'",
  ).describe('Identifies the recipients of the notification.'),
  'parameter?': type('string').describe(
    "As a group's name can change, use of `recipient` is recommended. The identifier associated with the `notificationType` value that defines the receiver of the notification, where the receiver isn't implied by `notificationType` value. So, when `notificationType` is:\n\n *  `User` The `parameter` is the user account ID.\n *  `Group` The `parameter` is the group name.\n *  `ProjectRole` The `parameter` is the project role ID.\n *  `UserCustomField` The `parameter` is the ID of the custom field.\n *  `GroupCustomField` The `parameter` is the ID of the custom field.",
  ),
  'projectRole?': ProjectRoleSchema.describe('The specified project role.'),
  'recipient?': type('string').describe(
    "The identifier associated with the `notificationType` value that defines the receiver of the notification, where the receiver isn't implied by the `notificationType` value. So, when `notificationType` is:\n\n *  `User`, `recipient` is the user account ID.\n *  `Group`, `recipient` is the group ID.\n *  `ProjectRole`, `recipient` is the project role ID.\n *  `UserCustomField`, `recipient` is the ID of the custom field.\n *  `GroupCustomField`, `recipient` is the ID of the custom field.",
  ),
  'user?': UserDetailsSchema.describe('The specified user.'),
  '+': 'reject',
}).describe('Details about a notification associated with an event.')

export type EventNotification = typeof EventNotificationSchema.infer

export const FailedWebhookSchema = type({
  'body?': type('string').describe('The webhook body.'),
  failureTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The time the webhook was added to the list of failed webhooks (that is, the time of the last failed retry).',
    ),
  id: type('string').describe(
    'The webhook ID, as sent in the `X-Atlassian-Webhook-Identifier` header with the webhook.',
  ),
  url: type('string').describe('The original webhook destination.'),
  '+': 'reject',
}).describe('Details about a failed webhook.')

export type FailedWebhook = typeof FailedWebhookSchema.infer

export const FailedWebhooksSchema = type({
  maxResults: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items on the page. If the list of values is shorter than this number, then there are no more pages.',
  ),
  'next?': type('string.url').describe(
    'The URL to the next page of results. Present only if the request returned at least one result.The next page may be empty at the time of receiving the response, but new failed webhooks may appear in time. You can save the URL to the next page and query for new results periodically (for example, every hour).',
  ),
  values: type(FailedWebhookSchema).array().describe('The list of webhooks.'),
  '+': 'reject',
}).describe('A page of failed webhooks.')

export type FailedWebhooks = typeof FailedWebhooksSchema.infer

export const FieldLastUsedSchema = type({
  'type?': type("'TRACKED' | 'NOT_TRACKED' | 'NO_INFORMATION'").describe(
    'Last used value type:\n\n *  *TRACKED*: field is tracked and a last used date is available.\n *  *NOT\\_TRACKED*: field is not tracked, last used date is not available.\n *  *NO\\_INFORMATION*: field is tracked, but no last used date is available.',
  ),
  'value?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the value of the field last changed.'),
  '+': 'reject',
}).describe('Information about the most recent use of a field.')

export type FieldLastUsed = typeof FieldLastUsedSchema.infer

export const FieldSchema = type({
  'contextsCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of contexts where the field is used.'),
  'description?': type('string').describe('The description of the field.'),
  id: type('string').describe('The ID of the field.'),
  'isLocked?': type('boolean').describe('Whether the field is locked.'),
  'isUnscreenable?': type('boolean').describe('Whether the field is shown on screen or not.'),
  'key?': type('string').describe('The key of the field.'),
  'lastUsed?': FieldLastUsedSchema,
  name: type('string').describe('The name of the field.'),
  'projectsCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of projects where the field is used.'),
  schema: JsonTypeBeanSchema,
  'screensCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of screens where the field is used.'),
  'searcherKey?': type('string').describe(
    'The searcher key of the field. Returned for custom fields.',
  ),
  '+': 'reject',
}).describe('Details of a field.')

export type Field = typeof FieldSchema.infer

export const FieldConfigurationSchema = type({
  description: type('string').describe('The description of the field configuration.'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the field configuration.'),
  'isDefault?': type('boolean').describe('Whether the field configuration is the default.'),
  name: type('string').describe('The name of the field configuration.'),
  '+': 'reject',
}).describe('Details of a field configuration.')

export type FieldConfiguration = typeof FieldConfigurationSchema.infer

export const FieldConfigurationDetailsSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The description of the field configuration.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The name of the field configuration. Must be unique.'),
  '+': 'reject',
}).describe('Details of a field configuration.')

export type FieldConfigurationDetails = typeof FieldConfigurationDetailsSchema.infer

export const FieldConfigurationIssueTypeItemSchema = type({
  fieldConfigurationId: type('string').describe('The ID of the field configuration.'),
  fieldConfigurationSchemeId: type('string').describe('The ID of the field configuration scheme.'),
  issueTypeId: type('string').describe(
    'The ID of the issue type or *default*. When set to *default* this field configuration issue type item applies to all issue types without a field configuration.',
  ),
  '+': 'reject',
}).describe('The field configuration for an issue type.')

export type FieldConfigurationIssueTypeItem = typeof FieldConfigurationIssueTypeItemSchema.infer

export const FieldConfigurationItemSchema = type({
  'description?': type('string').describe(
    'The description of the field within the field configuration.',
  ),
  id: type('string').describe('The ID of the field within the field configuration.'),
  'isHidden?': type('boolean').describe('Whether the field is hidden in the field configuration.'),
  'isRequired?': type('boolean').describe(
    'Whether the field is required in the field configuration.',
  ),
  'renderer?': type('string').describe(
    'The renderer type for the field within the field configuration.',
  ),
  '+': 'reject',
}).describe('A field within a field configuration.')

export type FieldConfigurationItem = typeof FieldConfigurationItemSchema.infer

export const FieldConfigurationItemsDetailsSchema = type({
  fieldConfigurationItems: type(FieldConfigurationItemSchema)
    .array()
    .describe('Details of fields in a field configuration.'),
  '+': 'reject',
}).describe('Details of field configuration items.')

export type FieldConfigurationItemsDetails = typeof FieldConfigurationItemsDetailsSchema.infer

export const FieldConfigurationSchemeSchema = type({
  'description?': type('string').describe('The description of the field configuration scheme.'),
  id: type('string').describe('The ID of the field configuration scheme.'),
  name: type('string').describe('The name of the field configuration scheme.'),
  '+': 'reject',
}).describe('Details of a field configuration scheme.')

export type FieldConfigurationScheme = typeof FieldConfigurationSchemeSchema.infer

export const FieldConfigurationSchemeProjectAssociationSchema = type({
  'fieldConfigurationSchemeId?': type('string').describe(
    'The ID of the field configuration scheme. If the field configuration scheme ID is `null`, the operation assigns the default field configuration scheme.',
  ),
  projectId: type('string').describe('The ID of the project.'),
  '+': 'reject',
}).describe('Associated field configuration scheme and project.')

export type FieldConfigurationSchemeProjectAssociation =
  typeof FieldConfigurationSchemeProjectAssociationSchema.infer

export const FieldConfigurationSchemeProjectsSchema = type({
  'fieldConfigurationScheme?': FieldConfigurationSchemeSchema,
  projectIds: type(
    type('string').describe('The IDs of projects using the field configuration scheme.'),
  )
    .array()
    .describe('The IDs of projects using the field configuration scheme.'),
  '+': 'reject',
}).describe('Project list with assigned field configuration schema.')

export type FieldConfigurationSchemeProjects = typeof FieldConfigurationSchemeProjectsSchema.infer

export const FieldMetadataSchema = type({
  'allowedValues?': type('unknown[]').describe('The list of values allowed in the field.'),
  'autoCompleteUrl?': type('string').describe(
    'The URL that can be used to automatically complete the field.',
  ),
  'configuration?': type({ '[string]': 'unknown' }).describe('The configuration properties.'),
  'defaultValue?': type('unknown').describe('The default value of the field.'),
  'hasDefaultValue?': type('boolean').describe('Whether the field has a default value.'),
  key: type('string').describe('The key of the field.'),
  name: type('string').describe('The name of the field.'),
  operations: type('string[]').describe(
    'The list of operations that can be performed on the field.',
  ),
  required: type('boolean').describe('Whether the field is required.'),
  schema: JsonTypeBeanSchema.describe('The data type of the field.'),
  '+': 'reject',
}).describe('The metadata describing an issue field.')

export type FieldMetadata = typeof FieldMetadataSchema.infer

export const FieldReferenceDataSchema = type({
  'auto?': type("'true' | 'false'").describe(
    'Whether the field provide auto-complete suggestions.',
  ),
  'cfid?': type('string').describe('If the item is a custom field, the ID of the custom field.'),
  'deprecated?': type("'true' | 'false'").describe('Whether this field has been deprecated.'),
  'deprecatedSearcherKey?': type('string').describe(
    'The searcher key of the field, only passed when the field is deprecated.',
  ),
  'displayName?': type('string').describe(
    'The display name contains the following:\n\n *  for system fields, the field name. For example, `Summary`.\n *  for collapsed custom fields, the field name followed by a hyphen and then the field name and field type. For example, `Component - Component[Dropdown]`.\n *  for other custom fields, the field name followed by a hyphen and then the custom field ID. For example, `Component - cf[10061]`.',
  ),
  'operators?': type('string[]').describe('The valid search operators for the field.'),
  'orderable?': type("'true' | 'false'").describe(
    "Whether the field can be used in a query's `ORDER BY` clause.",
  ),
  'searchable?': type("'true' | 'false'").describe(
    'Whether the content of this field can be searched.',
  ),
  'types?': type('string[]').describe('The data types of items in the field.'),
  'value?': type('string').describe('The field identifier.'),
  '+': 'reject',
}).describe('Details of a field that can be used in advanced searches.')

export type FieldReferenceData = typeof FieldReferenceDataSchema.infer

export const FieldUpdateOperationSchema = type({
  'add?': type('unknown').describe('The value to add to the field.'),
  'copy?': type('unknown').describe('The field value to copy from another issue.'),
  'edit?': type('unknown').describe('The value to edit in the field.'),
  'remove?': type('unknown').describe('The value to removed from the field.'),
  'set?': type('unknown').describe('The value to set in the field.'),
  '+': 'reject',
}).describe('Details of an operation to perform on a field.')

export type FieldUpdateOperation = typeof FieldUpdateOperationSchema.infer

export const PrioritySchema = type({
  'description?': type('string').describe('The description of the issue priority.'),
  'iconUrl?': type('string').describe('The URL of the icon for the issue priority.'),
  'id?': type('string').describe('The ID of the issue priority.'),
  'isDefault?': type('boolean').describe('Whether this priority is the default.'),
  'name?': type('string').describe('The name of the issue priority.'),
  'self?': type('string').describe('The URL of the issue priority.'),
  'statusColor?': type('string').describe('The color used to indicate the issue priority.'),
  '+': 'delete',
}).describe('An issue priority.')

export type Priority = typeof PrioritySchema.infer

export const StatusCategorySchema = type({
  'colorName?': type('string').describe(
    'The name of the color used to represent the status category.',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the status category.'),
  'key?': type('string').describe('The key of the status category.'),
  'name?': type('string').describe('The name of the status category.'),
  'self?': type('string').describe('The URL of the status category.'),
  '+': 'delete',
}).describe('A status category.')

export type StatusCategory = typeof StatusCategorySchema.infer

export const StatusDetailsSchema = type({
  'description?': type('string').describe('The description of the status.'),
  'iconUrl?': type('string').describe('The URL of the icon used to represent the status.'),
  'id?': type('string').describe('The ID of the status.'),
  'name?': type('string').describe('The name of the status.'),
  'self?': type('string').describe('The URL of the status.'),
  'statusCategory?': StatusCategorySchema.describe('The category assigned to the status.'),
  '+': 'delete',
}).describe('A status.')

export type StatusDetails = typeof StatusDetailsSchema.infer

export const TimeTrackingDetailsSchema = type({
  'originalEstimate?': type('string').describe(
    'The original estimate of time needed for this issue in readable format.',
  ),
  'originalEstimateSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The original estimate of time needed for this issue in seconds.'),
  'remainingEstimate?': type('string').describe(
    'The remaining estimate of time needed for this issue in readable format.',
  ),
  'remainingEstimateSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The remaining estimate of time needed for this issue in seconds.'),
  'timeSpent?': type('string').describe('Time worked on this issue in readable format.'),
  'timeSpentSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Time worked on this issue in seconds.'),
  '+': 'reject',
}).describe('Time tracking details.')

export type TimeTrackingDetails = typeof TimeTrackingDetailsSchema.infer

export const FieldsSchema = type({
  'assignee?': UserDetailsSchema.describe('The assignee of the linked issue.'),
  'issueType?': IssueTypeDetailsSchema.describe('The type of the linked issue.'),
  'issuetype?': IssueTypeDetailsSchema.describe('The type of the linked issue.'),
  'priority?': PrioritySchema.describe('The priority of the linked issue.'),
  'status?': StatusDetailsSchema.describe('The status of the linked issue.'),
  'summary?': type('string').describe('The summary description of the linked issue.'),
  'timetracking?': TimeTrackingDetailsSchema.describe('The time tracking of the linked issue.'),
  '+': 'reject',
}).describe('Key fields from the linked issue.')

export type Fields = typeof FieldsSchema.infer

export const UserListSchema = type({
  'end-index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the last item returned on the page.',
  ),
  'items?': type(UserSchema).array().describe('The list of items.'),
  'max-results?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of results that could be on the page.',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of items on the page.',
  ),
  'start-index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the first item returned on the page.',
  ),
  '+': 'reject',
}).describe(
  'A paginated list of users sharing the filter. This includes users that are members of the groups or can browse the projects that the filter is shared with.',
)

export type UserList = typeof UserListSchema.infer

export const FilterSubscriptionSchema = type({
  'group?': GroupNameSchema.describe('The group subscribing to filter.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the filter subscription.'),
  'user?': UserSchema.describe('The user subscribing to filter.'),
  '+': 'reject',
}).describe('Details of a user or group subscribing to a filter.')

export type FilterSubscription = typeof FilterSubscriptionSchema.infer

export const FilterSubscriptionsListSchema = type({
  'end-index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the last item returned on the page.',
  ),
  'items?': type(FilterSubscriptionSchema).array().describe('The list of items.'),
  'max-results?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of results that could be on the page.',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of items on the page.',
  ),
  'start-index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the first item returned on the page.',
  ),
  '+': 'reject',
}).describe('A paginated list of subscriptions to a filter.')

export type FilterSubscriptionsList = typeof FilterSubscriptionsListSchema.infer

export const FilterSchema = type({
  'description?': type('string').describe('A description of the filter.'),
  'editPermissions?': type(SharePermissionSchema)
    .array()
    .describe('The groups and projects that can edit the filter.'),
  'favourite?': type('boolean').describe('Whether the filter is selected as a favorite.'),
  'favouritedCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The count of how many users have selected this filter as a favorite, including the filter owner.',
    ),
  'id?': type('string').describe('The unique identifier for the filter.'),
  'jql?': type('string').describe(
    'The JQL query for the filter. For example, *project = SSP AND issuetype = Bug*.',
  ),
  name: type('string').describe('The name of the filter. Must be unique.'),
  'owner?': UserSchema.describe(
    'The user who owns the filter. This is defaulted to the creator of the filter, however Jira administrators can change the owner of a shared filter in the admin settings.',
  ),
  'searchUrl?': type('string.url').describe(
    "A URL to view the filter results in Jira, using the [Search for issues using JQL](#api-rest-api-3-filter-search-get) operation with the filter's JQL string to return the filter results. For example, *https://your-domain.atlassian.net/rest/api/3/search?jql=project+%3D+SSP+AND+issuetype+%3D+Bug*.",
  ),
  'self?': type('string.url').describe('The URL of the filter.'),
  'sharePermissions?': type(SharePermissionSchema)
    .array()
    .describe('The groups and projects that the filter is shared with.'),
  'sharedUsers?': UserListSchema.describe(
    'A paginated list of the users that the filter is shared with. This includes users that are members of the groups or can browse the projects that the filter is shared with.',
  ),
  'subscriptions?': FilterSubscriptionsListSchema.describe(
    'A paginated list of the users that are subscribed to the filter.',
  ),
  'viewUrl?': type('string.url').describe(
    'A URL to view the filter results in Jira, using the ID of the filter. For example, *https://your-domain.atlassian.net/issues/?filter=10100*.',
  ),
  '+': 'reject',
}).describe('Details about a filter.')

export type Filter = typeof FilterSchema.infer

export const FilterDetailsSchema = type({
  'description?': type('string').describe('The description of the filter.'),
  'editPermissions?': type(SharePermissionSchema)
    .array()
    .describe(
      'The groups and projects that can edit the filter. This can be specified when updating a filter, but not when creating a filter.',
    ),
  'expand?': type('string').describe(
    'Expand options that include additional filter details in the response.',
  ),
  'favourite?': type('boolean').describe(
    'Whether the filter is selected as a favorite by any users, not including the filter owner.',
  ),
  'favouritedCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The count of how many users have selected this filter as a favorite, including the filter owner.',
    ),
  'id?': type('string').describe('The unique identifier for the filter.'),
  'jql?': type('string').describe(
    'The JQL query for the filter. For example, *project = SSP AND issuetype = Bug*.',
  ),
  name: type('string').describe('The name of the filter.'),
  'owner?': UserSchema.describe(
    'The user who owns the filter. Defaults to the creator of the filter, however, Jira administrators can change the owner of a shared filter in the admin settings.',
  ),
  'searchUrl?': type('string.url').describe(
    "A URL to view the filter results in Jira, using the [Search for issues using JQL](#api-rest-api-3-filter-search-get) operation with the filter's JQL string to return the filter results. For example, *https://your-domain.atlassian.net/rest/api/3/search?jql=project+%3D+SSP+AND+issuetype+%3D+Bug*.",
  ),
  'self?': type('string.url').describe('The URL of the filter.'),
  'sharePermissions?': type(SharePermissionSchema)
    .array()
    .describe(
      'The groups and projects that the filter is shared with. This can be specified when updating a filter, but not when creating a filter.',
    ),
  'subscriptions?': type(FilterSubscriptionSchema)
    .array()
    .describe('The users that are subscribed to the filter.'),
  'viewUrl?': type('string.url').describe(
    'A URL to view the filter results in Jira, using the ID of the filter. For example, *https://your-domain.atlassian.net/issues/?filter=10100*.',
  ),
  '+': 'reject',
}).describe('Details of a filter.')

export type FilterDetails = typeof FilterDetailsSchema.infer

export const GroupLabelSchema = type({
  'text?': type('string').describe('The group label name.'),
  'title?': type('string').describe('The title of the group label.'),
  'type?': type("'ADMIN' | 'SINGLE' | 'MULTIPLE'").describe('The type of the group label.'),
  '+': 'reject',
}).describe('A group label.')

export type GroupLabel = typeof GroupLabelSchema.infer

export const FoundGroupSchema = type({
  'groupId?': type('string').describe(
    'The ID of the group, which uniquely identifies the group across all Atlassian products. For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*.',
  ),
  'html?': type('string').describe(
    'The group name with the matched query string highlighted with the HTML bold tag.',
  ),
  'labels?': type(GroupLabelSchema).array(),
  'name?': type('string').describe(
    'The name of the group. The name of a group is mutable, to reliably identify a group use ``groupId`.`',
  ),
  '+': 'reject',
}).describe('A group found in a search.')

export type FoundGroup = typeof FoundGroupSchema.infer

export const FoundGroupsSchema = type({
  'groups?': type(FoundGroupSchema).array(),
  'header?': type('string').describe(
    'Header text indicating the number of groups in the response and the total number of groups found in the search.',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of groups found in the search.',
  ),
  '+': 'reject',
}).describe(
  'The list of groups found in a search, including header text (Showing X of Y matching groups) and total of matched groups.',
)

export type FoundGroups = typeof FoundGroupsSchema.infer

export const UserPickerUserSchema = type({
  'accountId?': type('string').describe(
    'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
  ),
  'avatarUrl?': type('string.url').describe('The avatar URL of the user.'),
  'displayName?': type('string').describe(
    'The display name of the user. Depending on the user’s privacy setting, this may be returned as null.',
  ),
  'html?': type('string').describe(
    'The display name, email address, and key of the user with the matched query string highlighted with the HTML bold tag.',
  ),
  'key?': type('string').describe(
    'This property is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  'name?': type('string').describe(
    'This property is no longer available . See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  '+': 'reject',
}).describe('A user found in a search.')

export type UserPickerUser = typeof UserPickerUserSchema.infer

export const FoundUsersSchema = type({
  'header?': type('string').describe(
    'Header text indicating the number of users in the response and the total number of users found in the search.',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of users found in the search.',
  ),
  'users?': type(UserPickerUserSchema).array(),
  '+': 'reject',
}).describe(
  'The list of users found in a search, including header text (Showing X of Y matching users) and total of matched users.',
)

export type FoundUsers = typeof FoundUsersSchema.infer

export const FoundUsersAndGroupsSchema = type({
  'groups?': FoundGroupsSchema,
  'users?': FoundUsersSchema,
  '+': 'reject',
}).describe('List of users and groups found in a search.')

export type FoundUsersAndGroups = typeof FoundUsersAndGroupsSchema.infer

export const FunctionReferenceDataSchema = type({
  'displayName?': type('string').describe('The display name of the function.'),
  'isList?': type("'true' | 'false'").describe(
    'Whether the function can take a list of arguments.',
  ),
  'types?': type('string[]').describe('The data types returned by the function.'),
  'value?': type('string').describe('The function identifier.'),
  '+': 'reject',
}).describe('Details of functions that can be used in advanced searches.')

export type FunctionReferenceData = typeof FunctionReferenceDataSchema.infer

export const GlobalScopeBeanSchema = type({
  'attributes?': type("'notSelectable' | 'defaultValue'")
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      "Defines the behavior of the option in the global context.If notSelectable is set, the option cannot be set as the field's value. This is useful for archiving an option that has previously been selected but shouldn't be used anymore.If defaultValue is set, the option is selected by default.",
    ),
  '+': 'reject',
})

export type GlobalScopeBean = typeof GlobalScopeBeanSchema.infer

export const PagedListUserDetailsApplicationUserSchema = type({
  'end-index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the last item returned on the page.',
  ),
  'items?': type(UserDetailsSchema).array().describe('The list of items.'),
  'max-results?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of results that could be on the page.',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of items on the page.',
  ),
  'start-index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the first item returned on the page.',
  ),
  '+': 'reject',
}).describe(
  'A paged list. To access additional details append `[start-index:end-index]` to the expand request. For example, `?expand=sharedUsers[10:40]` returns a list starting at item 10 and finishing at item 40.',
)

export type PagedListUserDetailsApplicationUser =
  typeof PagedListUserDetailsApplicationUserSchema.infer

export const GroupSchema = type({
  'expand?': type('string').describe(
    'Expand options that include additional group details in the response.',
  ),
  'groupId?': type('string | null').describe(
    'The ID of the group, which uniquely identifies the group across all Atlassian products. For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*.',
  ),
  'name?': type('string').describe('The name of group.'),
  'self?': type('string.url').describe('The URL for these group details.'),
  'users?': PagedListUserDetailsApplicationUserSchema.describe(
    'A paginated list of the users that are members of the group. A maximum of 50 users is returned in the list, to access additional users append `[start-index:end-index]` to the expand request. For example, to access the next 50 users, use`?expand=users[51:100]`.',
  ),
  '+': 'reject',
})

export type Group = typeof GroupSchema.infer

export const GroupDetailsSchema = type({
  'groupId?': type('string | null').describe(
    'The ID of the group, which uniquely identifies the group across all Atlassian products. For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*.',
  ),
  'name?': type('string').describe('The name of the group.'),
  '+': 'reject',
}).describe('Details about a group.')

export type GroupDetails = typeof GroupDetailsSchema.infer

export const HealthCheckResultSchema = type({
  'description?': type('string').describe('The description of the Jira health check item.'),
  'name?': type('string').describe('The name of the Jira health check item.'),
  'passed?': type('boolean').describe('Whether the Jira health check item passed or failed.'),
  '+': 'reject',
}).describe('Jira instance health check results. Deprecated and no longer returned.')

export type HealthCheckResult = typeof HealthCheckResultSchema.infer

export const IconSchema = type({
  'link?': type('string').describe(
    'The URL of the tooltip, used only for a status icon. If not set, the status icon in Jira is not clickable.',
  ),
  'title?': type('string').describe(
    'The title of the icon. This is used as follows:\n\n *  For a status icon it is used as a tooltip on the icon. If not set, the status icon doesn\'t display a tooltip in Jira.\n *  For the remote object icon it is used in conjunction with the application name to display a tooltip for the link\'s icon. The tooltip takes the format "\\[application name\\] icon title". Blank itemsare excluded from the tooltip title. If both items are blank, the icon tooltop displays as "Web Link".',
  ),
  'url16x16?': type('string').describe('The URL of an icon that displays at 16x16 pixel in Jira.'),
  '+': 'delete',
}).describe(
  'An icon. If no icon is defined:\n\n *  for a status icon, no status icon displays in Jira.\n *  for the remote object icon, the default link icon displays in Jira.',
)

export type Icon = typeof IconSchema.infer

export const IconBeanSchema = type({
  'link?': type('string').describe('The URL of the tooltip, used only for a status icon.'),
  'title?': type('string').describe('The title of the icon, for use as a tooltip on the icon.'),
  'url16x16?': type('string').describe('The URL of a 16x16 pixel icon.'),
  '+': 'reject',
}).describe('An icon.')

export type IconBean = typeof IconBeanSchema.infer

export const IdBeanSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the permission scheme to associate with the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to get a list of permission scheme IDs.',
    ),
  '+': 'reject',
})

export type IdBean = typeof IdBeanSchema.infer

export const IdOrKeyBeanSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the referenced item.'),
  'key?': type('string').describe('The key of the referenced item.'),
  '+': 'reject',
})

export type IdOrKeyBean = typeof IdOrKeyBeanSchema.infer

export const IncludedFieldsSchema = type({
  'actuallyIncluded?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'excluded?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'included?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  '+': 'reject',
})

export type IncludedFields = typeof IncludedFieldsSchema.infer

export const PageOfChangelogsSchema = type({
  'histories?': type(ChangelogSchema).array().describe('The list of changelogs.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of results that could be on the page.',
  ),
  'startAt?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the first item returned on the page.',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of results on the page.',
  ),
  '+': 'reject',
}).describe('A page of changelogs.')

export type PageOfChangelogs = typeof PageOfChangelogsSchema.infer

export const IssueUpdateMetadataSchema = type({
  'fields?': type({ '[string]': FieldMetadataSchema }),
}).describe('A list of editable field details.')

export type IssueUpdateMetadata = typeof IssueUpdateMetadataSchema.infer

export const LinkGroupSchema = scope({
  SimpleLinkSchema: SimpleLinkSchema,
  LinkGroupSchema: [
    {
      'groups?': 'LinkGroupSchema[]',
      'header?': 'SimpleLinkSchema',
      'id?': 'string',
      'links?': 'SimpleLinkSchema[]',
      'styleClass?': 'string',
      'weight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      '+': 'reject',
    },
    '@',
    'Details a link group, which defines issue operations.',
  ],
}).export().LinkGroupSchema

export type LinkGroup = typeof LinkGroupSchema.infer

export const OperationsSchema = type({
  'linkGroups?': type(LinkGroupSchema)
    .array()
    .describe('Details of the link groups defining issue operations.'),
  '+': 'delete',
}).describe('Details of the operations that can be performed on the issue.')

export type Operations = typeof OperationsSchema.infer

export const IssueTransitionSchema = type({
  'expand?': type('string').describe(
    'Expand options that include additional transition details in the response.',
  ),
  'fields?': type({ '[string]': FieldMetadataSchema }).describe(
    'Details of the fields associated with the issue transition screen. Use this information to populate `fields` and `update` in a transition request.',
  ),
  'hasScreen?': type('boolean').describe(
    'Whether there is a screen associated with the issue transition.',
  ),
  'id?': type('string').describe(
    'The ID of the issue transition. Required when specifying a transition to undertake.',
  ),
  'isAvailable?': type('boolean').describe('Whether the transition is available to be performed.'),
  'isConditional?': type('boolean').describe(
    'Whether the issue has to meet criteria before the issue transition is applied.',
  ),
  'isGlobal?': type('boolean').describe(
    'Whether the issue transition is global, that is, the transition is applied to issues regardless of their status.',
  ),
  'isInitial?': type('boolean').describe(
    'Whether this is the initial issue transition for the workflow.',
  ),
  'looped?': 'boolean',
  'name?': type('string').describe('The name of the issue transition.'),
  'to?': StatusDetailsSchema.describe('Details of the issue status after the transition.'),
  '+': 'delete',
}).describe('Details of an issue transition.')

export type IssueTransition = typeof IssueTransitionSchema.infer

export const IssueBeanSchema = type({
  'changelog?': PageOfChangelogsSchema.describe('Details of changelogs associated with the issue.'),
  'editmeta?': IssueUpdateMetadataSchema.describe(
    'The metadata for the fields on the issue that can be amended.',
  ),
  'expand?': type('string').describe(
    'Expand options that include additional issue details in the response.',
  ),
  'fields?': type({ '[string]': 'unknown' }),
  'fieldsToInclude?': IncludedFieldsSchema,
  'id?': type('string').describe('The ID of the issue.'),
  'key?': type('string').describe('The key of the issue.'),
  'names?': type({ '[string]': 'string' }).describe(
    'The ID and name of each field present on the issue.',
  ),
  'operations?': OperationsSchema.describe('The operations that can be performed on the issue.'),
  'properties?': type({ '[string]': 'unknown' }).describe(
    'Details of the issue properties identified in the request.',
  ),
  'renderedFields?': type({ '[string]': 'unknown' }).describe(
    'The rendered value of each field present on the issue.',
  ),
  'schema?': type({ '[string]': JsonTypeBeanSchema }).describe(
    'The schema describing each field present on the issue.',
  ),
  'self?': type('string.url').describe('The URL of the issue details.'),
  'transitions?': type(IssueTransitionSchema)
    .array()
    .describe('The transitions that can be performed on the issue.'),
  'versionedRepresentations?': type({ '[string]': type({ '[string]': 'unknown' }) }).describe(
    'The versions of each field on the issue.',
  ),
  '+': 'reject',
}).describe('Details about an issue.')

export type IssueBean = typeof IssueBeanSchema.infer

export const IssueChangelogIdsSchema = type({
  changelogIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The list of changelog IDs.'),
  '+': 'reject',
}).describe('A list of changelog IDs.')

export type IssueChangelogIds = typeof IssueChangelogIdsSchema.infer

export const IssueCommentListRequestBeanSchema = type({
  ids: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The list of comment IDs. A maximum of 1000 IDs can be specified.'),
  '+': 'reject',
})

export type IssueCommentListRequestBean = typeof IssueCommentListRequestBeanSchema.infer

export const IssueTypeIssueCreateMetadataSchema = type({
  'avatarId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("The ID of the issue type's avatar."),
  'description?': type('string').describe('The description of the issue type.'),
  'entityId?': type('string.uuid').describe('Unique ID for next-gen projects.'),
  'expand?': type('string').describe(
    'Expand options that include additional issue type metadata details in the response.',
  ),
  'fields?': type({ '[string]': FieldMetadataSchema }).describe(
    'List of the fields available when creating an issue for the issue type.',
  ),
  'hierarchyLevel?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Hierarchy level of the issue type.',
  ),
  'iconUrl?': type('string').describe("The URL of the issue type's avatar."),
  'id?': type('string').describe('The ID of the issue type.'),
  'name?': type('string').describe('The name of the issue type.'),
  'scope?': ScopeSchema.describe(
    'Details of the next-gen projects the issue type is available in.',
  ),
  'self?': type('string').describe('The URL of these issue type details.'),
  'subtask?': type('boolean').describe('Whether this issue type is used to create subtasks.'),
  '+': 'reject',
}).describe('Details of the issue creation metadata for an issue type.')

export type IssueTypeIssueCreateMetadata = typeof IssueTypeIssueCreateMetadataSchema.infer

export const ProjectIssueCreateMetadataSchema = type({
  'avatarUrls?': AvatarUrlsBeanSchema.describe(
    "List of the project's avatars, returning the avatar size and associated URL.",
  ),
  'expand?': type('string').describe(
    'Expand options that include additional project issue create metadata details in the response.',
  ),
  'id?': type('string').describe('The ID of the project.'),
  'issuetypes?': type(IssueTypeIssueCreateMetadataSchema)
    .array()
    .describe('List of the issue types supported by the project.'),
  'key?': type('string').describe('The key of the project.'),
  'name?': type('string').describe('The name of the project.'),
  'self?': type('string').describe('The URL of the project.'),
  '+': 'reject',
}).describe('Details of the issue creation metadata for a project.')

export type ProjectIssueCreateMetadata = typeof ProjectIssueCreateMetadataSchema.infer

export const IssueCreateMetadataSchema = type({
  'expand?': type('string').describe(
    'Expand options that include additional project details in the response.',
  ),
  'projects?': type(ProjectIssueCreateMetadataSchema)
    .array()
    .describe('List of projects and their issue creation metadata.'),
  '+': 'reject',
}).describe('The wrapper for the issue creation metadata for a list of projects.')

export type IssueCreateMetadata = typeof IssueCreateMetadataSchema.infer

export const JsonNodeSchema = type({
  'array?': 'boolean',
  'bigDecimal?': 'boolean',
  'bigInteger?': 'boolean',
  'bigIntegerValue?': 'number.integer',
  'binary?': 'boolean',
  'binaryValue?': 'string[]',
  'boolean?': 'boolean',
  'booleanValue?': 'boolean',
  'containerNode?': 'boolean',
  'decimalValue?': 'number',
  'double?': 'boolean',
  'doubleValue?': 'number',
  'elements?': type({}),
  'fieldNames?': type({}),
  'fields?': type({}),
  'floatingPointNumber?': 'boolean',
  'int?': 'boolean',
  'intValue?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'integralNumber?': 'boolean',
  'long?': 'boolean',
  'longValue?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'missingNode?': 'boolean',
  'null?': 'boolean',
  'number?': 'boolean',
  'numberType?': "'INT' | 'LONG' | 'BIG_INTEGER' | 'FLOAT' | 'DOUBLE' | 'BIG_DECIMAL'",
  'numberValue?': 'number',
  'object?': 'boolean',
  'pojo?': 'boolean',
  'textValue?': 'string',
  'textual?': 'boolean',
  'valueAsBoolean?': 'boolean',
  'valueAsDouble?': 'number',
  'valueAsInt?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'valueAsLong?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'valueAsText?': 'string',
  'valueNode?': 'boolean',
  '+': 'reject',
})
  .narrow((data) => Object.keys(data).length >= 1)
  .narrow((data) => Object.keys(data).length <= 10)

export type JsonNode = typeof JsonNodeSchema.infer

export const IssueEntityPropertiesSchema = type({
  'entitiesIds?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 10000'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('A list of entity property IDs.'),
  'properties?': type({ '[string]': JsonNodeSchema }).describe(
    'A list of entity property keys and values.',
  ),
  '+': 'reject',
}).describe(
  'Lists of issues and entity properties. See [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/) for more information.',
)

export type IssueEntityProperties = typeof IssueEntityPropertiesSchema.infer

export const IssueEntityPropertiesForMultiUpdateSchema = type({
  'issueID?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the issue.'),
  'properties?': type({ '[string]': JsonNodeSchema }).describe(
    'Entity properties to set on the issue. The maximum length of an issue property value is 32768 characters.',
  ),
  '+': 'reject',
})
  .narrow((data) => Object.keys(data).length >= 1)
  .narrow((data) => Object.keys(data).length <= 100)
  .describe(
    'An issue ID with entity property values. See [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/) for more information.',
  )

export type IssueEntityPropertiesForMultiUpdate =
  typeof IssueEntityPropertiesForMultiUpdateSchema.infer

export const IssueEventSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the event.'),
  'name?': type('string').describe('The name of the event.'),
  '+': 'reject',
}).describe('Details about an issue event.')

export type IssueEvent = typeof IssueEventSchema.infer

export const ProjectScopeBeanSchema = type({
  'attributes?': type("'notSelectable' | 'defaultValue'")
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      "Defines the behavior of the option in the project.If notSelectable is set, the option cannot be set as the field's value. This is useful for archiving an option that has previously been selected but shouldn't be used anymore.If defaultValue is set, the option is selected by default.",
    ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("The ID of the project that the option's behavior applies to."),
  '+': 'reject',
})

export type ProjectScopeBean = typeof ProjectScopeBeanSchema.infer

export const IssueFieldOptionScopeBeanSchema = type({
  'global?': GlobalScopeBeanSchema.describe(
    'Defines the behavior of the option within the global context. If this property is set, even if set to an empty object, then the option is available in all projects.',
  ),
  'projects?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('DEPRECATED'),
  'projects2?': type(ProjectScopeBeanSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Defines the projects in which the option is available and the behavior of the option within each project. Specify one object per project. The behavior of the option in a project context overrides the behavior in the global context.',
    ),
  '+': 'reject',
})

export type IssueFieldOptionScopeBean = typeof IssueFieldOptionScopeBeanSchema.infer

export const IssueFieldOptionConfigurationSchema = type({
  'attributes?': type("'notSelectable' | 'defaultValue'")
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('DEPRECATED'),
  'scope?': IssueFieldOptionScopeBeanSchema.describe(
    'Defines the projects that the option is available in. If the scope is not defined, then the option is available in all projects.',
  ),
  '+': 'reject',
}).describe('Details of the projects the option is available in.')

export type IssueFieldOptionConfiguration = typeof IssueFieldOptionConfigurationSchema.infer

export const IssueFieldOptionSchema = type({
  'config?': IssueFieldOptionConfigurationSchema,
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "The unique identifier for the option. This is only unique within the select field's set of options.",
    ),
  'properties?': type({ '[string]': 'unknown' }).describe(
    'The properties of the object, as arbitrary key-value pairs. These properties can be searched using JQL, if the extractions (see [Issue Field Option Property Index](https://developer.atlassian.com/cloud/jira/platform/modules/issue-field-option-property-index/)) are defined in the descriptor for the issue field module.',
  ),
  value: type('string').describe("The option's name, which is displayed in Jira."),
  '+': 'reject',
}).describe('Details of the options for a select list issue field.')

export type IssueFieldOption = typeof IssueFieldOptionSchema.infer

export const IssueFieldOptionCreateBeanSchema = type({
  'config?': IssueFieldOptionConfigurationSchema,
  'properties?': type({ '[string]': 'unknown' }).describe(
    'The properties of the option as arbitrary key-value pairs. These properties can be searched using JQL, if the extractions (see https://developer.atlassian.com/cloud/jira/platform/modules/issue-field-option-property-index/) are defined in the descriptor for the issue field module.',
  ),
  value: type('string').describe("The option's name, which is displayed in Jira."),
  '+': 'delete',
})

export type IssueFieldOptionCreateBean = typeof IssueFieldOptionCreateBeanSchema.infer

export const IssueFilterForBulkPropertyDeleteSchema = type({
  'currentValue?': type('unknown').describe(
    'The value of properties to perform the bulk operation on.',
  ),
  'entityIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of issues to perform the bulk delete operation on.'),
  '+': 'reject',
}).describe('Bulk operation filter details.')

export type IssueFilterForBulkPropertyDelete = typeof IssueFilterForBulkPropertyDeleteSchema.infer

export const LinkedIssueSchema = type({
  'fields?': FieldsSchema.describe('The fields associated with the issue.'),
  'id?': type('string').describe("The ID of an issue. Required if `key` isn't provided."),
  'key?': type('string').describe("The key of an issue. Required if `id` isn't provided."),
  'self?': type('string.url').describe('The URL of the issue.'),
  '+': 'reject',
}).describe('The ID or key of a linked issue.')

export type LinkedIssue = typeof LinkedIssueSchema.infer

export const IssueLinkTypeSchema = type({
  'id?': type('string').describe(
    "The ID of the issue link type and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is the type of issue link. Required on create when `name` isn't provided. Otherwise, read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is read only.",
  ),
  'inward?': type('string').describe(
    'The description of the issue link type inward link and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.',
  ),
  'name?': type('string').describe(
    "The name of the issue link type and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is the type of issue link. Required on create when `id` isn't provided. Otherwise, read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.",
  ),
  'outward?': type('string').describe(
    'The description of the issue link type outward link and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.',
  ),
  'self?': type('string.url').describe('The URL of the issue link type. Read only.'),
  '+': 'reject',
}).describe(
  'This object is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it defines and reports on the type of link between the issues. Find a list of issue link types with [Get issue link types](#api-rest-api-3-issueLinkType-get).\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it defines and reports on issue link types.',
)

export type IssueLinkType = typeof IssueLinkTypeSchema.infer

export const IssueLinkSchema = type({
  'id?': type('string').describe('The ID of the issue link.'),
  inwardIssue: LinkedIssueSchema.describe(
    'Provides details about the linked issue. If presenting this link in a user interface, use the `inward` field of the issue link type to label the link.',
  ),
  outwardIssue: LinkedIssueSchema.describe(
    'Provides details about the linked issue. If presenting this link in a user interface, use the `outward` field of the issue link type to label the link.',
  ),
  'self?': type('string.url').describe('The URL of the issue link.'),
  type: IssueLinkTypeSchema.describe('The type of link between the issues.'),
  '+': 'reject',
}).describe('Details of a link between issues.')

export type IssueLink = typeof IssueLinkSchema.infer

export const IssueLinkTypesSchema = type({
  'issueLinkTypes?': type(IssueLinkTypeSchema).array().describe('The issue link type bean.'),
  '+': 'reject',
}).describe('A list of issue link type beans.')

export type IssueLinkTypes = typeof IssueLinkTypesSchema.infer

export const IssueListSchema = type({
  issueIds: type('string[]').describe('The list of issue IDs.'),
  '+': 'reject',
}).describe('A list of issue IDs.')

export type IssueList = typeof IssueListSchema.infer

export const IssueMatchesForJQLSchema = type({
  errors: type(type('string').describe('A list of errors.'))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('A list of errors.'),
  matchedIssues: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('A list of issue IDs.'),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('A list of issue IDs.'),
  '+': 'reject',
}).describe(
  'A list of the issues matched to a JQL query or details of errors encountered during matching.',
)

export type IssueMatchesForJQL = typeof IssueMatchesForJQLSchema.infer

export const IssueMatchesSchema = type({
  matches: type(IssueMatchesForJQLSchema).array(),
  '+': 'reject',
}).describe(
  'A list of matched issues or errors for each JQL query, in the order the JQL queries were passed.',
)

export type IssueMatches = typeof IssueMatchesSchema.infer

export const SuggestedIssueSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the issue.'),
  'img?': type('string').describe("The URL of the issue type's avatar."),
  'key?': type('string').describe('The key of the issue.'),
  'keyHtml?': type('string').describe('The key of the issue in HTML format.'),
  'summary?': type('string').describe(
    'The phrase containing the query string in HTML format, with the string highlighted with HTML bold tags.',
  ),
  'summaryText?': type('string').describe('The phrase containing the query string, as plain text.'),
  '+': 'reject',
}).describe('An issue suggested for use in the issue picker auto-completion.')

export type SuggestedIssue = typeof SuggestedIssueSchema.infer

export const IssuePickerSuggestionsIssueTypeSchema = type({
  'id?': type('string').describe(
    'The ID of the type of issues suggested for use in auto-completion.',
  ),
  'issues?': type(SuggestedIssueSchema)
    .array()
    .describe('A list of issues suggested for use in auto-completion.'),
  'label?': type('string').describe(
    'The label of the type of issues suggested for use in auto-completion.',
  ),
  'msg?': type('string').describe(
    'If no issue suggestions are found, returns a message indicating no suggestions were found,',
  ),
  'sub?': type('string').describe(
    'If issue suggestions are found, returns a message indicating the number of issues suggestions found and returned.',
  ),
  '+': 'reject',
}).describe('A type of issue suggested for use in auto-completion.')

export type IssuePickerSuggestionsIssueType = typeof IssuePickerSuggestionsIssueTypeSchema.infer

export const IssuePickerSuggestionsSchema = type({
  'sections?': type(IssuePickerSuggestionsIssueTypeSchema)
    .array()
    .describe('A list of issues for an issue type suggested for use in auto-completion.'),
  '+': 'reject',
}).describe('A list of issues suggested for use in auto-completion.')

export type IssuePickerSuggestions = typeof IssuePickerSuggestionsSchema.infer

export const PermissionHolderSchema = type({
  'expand?': type('string').describe(
    'Expand options that include additional permission holder details in the response.',
  ),
  'parameter?': type('string').describe(
    "As a group's name can change, use of `value` is recommended. The identifier associated withthe `type` value that defines the holder of the permission.",
  ),
  type: type('string').describe('The type of permission holder.'),
  'value?': type('string').describe(
    'The identifier associated with the `type` value that defines the holder of the permission.',
  ),
  '+': 'reject',
}).describe(
  'Details of a user, group, field, or project role that holds a permission. See [Holder object](../api-group-permission-schemes/#holder-object) in *Get all permission schemes* for more information.',
)

export type PermissionHolder = typeof PermissionHolderSchema.infer

export const IssueSecurityLevelMemberSchema = type({
  holder: PermissionHolderSchema.describe(
    'The user or group being granted the permission. It consists of a `type` and a type-dependent `parameter`. See [Holder object](../api-group-permission-schemes/#holder-object) in *Get all permission schemes* for more information.',
  ),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the issue security level member.'),
  issueSecurityLevelId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the issue security level.'),
  '+': 'reject',
}).describe('Issue security level member.')

export type IssueSecurityLevelMember = typeof IssueSecurityLevelMemberSchema.infer

export const IssueTypeCreateBeanSchema = type({
  'description?': type('string').describe('The description of the issue type.'),
  'hierarchyLevel?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The hierarchy level of the issue type. Use:\n\n *  `-1` for Subtask.\n *  `0` for Base.\n\nDefaults to `0`.',
  ),
  name: type('string').describe(
    'The unique name for the issue type. The maximum length is 60 characters.',
  ),
  'type?': type("'subtask' | 'standard'").describe(
    'Deprecated. Use `hierarchyLevel` instead. See the [deprecation notice](https://community.developer.atlassian.com/t/deprecation-of-the-epic-link-parent-link-and-other-related-fields-in-rest-apis-and-webhooks/54048) for details.\n\nWhether the issue type is `subtype` or `standard`. Defaults to `standard`.',
  ),
  '+': 'reject',
})

export type IssueTypeCreateBean = typeof IssueTypeCreateBeanSchema.infer

export const IssueTypeIdsSchema = type({
  issueTypeIds: type('string[]').describe('The list of issue type IDs.'),
  '+': 'reject',
}).describe('The list of issue type IDs.')

export type IssueTypeIds = typeof IssueTypeIdsSchema.infer

export const IssueTypeIdsToRemoveSchema = type({
  issueTypeIds: type('string[]').describe(
    'The list of issue type IDs. Must contain unique values not longer than 255 characters and not be empty. Maximum of 100 IDs.',
  ),
  '+': 'reject',
}).describe('The list of issue type IDs to be removed from the field configuration scheme.')

export type IssueTypeIdsToRemove = typeof IssueTypeIdsToRemoveSchema.infer

export const IssueTypeInfoSchema = type({
  'avatarId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The avatar of the issue type.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the issue type.'),
  'name?': type('string').describe('The name of the issue type.'),
  '+': 'reject',
}).describe('Details of an issue type.')

export type IssueTypeInfo = typeof IssueTypeInfoSchema.infer

export const IssueTypeSchemeSchema = type({
  'defaultIssueTypeId?': type('string').describe(
    'The ID of the default issue type of the issue type scheme.',
  ),
  'description?': type('string').describe('The description of the issue type scheme.'),
  id: type('string').describe('The ID of the issue type scheme.'),
  'isDefault?': type('boolean').describe('Whether the issue type scheme is the default.'),
  name: type('string').describe('The name of the issue type scheme.'),
  '+': 'reject',
}).describe('Details of an issue type scheme.')

export type IssueTypeScheme = typeof IssueTypeSchemeSchema.infer

export const IssueTypeSchemeDetailsSchema = type({
  'defaultIssueTypeId?': type('string').describe(
    'The ID of the default issue type of the issue type scheme. This ID must be included in `issueTypeIds`.',
  ),
  'description?': type('string').describe(
    'The description of the issue type scheme. The maximum length is 4000 characters.',
  ),
  issueTypeIds: type('string[]').describe(
    'The list of issue types IDs of the issue type scheme. At least one standard issue type ID is required.',
  ),
  name: type('string').describe(
    'The name of the issue type scheme. The name must be unique. The maximum length is 255 characters.',
  ),
  '+': 'reject',
}).describe('Details of an issue type scheme and its associated issue types.')

export type IssueTypeSchemeDetails = typeof IssueTypeSchemeDetailsSchema.infer

export const IssueTypeSchemeIDSchema = type({
  issueTypeSchemeId: type('string').describe('The ID of the issue type scheme.'),
  '+': 'reject',
}).describe('The ID of an issue type scheme.')

export type IssueTypeSchemeID = typeof IssueTypeSchemeIDSchema.infer

export const IssueTypeSchemeMappingSchema = type({
  issueTypeId: type('string').describe('The ID of the issue type.'),
  issueTypeSchemeId: type('string').describe('The ID of the issue type scheme.'),
  '+': 'reject',
}).describe('Issue type scheme item.')

export type IssueTypeSchemeMapping = typeof IssueTypeSchemeMappingSchema.infer

export const IssueTypeSchemeProjectAssociationSchema = type({
  issueTypeSchemeId: type('string').describe('The ID of the issue type scheme.'),
  projectId: type('string').describe('The ID of the project.'),
  '+': 'reject',
}).describe('Details of the association between an issue type scheme and project.')

export type IssueTypeSchemeProjectAssociation = typeof IssueTypeSchemeProjectAssociationSchema.infer

export const IssueTypeSchemeProjectsSchema = type({
  issueTypeScheme: IssueTypeSchemeSchema.describe('Details of an issue type scheme.'),
  projectIds: type('string[]').describe('The IDs of the projects using the issue type scheme.'),
  '+': 'reject',
}).describe('Issue type scheme with a list of the projects that use it.')

export type IssueTypeSchemeProjects = typeof IssueTypeSchemeProjectsSchema.infer

export const IssueTypeSchemeUpdateDetailsSchema = type({
  'defaultIssueTypeId?': type('string').describe(
    'The ID of the default issue type of the issue type scheme.',
  ),
  'description?': type('string').describe(
    'The description of the issue type scheme. The maximum length is 4000 characters.',
  ),
  'name?': type('string').describe(
    'The name of the issue type scheme. The name must be unique. The maximum length is 255 characters.',
  ),
  '+': 'reject',
}).describe('Details of the name, description, and default issue type for an issue type scheme.')

export type IssueTypeSchemeUpdateDetails = typeof IssueTypeSchemeUpdateDetailsSchema.infer

export const IssueTypeScreenSchemeSchema = type({
  'description?': type('string').describe('The description of the issue type screen scheme.'),
  id: type('string').describe('The ID of the issue type screen scheme.'),
  name: type('string').describe('The name of the issue type screen scheme.'),
  '+': 'reject',
}).describe('Details of an issue type screen scheme.')

export type IssueTypeScreenScheme = typeof IssueTypeScreenSchemeSchema.infer

export const IssueTypeScreenSchemeMappingSchema = type({
  issueTypeId: type('string').describe(
    'The ID of the issue type or *default*. Only issue types used in classic projects are accepted. An entry for *default* must be provided and defines the mapping for all issue types without a screen scheme.',
  ),
  screenSchemeId: type('string').describe(
    'The ID of the screen scheme. Only screen schemes used in classic projects are accepted.',
  ),
  '+': 'reject',
}).describe('The IDs of the screen schemes for the issue type IDs.')

export type IssueTypeScreenSchemeMapping = typeof IssueTypeScreenSchemeMappingSchema.infer

export const IssueTypeScreenSchemeDetailsSchema = type({
  'description?': type('string').describe(
    'The description of the issue type screen scheme. The maximum length is 255 characters.',
  ),
  issueTypeMappings: type(IssueTypeScreenSchemeMappingSchema)
    .array()
    .describe(
      'The IDs of the screen schemes for the issue type IDs and *default*. A *default* entry is required to create an issue type screen scheme, it defines the mapping for all issue types without a screen scheme.',
    ),
  name: type('string').describe(
    'The name of the issue type screen scheme. The name must be unique. The maximum length is 255 characters.',
  ),
  '+': 'reject',
}).describe('The details of an issue type screen scheme.')

export type IssueTypeScreenSchemeDetails = typeof IssueTypeScreenSchemeDetailsSchema.infer

export const IssueTypeScreenSchemeIdSchema = type({
  id: type('string').describe('The ID of the issue type screen scheme.'),
  '+': 'reject',
}).describe('The ID of an issue type screen scheme.')

export type IssueTypeScreenSchemeId = typeof IssueTypeScreenSchemeIdSchema.infer

export const IssueTypeScreenSchemeItemSchema = type({
  issueTypeId: type('string').describe(
    "The ID of the issue type or *default*. Only issue types used in classic projects are accepted. When creating an issue screen scheme, an entry for *default* must be provided and defines the mapping for all issue types without a screen scheme. Otherwise, a *default* entry can't be provided.",
  ),
  issueTypeScreenSchemeId: type('string').describe('The ID of the issue type screen scheme.'),
  screenSchemeId: type('string').describe('The ID of the screen scheme.'),
  '+': 'reject',
}).describe('The screen scheme for an issue type.')

export type IssueTypeScreenSchemeItem = typeof IssueTypeScreenSchemeItemSchema.infer

export const IssueTypeScreenSchemeMappingDetailsSchema = type({
  issueTypeMappings: type(IssueTypeScreenSchemeMappingSchema)
    .array()
    .describe(
      'The list of issue type to screen scheme mappings. A *default* entry cannot be specified because a default entry is added when an issue type screen scheme is created.',
    ),
  '+': 'reject',
}).describe('A list of issue type screen scheme mappings.')

export type IssueTypeScreenSchemeMappingDetails =
  typeof IssueTypeScreenSchemeMappingDetailsSchema.infer

export const IssueTypeScreenSchemeProjectAssociationSchema = type({
  'issueTypeScreenSchemeId?': type('string').describe('The ID of the issue type screen scheme.'),
  'projectId?': type('string').describe('The ID of the project.'),
  '+': 'reject',
}).describe('Associated issue type screen scheme and project.')

export type IssueTypeScreenSchemeProjectAssociation =
  typeof IssueTypeScreenSchemeProjectAssociationSchema.infer

export const IssueTypeScreenSchemeUpdateDetailsSchema = type({
  'description?': type('string').describe(
    'The description of the issue type screen scheme. The maximum length is 255 characters.',
  ),
  'name?': type('string').describe(
    'The name of the issue type screen scheme. The name must be unique. The maximum length is 255 characters.',
  ),
  '+': 'reject',
}).describe('Details of an issue type screen scheme.')

export type IssueTypeScreenSchemeUpdateDetails =
  typeof IssueTypeScreenSchemeUpdateDetailsSchema.infer

export const IssueTypeScreenSchemesProjectsSchema = type({
  issueTypeScreenScheme: IssueTypeScreenSchemeSchema.describe(
    'Details of an issue type screen scheme.',
  ),
  projectIds: type('string[]').describe(
    'The IDs of the projects using the issue type screen scheme.',
  ),
  '+': 'reject',
}).describe('Issue type screen scheme with a list of the projects that use it.')

export type IssueTypeScreenSchemesProjects = typeof IssueTypeScreenSchemesProjectsSchema.infer

export const IssueTypeToContextMappingSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  'isAnyIssueType?': type('boolean').describe('Whether the context is mapped to any issue type.'),
  'issueTypeId?': type('string').describe('The ID of the issue type.'),
  '+': 'reject',
}).describe('Mapping of an issue type to a context.')

export type IssueTypeToContextMapping = typeof IssueTypeToContextMappingSchema.infer

export const IssueTypeUpdateBeanSchema = type({
  'avatarId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of an issue type avatar.'),
  'description?': type('string').describe('The description of the issue type.'),
  'name?': type('string').describe(
    'The unique name for the issue type. The maximum length is 60 characters.',
  ),
  '+': 'reject',
})

export type IssueTypeUpdateBean = typeof IssueTypeUpdateBeanSchema.infer

export const IssueTypeWithStatusSchema = type({
  id: type('string').describe('The ID of the issue type.'),
  name: type('string').describe('The name of the issue type.'),
  self: type('string').describe("The URL of the issue type's status details."),
  statuses: type(StatusDetailsSchema)
    .array()
    .describe('List of status details for the issue type.'),
  subtask: type('boolean').describe('Whether this issue type represents subtasks.'),
  '+': 'reject',
}).describe('Status details for an issue type.')

export type IssueTypeWithStatus = typeof IssueTypeWithStatusSchema.infer

export const IssueTypeWorkflowMappingSchema = type({
  'issueType?': type('string').describe(
    'The ID of the issue type. Not required if updating the issue type-workflow mapping.',
  ),
  'updateDraftIfNeeded?': type('boolean').describe(
    'Set to true to create or update the draft of a workflow scheme and update the mapping in the draft, when the workflow scheme cannot be edited. Defaults to `false`. Only applicable when updating the workflow-issue types mapping.',
  ),
  'workflow?': type('string').describe('The name of the workflow.'),
  '+': 'reject',
}).describe('Details about the mapping between an issue type and a workflow.')

export type IssueTypeWorkflowMapping = typeof IssueTypeWorkflowMappingSchema.infer

export const IssueTypesWorkflowMappingSchema = type({
  'defaultMapping?': type('boolean').describe(
    'Whether the workflow is the default workflow for the workflow scheme.',
  ),
  'issueTypes?': type('string[]').describe('The list of issue type IDs.'),
  'updateDraftIfNeeded?': type('boolean').describe(
    'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new workflow-issue types mapping. Defaults to `false`.',
  ),
  'workflow?': type('string').describe(
    'The name of the workflow. Optional if updating the workflow-issue types mapping.',
  ),
  '+': 'reject',
}).describe('Details about the mapping between issue types and a workflow.')

export type IssueTypesWorkflowMapping = typeof IssueTypesWorkflowMappingSchema.infer

export const IssueUpdateDetailsSchema = type({
  'fields?': type({ '[string]': 'unknown' }).describe(
    'List of issue screen fields to update, specifying the sub-field to update and its value for each field. This field provides a straightforward option when setting a sub-field. When multiple sub-fields or other operations are required, use `update`. Fields included in here cannot be included in `update`.',
  ),
  'historyMetadata?': HistoryMetadataSchema.describe('Additional issue history details.'),
  'properties?': type(EntityPropertySchema)
    .array()
    .describe('Details of issue properties to be add or update.'),
  'transition?': IssueTransitionSchema.describe(
    'Details of a transition. Required when performing a transition, optional when creating or editing an issue.',
  ),
  'update?': type({ '[string]': type(FieldUpdateOperationSchema).array() }).describe(
    'A Map containing the field field name and a list of operations to perform on the issue screen field. Note that fields included in here cannot be included in `fields`.',
  ),
  '+': 'delete',
}).describe('Details of an issue update request.')

export type IssueUpdateDetails = typeof IssueUpdateDetailsSchema.infer

export const IssuesAndJQLQueriesSchema = type({
  issueIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('A list of issue IDs.'),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('A list of issue IDs.'),
  jqls: type(type('string').describe('A list of JQL queries.'))
    .array()
    .describe('A list of JQL queries.'),
  '+': 'reject',
}).describe('List of issues and JQL queries.')

export type IssuesAndJQLQueries = typeof IssuesAndJQLQueriesSchema.infer

export const IssuesJqlMetaDataBeanSchema = type({
  count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of issues that were loaded in this evaluation.',
  ),
  maxResults: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of issues that could be loaded in this evaluation.',
  ),
  startAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first issue.'),
  totalCount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total number of issues the JQL returned.'),
  'validationWarnings?': type('string[]').describe(
    'Any warnings related to the JQL query. Present only if the validation mode was set to `warn`.',
  ),
  '+': 'reject',
}).describe('The description of the page of issues loaded by the provided JQL query.')

export type IssuesJqlMetaDataBean = typeof IssuesJqlMetaDataBeanSchema.infer

export const IssuesMetaBeanSchema = type({
  'jql?': IssuesJqlMetaDataBeanSchema,
  '+': 'reject',
}).describe('Meta data describing the `issues` context variable.')

export type IssuesMetaBean = typeof IssuesMetaBeanSchema.infer

export const IssuesUpdateBeanSchema = type({
  'issueUpdates?': type(IssueUpdateDetailsSchema).array(),
  '+': 'delete',
})

export type IssuesUpdateBean = typeof IssuesUpdateBeanSchema.infer

export const JQLPersonalDataMigrationRequestSchema = type({
  'queryStrings?': type('string[]').describe(
    'A list of queries with user identifiers. Maximum of 100 queries.',
  ),
  '+': 'reject',
}).describe('The JQL queries to be converted.')

export type JQLPersonalDataMigrationRequest = typeof JQLPersonalDataMigrationRequestSchema.infer

export const JQLReferenceDataSchema = type({
  'jqlReservedWords?': type('string[]').describe('List of JQL query reserved words.'),
  'visibleFieldNames?': type(FieldReferenceDataSchema)
    .array()
    .describe('List of fields usable in JQL queries.'),
  'visibleFunctionNames?': type(FunctionReferenceDataSchema)
    .array()
    .describe('List of functions usable in JQL queries.'),
  '+': 'reject',
}).describe('Lists of JQL reference data.')

export type JQLReferenceData = typeof JQLReferenceDataSchema.infer

export const JexpJqlIssuesSchema = type({
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of issues to return from the JQL query. Inspect `meta.issues.jql.maxResults` in the response to ensure the maximum value has not been exceeded.',
  ),
  'query?': type('string').describe('The JQL query.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first issue to return from the JQL query.'),
  'validation?': type("'strict' | 'warn' | 'none'").describe(
    'Determines how to validate the JQL query and treat the validation results.',
  ),
  '+': 'reject',
}).describe(
  'The JQL specifying the issues available in the evaluated Jira expression under the `issues` context variable. Not all issues returned by the JQL query are loaded, only those described by the `startAt` and `maxResults` properties. To determine whether it is necessary to iterate to ensure all the issues returned by the JQL query are evaluated, inspect `meta.issues.jql.count` in the response.',
)

export type JexpJqlIssues = typeof JexpJqlIssuesSchema.infer

export const JexpIssuesSchema = type({
  'jql?': JexpJqlIssuesSchema.describe(
    'The JQL query that specifies the set of issues available in the Jira expression.',
  ),
  '+': 'reject',
}).describe(
  'The JQL specifying the issues available in the evaluated Jira expression under the `issues` context variable.',
)

export type JexpIssues = typeof JexpIssuesSchema.infer

export const JiraExpressionComplexitySchema = type({
  expensiveOperations: type('string').describe(
    'Information that can be used to determine how many [expensive operations](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#expensive-operations) the evaluation of the expression will perform. This information may be a formula or number. For example:\n\n *  `issues.map(i => i.comments)` performs as many expensive operations as there are issues on the issues list. So this parameter returns `N`, where `N` is the size of issue list.\n *  `new Issue(10010).comments` gets comments for one issue, so its complexity is `2` (`1` to retrieve issue 10010 from the database plus `1` to get its comments).',
  ),
  'variables?': type({
    '[string]': type('string').describe(
      'Variables used in the formula, mapped to the parts of the expression they refer to.',
    ),
  }).describe(
    'Variables used in the formula, mapped to the parts of the expression they refer to.',
  ),
  '+': 'reject',
}).describe('Details about the complexity of the analysed Jira expression.')

export type JiraExpressionComplexity = typeof JiraExpressionComplexitySchema.infer

export const JiraExpressionValidationErrorSchema = type({
  'column?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The text column in which the error occurred.',
  ),
  'expression?': type('string').describe('The part of the expression in which the error occurred.'),
  'line?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The text line in which the error occurred.',
  ),
  message: type('string').describe('Details about the error.'),
  type: type("'syntax' | 'type' | 'other'").describe('The error type.'),
  '+': 'reject',
}).describe(
  'Details about syntax and type errors. The error details apply to the entire expression, unless the object includes:\n\n *  `line` and `column`\n *  `expression`',
)

export type JiraExpressionValidationError = typeof JiraExpressionValidationErrorSchema.infer

export const JiraExpressionAnalysisSchema = type({
  'complexity?': JiraExpressionComplexitySchema,
  'errors?': type(JiraExpressionValidationErrorSchema)
    .array()
    .describe('A list of validation errors. Not included if the expression is valid.'),
  expression: type('string').describe('The analysed expression.'),
  'type?': type('string').describe('EXPERIMENTAL. The inferred type of the expression.'),
  valid: type('boolean').describe(
    'Whether the expression is valid and the interpreter will evaluate it. Note that the expression may fail at runtime (for example, if it executes too many expensive operations).',
  ),
  '+': 'reject',
}).describe('Details about the analysed Jira expression.')

export type JiraExpressionAnalysis = typeof JiraExpressionAnalysisSchema.infer

export const JiraExpressionEvalContextBeanSchema = type({
  'board?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the board that is available under the `board` variable when evaluating the expression.',
    ),
  'custom?': type(CustomContextVariableSchema)
    .array()
    .describe(
      'Custom context variables and their types. These variable types are available for use in a custom context:\n\n *  `user`: A [user](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#user) specified as an Atlassian account ID.\n *  `issue`: An [issue](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue) specified by ID or key. All the fields of the issue object are available in the Jira expression.\n *  `json`: A JSON object containing custom content.\n *  `list`: A JSON list of `user`, `issue`, or `json` variable types.',
    ),
  'customerRequest?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the customer request that is available under the `customerRequest` variable when evaluating the expression. This is the same as the ID of the underlying Jira issue, but the customer request context variable will have a different type.',
    ),
  'issue?': IdOrKeyBeanSchema.describe(
    'The issue that is available under the `issue` variable when evaluating the expression.',
  ),
  'issues?': JexpIssuesSchema.describe(
    'The collection of issues that is available under the `issues` variable when evaluating the expression.',
  ),
  'project?': IdOrKeyBeanSchema.describe(
    'The project that is available under the `project` variable when evaluating the expression.',
  ),
  'serviceDesk?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the service desk that is available under the `serviceDesk` variable when evaluating the expression.',
    ),
  'sprint?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the sprint that is available under the `sprint` variable when evaluating the expression.',
    ),
  '+': 'reject',
})

export type JiraExpressionEvalContextBean = typeof JiraExpressionEvalContextBeanSchema.infer

export const JiraExpressionEvalRequestBeanSchema = type({
  'context?': JiraExpressionEvalContextBeanSchema.describe(
    'The context in which the Jira expression is evaluated.',
  ),
  expression: type('string').describe('The Jira expression to evaluate.'),
  '+': 'reject',
})

export type JiraExpressionEvalRequestBean = typeof JiraExpressionEvalRequestBeanSchema.infer

export const JiraExpressionsComplexityValueBeanSchema = type({
  limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum allowed complexity. The evaluation will fail if this value is exceeded.',
  ),
  value: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The complexity value of the current expression.',
  ),
  '+': 'reject',
})

export type JiraExpressionsComplexityValueBean =
  typeof JiraExpressionsComplexityValueBeanSchema.infer

export const JiraExpressionsComplexityBeanSchema = type({
  beans: JiraExpressionsComplexityValueBeanSchema.describe(
    'The number of Jira REST API beans returned in the response.',
  ),
  expensiveOperations: JiraExpressionsComplexityValueBeanSchema.describe(
    'The number of expensive operations executed while evaluating the expression. Expensive operations are those that load additional data, such as entity properties, comments, or custom fields.',
  ),
  primitiveValues: JiraExpressionsComplexityValueBeanSchema.describe(
    'The number of primitive values returned in the response.',
  ),
  steps: JiraExpressionsComplexityValueBeanSchema.describe(
    'The number of steps it took to evaluate the expression, where a step is a high-level operation performed by the expression. A step is an operation such as arithmetic, accessing a property, accessing a context variable, or calling a function.',
  ),
  '+': 'reject',
})

export type JiraExpressionsComplexityBean = typeof JiraExpressionsComplexityBeanSchema.infer

export const JiraExpressionEvaluationMetaDataBeanSchema = type({
  'complexity?': JiraExpressionsComplexityBeanSchema.describe(
    'Contains information about the expression complexity. For example, the number of steps it took to evaluate the expression.',
  ),
  'issues?': IssuesMetaBeanSchema.describe(
    'Contains information about the `issues` variable in the context. For example, is the issues were loaded with JQL, information about the page will be included here.',
  ),
  '+': 'reject',
})

export type JiraExpressionEvaluationMetaDataBean =
  typeof JiraExpressionEvaluationMetaDataBeanSchema.infer

export const JiraExpressionForAnalysisSchema = type({
  'contextVariables?': type({
    '[string]': type('string').describe(
      'Context variables and their types. The type checker assumes that <a href="https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#context-variables">common context variables</a>, such as <code>issue</code> or <code>project</code>, are available in context and sets their type. Use this property to override the default types or provide details of new variables.',
    ),
  }).describe(
    'Context variables and their types. The type checker assumes that [common context variables](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#context-variables), such as `issue` or `project`, are available in context and sets their type. Use this property to override the default types or provide details of new variables.',
  ),
  expressions: type(type('string').describe('The list of Jira expressions to analyse.'))
    .array()
    .describe('The list of Jira expressions to analyse.'),
  '+': 'reject',
}).describe('Details of Jira expressions for analysis.')

export type JiraExpressionForAnalysis = typeof JiraExpressionForAnalysisSchema.infer

export const JiraExpressionResultSchema = type({
  'meta?': JiraExpressionEvaluationMetaDataBeanSchema.describe(
    'Contains various characteristics of the performed expression evaluation.',
  ),
  value: type('unknown').describe(
    "The value of the evaluated expression. It may be a primitive JSON value or a Jira REST API object. (Some expressions do not produce any meaningful results—for example, an expression that returns a lambda function—if that's the case a simple string representation is returned. These string representations should not be relied upon and may change without notice.)",
  ),
  '+': 'reject',
}).describe('The result of evaluating a Jira expression.')

export type JiraExpressionResult = typeof JiraExpressionResultSchema.infer

export const JiraExpressionsAnalysisSchema = type({
  results: type(JiraExpressionAnalysisSchema)
    .array()
    .describe('The results of Jira expressions analysis.'),
  '+': 'reject',
}).describe('Details about the analysed Jira expression.')

export type JiraExpressionsAnalysis = typeof JiraExpressionsAnalysisSchema.infer

export const ProjectIdSchema = type({
  id: type('string').describe('The ID of the project.'),
  '+': 'reject',
}).describe('Project ID details.')

export type ProjectId = typeof ProjectIdSchema.infer

export const StatusScopeSchema = type({
  'project?': ProjectIdSchema,
  type: type("'PROJECT' | 'GLOBAL'").describe(
    'The scope of the status. `GLOBAL` for company-managed projects and `PROJECT` for team-managed projects.',
  ),
  '+': 'reject',
}).describe('The scope of the status.')

export type StatusScope = typeof StatusScopeSchema.infer

export const ProjectIssueTypesSchema = type({
  'issueTypes?': type(type('string').describe('IDs of the issue types'))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('IDs of the issue types'),
  'project?': ProjectIdSchema,
  '+': 'reject',
}).describe(
  'Projects and issue types where the status is used. Only available if the `usages` expand is requested.',
)

export type ProjectIssueTypes = typeof ProjectIssueTypesSchema.infer

export const JiraStatusSchema = type({
  'description?': type('string').describe('The description of the status.'),
  'id?': type('string').describe('The ID of the status.'),
  'name?': type('string').describe('The name of the status.'),
  'scope?': StatusScopeSchema,
  'statusCategory?': type("'TODO' | 'IN_PROGRESS' | 'DONE'").describe(
    'The category of the status.',
  ),
  'usages?': type(ProjectIssueTypesSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Projects and issue types where the status is used. Only available if the `usages` expand is requested.',
    ),
  '+': 'reject',
}).describe('Details of a status.')

export type JiraStatus = typeof JiraStatusSchema.infer

export const JqlFunctionPrecomputationBeanSchema = type({
  'arguments?': 'string[]',
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'field?': 'string',
  'functionKey?': 'string',
  'functionName?': 'string',
  'id?': 'string',
  'operator?': 'string',
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'used?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'value?': 'string',
  '+': 'reject',
}).describe('Jql function precomputation.')

export type JqlFunctionPrecomputationBean = typeof JqlFunctionPrecomputationBeanSchema.infer

export const JqlFunctionPrecomputationUpdateBeanSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  value: 'string',
  '+': 'reject',
}).describe('Precomputation id and its new value.')

export type JqlFunctionPrecomputationUpdateBean =
  typeof JqlFunctionPrecomputationUpdateBeanSchema.infer

export const JqlFunctionPrecomputationUpdateRequestBeanSchema = type({
  'values?': type(JqlFunctionPrecomputationUpdateBeanSchema).array(),
  '+': 'reject',
}).describe('List of pairs (id and value) for precomputation updates.')

export type JqlFunctionPrecomputationUpdateRequestBean =
  typeof JqlFunctionPrecomputationUpdateRequestBeanSchema.infer

export const JqlQueriesToParseSchema = type({
  queries: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .array()
    .describe('A list of queries to parse.'),
  '+': 'reject',
}).describe('A list of JQL queries to parse.')

export type JqlQueriesToParse = typeof JqlQueriesToParseSchema.infer

export const JqlQueryToSanitizeSchema = type({
  'accountId?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
    ),
  query: type('string').describe('The query to sanitize.'),
  '+': 'reject',
}).describe(
  'The JQL query to sanitize for the account ID. If the account ID is null, sanitizing is performed for an anonymous user.',
)

export type JqlQueryToSanitize = typeof JqlQueryToSanitizeSchema.infer

export const JqlQueriesToSanitizeSchema = type({
  queries: type(JqlQueryToSanitizeSchema)
    .array()
    .describe(
      'The list of JQL queries to sanitize. Must contain unique values. Maximum of 20 queries.',
    ),
  '+': 'reject',
}).describe('The list of JQL queries to sanitize for the given account IDs.')

export type JqlQueriesToSanitize = typeof JqlQueriesToSanitizeSchema.infer

export const JqlQueryOrderByClauseElementSchema = type({
  'direction?': type("'asc' | 'desc'").describe('The direction in which to order the results.'),
  field: JqlQueryFieldSchema,
  '+': 'reject',
}).describe('An element of the order-by JQL clause.')

export type JqlQueryOrderByClauseElement = typeof JqlQueryOrderByClauseElementSchema.infer

export const JqlQueryOrderByClauseSchema = type({
  fields: type(JqlQueryOrderByClauseElementSchema)
    .array()
    .describe('The list of order-by clause fields and their ordering directives.'),
  '+': 'reject',
}).describe('Details of the order-by JQL clause.')

export type JqlQueryOrderByClause = typeof JqlQueryOrderByClauseSchema.infer

export const JqlQuerySchema = type({
  'orderBy?': JqlQueryOrderByClauseSchema,
  'where?': JqlQueryClauseSchema,
  '+': 'reject',
}).describe('A parsed JQL query.')

export type JqlQuery = typeof JqlQuerySchema.infer

export const LicensedApplicationSchema = type({
  id: type('string').describe('The ID of the application.'),
  plan: type("'UNLICENSED' | 'FREE' | 'PAID'").describe('The licensing plan.'),
  '+': 'reject',
}).describe('Details about a licensed Jira application.')

export type LicensedApplication = typeof LicensedApplicationSchema.infer

export const LicenseSchema = type({
  applications: type(LicensedApplicationSchema)
    .array()
    .describe('The applications under this license.'),
  '+': 'reject',
}).describe('Details about a license for the Jira instance.')

export type License = typeof LicenseSchema.infer

export const LicenseMetricSchema = type({
  'key?': type('string').describe('The key of the license metric.'),
  'value?': type('string').describe('The value for the license metric.'),
  '+': 'reject',
}).describe('A license metric')

export type LicenseMetric = typeof LicenseMetricSchema.infer

export const LinkIssueRequestJsonBeanSchema = type({
  'comment?': CommentSchema,
  inwardIssue: LinkedIssueSchema,
  outwardIssue: LinkedIssueSchema,
  type: IssueLinkTypeSchema,
  '+': 'reject',
})

export type LinkIssueRequestJsonBean = typeof LinkIssueRequestJsonBeanSchema.infer

export const LocaleSchema = type({
  'locale?': type('string').describe(
    'The locale code. The Java the locale format is used: a two character language code (ISO 639), an underscore, and two letter country code (ISO 3166). For example, en\\_US represents a locale of English (United States). Required on create.',
  ),
  '+': 'reject',
}).describe('Details of a locale.')

export type Locale = typeof LocaleSchema.infer

export const MoveFieldBeanSchema = type({
  'after?': type('string.url').describe(
    "The ID of the screen tab field after which to place the moved screen tab field. Required if `position` isn't provided.",
  ),
  'position?': type("'Earlier' | 'Later' | 'First' | 'Last'").describe(
    "The named position to which the screen tab field should be moved. Required if `after` isn't provided.",
  ),
  '+': 'reject',
})

export type MoveFieldBean = typeof MoveFieldBeanSchema.infer

export const MultiIssueEntityPropertiesSchema = type({
  'issues?': type(IssueEntityPropertiesForMultiUpdateSchema)
    .array()
    .describe('A list of issue IDs and their respective properties.'),
  '+': 'reject',
}).describe(
  'A list of issues and their respective properties to set or update. See [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/) for more information.',
)

export type MultiIssueEntityProperties = typeof MultiIssueEntityPropertiesSchema.infer

export const MultipleCustomFieldValuesUpdateSchema = type({
  customField: type('string').describe(
    'The ID or key of the custom field. For example, `customfield_10010`.',
  ),
  issueIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('The list of issue IDs.'),
  value: type('unknown').describe(
    'The value for the custom field. The value must be compatible with the [custom field type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/#data-types) as follows:\n\n *  `string` the value must be a string.\n *  `number` the value must be a number.\n *  `datetime` the value must be a string that represents a date in the ISO format or the simplified extended ISO format. For example, `"2023-01-18T12:00:00-03:00"` or `"2023-01-18T12:00:00.000Z"`. However, the milliseconds part is ignored.\n *  `user` the value must be an object that contains the `accountId` field.\n *  `group` the value must be an object that contains the group `name` or `groupId` field. Because group names can change, we recommend using `groupId`.\n\nA list of appropriate values must be provided if the field is of the `list` [collection type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/#collection-types).',
  ),
  '+': 'reject',
}).describe('A custom field and its new value with a list of issue to update.')

export type MultipleCustomFieldValuesUpdate = typeof MultipleCustomFieldValuesUpdateSchema.infer

export const MultipleCustomFieldValuesUpdateDetailsSchema = type({
  'updates?': type(MultipleCustomFieldValuesUpdateSchema).array(),
  '+': 'reject',
}).describe('List of updates for a custom fields.')

export type MultipleCustomFieldValuesUpdateDetails =
  typeof MultipleCustomFieldValuesUpdateDetailsSchema.infer

export const NewUserDetailsSchema = type({
  'applicationKeys?': type('string[]').describe('Deprecated, do not use.'),
  'displayName?': type('string').describe(
    'This property is no longer available. If the user has an Atlassian account, their display name is not changed. If the user does not have an Atlassian account, they are sent an email asking them set up an account.',
  ),
  emailAddress: type('string').describe('The email address for the user.'),
  'key?': type('string').describe(
    'This property is no longer available. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  'name?': type('string').describe(
    'This property is no longer available. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  'password?': type('string').describe(
    'This property is no longer available. If the user has an Atlassian account, their password is not changed. If the user does not have an Atlassian account, they are sent an email asking them set up an account.',
  ),
  'self?': type('string').describe('The URL of the user.'),
  '+': 'delete',
}).describe('The user details.')

export type NewUserDetails = typeof NewUserDetailsSchema.infer

export const RestrictedPermissionSchema = type({
  'id?': type('string').describe(
    'The ID of the permission. Either `id` or `key` must be specified. Use [Get all permissions](#api-rest-api-3-permissions-get) to get the list of permissions.',
  ),
  'key?': type('string').describe(
    'The key of the permission. Either `id` or `key` must be specified. Use [Get all permissions](#api-rest-api-3-permissions-get) to get the list of permissions.',
  ),
  '+': 'delete',
}).describe('Details of the permission.')

export type RestrictedPermission = typeof RestrictedPermissionSchema.infer

export const NotificationRecipientsRestrictionsSchema = type({
  'groupIds?': type('string[]').describe(
    'List of groupId memberships required to receive the notification.',
  ),
  'groups?': type(GroupNameSchema)
    .array()
    .describe('List of group memberships required to receive the notification.'),
  'permissions?': type(RestrictedPermissionSchema)
    .array()
    .describe('List of permissions required to receive the notification.'),
  '+': 'reject',
}).describe('Details of the group membership or permissions needed to receive the notification.')

export type NotificationRecipientsRestrictions =
  typeof NotificationRecipientsRestrictionsSchema.infer

export const NotificationRecipientsSchema = type({
  'assignee?': type('boolean').describe(
    "Whether the notification should be sent to the issue's assignees.",
  ),
  'groupIds?': type('string[]').describe('List of groupIds to receive the notification.'),
  'groups?': type(GroupNameSchema).array().describe('List of groups to receive the notification.'),
  'reporter?': type('boolean').describe(
    "Whether the notification should be sent to the issue's reporter.",
  ),
  'users?': type(UserDetailsSchema).array().describe('List of users to receive the notification.'),
  'voters?': type('boolean').describe(
    "Whether the notification should be sent to the issue's voters.",
  ),
  'watchers?': type('boolean').describe(
    "Whether the notification should be sent to the issue's watchers.",
  ),
  '+': 'delete',
}).describe('Details of the users and groups to receive the notification.')

export type NotificationRecipients = typeof NotificationRecipientsSchema.infer

export const NotificationSchema = type({
  'htmlBody?': type('string').describe('The HTML body of the email notification for the issue.'),
  'restrict?': NotificationRecipientsRestrictionsSchema.describe(
    'Restricts the notifications to users with the specified permissions.',
  ),
  'subject?': type('string').describe(
    'The subject of the email notification for the issue. If this is not specified, then the subject is set to the issue key and summary.',
  ),
  'textBody?': type('string').describe(
    'The plain text body of the email notification for the issue.',
  ),
  'to?': NotificationRecipientsSchema.describe(
    'The recipients of the email notification for the issue.',
  ),
  '+': 'delete',
}).describe('Details about a notification.')

export type Notification = typeof NotificationSchema.infer

export const NotificationEventSchema = scope({
  NotificationEventSchema: [
    {
      'description?': ['string', '@', 'The description of the event.'],
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The ID of the event. The event can be a [Jira system event](https://confluence.atlassian.com/x/8YdKLg#Creatinganotificationscheme-eventsEvents) or a [custom event](https://confluence.atlassian.com/x/AIlKLg).',
        ),
      'name?': ['string', '@', 'The name of the event.'],
      'templateEvent?': [
        'NotificationEventSchema',
        '@',
        'The template of the event. Only custom events configured by Jira administrators have template.',
      ],
      '+': 'reject',
    },
    '@',
    'Details about a notification event.',
  ],
}).export().NotificationEventSchema

export type NotificationEvent = typeof NotificationEventSchema.infer

export const NotificationSchemeEventSchema = type({
  'event?': NotificationEventSchema,
  'notifications?': type(EventNotificationSchema).array(),
  '+': 'reject',
}).describe('Details about a notification scheme event.')

export type NotificationSchemeEvent = typeof NotificationSchemeEventSchema.infer

export const NotificationSchemeSchema = type({
  'description?': type('string').describe('The description of the notification scheme.'),
  'expand?': type('string').describe(
    'Expand options that include additional notification scheme details in the response.',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the notification scheme.'),
  'name?': type('string').describe('The name of the notification scheme.'),
  'notificationSchemeEvents?': type(NotificationSchemeEventSchema)
    .array()
    .describe('The notification events and associated recipients.'),
  'projects?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('The list of project IDs associated with the notification scheme.'),
  'scope?': ScopeSchema.describe('The scope of the notification scheme.'),
  'self?': 'string',
  '+': 'reject',
}).describe('Details about a notification scheme.')

export type NotificationScheme = typeof NotificationSchemeSchema.infer

export const NotificationSchemeAndProjectMappingJsonBeanSchema = type({
  'notificationSchemeId?': 'string',
  'projectId?': 'string',
  '+': 'reject',
})

export type NotificationSchemeAndProjectMappingJsonBean =
  typeof NotificationSchemeAndProjectMappingJsonBeanSchema.infer

export const NotificationSchemeIdSchema = type({
  id: type('string').describe('The ID of a notification scheme.'),
  '+': 'delete',
}).describe('The ID of a notification scheme.')

export type NotificationSchemeId = typeof NotificationSchemeIdSchema.infer

export const OperationMessageSchema = type({
  message: type('string').describe('The human-readable message that describes the result.'),
  statusCode: type('number.integer').describe('The status code of the response.'),
  '+': 'reject',
})

export type OperationMessage = typeof OperationMessageSchema.infer

export const OrderOfCustomFieldOptionsSchema = type({
  'after?': type('string').describe(
    "The ID of the custom field option or cascading option to place the moved options after. Required if `position` isn't provided.",
  ),
  customFieldOptionIds: type('string[]').describe(
    'A list of IDs of custom field options to move. The order of the custom field option IDs in the list is the order they are given after the move. The list must contain custom field options or cascading options, but not both.',
  ),
  'position?': type("'First' | 'Last'").describe(
    "The position the custom field options should be moved to. Required if `after` isn't provided.",
  ),
  '+': 'reject',
}).describe('An ordered list of custom field option IDs and information on where to move them.')

export type OrderOfCustomFieldOptions = typeof OrderOfCustomFieldOptionsSchema.infer

export const OrderOfIssueTypesSchema = type({
  'after?': type('string').describe(
    "The ID of the issue type to place the moved issue types after. Required if `position` isn't provided.",
  ),
  issueTypeIds: type('string[]').describe(
    'A list of the issue type IDs to move. The order of the issue type IDs in the list is the order they are given after the move.',
  ),
  'position?': type("'First' | 'Last'").describe(
    "The position the issue types should be moved to. Required if `after` isn't provided.",
  ),
  '+': 'reject',
}).describe('An ordered list of issue type IDs and information about where to move them.')

export type OrderOfIssueTypes = typeof OrderOfIssueTypesSchema.infer

export const PageBeanChangelogSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(ChangelogSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanChangelog = typeof PageBeanChangelogSchema.infer

export const PageBeanCommentSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(CommentSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanComment = typeof PageBeanCommentSchema.infer

export const PageBeanComponentWithIssueCountSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(ComponentWithIssueCountSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanComponentWithIssueCount = typeof PageBeanComponentWithIssueCountSchema.infer

export const PageBeanContextSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(ContextSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanContext = typeof PageBeanContextSchema.infer

export const PageBeanContextForProjectAndIssueTypeSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(ContextForProjectAndIssueTypeSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanContextForProjectAndIssueType =
  typeof PageBeanContextForProjectAndIssueTypeSchema.infer

export const PageBeanContextualConfigurationSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(ContextualConfigurationSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanContextualConfiguration = typeof PageBeanContextualConfigurationSchema.infer

export const PageBeanCustomFieldContextSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(CustomFieldContextSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanCustomFieldContext = typeof PageBeanCustomFieldContextSchema.infer

export const PageBeanCustomFieldContextDefaultValueSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(CustomFieldContextDefaultValueSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanCustomFieldContextDefaultValue =
  typeof PageBeanCustomFieldContextDefaultValueSchema.infer

export const PageBeanCustomFieldContextOptionSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(CustomFieldContextOptionSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanCustomFieldContextOption = typeof PageBeanCustomFieldContextOptionSchema.infer

export const PageBeanCustomFieldContextProjectMappingSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(CustomFieldContextProjectMappingSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanCustomFieldContextProjectMapping =
  typeof PageBeanCustomFieldContextProjectMappingSchema.infer

export const PageBeanDashboardSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(DashboardSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanDashboard = typeof PageBeanDashboardSchema.infer

export const PageBeanFieldSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(FieldSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanField = typeof PageBeanFieldSchema.infer

export const PageBeanFieldConfigurationDetailsSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(FieldConfigurationDetailsSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanFieldConfigurationDetails = typeof PageBeanFieldConfigurationDetailsSchema.infer

export const PageBeanFieldConfigurationIssueTypeItemSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(FieldConfigurationIssueTypeItemSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanFieldConfigurationIssueTypeItem =
  typeof PageBeanFieldConfigurationIssueTypeItemSchema.infer

export const PageBeanFieldConfigurationItemSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(FieldConfigurationItemSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanFieldConfigurationItem = typeof PageBeanFieldConfigurationItemSchema.infer

export const PageBeanFieldConfigurationSchemeSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(FieldConfigurationSchemeSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanFieldConfigurationScheme = typeof PageBeanFieldConfigurationSchemeSchema.infer

export const PageBeanFieldConfigurationSchemeProjectsSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(FieldConfigurationSchemeProjectsSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanFieldConfigurationSchemeProjects =
  typeof PageBeanFieldConfigurationSchemeProjectsSchema.infer

export const PageBeanFilterDetailsSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(FilterDetailsSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanFilterDetails = typeof PageBeanFilterDetailsSchema.infer

export const PageBeanGroupDetailsSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(GroupDetailsSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanGroupDetails = typeof PageBeanGroupDetailsSchema.infer

export const PageBeanIssueFieldOptionSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(IssueFieldOptionSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanIssueFieldOption = typeof PageBeanIssueFieldOptionSchema.infer

export const PageBeanIssueSecurityLevelMemberSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(IssueSecurityLevelMemberSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanIssueSecurityLevelMember = typeof PageBeanIssueSecurityLevelMemberSchema.infer

export const PageBeanIssueTypeSchemeSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(IssueTypeSchemeSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanIssueTypeScheme = typeof PageBeanIssueTypeSchemeSchema.infer

export const PageBeanIssueTypeSchemeMappingSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(IssueTypeSchemeMappingSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanIssueTypeSchemeMapping = typeof PageBeanIssueTypeSchemeMappingSchema.infer

export const PageBeanIssueTypeSchemeProjectsSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(IssueTypeSchemeProjectsSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanIssueTypeSchemeProjects = typeof PageBeanIssueTypeSchemeProjectsSchema.infer

export const PageBeanIssueTypeScreenSchemeSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(IssueTypeScreenSchemeSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanIssueTypeScreenScheme = typeof PageBeanIssueTypeScreenSchemeSchema.infer

export const PageBeanIssueTypeScreenSchemeItemSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(IssueTypeScreenSchemeItemSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanIssueTypeScreenSchemeItem = typeof PageBeanIssueTypeScreenSchemeItemSchema.infer

export const PageBeanIssueTypeScreenSchemesProjectsSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(IssueTypeScreenSchemesProjectsSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanIssueTypeScreenSchemesProjects =
  typeof PageBeanIssueTypeScreenSchemesProjectsSchema.infer

export const PageBeanIssueTypeToContextMappingSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(IssueTypeToContextMappingSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanIssueTypeToContextMapping = typeof PageBeanIssueTypeToContextMappingSchema.infer

export const PageBeanJqlFunctionPrecomputationBeanSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(JqlFunctionPrecomputationBeanSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanJqlFunctionPrecomputationBean =
  typeof PageBeanJqlFunctionPrecomputationBeanSchema.infer

export const PageBeanNotificationSchemeSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(NotificationSchemeSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanNotificationScheme = typeof PageBeanNotificationSchemeSchema.infer

export const PageBeanNotificationSchemeAndProjectMappingJsonBeanSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(NotificationSchemeAndProjectMappingJsonBeanSchema)
    .array()
    .describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanNotificationSchemeAndProjectMappingJsonBean =
  typeof PageBeanNotificationSchemeAndProjectMappingJsonBeanSchema.infer

export const PageBeanPrioritySchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(PrioritySchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanPriority = typeof PageBeanPrioritySchema.infer

export const PageBeanProjectSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(ProjectSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanProject = typeof PageBeanProjectSchema.infer

export const PageBeanProjectDetailsSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(ProjectDetailsSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanProjectDetails = typeof PageBeanProjectDetailsSchema.infer

export const ResolutionJsonBeanSchema = type({
  'default?': 'boolean',
  'description?': 'string',
  'iconUrl?': 'string',
  'id?': 'string',
  'name?': 'string',
  'self?': 'string',
  '+': 'reject',
})

export type ResolutionJsonBean = typeof ResolutionJsonBeanSchema.infer

export const PageBeanResolutionJsonBeanSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(ResolutionJsonBeanSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanResolutionJsonBean = typeof PageBeanResolutionJsonBeanSchema.infer

export const ScreenSchema = type({
  'description?': type('string').describe('The description of the screen.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the screen.'),
  'name?': type('string').describe('The name of the screen.'),
  'scope?': ScopeSchema.describe('The scope of the screen.'),
  '+': 'reject',
}).describe('A screen.')

export type Screen = typeof ScreenSchema.infer

export const PageBeanScreenSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(ScreenSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanScreen = typeof PageBeanScreenSchema.infer

export const ScreenTypesSchema = type({
  'create?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the create screen.'),
  'default?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the default screen. Required when creating a screen scheme.'),
  'edit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the edit screen.'),
  'view?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the view screen.'),
  defaultScreen: 'unknown',
  '+': 'reject',
}).describe('The IDs of the screens for the screen types of the screen scheme.')

export type ScreenTypes = typeof ScreenTypesSchema.infer

export const ScreenSchemeSchema = type({
  'description?': type('string').describe('The description of the screen scheme.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the screen scheme.'),
  'issueTypeScreenSchemes?': PageBeanIssueTypeScreenSchemeSchema.describe(
    'Details of the issue type screen schemes associated with the screen scheme.',
  ),
  'name?': type('string').describe('The name of the screen scheme.'),
  'screens?': ScreenTypesSchema.describe(
    'The IDs of the screens for the screen types of the screen scheme.',
  ),
  '+': 'reject',
}).describe('A screen scheme.')

export type ScreenScheme = typeof ScreenSchemeSchema.infer

export const PageBeanScreenSchemeSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(ScreenSchemeSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanScreenScheme = typeof PageBeanScreenSchemeSchema.infer

export const ScreenableTabSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the screen tab.'),
  name: type('string').describe(
    'The name of the screen tab. The maximum length is 255 characters.',
  ),
  '+': 'reject',
}).describe('A screen tab.')

export type ScreenableTab = typeof ScreenableTabSchema.infer

export const ScreenWithTabSchema = type({
  'description?': type('string').describe('The description of the screen.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the screen.'),
  'name?': type('string').describe('The name of the screen.'),
  'scope?': ScopeSchema.describe('The scope of the screen.'),
  'tab?': ScreenableTabSchema.describe('The tab for the screen.'),
  '+': 'reject',
}).describe('A screen with tab details.')

export type ScreenWithTab = typeof ScreenWithTabSchema.infer

export const PageBeanScreenWithTabSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(ScreenWithTabSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanScreenWithTab = typeof PageBeanScreenWithTabSchema.infer

export const PageBeanStringSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type('string[]').describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanString = typeof PageBeanStringSchema.infer

export const UiModificationDetailsSchema = type({
  'contexts?': type(UiModificationContextDetailsSchema)
    .array()
    .describe('List of contexts of the UI modification. The maximum number of contexts is 1000.'),
  'data?': type('string').describe(
    'The data of the UI modification. The maximum size of the data is 50000 characters.',
  ),
  'description?': type('string').describe(
    'The description of the UI modification. The maximum length is 255 characters.',
  ),
  id: type('string').describe('The ID of the UI modification.'),
  name: type('string').describe(
    'The name of the UI modification. The maximum length is 255 characters.',
  ),
  self: type('string').describe('The URL of the UI modification.'),
  '+': 'reject',
}).describe('The details of a UI modification.')

export type UiModificationDetails = typeof UiModificationDetailsSchema.infer

export const PageBeanUiModificationDetailsSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(UiModificationDetailsSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanUiModificationDetails = typeof PageBeanUiModificationDetailsSchema.infer

export const PageBeanUserSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(UserSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanUser = typeof PageBeanUserSchema.infer

export const PageBeanUserDetailsSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(UserDetailsSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanUserDetails = typeof PageBeanUserDetailsSchema.infer

export const UserKeySchema = type({
  'accountId?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*. Returns *unknown* if the record is deleted and corrupted, for example, as the result of a server import.',
    ),
  'key?': type('string').describe(
    'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  '+': 'reject',
}).describe('List of user account IDs.')

export type UserKey = typeof UserKeySchema.infer

export const PageBeanUserKeySchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(UserKeySchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanUserKey = typeof PageBeanUserKeySchema.infer

export const PageBeanVersionSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(VersionSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanVersion = typeof PageBeanVersionSchema.infer

export const WebhookSchema = type({
  events: type(
    "'jira:issue_created' | 'jira:issue_updated' | 'jira:issue_deleted' | 'comment_created' | 'comment_updated' | 'comment_deleted' | 'issue_property_set' | 'issue_property_deleted'",
  )
    .array()
    .describe('The Jira events that trigger the webhook.'),
  'expirationDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The date after which the webhook is no longer sent. Use [Extend webhook life](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-webhooks/#api-rest-api-3-webhook-refresh-put) to extend the date.',
    ),
  'fieldIdsFilter?': type(
    type('string').describe(
      'A list of field IDs. When the issue changelog contains any of the fields, the webhook <code>jira:issue_updated</code> is sent. If this parameter is not present, the app is notified about all field updates.',
    ),
  )
    .array()
    .describe(
      'A list of field IDs. When the issue changelog contains any of the fields, the webhook `jira:issue_updated` is sent. If this parameter is not present, the app is notified about all field updates.',
    ),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the webhook.'),
  'issuePropertyKeysFilter?': type(
    type('string').describe(
      'A list of issue property keys. A change of those issue properties triggers the <code>issue_property_set</code> or <code>issue_property_deleted</code> webhooks. If this parameter is not present, the app is notified about all issue property updates.',
    ),
  )
    .array()
    .describe(
      'A list of issue property keys. A change of those issue properties triggers the `issue_property_set` or `issue_property_deleted` webhooks. If this parameter is not present, the app is notified about all issue property updates.',
    ),
  jqlFilter: type('string').describe(
    'The JQL filter that specifies which issues the webhook is sent for.',
  ),
  '+': 'reject',
}).describe('A webhook.')

export type Webhook = typeof WebhookSchema.infer

export const PageBeanWebhookSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(WebhookSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanWebhook = typeof PageBeanWebhookSchema.infer

export const PublishedWorkflowIdSchema = type({
  'entityId?': type('string').describe('The entity ID of the workflow.'),
  name: type('string').describe('The name of the workflow.'),
  '+': 'reject',
}).describe('Properties that identify a published workflow.')

export type PublishedWorkflowId = typeof PublishedWorkflowIdSchema.infer

export const WorkflowOperationsSchema = type({
  canDelete: type('boolean').describe('Whether the workflow can be deleted.'),
  canEdit: type('boolean').describe('Whether the workflow can be updated.'),
  '+': 'reject',
}).describe('Operations allowed on a workflow')

export type WorkflowOperations = typeof WorkflowOperationsSchema.infer

export const WorkflowSchemeIdNameSchema = type({
  id: type('string').describe('The ID of the workflow scheme.'),
  name: type('string').describe('The name of the workflow scheme.'),
  '+': 'reject',
}).describe('The ID and the name of the workflow scheme.')

export type WorkflowSchemeIdName = typeof WorkflowSchemeIdNameSchema.infer

export const WorkflowStatusSchema = type({
  id: type('string').describe('The ID of the issue status.'),
  name: type('string').describe('The name of the status in the workflow.'),
  'properties?': type({
    '[string]': type('unknown').describe(
      'Additional properties that modify the behavior of issues in this status. Supports the properties <code>jira.issue.editable</code> and <code>issueEditable</code> (deprecated) that indicate whether issues are editable.',
    ),
  }).describe(
    'Additional properties that modify the behavior of issues in this status. Supports the properties `jira.issue.editable` and `issueEditable` (deprecated) that indicate whether issues are editable.',
  ),
  '+': 'reject',
}).describe('Details of a workflow status.')

export type WorkflowStatus = typeof WorkflowStatusSchema.infer

export const WorkflowSimpleConditionSchema = type({
  'configuration?': type({}).describe('EXPERIMENTAL. The configuration of the transition rule.'),
  nodeType: 'string',
  type: type('string').describe('The type of the transition rule.'),
}).describe('A workflow transition rule condition. This object returns `nodeType` as `simple`.')

export type WorkflowSimpleCondition = typeof WorkflowSimpleConditionSchema.infer

export const WorkflowConditionSchema = scope({
  WorkflowSimpleConditionSchema: WorkflowSimpleConditionSchema,
  WorkflowConditionSchema: [
    [
      ['WorkflowSimpleConditionSchema', '&', { nodeType: "'simple'" }],
      '|',
      ['WorkflowCompoundConditionSchema', '&', { nodeType: "'compound'" }],
    ],
    '@',
    'The workflow transition rule conditions tree.',
  ],
  WorkflowCompoundConditionSchema: [
    {
      conditions: ['WorkflowConditionSchema[]', '@', 'The list of workflow conditions.'],
      nodeType: 'string',
      operator: ["'AND' | 'OR'", '@', 'The compound condition operator.'],
    },
    '@',
    'A compound workflow transition rule condition. This object returns `nodeType` as `compound`.',
  ],
}).export().WorkflowConditionSchema

export type WorkflowCondition = typeof WorkflowConditionSchema.infer

export const WorkflowCompoundConditionSchema = scope({
  WorkflowSimpleConditionSchema: WorkflowSimpleConditionSchema,
  WorkflowConditionSchema: [
    [
      ['WorkflowSimpleConditionSchema', '&', { nodeType: "'simple'" }],
      '|',
      ['WorkflowCompoundConditionSchema', '&', { nodeType: "'compound'" }],
    ],
    '@',
    'The workflow transition rule conditions tree.',
  ],
  WorkflowCompoundConditionSchema: [
    {
      conditions: ['WorkflowConditionSchema[]', '@', 'The list of workflow conditions.'],
      nodeType: 'string',
      operator: ["'AND' | 'OR'", '@', 'The compound condition operator.'],
    },
    '@',
    'A compound workflow transition rule condition. This object returns `nodeType` as `compound`.',
  ],
}).export().WorkflowCompoundConditionSchema

export type WorkflowCompoundCondition = typeof WorkflowCompoundConditionSchema.infer

export const WorkflowTransitionRuleSchema = type({
  'configuration?': type('unknown').describe(
    'EXPERIMENTAL. The configuration of the transition rule.',
  ),
  type: type('string').describe('The type of the transition rule.'),
  '+': 'reject',
}).describe('A workflow transition rule.')

export type WorkflowTransitionRule = typeof WorkflowTransitionRuleSchema.infer

export const WorkflowRulesSchema = type({
  'conditionsTree?': WorkflowConditionSchema,
  'postFunctions?': type(WorkflowTransitionRuleSchema)
    .array()
    .describe('The workflow post functions.'),
  'validators?': type(WorkflowTransitionRuleSchema).array().describe('The workflow validators.'),
  '+': 'reject',
}).describe('A collection of transition rules.')

export type WorkflowRules = typeof WorkflowRulesSchema.infer

export const TransitionScreenDetailsSchema = type({
  id: type('string').describe('The ID of the screen.'),
  'name?': type('string').describe('The name of the screen.'),
  '+': 'reject',
}).describe('The details of a transition screen.')

export type TransitionScreenDetails = typeof TransitionScreenDetailsSchema.infer

export const TransitionSchema = type({
  description: type('string').describe('The description of the transition.'),
  from: type(type('string').describe('The statuses the transition can start from.'))
    .array()
    .describe('The statuses the transition can start from.'),
  id: type('string').describe('The ID of the transition.'),
  name: type('string').describe('The name of the transition.'),
  'properties?': type({
    '[string]': type('unknown').describe('The properties of the transition.'),
  }).describe('The properties of the transition.'),
  'rules?': WorkflowRulesSchema,
  'screen?': TransitionScreenDetailsSchema,
  to: type('string').describe('The status the transition goes to.'),
  type: type("'global' | 'initial' | 'directed'").describe('The type of the transition.'),
  '+': 'reject',
}).describe('Details of a workflow transition.')

export type Transition = typeof TransitionSchema.infer

export const WorkflowSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation date of the workflow.'),
  description: type('string').describe('The description of the workflow.'),
  'hasDraftWorkflow?': type('boolean').describe('Whether the workflow has a draft version.'),
  id: PublishedWorkflowIdSchema,
  'isDefault?': type('boolean').describe('Whether this is the default workflow.'),
  'operations?': WorkflowOperationsSchema,
  'projects?': type(ProjectDetailsSchema)
    .array()
    .describe('The projects the workflow is assigned to, through workflow schemes.'),
  'schemes?': type(WorkflowSchemeIdNameSchema)
    .array()
    .describe('The workflow schemes the workflow is assigned to.'),
  'statuses?': type(WorkflowStatusSchema).array().describe('The statuses of the workflow.'),
  'transitions?': type(TransitionSchema).array().describe('The transitions of the workflow.'),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last edited date of the workflow.'),
  '+': 'reject',
}).describe('Details about a workflow.')

export type Workflow = typeof WorkflowSchema.infer

export const PageBeanWorkflowSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(WorkflowSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanWorkflow = typeof PageBeanWorkflowSchema.infer

export const PageBeanWorkflowSchemeSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(WorkflowSchemeSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanWorkflowScheme = typeof PageBeanWorkflowSchemeSchema.infer

export const WorkflowIdSchema = type({
  draft: type('boolean').describe('Whether the workflow is in the draft state.'),
  name: type('string').describe('The name of the workflow.'),
  '+': 'reject',
}).describe('Properties that identify a workflow.')

export type WorkflowId = typeof WorkflowIdSchema.infer

export const WorkflowTransitionRulesSchema = type({
  'conditions?': type(ConnectWorkflowTransitionRuleSchema)
    .array()
    .describe('The list of conditions within the workflow.'),
  'postFunctions?': type(ConnectWorkflowTransitionRuleSchema)
    .array()
    .describe('The list of post functions within the workflow.'),
  'validators?': type(ConnectWorkflowTransitionRuleSchema)
    .array()
    .describe('The list of validators within the workflow.'),
  workflowId: WorkflowIdSchema,
  '+': 'reject',
}).describe('A workflow with transition rules.')

export type WorkflowTransitionRules = typeof WorkflowTransitionRulesSchema.infer

export const PageBeanWorkflowTransitionRulesSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(WorkflowTransitionRulesSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanWorkflowTransitionRules = typeof PageBeanWorkflowTransitionRulesSchema.infer

export const PageOfCommentsSchema = type({
  'comments?': type(CommentSchema).array().describe('The list of comments.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  '+': 'delete',
}).describe('A page of comments.')

export type PageOfComments = typeof PageOfCommentsSchema.infer

export const PageOfDashboardsSchema = type({
  'dashboards?': type(DashboardSchema).array().describe('List of dashboards.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of results that could be on the page.',
  ),
  'next?': type('string').describe('The URL of the next page of results, if any.'),
  'prev?': type('string').describe('The URL of the previous page of results, if any.'),
  'startAt?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the first item returned on the page.',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of results on the page.',
  ),
  '+': 'reject',
}).describe('A page containing dashboard details.')

export type PageOfDashboards = typeof PageOfDashboardsSchema.infer

export const PageOfStatusesSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string').describe('The URL of the next page of results, if any.'),
  'self?': type('string').describe('The URL of this page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned on the page.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of items that satisfy the search.'),
  'values?': type(JiraStatusSchema).array().describe('The list of items.'),
  '+': 'reject',
})

export type PageOfStatuses = typeof PageOfStatusesSchema.infer

export const WorklogSchema = type({
  'author?': UserDetailsSchema.describe('Details of the user who created the worklog.'),
  'comment?': type('unknown').describe(
    'A comment about the worklog in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/). Optional when creating or updating a worklog.',
  ),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The datetime on which the worklog was created.'),
  'id?': type('string').describe('The ID of the worklog record.'),
  'issueId?': type('string').describe('The ID of the issue this worklog is for.'),
  'properties?': type(EntityPropertySchema)
    .array()
    .describe(
      'Details of properties for the worklog. Optional when creating or updating a worklog.',
    ),
  'self?': type('string.url').describe('The URL of the worklog item.'),
  'started?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The datetime on which the worklog effort was started. Required when creating a worklog. Optional when updating a worklog.',
  ),
  'timeSpent?': type('string').describe(
    "The time spent working on the issue as days (\\#d), hours (\\#h), or minutes (\\#m or \\#). Required when creating a worklog if `timeSpentSeconds` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpentSecond` is provided.",
  ),
  'timeSpentSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "The time in seconds spent working on the issue. Required when creating a worklog if `timeSpent` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpent` is provided.",
    ),
  'updateAuthor?': UserDetailsSchema.describe('Details of the user who last updated the worklog.'),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The datetime on which the worklog was last updated.'),
  'visibility?': VisibilitySchema.describe(
    'Details about any restrictions in the visibility of the worklog. Optional when creating or updating a worklog.',
  ),
  '+': 'delete',
}).describe('Details of a worklog.')

export type Worklog = typeof WorklogSchema.infer

export const PageOfWorklogsSchema = type({
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of results that could be on the page.',
  ),
  'startAt?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the first item returned on the page.',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of results on the page.',
  ),
  'worklogs?': type(WorklogSchema).array().describe('List of worklogs.'),
  '+': 'delete',
}).describe('Paginated list of worklog details')

export type PageOfWorklogs = typeof PageOfWorklogsSchema.infer

export const PaginatedResponseCommentSchema = type({
  'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'results?': type(CommentSchema).array(),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type PaginatedResponseComment = typeof PaginatedResponseCommentSchema.infer

export const ParsedJqlQuerySchema = type({
  'errors?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The list of syntax or validation errors.'),
  query: type('string').describe('The JQL query that was parsed and validated.'),
  'structure?': JqlQuerySchema.describe(
    'The syntax tree of the query. Empty if the query was invalid.',
  ),
  '+': 'reject',
}).describe('Details of a parsed JQL query.')

export type ParsedJqlQuery = typeof ParsedJqlQuerySchema.infer

export const ParsedJqlQueriesSchema = type({
  queries: type(ParsedJqlQuerySchema).array().describe('A list of parsed JQL queries.'),
  '+': 'reject',
}).describe('A list of parsed JQL queries.')

export type ParsedJqlQueries = typeof ParsedJqlQueriesSchema.infer

export const PermissionGrantSchema = type({
  'holder?': PermissionHolderSchema.describe(
    'The user or group being granted the permission. It consists of a `type`, a type-dependent `parameter` and a type-dependent `value`. See [Holder object](../api-group-permission-schemes/#holder-object) in *Get all permission schemes* for more information.',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the permission granted details.'),
  'permission?': type('string').describe(
    'The permission to grant. This permission can be one of the built-in permissions or a custom permission added by an app. See [Built-in permissions](../api-group-permission-schemes/#built-in-permissions) in *Get all permission schemes* for more information about the built-in permissions. See the [project permission](https://developer.atlassian.com/cloud/jira/platform/modules/project-permission/) and [global permission](https://developer.atlassian.com/cloud/jira/platform/modules/global-permission/) module documentation for more information about custom permissions.',
  ),
  'self?': type('string.url').describe('The URL of the permission granted details.'),
  '+': 'reject',
}).describe('Details about a permission granted to a user or group.')

export type PermissionGrant = typeof PermissionGrantSchema.infer

export const PermissionGrantsSchema = type({
  'expand?': type('string').describe(
    'Expand options that include additional permission grant details in the response.',
  ),
  'permissions?': type(PermissionGrantSchema).array().describe('Permission grants list.'),
  '+': 'reject',
}).describe('List of permission grants.')

export type PermissionGrants = typeof PermissionGrantsSchema.infer

export const PermissionSchemeSchema = type({
  'description?': type('string').describe('A description for the permission scheme.'),
  'expand?': type('string').describe('The expand options available for the permission scheme.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the permission scheme.'),
  name: type('string').describe('The name of the permission scheme. Must be unique.'),
  'permissions?': type(PermissionGrantSchema)
    .array()
    .describe(
      'The permission scheme to create or update. See [About permission schemes and grants](../api-group-permission-schemes/#about-permission-schemes-and-grants) for more information.',
    ),
  'scope?': ScopeSchema.describe('The scope of the permission scheme.'),
  'self?': type('string.url').describe('The URL of the permission scheme.'),
  '+': 'delete',
}).describe('Details of a permission scheme.')

export type PermissionScheme = typeof PermissionSchemeSchema.infer

export const PermissionSchemesSchema = type({
  'permissionSchemes?': type(PermissionSchemeSchema).array().describe('Permission schemes list.'),
  '+': 'reject',
}).describe('List of all permission schemes.')

export type PermissionSchemes = typeof PermissionSchemesSchema.infer

export const UserPermissionSchema = type({
  'deprecatedKey?': type('boolean').describe(
    'Indicate whether the permission key is deprecated. Note that deprecated keys cannot be used in the `permissions parameter of Get my permissions. Deprecated keys are not returned by Get all permissions.`',
  ),
  'description?': type('string').describe('The description of the permission.'),
  'havePermission?': type('boolean').describe(
    'Whether the permission is available to the user in the queried context.',
  ),
  'id?': type('string').describe(
    'The ID of the permission. Either `id` or `key` must be specified. Use [Get all permissions](#api-rest-api-3-permissions-get) to get the list of permissions.',
  ),
  'key?': type('string').describe(
    'The key of the permission. Either `id` or `key` must be specified. Use [Get all permissions](#api-rest-api-3-permissions-get) to get the list of permissions.',
  ),
  'name?': type('string').describe('The name of the permission.'),
  'type?': type("'GLOBAL' | 'PROJECT'").describe('The type of the permission.'),
  '+': 'delete',
}).describe('Details of a permission and its availability to a user.')

export type UserPermission = typeof UserPermissionSchema.infer

export const PermissionsSchema = type({
  'permissions?': type({ '[string]': UserPermissionSchema }).describe('List of permissions.'),
  '+': 'reject',
}).describe('Details about permissions.')

export type Permissions = typeof PermissionsSchema.infer

export const PermissionsKeysBeanSchema = type({
  permissions: type('string[]').describe('A list of permission keys.'),
  '+': 'reject',
})

export type PermissionsKeysBean = typeof PermissionsKeysBeanSchema.infer

export const ProjectIdentifierBeanSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the project.'),
  'key?': type('string').describe('The key of the project.'),
  '+': 'reject',
}).describe('The identifiers for a project.')

export type ProjectIdentifierBean = typeof ProjectIdentifierBeanSchema.infer

export const PermittedProjectsSchema = type({
  'projects?': type(ProjectIdentifierBeanSchema).array().describe('A list of projects.'),
  '+': 'reject',
}).describe('A list of projects in which a user is granted permissions.')

export type PermittedProjects = typeof PermittedProjectsSchema.infer

export const PriorityIdSchema = type({
  id: type('string').describe('The ID of the issue priority.'),
  '+': 'delete',
}).describe('The ID of an issue priority.')

export type PriorityId = typeof PriorityIdSchema.infer

export const ProjectAvatarsSchema = type({
  'custom?': type(AvatarSchema)
    .array()
    .describe('List of avatars added to Jira. These avatars may be deleted.'),
  'system?': type(AvatarSchema)
    .array()
    .describe('List of avatars included with Jira. These avatars cannot be deleted.'),
  '+': 'reject',
}).describe('List of project avatars.')

export type ProjectAvatars = typeof ProjectAvatarsSchema.infer

export const ProjectEmailAddressSchema = type({
  'emailAddress?': type('string').describe('The email address.'),
  'emailAddressStatus?': type('string[]').describe(
    'When using a custom domain, the status of the email address.',
  ),
  '+': 'reject',
}).describe("A project's sender email address.")

export type ProjectEmailAddress = typeof ProjectEmailAddressSchema.infer

export const ProjectFeatureStateSchema = type({
  'state?': type("'ENABLED' | 'DISABLED' | 'COMING_SOON'").describe('The feature state.'),
  '+': 'reject',
}).describe('Details of the feature state.')

export type ProjectFeatureState = typeof ProjectFeatureStateSchema.infer

export const ProjectIdentifiersSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the created project.'),
  key: type('string').describe('The key of the created project.'),
  self: type('string.url').describe('The URL of the created project.'),
  '+': 'reject',
}).describe('Identifiers for a project.')

export type ProjectIdentifiers = typeof ProjectIdentifiersSchema.infer

export const ProjectIdsSchema = type({
  projectIds: type('string[]').describe('The IDs of projects.'),
  '+': 'reject',
}).describe('A list of project IDs.')

export type ProjectIds = typeof ProjectIdsSchema.infer

export const SecurityLevelSchema = type({
  'description?': type('string').describe('The description of the issue level security item.'),
  'id?': type('string').describe('The ID of the issue level security item.'),
  'isDefault?': type('boolean').describe('Whether the issue level security item is the default.'),
  'issueSecuritySchemeId?': type('string').describe('The ID of the issue level security scheme.'),
  'name?': type('string').describe('The name of the issue level security item.'),
  'self?': type('string').describe('The URL of the issue level security item.'),
  '+': 'reject',
}).describe('Details of an issue level security item.')

export type SecurityLevel = typeof SecurityLevelSchema.infer

export const ProjectIssueSecurityLevelsSchema = type({
  levels: type(SecurityLevelSchema).array().describe('Issue level security items list.'),
  '+': 'reject',
}).describe('List of issue level security items in a project.')

export type ProjectIssueSecurityLevels = typeof ProjectIssueSecurityLevelsSchema.infer

export const ProjectIssueTypesHierarchyLevelSchema = type({
  'entityId?': type('string.uuid').describe(
    'The ID of the issue type hierarchy level. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
  ),
  'issueTypes?': type(IssueTypeInfoSchema)
    .array()
    .describe('The list of issue types in the hierarchy level.'),
  'level?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The level of the issue type hierarchy level.',
  ),
  'name?': type('string').describe('The name of the issue type hierarchy level.'),
  '+': 'reject',
}).describe('Details of an issue type hierarchy level.')

export type ProjectIssueTypesHierarchyLevel = typeof ProjectIssueTypesHierarchyLevelSchema.infer

export const ProjectIssueTypeHierarchySchema = type({
  'hierarchy?': type(ProjectIssueTypesHierarchyLevelSchema)
    .array()
    .describe('Details of an issue type hierarchy level.'),
  'projectId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the project.'),
  '+': 'reject',
}).describe('The hierarchy of issue types within a project.')

export type ProjectIssueTypeHierarchy = typeof ProjectIssueTypeHierarchySchema.infer

export const ProjectIssueTypeMappingSchema = type({
  issueTypeId: type('string').describe('The ID of the issue type.'),
  projectId: type('string').describe('The ID of the project.'),
  '+': 'reject',
}).describe('The project and issue type mapping.')

export type ProjectIssueTypeMapping = typeof ProjectIssueTypeMappingSchema.infer

export const ProjectIssueTypeMappingsSchema = type({
  mappings: type(ProjectIssueTypeMappingSchema)
    .array()
    .describe('The project and issue type mappings.'),
  '+': 'reject',
}).describe('The project and issue type mappings.')

export type ProjectIssueTypeMappings = typeof ProjectIssueTypeMappingsSchema.infer

export const ProjectRoleActorsUpdateBeanSchema = type({
  'categorisedActors?': type({ '[string]': 'string[]' }).describe(
    'The actors to add to the project role.\n\nAdd groups using:\n\n *  `atlassian-group-role-actor` and a list of group names.\n *  `atlassian-group-role-actor-id` and a list of group IDs.\n\nAs a group\'s name can change, use of `atlassian-group-role-actor-id` is recommended. For example, `"atlassian-group-role-actor-id":["eef79f81-0b89-4fca-a736-4be531a10869","77f6ab39-e755-4570-a6ae-2d7a8df0bcb8"]`.\n\nAdd users using `atlassian-user-role-actor` and a list of account IDs. For example, `"atlassian-user-role-actor":["12345678-9abc-def1-2345-6789abcdef12", "abcdef12-3456-789a-bcde-f123456789ab"]`.',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the project role. Use [Get all project roles](#api-rest-api-3-role-get) to get a list of project role IDs.',
    ),
  '+': 'reject',
})

export type ProjectRoleActorsUpdateBean = typeof ProjectRoleActorsUpdateBeanSchema.infer

export const ProjectRoleDetailsSchema = type({
  'admin?': type('boolean').describe('Whether this role is the admin role for the project.'),
  'default?': type('boolean').describe('Whether this role is the default role for the project.'),
  'description?': type('string').describe('The description of the project role.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the project role.'),
  'name?': type('string').describe('The name of the project role.'),
  'roleConfigurable?': type('boolean').describe(
    'Whether the roles are configurable for this project.',
  ),
  'scope?': ScopeSchema.describe(
    'The scope of the role. Indicated for roles associated with [next-gen projects](https://confluence.atlassian.com/x/loMyO).',
  ),
  'self?': type('string.url').describe('The URL the project role details.'),
  'translatedName?': type('string').describe('The translated name of the project role.'),
  '+': 'reject',
}).describe('Details about a project role.')

export type ProjectRoleDetails = typeof ProjectRoleDetailsSchema.infer

export const ProjectTypeSchema = type({
  'color?': type('string').describe('The color of the project type.'),
  'descriptionI18nKey?': type('string').describe("The key of the project type's description."),
  'formattedKey?': type('string').describe('The formatted key of the project type.'),
  'icon?': type('string').describe('The icon of the project type.'),
  'key?': type('string').describe('The key of the project type.'),
  '+': 'reject',
}).describe('Details about a project type.')

export type ProjectType = typeof ProjectTypeSchema.infer

export const PropertyKeySchema = type({
  'key?': type('string').describe('The key of the property.'),
  'self?': type('string').describe('The URL of the property.'),
  '+': 'reject',
}).describe('Property key details.')

export type PropertyKey = typeof PropertyKeySchema.infer

export const PropertyKeysSchema = type({
  'keys?': type(PropertyKeySchema).array().describe('Property key details.'),
  '+': 'reject',
}).describe('List of property keys.')

export type PropertyKeys = typeof PropertyKeysSchema.infer

export const StatusMappingSchema = type({
  issueTypeId: type('string').describe('The ID of the issue type.'),
  newStatusId: type('string').describe('The ID of the new status.'),
  statusId: type('string').describe('The ID of the status.'),
  '+': 'reject',
}).describe('Details about the mapping from a status to a new status for an issue type.')

export type StatusMapping = typeof StatusMappingSchema.infer

export const PublishDraftWorkflowSchemeSchema = type({
  'statusMappings?': type(StatusMappingSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Mappings of statuses to new statuses for issue types.'),
  '+': 'reject',
}).describe('Details about the status mappings for publishing a draft workflow scheme.')

export type PublishDraftWorkflowScheme = typeof PublishDraftWorkflowSchemeSchema.infer

export const StatusSchema = type({
  'icon?': IconSchema.describe(
    'Details of the icon representing the status. If not provided, no status icon displays in Jira.',
  ),
  'resolved?': type('boolean').describe(
    'Whether the item is resolved. If set to "true", the link to the issue is displayed in a strikethrough font, otherwise the link displays in normal font.',
  ),
  '+': 'delete',
}).describe('The status of the item.')

export type Status = typeof StatusSchema.infer

export const RemoteObjectSchema = type({
  'icon?': IconSchema.describe(
    'Details of the icon for the item. If no icon is defined, the default link icon is used in Jira.',
  ),
  'status?': StatusSchema.describe('The status of the item.'),
  'summary?': type('string').describe('The summary details of the item.'),
  title: type('string').describe('The title of the item.'),
  url: type('string').describe('The URL of the item.'),
  '+': 'delete',
}).describe('The linked item.')

export type RemoteObject = typeof RemoteObjectSchema.infer

export const RemoteIssueLinkSchema = type({
  'application?': ApplicationSchema.describe(
    'Details of the remote application the linked item is in.',
  ),
  'globalId?': type('string').describe(
    'The global ID of the link, such as the ID of the item on the remote system.',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the link.'),
  'object?': RemoteObjectSchema.describe('Details of the item linked to.'),
  'relationship?': type('string').describe(
    'Description of the relationship between the issue and the linked item.',
  ),
  'self?': type('string.url').describe('The URL of the link.'),
  '+': 'reject',
}).describe('Details of an issue remote link.')

export type RemoteIssueLink = typeof RemoteIssueLinkSchema.infer

export const RemoteIssueLinkIdentifiesSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the remote issue link, such as the ID of the item on the remote system.'),
  'self?': type('string').describe('The URL of the remote issue link.'),
  '+': 'reject',
}).describe('Details of the identifiers for a created or updated remote issue link.')

export type RemoteIssueLinkIdentifies = typeof RemoteIssueLinkIdentifiesSchema.infer

export const RemoteIssueLinkRequestSchema = type({
  'application?': ApplicationSchema.describe(
    'Details of the remote application the linked item is in. For example, trello.',
  ),
  'globalId?': type('string').describe(
    "An identifier for the remote item in the remote system. For example, the global ID for a remote item in Confluence would consist of the app ID and page ID, like this: `appId=456&pageId=123`.\n\nSetting this field enables the remote issue link details to be updated or deleted using remote system and item details as the record identifier, rather than using the record's Jira ID.\n\nThe maximum length is 255 characters.",
  ),
  object: RemoteObjectSchema.describe('Details of the item linked to.'),
  'relationship?': type('string').describe(
    'Description of the relationship between the issue and the linked item. If not set, the relationship description "links to" is used in Jira.',
  ),
  '+': 'delete',
}).describe('Details of a remote issue link.')

export type RemoteIssueLinkRequest = typeof RemoteIssueLinkRequestSchema.infer

export const SimpleErrorCollectionSchema = type({
  'errorMessages?': type('string[]').describe(
    'The list of error messages produced by this operation. For example, "input parameter \'key\' must be provided"',
  ),
  'errors?': type({ '[string]': 'string' }).describe(
    'The list of errors by parameter returned by the operation. For example,"projectKey": "Project keys must start with an uppercase letter, followed by one or more uppercase alphanumeric characters."',
  ),
  'httpStatusCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SimpleErrorCollection = typeof SimpleErrorCollectionSchema.infer

export const RemoveOptionFromIssuesResultSchema = type({
  'errors?': SimpleErrorCollectionSchema.describe(
    'A collection of errors related to unchanged issues. The collection size is limited, which means not all errors may be returned.',
  ),
  'modifiedIssues?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('The IDs of the modified issues.'),
  'unmodifiedIssues?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('The IDs of the unchanged issues, those issues where errors prevent modification.'),
  '+': 'reject',
})

export type RemoveOptionFromIssuesResult = typeof RemoveOptionFromIssuesResultSchema.infer

export const ReorderIssuePrioritiesSchema = type({
  'after?': type('string').describe(
    "The ID of the priority. Required if `position` isn't provided.",
  ),
  ids: type('string[]').describe(
    'The list of issue IDs to be reordered. Cannot contain duplicates nor after ID.',
  ),
  'position?': type('string').describe(
    "The position for issue priorities to be moved to. Required if `after` isn't provided.",
  ),
  '+': 'reject',
}).describe('Change the order of issue priorities.')

export type ReorderIssuePriorities = typeof ReorderIssuePrioritiesSchema.infer

export const ReorderIssueResolutionsRequestSchema = type({
  'after?': type('string').describe(
    "The ID of the resolution. Required if `position` isn't provided.",
  ),
  ids: type('string[]').describe(
    'The list of resolution IDs to be reordered. Cannot contain duplicates nor after ID.',
  ),
  'position?': type('string').describe(
    "The position for issue resolutions to be moved to. Required if `after` isn't provided.",
  ),
  '+': 'reject',
}).describe('Change the order of issue resolutions.')

export type ReorderIssueResolutionsRequest = typeof ReorderIssueResolutionsRequestSchema.infer

export const ResolutionSchema = type({
  'description?': type('string').describe('The description of the issue resolution.'),
  'id?': type('string').describe('The ID of the issue resolution.'),
  'name?': type('string').describe('The name of the issue resolution.'),
  'self?': type('string.url').describe('The URL of the issue resolution.'),
  '+': 'reject',
}).describe('Details of an issue resolution.')

export type Resolution = typeof ResolutionSchema.infer

export const ResolutionIdSchema = type({
  id: type('string').describe('The ID of the issue resolution.'),
  '+': 'delete',
}).describe('The ID of an issue resolution.')

export type ResolutionId = typeof ResolutionIdSchema.infer

export const RichTextSchema = type({
  'empty?': 'boolean',
  'emptyAdf?': 'boolean',
  'finalised?': 'boolean',
  'valueSet?': 'boolean',
})

export type RichText = typeof RichTextSchema.infer

export const SanitizedJqlQuerySchema = type({
  'accountId?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('The account ID of the user for whom sanitization was performed.'),
  'errors?': ErrorCollectionSchema.describe('The list of errors.'),
  'initialQuery?': type('string').describe('The initial query.'),
  'sanitizedQuery?': type('string | null').describe(
    'The sanitized query, if there were no errors.',
  ),
  '+': 'reject',
}).describe('Details of the sanitized JQL query.')

export type SanitizedJqlQuery = typeof SanitizedJqlQuerySchema.infer

export const SanitizedJqlQueriesSchema = type({
  'queries?': type(SanitizedJqlQuerySchema).array().describe('The list of sanitized JQL queries.'),
  '+': 'reject',
}).describe('The sanitized JQL queries for the given account IDs.')

export type SanitizedJqlQueries = typeof SanitizedJqlQueriesSchema.infer

export const ScreenDetailsSchema = type({
  'description?': type('string').describe(
    'The description of the screen. The maximum length is 255 characters.',
  ),
  name: type('string').describe(
    'The name of the screen. The name must be unique. The maximum length is 255 characters.',
  ),
  '+': 'reject',
}).describe('Details of a screen.')

export type ScreenDetails = typeof ScreenDetailsSchema.infer

export const ScreenSchemeDetailsSchema = type({
  'description?': type('string').describe(
    'The description of the screen scheme. The maximum length is 255 characters.',
  ),
  name: type('string').describe(
    'The name of the screen scheme. The name must be unique. The maximum length is 255 characters.',
  ),
  screens: ScreenTypesSchema.describe(
    'The IDs of the screens for the screen types of the screen scheme. Only screens used in classic projects are accepted.',
  ),
  '+': 'reject',
}).describe('Details of a screen scheme.')

export type ScreenSchemeDetails = typeof ScreenSchemeDetailsSchema.infer

export const ScreenSchemeIdSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the screen scheme.'),
  '+': 'reject',
}).describe('The ID of a screen scheme.')

export type ScreenSchemeId = typeof ScreenSchemeIdSchema.infer

export const ScreenableFieldSchema = type({
  'id?': type('string').describe('The ID of the screen tab field.'),
  'name?': type('string').describe(
    'The name of the screen tab field. Required on create and update. The maximum length is 255 characters.',
  ),
  '+': 'reject',
}).describe('A screen tab field.')

export type ScreenableField = typeof ScreenableFieldSchema.infer

export const SearchAutoCompleteFilterSchema = type({
  'includeCollapsedFields?': type('boolean').describe(
    'Include collapsed fields for fields that have non-unique names.',
  ),
  'projectIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('List of project IDs used to filter the visible field details returned.'),
  '+': 'reject',
}).describe('Details of how to filter and list search auto complete information.')

export type SearchAutoCompleteFilter = typeof SearchAutoCompleteFilterSchema.infer

export const SearchRequestBeanSchema = type({
  'expand?': type('string[]').describe(
    "Use [expand](em>#expansion) to include additional information about issues in the response. Note that, unlike the majority of instances where `expand` is specified, `expand` is defined as a list of values. The expand options are:\n\n *  `renderedFields` Returns field values rendered in HTML format.\n *  `names` Returns the display name of each field.\n *  `schema` Returns the schema describing a field type.\n *  `transitions` Returns all possible transitions for the issue.\n *  `operations` Returns all possible operations for the issue.\n *  `editmeta` Returns information about how each field can be edited.\n *  `changelog` Returns a list of recent updates to an issue, sorted by date, starting from the most recent.\n *  `versionedRepresentations` Instead of `fields`, returns `versionedRepresentations` a JSON array containing each version of a field's value, with the highest numbered item representing the most recent version.",
  ),
  'fields?': type('string[]').describe(
    'A list of fields to return for each issue, use it to retrieve a subset of fields. This parameter accepts a comma-separated list. Expand options include:\n\n *  `*all` Returns all fields.\n *  `*navigable` Returns navigable fields.\n *  Any issue field, prefixed with a minus to exclude.\n\nThe default is `*navigable`.\n\nExamples:\n\n *  `summary,comment` Returns the summary and comments fields only.\n *  `-description` Returns all navigable (default) fields except description.\n *  `*all,-comment` Returns all fields except comments.\n\nMultiple `fields` parameters can be included in a request.\n\nNote: All navigable fields are returned by default. This differs from [GET issue](#api-rest-api-3-issue-issueIdOrKey-get) where the default is all fields.',
  ),
  'fieldsByKeys?': type('boolean').describe(
    'Reference fields by their key (rather than ID). The default is `false`.',
  ),
  'jql?': type('string').describe('A [JQL](https://confluence.atlassian.com/x/egORLQ) expression.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items to return per page.',
  ),
  'properties?': type('string[]').describe(
    'A list of up to 5 issue properties to include in the results. This parameter accepts a comma-separated list.',
  ),
  'startAt?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the first item to return in the page of results (page offset). The base index is `0`.',
  ),
  'validateQuery?': type("'strict' | 'warn' | 'none' | 'true' | 'false'").describe(
    'Determines how to validate the JQL query and treat the validation results. Supported values:\n\n *  `strict` Returns a 400 response code if any errors are found, along with a list of all errors (and warnings).\n *  `warn` Returns all errors as warnings.\n *  `none` No validation is performed.\n *  `true` *Deprecated* A legacy synonym for `strict`.\n *  `false` *Deprecated* A legacy synonym for `warn`.\n\nThe default is `strict`.\n\nNote: If the JQL is not correctly formed a 400 response code is returned, regardless of the `validateQuery` value.',
  ),
  '+': 'reject',
})

export type SearchRequestBean = typeof SearchRequestBeanSchema.infer

export const SearchResultsSchema = type({
  'expand?': type('string').describe(
    'Expand options that include additional search result details in the response.',
  ),
  'issues?': type(IssueBeanSchema).array().describe('The list of issues found by the search.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of results that could be on the page.',
  ),
  'names?': type({ '[string]': 'string' }).describe(
    'The ID and name of each field in the search results.',
  ),
  'schema?': type({ '[string]': JsonTypeBeanSchema }).describe(
    'The schema describing the field types in the search results.',
  ),
  'startAt?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the first item returned on the page.',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of results on the page.',
  ),
  'warningMessages?': type('string[]').describe('Any warnings related to the JQL query.'),
  '+': 'reject',
}).describe('The result of a JQL search.')

export type SearchResults = typeof SearchResultsSchema.infer

export const SecuritySchemeSchema = type({
  'defaultSecurityLevelId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the default security level.'),
  'description?': type('string').describe('The description of the issue security scheme.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the issue security scheme.'),
  'levels?': type(SecurityLevelSchema).array(),
  'name?': type('string').describe('The name of the issue security scheme.'),
  'self?': type('string').describe('The URL of the issue security scheme.'),
  '+': 'reject',
}).describe('Details about a security scheme.')

export type SecurityScheme = typeof SecuritySchemeSchema.infer

export const SecuritySchemesSchema = type({
  'issueSecuritySchemes?': type(SecuritySchemeSchema).array().describe('List of security schemes.'),
  '+': 'reject',
}).describe('List of security schemes.')

export type SecuritySchemes = typeof SecuritySchemesSchema.infer

export const ServerInformationSchema = type({
  'baseUrl?': type('string').describe('The base URL of the Jira instance.'),
  'buildDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the Jira version was built.'),
  'buildNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The build number of the Jira version.',
  ),
  'deploymentType?': type('string').describe(
    'The type of server deployment. This is always returned as *Cloud*.',
  ),
  'healthChecks?': type(HealthCheckResultSchema)
    .array()
    .describe('Jira instance health check results. Deprecated and no longer returned.'),
  'scmInfo?': type('string').describe('The unique identifier of the Jira version.'),
  'serverTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time in Jira when this request was responded to.'),
  'serverTitle?': type('string').describe('The name of the Jira instance.'),
  'version?': type('string').describe('The version of Jira.'),
  'versionNumbers?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('The major, minor, and revision version numbers of the Jira version.'),
  '+': 'reject',
}).describe('Details about the Jira instance.')

export type ServerInformation = typeof ServerInformationSchema.infer

export const ServiceManagementNavigationInfoSchema = type({
  'queueCategory?': 'string',
  'queueId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'queueName?': 'string',
})

export type ServiceManagementNavigationInfo = typeof ServiceManagementNavigationInfoSchema.infer

export const SetDefaultPriorityRequestSchema = type({
  id: type('string').describe(
    'The ID of the new default issue priority. Must be an existing ID or null. Setting this to null erases the default priority setting.',
  ),
  '+': 'reject',
}).describe('The new default issue priority.')

export type SetDefaultPriorityRequest = typeof SetDefaultPriorityRequestSchema.infer

export const SetDefaultResolutionRequestSchema = type({
  id: type('string').describe(
    'The ID of the new default issue resolution. Must be an existing ID or null. Setting this to null erases the default resolution setting.',
  ),
  '+': 'reject',
}).describe('The new default issue resolution.')

export type SetDefaultResolutionRequest = typeof SetDefaultResolutionRequestSchema.infer

export const SharePermissionInputBeanSchema = type({
  'accountId?': type('string').describe(
    'The user account ID that the filter is shared with. For a request, specify the `accountId` property for the user.',
  ),
  'groupId?': type('string').describe(
    'The ID of the group, which uniquely identifies the group across all Atlassian products.For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*. Cannot be provided with `groupname`.',
  ),
  'groupname?': type('string').describe(
    'The name of the group to share the filter with. Set `type` to `group`. Please note that the name of a group is mutable, to reliably identify a group use `groupId`.',
  ),
  'projectId?': type('string').describe(
    'The ID of the project to share the filter with. Set `type` to `project`.',
  ),
  'projectRoleId?': type('string').describe(
    'The ID of the project role to share the filter with. Set `type` to `projectRole` and the `projectId` for the project that the role is in.',
  ),
  'rights?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The rights for the share permission.',
  ),
  type: type("'user' | 'project' | 'group' | 'projectRole' | 'global' | 'authenticated'").describe(
    'The type of the share permission.Specify the type as follows:\n\n *  `user` Share with a user.\n *  `group` Share with a group. Specify `groupname` as well.\n *  `project` Share with a project. Specify `projectId` as well.\n *  `projectRole` Share with a project role in a project. Specify `projectId` and `projectRoleId` as well.\n *  `global` Share globally, including anonymous users. If set, this type overrides all existing share permissions and must be deleted before any non-global share permissions is set.\n *  `authenticated` Share with all logged-in users. This shows as `loggedin` in the response. If set, this type overrides all existing share permissions and must be deleted before any non-global share permissions is set.',
  ),
  '+': 'reject',
})

export type SharePermissionInputBean = typeof SharePermissionInputBeanSchema.infer

export const SimpleApplicationPropertyBeanSchema = type({
  'id?': type('string').describe('The ID of the application property.'),
  'value?': type('string').describe('The new value.'),
  '+': 'reject',
})

export type SimpleApplicationPropertyBean = typeof SimpleApplicationPropertyBeanSchema.infer

export const SoftwareNavigationInfoSchema = type({
  'boardId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'boardName?': 'string',
  'simpleBoard?': 'boolean',
  'totalBoardsInProject?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type SoftwareNavigationInfo = typeof SoftwareNavigationInfoSchema.infer

export const StatusCreateSchema = type({
  'description?': type('string').describe('The description of the status.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The name of the status.'),
  statusCategory: type("'TODO' | 'IN_PROGRESS' | 'DONE'").describe('The category of the status.'),
  '+': 'reject',
}).describe('Details of the status being created.')

export type StatusCreate = typeof StatusCreateSchema.infer

export const StatusCreateRequestSchema = type({
  scope: StatusScopeSchema,
  statuses: type(StatusCreateSchema).array().describe('Details of the statuses being created.'),
  '+': 'reject',
}).describe('Details of the statuses being created and their scope.')

export type StatusCreateRequest = typeof StatusCreateRequestSchema.infer

export const StatusUpdateSchema = type({
  'description?': type('string').describe('The description of the status.'),
  id: type('string').describe('The ID of the status.'),
  name: type('string').describe('The name of the status.'),
  statusCategory: type("'TODO' | 'IN_PROGRESS' | 'DONE'").describe('The category of the status.'),
  '+': 'reject',
}).describe('Details of the status being updated.')

export type StatusUpdate = typeof StatusUpdateSchema.infer

export const StatusUpdateRequestSchema = type({
  'statuses?': type(StatusUpdateSchema)
    .array()
    .describe('The list of statuses that will be updated.'),
  '+': 'reject',
}).describe('The list of statuses that will be updated.')

export type StatusUpdateRequest = typeof StatusUpdateRequestSchema.infer

export const StringListSchema = type({ '+': 'reject' })

export type StringList = typeof StringListSchema.infer

export const SystemAvatarsSchema = type({
  'system?': type(AvatarSchema).array().describe('A list of avatar details.'),
  '+': 'reject',
}).describe('List of system avatars.')

export type SystemAvatars = typeof SystemAvatarsSchema.infer

export const TaskProgressBeanObjectSchema = type({
  'description?': type('string').describe('The description of the task.'),
  elapsedRuntime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The execution time of the task, in milliseconds.'),
  'finished?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A timestamp recording when the task was finished.'),
  id: type('string').describe('The ID of the task.'),
  lastUpdate: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A timestamp recording when the task progress was last updated.'),
  'message?': type('string').describe('Information about the progress of the task.'),
  progress: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The progress of the task, as a percentage complete.'),
  'result?': type('unknown').describe('The result of the task execution.'),
  self: type('string.url').describe('The URL of the task.'),
  'started?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A timestamp recording when the task was started.'),
  status: type(
    "'ENQUEUED' | 'RUNNING' | 'COMPLETE' | 'FAILED' | 'CANCEL_REQUESTED' | 'CANCELLED' | 'DEAD'",
  ).describe('The status of the task.'),
  submitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A timestamp recording when the task was submitted.'),
  submittedBy: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the user who submitted the task.'),
  '+': 'reject',
}).describe('Details about a task.')

export type TaskProgressBeanObject = typeof TaskProgressBeanObjectSchema.infer

export const TaskProgressBeanRemoveOptionFromIssuesResultSchema = type({
  'description?': type('string').describe('The description of the task.'),
  elapsedRuntime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The execution time of the task, in milliseconds.'),
  'finished?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A timestamp recording when the task was finished.'),
  id: type('string').describe('The ID of the task.'),
  lastUpdate: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A timestamp recording when the task progress was last updated.'),
  'message?': type('string').describe('Information about the progress of the task.'),
  progress: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The progress of the task, as a percentage complete.'),
  'result?': RemoveOptionFromIssuesResultSchema.describe('The result of the task execution.'),
  self: type('string.url').describe('The URL of the task.'),
  'started?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A timestamp recording when the task was started.'),
  status: type(
    "'ENQUEUED' | 'RUNNING' | 'COMPLETE' | 'FAILED' | 'CANCEL_REQUESTED' | 'CANCELLED' | 'DEAD'",
  ).describe('The status of the task.'),
  submitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A timestamp recording when the task was submitted.'),
  submittedBy: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the user who submitted the task.'),
  '+': 'reject',
}).describe('Details about a task.')

export type TaskProgressBeanRemoveOptionFromIssuesResult =
  typeof TaskProgressBeanRemoveOptionFromIssuesResultSchema.infer

export const TimeTrackingProviderSchema = type({
  key: type('string').describe('The key for the time tracking provider. For example, *JIRA*.'),
  'name?': type('string').describe(
    'The name of the time tracking provider. For example, *JIRA provided time tracking*.',
  ),
  'url?': type('string').describe(
    'The URL of the configuration page for the time tracking provider app. For example, */example/config/url*. This property is only returned if the `adminPageKey` property is set in the module descriptor of the time tracking provider app.',
  ),
  '+': 'reject',
}).describe('Details about the time tracking provider.')

export type TimeTrackingProvider = typeof TimeTrackingProviderSchema.infer

export const TransitionsSchema = type({
  'expand?': type('string').describe(
    'Expand options that include additional transitions details in the response.',
  ),
  'transitions?': type(IssueTransitionSchema).array().describe('List of issue transitions.'),
  '+': 'reject',
}).describe('List of issue transitions.')

export type Transitions = typeof TransitionsSchema.infer

export const UiModificationIdentifiersSchema = type({
  id: type('string').describe('The ID of the UI modification.'),
  self: type('string').describe('The URL of the UI modification.'),
  '+': 'reject',
}).describe('Identifiers for a UI modification.')

export type UiModificationIdentifiers = typeof UiModificationIdentifiersSchema.infer

export const UnrestrictedUserEmailSchema = type({
  'accountId?': type('string').describe('The accountId of the user'),
  'email?': type('string').describe('The email of the user'),
  '+': 'delete',
})

export type UnrestrictedUserEmail = typeof UnrestrictedUserEmailSchema.infer

export const UpdateCustomFieldDetailsSchema = type({
  'description?': type('string').describe(
    'The description of the custom field. The maximum length is 40000 characters.',
  ),
  'name?': type('string').describe(
    "The name of the custom field. It doesn't have to be unique. The maximum length is 255 characters.",
  ),
  'searcherKey?': type(
    "'com.atlassian.jira.plugin.system.customfieldtypes:cascadingselectsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:daterange' | 'com.atlassian.jira.plugin.system.customfieldtypes:datetimerange' | 'com.atlassian.jira.plugin.system.customfieldtypes:exactnumber' | 'com.atlassian.jira.plugin.system.customfieldtypes:exacttextsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:grouppickersearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:labelsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:multiselectsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:numberrange' | 'com.atlassian.jira.plugin.system.customfieldtypes:projectsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:textsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:userpickergroupsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:versionsearcher'",
  ).describe(
    'The searcher that defines the way the field is searched in Jira. It can be set to `null`, otherwise you must specify the valid searcher for the field type, as listed below (abbreviated values shown):\n\n *  `cascadingselect`: `cascadingselectsearcher`\n *  `datepicker`: `daterange`\n *  `datetime`: `datetimerange`\n *  `float`: `exactnumber` or `numberrange`\n *  `grouppicker`: `grouppickersearcher`\n *  `importid`: `exactnumber` or `numberrange`\n *  `labels`: `labelsearcher`\n *  `multicheckboxes`: `multiselectsearcher`\n *  `multigrouppicker`: `multiselectsearcher`\n *  `multiselect`: `multiselectsearcher`\n *  `multiuserpicker`: `userpickergroupsearcher`\n *  `multiversion`: `versionsearcher`\n *  `project`: `projectsearcher`\n *  `radiobuttons`: `multiselectsearcher`\n *  `readonlyfield`: `textsearcher`\n *  `select`: `multiselectsearcher`\n *  `textarea`: `textsearcher`\n *  `textfield`: `textsearcher`\n *  `url`: `exacttextsearcher`\n *  `userpicker`: `userpickergroupsearcher`\n *  `version`: `versionsearcher`',
  ),
  '+': 'reject',
}).describe('Details of a custom field.')

export type UpdateCustomFieldDetails = typeof UpdateCustomFieldDetailsSchema.infer

export const UpdateDefaultScreenSchemeSchema = type({
  screenSchemeId: type('string').describe('The ID of the screen scheme.'),
  '+': 'reject',
}).describe('The ID of a screen scheme.')

export type UpdateDefaultScreenScheme = typeof UpdateDefaultScreenSchemeSchema.infer

export const UpdateFieldConfigurationSchemeDetailsSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('The description of the field configuration scheme.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The name of the field configuration scheme. The name must be unique.'),
  '+': 'reject',
}).describe('The details of the field configuration scheme.')

export type UpdateFieldConfigurationSchemeDetails =
  typeof UpdateFieldConfigurationSchemeDetailsSchema.infer

export const UpdateNotificationSchemeDetailsSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('The description of the notification scheme.'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The name of the notification scheme. Must be unique.'),
  '+': 'delete',
}).describe('Details of a notification scheme.')

export type UpdateNotificationSchemeDetails = typeof UpdateNotificationSchemeDetailsSchema.infer

export const UpdatePriorityDetailsSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The description of the priority.'),
  'iconUrl?': type(
    "'/images/icons/priorities/blocker.png' | '/images/icons/priorities/critical.png' | '/images/icons/priorities/high.png' | '/images/icons/priorities/highest.png' | '/images/icons/priorities/low.png' | '/images/icons/priorities/lowest.png' | '/images/icons/priorities/major.png' | '/images/icons/priorities/medium.png' | '/images/icons/priorities/minor.png' | '/images/icons/priorities/trivial.png'",
  ).describe(
    'The URL of an icon for the priority. Accepted protocols are HTTP and HTTPS. Built in icons can also be used.',
  ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('The name of the priority. Must be unique.'),
  'statusColor?': type('string').describe(
    'The status color of the priority in 3-digit or 6-digit hexadecimal format.',
  ),
  '+': 'delete',
}).describe('Details of an issue priority.')

export type UpdatePriorityDetails = typeof UpdatePriorityDetailsSchema.infer

export const UpdateProjectDetailsSchema = type({
  'assigneeType?': type("'PROJECT_LEAD' | 'UNASSIGNED'").describe(
    'The default assignee when creating issues for this project.',
  ),
  'avatarId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("An integer value for the project's avatar."),
  'categoryId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "The ID of the project's category. A complete list of category IDs is found using the [Get all project categories](#api-rest-api-3-projectCategory-get) operation. To remove the project category from the project, set the value to `-1.`",
    ),
  'description?': type('string').describe('A brief description of the project.'),
  'issueSecurityScheme?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the issue security scheme for the project, which enables you to control who can and cannot view issues. Use the [Get issue security schemes](#api-rest-api-3-issuesecurityschemes-get) resource to get all issue security scheme IDs.',
    ),
  'key?': type('string').describe(
    'Project keys must be unique and start with an uppercase letter followed by one or more uppercase alphanumeric characters. The maximum length is 10 characters.',
  ),
  'lead?': type('string').describe(
    'This parameter is deprecated because of privacy changes. Use `leadAccountId` instead. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. The user name of the project lead. Cannot be provided with `leadAccountId`.',
  ),
  'leadAccountId?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The account ID of the project lead. Cannot be provided with `lead`.'),
  'name?': type('string').describe('The name of the project.'),
  'notificationScheme?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the notification scheme for the project. Use the [Get notification schemes](#api-rest-api-3-notificationscheme-get) resource to get a list of notification scheme IDs.',
    ),
  'permissionScheme?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the permission scheme for the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to see a list of all permission scheme IDs.',
    ),
  'url?': type('string').describe(
    'A link to information about this project, such as project documentation',
  ),
  '+': 'reject',
}).describe('Details about the project.')

export type UpdateProjectDetails = typeof UpdateProjectDetailsSchema.infer

export const UpdateResolutionDetailsSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The description of the resolution.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('The name of the resolution. Must be unique.'),
  '+': 'delete',
}).describe('Details of an issue resolution.')

export type UpdateResolutionDetails = typeof UpdateResolutionDetailsSchema.infer

export const UpdateScreenDetailsSchema = type({
  'description?': type('string').describe(
    'The description of the screen. The maximum length is 255 characters.',
  ),
  'name?': type('string').describe(
    'The name of the screen. The name must be unique. The maximum length is 255 characters.',
  ),
  '+': 'reject',
}).describe('Details of a screen.')

export type UpdateScreenDetails = typeof UpdateScreenDetailsSchema.infer

export const UpdateScreenTypesSchema = type({
  'create?': type('string').describe(
    'The ID of the create screen. To remove the screen association, pass a null.',
  ),
  'default?': type('string').describe(
    'The ID of the default screen. When specified, must include a screen ID as a default screen is required.',
  ),
  'edit?': type('string').describe(
    'The ID of the edit screen. To remove the screen association, pass a null.',
  ),
  'view?': type('string').describe(
    'The ID of the view screen. To remove the screen association, pass a null.',
  ),
  '+': 'reject',
}).describe('The IDs of the screens for the screen types of the screen scheme.')

export type UpdateScreenTypes = typeof UpdateScreenTypesSchema.infer

export const UpdateScreenSchemeDetailsSchema = type({
  'description?': type('string').describe(
    'The description of the screen scheme. The maximum length is 255 characters.',
  ),
  'name?': type('string').describe(
    'The name of the screen scheme. The name must be unique. The maximum length is 255 characters.',
  ),
  'screens?': UpdateScreenTypesSchema.describe(
    'The IDs of the screens for the screen types of the screen scheme. Only screens used in classic projects are accepted.',
  ),
  '+': 'reject',
}).describe('Details of a screen scheme.')

export type UpdateScreenSchemeDetails = typeof UpdateScreenSchemeDetailsSchema.infer

export const UpdateUiModificationDetailsSchema = type({
  'contexts?': type(UiModificationContextDetailsSchema)
    .array()
    .describe(
      'List of contexts of the UI modification. The maximum number of contexts is 1000. If provided, replaces all existing contexts.',
    ),
  'data?': type('string').describe(
    'The data of the UI modification. The maximum size of the data is 50000 characters.',
  ),
  'description?': type('string').describe(
    'The description of the UI modification. The maximum length is 255 characters.',
  ),
  'name?': type('string').describe(
    'The name of the UI modification. The maximum length is 255 characters.',
  ),
  '+': 'reject',
}).describe('The details of a UI modification.')

export type UpdateUiModificationDetails = typeof UpdateUiModificationDetailsSchema.infer

export const UpdateUserToGroupBeanSchema = type({
  'accountId?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
    ),
  'name?': type('string').describe(
    'This property is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  '+': 'delete',
})

export type UpdateUserToGroupBean = typeof UpdateUserToGroupBeanSchema.infer

export const UserMigrationBeanSchema = type({
  'accountId?': 'string',
  'key?': 'string',
  'username?': 'string',
  '+': 'reject',
})

export type UserMigrationBean = typeof UserMigrationBeanSchema.infer

export const VersionUsageInCustomFieldSchema = type({
  'customFieldId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the custom field.'),
  'fieldName?': type('string').describe('The name of the custom field.'),
  'issueCountWithVersionInCustomField?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count of the issues where the custom field contains the version.'),
  '+': 'reject',
}).describe('List of custom fields using the version.')

export type VersionUsageInCustomField = typeof VersionUsageInCustomFieldSchema.infer

export const VersionIssueCountsSchema = type({
  'customFieldUsage?': type(VersionUsageInCustomFieldSchema)
    .array()
    .describe('List of custom fields using the version.'),
  'issueCountWithCustomFieldsShowingVersion?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count of issues where a version custom field is set to the version.'),
  'issuesAffectedCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count of issues where the `affectedVersion` is set to the version.'),
  'issuesFixedCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count of issues where the `fixVersion` is set to the version.'),
  'self?': type('string.url').describe('The URL of these count details.'),
  '+': 'reject',
}).describe('Various counts of issues within a version.')

export type VersionIssueCounts = typeof VersionIssueCountsSchema.infer

export const VersionMoveBeanSchema = type({
  'after?': type('string.url').describe(
    'The URL (self link) of the version after which to place the moved version. Cannot be used with `position`.',
  ),
  'position?': type("'Earlier' | 'Later' | 'First' | 'Last'").describe(
    'An absolute position in which to place the moved version. Cannot be used with `after`.',
  ),
  '+': 'reject',
})

export type VersionMoveBean = typeof VersionMoveBeanSchema.infer

export const VersionUnresolvedIssuesCountSchema = type({
  'issuesCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count of issues.'),
  'issuesUnresolvedCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count of unresolved issues.'),
  'self?': type('string.url').describe('The URL of these count details.'),
  '+': 'reject',
}).describe("Count of a version's unresolved issues.")

export type VersionUnresolvedIssuesCount = typeof VersionUnresolvedIssuesCountSchema.infer

export const VotesSchema = type({
  'hasVoted?': type('boolean').describe(
    'Whether the user making this request has voted on the issue.',
  ),
  'self?': type('string.url').describe('The URL of these issue vote details.'),
  'voters?': type(UserSchema)
    .array()
    .describe(
      "List of the users who have voted on this issue. An empty list is returned when the calling user doesn't have the *View voters and watchers* project permission.",
    ),
  'votes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of votes on the issue.'),
  '+': 'reject',
}).describe('The details of votes on an issue.')

export type Votes = typeof VotesSchema.infer

export const WatchersSchema = type({
  'isWatching?': type('boolean').describe('Whether the calling user is watching this issue.'),
  'self?': type('string').describe('The URL of these issue watcher details.'),
  'watchCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of users watching this issue.',
  ),
  'watchers?': type(UserDetailsSchema)
    .array()
    .describe('Details of the users watching this issue.'),
  '+': 'reject',
}).describe('The details of watchers on an issue.')

export type Watchers = typeof WatchersSchema.infer

export const WebhookDetailsSchema = type({
  events: type(
    "'jira:issue_created' | 'jira:issue_updated' | 'jira:issue_deleted' | 'comment_created' | 'comment_updated' | 'comment_deleted' | 'issue_property_set' | 'issue_property_deleted'",
  )
    .array()
    .describe('The Jira events that trigger the webhook.'),
  'fieldIdsFilter?': type(
    type('string').describe(
      'A list of field IDs. When the issue changelog contains any of the fields, the webhook <code>jira:issue_updated</code> is sent. If this parameter is not present, the app is notified about all field updates.',
    ),
  )
    .array()
    .describe(
      'A list of field IDs. When the issue changelog contains any of the fields, the webhook `jira:issue_updated` is sent. If this parameter is not present, the app is notified about all field updates.',
    ),
  'issuePropertyKeysFilter?': type(
    type('string').describe(
      'A list of issue property keys. A change of those issue properties triggers the <code>issue_property_set</code> or <code>issue_property_deleted</code> webhooks. If this parameter is not present, the app is notified about all issue property updates.',
    ),
  )
    .array()
    .describe(
      'A list of issue property keys. A change of those issue properties triggers the `issue_property_set` or `issue_property_deleted` webhooks. If this parameter is not present, the app is notified about all issue property updates.',
    ),
  jqlFilter: type('string').describe(
    'The JQL filter that specifies which issues the webhook is sent for. Only a subset of JQL can be used. The supported elements are:\n\n *  Fields: `issueKey`, `project`, `issuetype`, `status`, `assignee`, `reporter`, `issue.property`, and `cf[id]`. For custom fields (`cf[id]`), only the epic label custom field is supported.".\n *  Operators: `=`, `!=`, `IN`, and `NOT IN`.',
  ),
  '+': 'reject',
}).describe('A list of webhooks.')

export type WebhookDetails = typeof WebhookDetailsSchema.infer

export const WebhookRegistrationDetailsSchema = type({
  url: type('string').describe(
    'The URL that specifies where to send the webhooks. This URL must use the same base URL as the Connect app. Only a single URL per app is allowed to be registered.',
  ),
  webhooks: type(WebhookDetailsSchema).array().describe('A list of webhooks.'),
  '+': 'reject',
}).describe('Details of webhooks to register.')

export type WebhookRegistrationDetails = typeof WebhookRegistrationDetailsSchema.infer

export const WebhooksExpirationDateSchema = type({
  expirationDate: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The expiration date of all the refreshed webhooks.'),
  '+': 'reject',
}).describe('The date the refreshed webhooks expire.')

export type WebhooksExpirationDate = typeof WebhooksExpirationDateSchema.infer

export const WorkManagementNavigationInfoSchema = type({ 'boardName?': 'string' })

export type WorkManagementNavigationInfo = typeof WorkManagementNavigationInfoSchema.infer

export const WorkflowIDsSchema = type({
  'entityId?': type('string').describe('The entity ID of the workflow.'),
  name: type('string').describe('The name of the workflow.'),
  '+': 'reject',
}).describe('The classic workflow identifiers.')

export type WorkflowIDs = typeof WorkflowIDsSchema.infer

export const WorkflowRulesSearchSchema = type({
  'expand?': type('string').describe(
    'Use expand to include additional information in the response. This parameter accepts `transition` which, for each rule, returns information about the transition the rule is assigned to.',
  ),
  ruleIds: type(type(type('string.uuid').describe('Workflow rule ID.')).array())
    .and(type('1 <= unknown[] <= 10'))
    .describe('The list of workflow rule IDs.'),
  workflowEntityId: type('string.uuid').describe('The workflow ID.'),
}).describe('Details of the workflow and its transition rules.')

export type WorkflowRulesSearch = typeof WorkflowRulesSearchSchema.infer

export const WorkflowRulesSearchDetailsSchema = type({
  'invalidRules?': type(type('string.uuid').describe('Workflow rule ID.'))
    .array()
    .describe('List of workflow rule IDs that do not belong to the workflow or can not be found.'),
  'validRules?': type(WorkflowTransitionRulesSchema)
    .array()
    .describe('List of valid workflow transition rules.'),
  'workflowEntityId?': type('string.uuid').describe('The workflow ID.'),
}).describe('Details of workflow transition rules.')

export type WorkflowRulesSearchDetails = typeof WorkflowRulesSearchDetailsSchema.infer

export const WorkflowSchemeProjectAssociationSchema = type({
  projectId: type('string').describe('The ID of the project.'),
  'workflowSchemeId?': type('string').describe(
    'The ID of the workflow scheme. If the workflow scheme ID is `null`, the operation assigns the default workflow scheme.',
  ),
  '+': 'reject',
}).describe('An associated workflow scheme and project.')

export type WorkflowSchemeProjectAssociation = typeof WorkflowSchemeProjectAssociationSchema.infer

export const WorkflowTransitionPropertySchema = type({
  'id?': type('string').describe('The ID of the transition property.'),
  'key?': type('string').describe(
    'The key of the transition property. Also known as the name of the transition property.',
  ),
  value: type('string').describe('The value of the transition property.'),
  '+': 'delete',
}).describe('Details about the server Jira is running on.')

export type WorkflowTransitionProperty = typeof WorkflowTransitionPropertySchema.infer

export const WorkflowTransitionRulesDetailsSchema = type({
  workflowId: WorkflowIdSchema,
  workflowRuleIds: type(type('string').describe('The list of connect workflow rule IDs.'))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The list of connect workflow rule IDs.'),
  '+': 'reject',
}).describe('Details about a workflow configuration update request.')

export type WorkflowTransitionRulesDetails = typeof WorkflowTransitionRulesDetailsSchema.infer

export const WorkflowTransitionRulesUpdateSchema = type({
  workflows: type(WorkflowTransitionRulesSchema)
    .array()
    .describe('The list of workflows with transition rules to update.'),
  '+': 'reject',
}).describe('Details about a workflow configuration update request.')

export type WorkflowTransitionRulesUpdate = typeof WorkflowTransitionRulesUpdateSchema.infer

export const WorkflowTransitionRulesUpdateErrorDetailsSchema = type({
  ruleUpdateErrors: type({
    '[string]': type(
      type('string').describe(
        "A list of transition rule update errors, indexed by the transition rule ID. Any transition rule that appears here wasn't updated.",
      ),
    )
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
      .describe(
        "A list of transition rule update errors, indexed by the transition rule ID. Any transition rule that appears here wasn't updated.",
      ),
  }).describe(
    "A list of transition rule update errors, indexed by the transition rule ID. Any transition rule that appears here wasn't updated.",
  ),
  updateErrors: type(type('string').describe('An error specifying why the workflow update failed.'))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'The list of errors that specify why the workflow update failed. The workflow was not updated if the list contains any entries.',
    ),
  workflowId: WorkflowIdSchema,
  '+': 'reject',
}).describe(
  'Details of any errors encountered while updating workflow transition rules for a workflow.',
)

export type WorkflowTransitionRulesUpdateErrorDetails =
  typeof WorkflowTransitionRulesUpdateErrorDetailsSchema.infer

export const WorkflowTransitionRulesUpdateErrorsSchema = type({
  updateResults: type(WorkflowTransitionRulesUpdateErrorDetailsSchema)
    .array()
    .describe('A list of workflows.'),
  '+': 'reject',
}).describe('Details of any errors encountered while updating workflow transition rules.')

export type WorkflowTransitionRulesUpdateErrors =
  typeof WorkflowTransitionRulesUpdateErrorsSchema.infer

export const WorkflowsWithTransitionRulesDetailsSchema = type({
  workflows: type(WorkflowTransitionRulesDetailsSchema)
    .array()
    .describe('The list of workflows with transition rules to delete.'),
  '+': 'reject',
}).describe('Details of workflows and their transition rules to delete.')

export type WorkflowsWithTransitionRulesDetails =
  typeof WorkflowsWithTransitionRulesDetailsSchema.infer

export const WorklogIdsRequestBeanSchema = type({
  ids: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('A list of worklog IDs.'),
  '+': 'reject',
})

export type WorklogIdsRequestBean = typeof WorklogIdsRequestBeanSchema.infer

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
        'read:application-role:jira': 'View application roles.',
        'read:attachment:jira': 'View issue attachments.',
        'read:audit-log:jira': 'View audit logs.',
        'read:avatar:jira': 'View system and custom avatars.',
        'read:comment.property:jira': 'View issue comment properties.',
        'read:comment:jira': 'View issue comments.',
        'read:custom-field-contextual-configuration:jira':
          'Read custom field contextual configurations.',
        'read:dashboard.property:jira': 'View dashboard properties.',
        'read:dashboard:jira': 'View dashboards.',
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
        'write:attachment:jira': 'Create and update issue attachments.',
        'write:avatar:jira': 'Create and update system and custom avatars.',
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

export const getRestApi3AnnouncementBannerHandler = defineHandler({
  response: { '~standard': AnnouncementBannerConfigurationSchema['~standard'] },
})

export const putRestApi3AnnouncementBannerHandler = defineHandler({
  json: { '~standard': AnnouncementBannerConfigurationUpdateSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postRestApi3AppFieldValueHandler = defineHandler({
  query: {
    '~standard': type({
      'generateChangelog?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': MultipleCustomFieldValuesUpdateDetailsSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestApi3AppFieldFieldIdOrKeyContextConfigurationHandler = defineHandler({
  param: { '~standard': type({ fieldIdOrKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'fieldContextId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'issueId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'projectKeyOrId?': 'string',
      'issueTypeId?': 'string',
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PageBeanContextualConfigurationSchema['~standard'] },
})

export const putRestApi3AppFieldFieldIdOrKeyContextConfigurationHandler = defineHandler({
  param: { '~standard': type({ fieldIdOrKey: 'string' })['~standard'] },
  json: { '~standard': CustomFieldConfigurationsSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putRestApi3AppFieldFieldIdOrKeyValueHandler = defineHandler({
  param: { '~standard': type({ fieldIdOrKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'generateChangelog?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': CustomFieldValueUpdateDetailsSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestApi3ApplicationPropertiesHandler = defineHandler({
  query: {
    '~standard': type({ 'key?': 'string', 'permissionLevel?': 'string', 'keyFilter?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type(ApplicationPropertySchema).array()['~standard'] },
})

export const getRestApi3ApplicationPropertiesAdvancedSettingsHandler = defineHandler({
  response: { '~standard': type(ApplicationPropertySchema).array()['~standard'] },
})

export const putRestApi3ApplicationPropertiesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': SimpleApplicationPropertyBeanSchema['~standard'] },
  response: { '~standard': ApplicationPropertySchema['~standard'] },
})

export const getRestApi3ApplicationroleHandler = defineHandler({
  response: { '~standard': type(ApplicationRoleSchema).array()['~standard'] },
})

export const getRestApi3ApplicationroleKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  response: { '~standard': ApplicationRoleSchema['~standard'] },
})

export const getRestApi3AttachmentContentIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'redirect?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getRestApi3AttachmentMetaHandler = defineHandler({
  response: { '~standard': AttachmentSettingsSchema['~standard'] },
})

export const getRestApi3AttachmentThumbnailIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'redirect?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fallbackToDefault?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getRestApi3AttachmentIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': AttachmentMetadataSchema['~standard'] },
})

export const deleteRestApi3AttachmentIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getRestApi3AttachmentIdExpandHumanHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': AttachmentArchiveMetadataReadableSchema['~standard'] },
})

export const getRestApi3AttachmentIdExpandRawHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': AttachmentArchiveImplSchema['~standard'] },
})

export const getRestApi3AuditingRecordHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'filter?': 'string',
      'from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': AuditRecordsSchema['~standard'] },
})

export const getRestApi3AvatarTypeSystemHandler = defineHandler({
  param: { '~standard': type({ type: "'issuetype' | 'project' | 'user'" })['~standard'] },
  response: { '~standard': SystemAvatarsSchema['~standard'] },
})

export const postRestApi3CommentListHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  json: { '~standard': IssueCommentListRequestBeanSchema['~standard'] },
  response: { '~standard': PageBeanCommentSchema['~standard'] },
})

export const getRestApi3CommentCommentIdPropertiesHandler = defineHandler({
  param: { '~standard': type({ commentId: 'string' })['~standard'] },
  response: { '~standard': PropertyKeysSchema['~standard'] },
})

export const getRestApi3CommentCommentIdPropertiesPropertyKeyHandler = defineHandler({
  param: { '~standard': type({ commentId: 'string', propertyKey: 'string' })['~standard'] },
  response: { '~standard': EntityPropertySchema['~standard'] },
})

export const putRestApi3CommentCommentIdPropertiesPropertyKeyHandler = defineHandler({
  param: { '~standard': type({ commentId: 'string', propertyKey: 'string' })['~standard'] },
  json: { '~standard': type('unknown')['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3CommentCommentIdPropertiesPropertyKeyHandler = defineHandler({
  param: { '~standard': type({ commentId: 'string', propertyKey: 'string' })['~standard'] },
})

export const postRestApi3ComponentHandler = defineHandler({
  json: { '~standard': ProjectComponentSchema['~standard'] },
  response: { '~standard': ProjectComponentSchema['~standard'] },
})

export const getRestApi3ComponentIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ProjectComponentSchema['~standard'] },
})

export const putRestApi3ComponentIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': ProjectComponentSchema['~standard'] },
  response: { '~standard': ProjectComponentSchema['~standard'] },
})

export const deleteRestApi3ComponentIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'moveIssuesTo?': 'string' })['~standard'] },
})

export const getRestApi3ComponentIdRelatedIssueCountsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ComponentIssuesCountSchema['~standard'] },
})

export const getRestApi3ConfigurationHandler = defineHandler({
  response: { '~standard': ConfigurationSchema['~standard'] },
})

export const getRestApi3ConfigurationTimetrackingHandler = defineHandler({
  response: { '~standard': type(TimeTrackingProviderSchema).or('unknown')['~standard'] },
})

export const putRestApi3ConfigurationTimetrackingHandler = defineHandler({
  json: { '~standard': TimeTrackingProviderSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestApi3ConfigurationTimetrackingListHandler = defineHandler({
  response: { '~standard': type(TimeTrackingProviderSchema).array()['~standard'] },
})

export const getRestApi3ConfigurationTimetrackingOptionsHandler = defineHandler({
  response: { '~standard': TimeTrackingConfigurationSchema['~standard'] },
})

export const putRestApi3ConfigurationTimetrackingOptionsHandler = defineHandler({
  json: { '~standard': TimeTrackingConfigurationSchema['~standard'] },
  response: { '~standard': TimeTrackingConfigurationSchema['~standard'] },
})

export const getRestApi3CustomFieldOptionIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': CustomFieldOptionSchema['~standard'] },
})

export const getRestApi3DashboardHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': "'my' | 'favourite'",
      'startAt?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PageOfDashboardsSchema['~standard'] },
})

export const postRestApi3DashboardHandler = defineHandler({
  json: { '~standard': DashboardDetailsSchema['~standard'] },
  response: { '~standard': DashboardSchema['~standard'] },
})

export const getRestApi3DashboardGadgetsHandler = defineHandler({
  response: { '~standard': AvailableDashboardGadgetsResponseSchema['~standard'] },
})

export const getRestApi3DashboardSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'dashboardName?': 'string',
      'accountId?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      'owner?': 'string',
      'groupname?': 'string',
      'groupId?': 'string',
      'projectId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'orderBy?': type.enumerated(
        'description',
        '-description',
        '+description',
        'favorite_count',
        '-favorite_count',
        '+favorite_count',
        'id',
        '-id',
        '+id',
        'is_favorite',
        '-is_favorite',
        '+is_favorite',
        'name',
        '-name',
        '+name',
        'owner',
        '-owner',
        '+owner',
      ),
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'status?': "'active' | 'archived' | 'deleted'",
      'expand?': 'string',
    })['~standard'],
  },
  response: { '~standard': PageBeanDashboardSchema['~standard'] },
})

export const getRestApi3DashboardDashboardIdGadgetHandler = defineHandler({
  param: {
    '~standard': type({
      dashboardId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'moduleKey?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'uri?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'gadgetId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': DashboardGadgetResponseSchema['~standard'] },
})

export const postRestApi3DashboardDashboardIdGadgetHandler = defineHandler({
  param: {
    '~standard': type({
      dashboardId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': DashboardGadgetSettingsSchema['~standard'] },
  response: { '~standard': DashboardGadgetSchema['~standard'] },
})

export const putRestApi3DashboardDashboardIdGadgetGadgetIdHandler = defineHandler({
  param: {
    '~standard': type({
      dashboardId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      gadgetId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': DashboardGadgetUpdateRequestSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3DashboardDashboardIdGadgetGadgetIdHandler = defineHandler({
  param: {
    '~standard': type({
      dashboardId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      gadgetId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestApi3DashboardDashboardIdItemsItemIdPropertiesHandler = defineHandler({
  param: { '~standard': type({ dashboardId: 'string', itemId: 'string' })['~standard'] },
  response: { '~standard': PropertyKeysSchema['~standard'] },
})

export const getRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKeyHandler = defineHandler(
  {
    param: {
      '~standard': type({ dashboardId: 'string', itemId: 'string', propertyKey: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': EntityPropertySchema['~standard'] },
  },
)

export const putRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKeyHandler = defineHandler(
  {
    param: {
      '~standard': type({ dashboardId: 'string', itemId: 'string', propertyKey: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': type('unknown')['~standard'] },
    response: { '~standard': type('unknown')['~standard'] },
  },
)

export const deleteRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKeyHandler =
  defineHandler({
    param: {
      '~standard': type({ dashboardId: 'string', itemId: 'string', propertyKey: 'string' })[
        '~standard'
      ],
    },
  })

export const getRestApi3DashboardIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': DashboardSchema['~standard'] },
})

export const putRestApi3DashboardIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': DashboardDetailsSchema['~standard'] },
  response: { '~standard': DashboardSchema['~standard'] },
})

export const deleteRestApi3DashboardIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postRestApi3DashboardIdCopyHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': DashboardDetailsSchema['~standard'] },
  response: { '~standard': DashboardSchema['~standard'] },
})

export const getRestApi3EventsHandler = defineHandler({
  response: { '~standard': type(IssueEventSchema).array()['~standard'] },
})

export const postRestApi3ExpressionAnalyseHandler = defineHandler({
  query: { '~standard': type({ 'check?': "'syntax' | 'type' | 'complexity'" })['~standard'] },
  json: { '~standard': JiraExpressionForAnalysisSchema['~standard'] },
  response: { '~standard': JiraExpressionsAnalysisSchema['~standard'] },
})

export const postRestApi3ExpressionEvalHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  json: { '~standard': JiraExpressionEvalRequestBeanSchema['~standard'] },
  response: { '~standard': JiraExpressionResultSchema['~standard'] },
})

export const getRestApi3FieldHandler = defineHandler({
  response: { '~standard': type(FieldDetailsSchema).array()['~standard'] },
})

export const postRestApi3FieldHandler = defineHandler({
  json: { '~standard': CustomFieldDefinitionJsonBeanSchema['~standard'] },
  response: { '~standard': FieldDetailsSchema['~standard'] },
})

export const getRestApi3FieldSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'custom' | 'system'").array(),
      ),
      'id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'query?': 'string',
      'orderBy?':
        "'contextsCount' | '-contextsCount' | '+contextsCount' | 'lastUsed' | '-lastUsed' | '+lastUsed' | 'name' | '-name' | '+name' | 'screensCount' | '-screensCount' | '+screensCount' | 'projectsCount' | '-projectsCount' | '+projectsCount'",
      'expand?': 'string',
    })['~standard'],
  },
  response: { '~standard': PageBeanFieldSchema['~standard'] },
})

export const getRestApi3FieldSearchTrashedHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'query?': 'string',
      'expand?':
        "'name' | '-name' | '+name' | 'trashDate' | '-trashDate' | '+trashDate' | 'plannedDeletionDate' | '-plannedDeletionDate' | '+plannedDeletionDate' | 'projectsCount' | '-projectsCount' | '+projectsCount'",
      'orderBy?': 'string',
    })['~standard'],
  },
  response: { '~standard': PageBeanFieldSchema['~standard'] },
})

export const putRestApi3FieldFieldIdHandler = defineHandler({
  param: { '~standard': type({ fieldId: 'string' })['~standard'] },
  json: { '~standard': UpdateCustomFieldDetailsSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestApi3FieldFieldIdContextHandler = defineHandler({
  param: { '~standard': type({ fieldId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'isAnyIssueType?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isGlobalContext?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'contextId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PageBeanCustomFieldContextSchema['~standard'] },
})

export const postRestApi3FieldFieldIdContextHandler = defineHandler({
  param: { '~standard': type({ fieldId: 'string' })['~standard'] },
  json: { '~standard': CreateCustomFieldContextSchema['~standard'] },
  response: { '~standard': CreateCustomFieldContextSchema['~standard'] },
})

export const getRestApi3FieldFieldIdContextDefaultValueHandler = defineHandler({
  param: { '~standard': type({ fieldId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'contextId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PageBeanCustomFieldContextDefaultValueSchema['~standard'] },
})

export const putRestApi3FieldFieldIdContextDefaultValueHandler = defineHandler({
  param: { '~standard': type({ fieldId: 'string' })['~standard'] },
  json: { '~standard': CustomFieldContextDefaultValueUpdateSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestApi3FieldFieldIdContextIssuetypemappingHandler = defineHandler({
  param: { '~standard': type({ fieldId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'contextId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
      ),
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PageBeanIssueTypeToContextMappingSchema['~standard'] },
})

export const postRestApi3FieldFieldIdContextMappingHandler = defineHandler({
  param: { '~standard': type({ fieldId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': ProjectIssueTypeMappingsSchema['~standard'] },
  response: { '~standard': PageBeanContextForProjectAndIssueTypeSchema['~standard'] },
})

export const getRestApi3FieldFieldIdContextProjectmappingHandler = defineHandler({
  param: { '~standard': type({ fieldId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'contextId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PageBeanCustomFieldContextProjectMappingSchema['~standard'] },
})

export const putRestApi3FieldFieldIdContextContextIdHandler = defineHandler({
  param: {
    '~standard': type({
      fieldId: 'string',
      contextId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': CustomFieldContextUpdateDetailsSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3FieldFieldIdContextContextIdHandler = defineHandler({
  param: {
    '~standard': type({
      fieldId: 'string',
      contextId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putRestApi3FieldFieldIdContextContextIdIssuetypeHandler = defineHandler({
  param: {
    '~standard': type({
      fieldId: 'string',
      contextId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': IssueTypeIdsSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postRestApi3FieldFieldIdContextContextIdIssuetypeRemoveHandler = defineHandler({
  param: {
    '~standard': type({
      fieldId: 'string',
      contextId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': IssueTypeIdsSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestApi3FieldFieldIdContextContextIdOptionHandler = defineHandler({
  param: {
    '~standard': type({
      fieldId: 'string',
      contextId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'optionId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'onlyOptions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PageBeanCustomFieldContextOptionSchema['~standard'] },
})

export const putRestApi3FieldFieldIdContextContextIdOptionHandler = defineHandler({
  param: {
    '~standard': type({
      fieldId: 'string',
      contextId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': BulkCustomFieldOptionUpdateRequestSchema['~standard'] },
  response: { '~standard': CustomFieldUpdatedContextOptionsListSchema['~standard'] },
})

export const postRestApi3FieldFieldIdContextContextIdOptionHandler = defineHandler({
  param: {
    '~standard': type({
      fieldId: 'string',
      contextId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': BulkCustomFieldOptionCreateRequestSchema['~standard'] },
  response: { '~standard': CustomFieldCreatedContextOptionsListSchema['~standard'] },
})

export const putRestApi3FieldFieldIdContextContextIdOptionMoveHandler = defineHandler({
  param: {
    '~standard': type({
      fieldId: 'string',
      contextId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': OrderOfCustomFieldOptionsSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3FieldFieldIdContextContextIdOptionOptionIdHandler = defineHandler({
  param: {
    '~standard': type({
      fieldId: 'string',
      contextId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      optionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const putRestApi3FieldFieldIdContextContextIdProjectHandler = defineHandler({
  param: {
    '~standard': type({
      fieldId: 'string',
      contextId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': ProjectIdsSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postRestApi3FieldFieldIdContextContextIdProjectRemoveHandler = defineHandler({
  param: {
    '~standard': type({
      fieldId: 'string',
      contextId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': ProjectIdsSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestApi3FieldFieldIdContextsHandler = defineHandler({
  param: { '~standard': type({ fieldId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PageBeanContextSchema['~standard'] },
})

export const getRestApi3FieldFieldIdScreensHandler = defineHandler({
  param: { '~standard': type({ fieldId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'expand?': 'string',
    })['~standard'],
  },
  response: { '~standard': PageBeanScreenWithTabSchema['~standard'] },
})

export const getRestApi3FieldFieldKeyOptionHandler = defineHandler({
  param: { '~standard': type({ fieldKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PageBeanIssueFieldOptionSchema['~standard'] },
})

export const postRestApi3FieldFieldKeyOptionHandler = defineHandler({
  param: { '~standard': type({ fieldKey: 'string' })['~standard'] },
  json: { '~standard': IssueFieldOptionCreateBeanSchema['~standard'] },
  response: { '~standard': IssueFieldOptionSchema['~standard'] },
})

export const getRestApi3FieldFieldKeyOptionSuggestionsEditHandler = defineHandler({
  param: { '~standard': type({ fieldKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'projectId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': PageBeanIssueFieldOptionSchema['~standard'] },
})

export const getRestApi3FieldFieldKeyOptionSuggestionsSearchHandler = defineHandler({
  param: { '~standard': type({ fieldKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'projectId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': PageBeanIssueFieldOptionSchema['~standard'] },
})

export const getRestApi3FieldFieldKeyOptionOptionIdHandler = defineHandler({
  param: {
    '~standard': type({
      fieldKey: 'string',
      optionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': IssueFieldOptionSchema['~standard'] },
})

export const putRestApi3FieldFieldKeyOptionOptionIdHandler = defineHandler({
  param: {
    '~standard': type({
      fieldKey: 'string',
      optionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': IssueFieldOptionSchema['~standard'] },
  response: { '~standard': IssueFieldOptionSchema['~standard'] },
})

export const deleteRestApi3FieldFieldKeyOptionOptionIdHandler = defineHandler({
  param: {
    '~standard': type({
      fieldKey: 'string',
      optionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3FieldFieldKeyOptionOptionIdIssueHandler = defineHandler({
  param: {
    '~standard': type({
      fieldKey: 'string',
      optionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'replaceWith?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'jql?': 'string',
      'overrideScreenSecurity?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'overrideEditableFlag?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
})

export const deleteRestApi3FieldIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postRestApi3FieldIdRestoreHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postRestApi3FieldIdTrashHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestApi3FieldconfigurationHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'isDefault?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'query?': 'string',
    })['~standard'],
  },
  response: { '~standard': PageBeanFieldConfigurationDetailsSchema['~standard'] },
})

export const postRestApi3FieldconfigurationHandler = defineHandler({
  json: { '~standard': FieldConfigurationDetailsSchema['~standard'] },
  response: { '~standard': FieldConfigurationSchema['~standard'] },
})

export const putRestApi3FieldconfigurationIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': FieldConfigurationDetailsSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3FieldconfigurationIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestApi3FieldconfigurationIdFieldsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PageBeanFieldConfigurationItemSchema['~standard'] },
})

export const putRestApi3FieldconfigurationIdFieldsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': FieldConfigurationItemsDetailsSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestApi3FieldconfigurationschemeHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    })['~standard'],
  },
  response: { '~standard': PageBeanFieldConfigurationSchemeSchema['~standard'] },
})

export const postRestApi3FieldconfigurationschemeHandler = defineHandler({
  json: { '~standard': UpdateFieldConfigurationSchemeDetailsSchema['~standard'] },
  response: { '~standard': FieldConfigurationSchemeSchema['~standard'] },
})

export const getRestApi3FieldconfigurationschemeMappingHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fieldConfigurationSchemeId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 50'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    })['~standard'],
  },
  response: { '~standard': PageBeanFieldConfigurationIssueTypeItemSchema['~standard'] },
})

export const getRestApi3FieldconfigurationschemeProjectHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      projectId: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    })['~standard'],
  },
  response: { '~standard': PageBeanFieldConfigurationSchemeProjectsSchema['~standard'] },
})

export const putRestApi3FieldconfigurationschemeProjectHandler = defineHandler({
  json: { '~standard': FieldConfigurationSchemeProjectAssociationSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putRestApi3FieldconfigurationschemeIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': UpdateFieldConfigurationSchemeDetailsSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3FieldconfigurationschemeIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putRestApi3FieldconfigurationschemeIdMappingHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': AssociateFieldConfigurationsWithIssueTypesRequestSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postRestApi3FieldconfigurationschemeIdMappingDeleteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': IssueTypeIdsToRemoveSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestApi3FilterHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': type(FilterSchema).array()['~standard'] },
})

export const postRestApi3FilterHandler = defineHandler({
  query: {
    '~standard': type({
      'expand?': 'string',
      'overrideSharePermissions?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  json: { '~standard': FilterSchema['~standard'] },
  response: { '~standard': FilterSchema['~standard'] },
})

export const getRestApi3FilterDefaultShareScopeHandler = defineHandler({
  response: { '~standard': DefaultShareScopeSchema['~standard'] },
})

export const putRestApi3FilterDefaultShareScopeHandler = defineHandler({
  json: { '~standard': DefaultShareScopeSchema['~standard'] },
  response: { '~standard': DefaultShareScopeSchema['~standard'] },
})

export const getRestApi3FilterFavouriteHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': type(FilterSchema).array()['~standard'] },
})

export const getRestApi3FilterMyHandler = defineHandler({
  query: {
    '~standard': type({
      'expand?': 'string',
      'includeFavourites?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(FilterSchema).array()['~standard'] },
})

export const getRestApi3FilterSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'filterName?': 'string',
      'accountId?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      'owner?': 'string',
      'groupname?': 'string',
      'groupId?': 'string',
      'projectId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'orderBy?': type.enumerated(
        'description',
        '-description',
        '+description',
        'favourite_count',
        '-favourite_count',
        '+favourite_count',
        'id',
        '-id',
        '+id',
        'is_favourite',
        '-is_favourite',
        '+is_favourite',
        'name',
        '-name',
        '+name',
        'owner',
        '-owner',
        '+owner',
        'is_shared',
        '-is_shared',
        '+is_shared',
      ),
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'expand?': 'string',
      'overrideSharePermissions?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': PageBeanFilterDetailsSchema['~standard'] },
})

export const getRestApi3FilterIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'expand?': 'string',
      'overrideSharePermissions?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': FilterSchema['~standard'] },
})

export const putRestApi3FilterIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'expand?': 'string',
      'overrideSharePermissions?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  json: { '~standard': FilterSchema['~standard'] },
  response: { '~standard': FilterSchema['~standard'] },
})

export const deleteRestApi3FilterIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getRestApi3FilterIdColumnsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': type(ColumnItemSchema).array()['~standard'] },
})

export const putRestApi3FilterIdColumnsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  form: {
    '~standard': type('unknown')
      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
      .to('string[]')['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3FilterIdColumnsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const putRestApi3FilterIdFavouriteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': FilterSchema['~standard'] },
})

export const deleteRestApi3FilterIdFavouriteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': FilterSchema['~standard'] },
})

export const putRestApi3FilterIdOwnerHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': ChangeFilterOwnerSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestApi3FilterIdPermissionHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': type(SharePermissionSchema).array()['~standard'] },
})

export const postRestApi3FilterIdPermissionHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': SharePermissionInputBeanSchema['~standard'] },
  response: { '~standard': type(SharePermissionSchema).array()['~standard'] },
})

export const getRestApi3FilterIdPermissionPermissionIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      permissionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': SharePermissionSchema['~standard'] },
})

export const deleteRestApi3FilterIdPermissionPermissionIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      permissionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getRestApi3GroupHandler = defineHandler({
  query: {
    '~standard': type({ 'groupname?': 'string', 'groupId?': 'string', 'expand?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': GroupSchema['~standard'] },
})

export const postRestApi3GroupHandler = defineHandler({
  json: { '~standard': AddGroupBeanSchema['~standard'] },
  response: { '~standard': GroupSchema['~standard'] },
})

export const deleteRestApi3GroupHandler = defineHandler({
  query: {
    '~standard': type({
      'groupname?': 'string',
      'groupId?': 'string',
      'swapGroup?': 'string',
      'swapGroupId?': 'string',
    })['~standard'],
  },
})

export const getRestApi3GroupBulkHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'groupId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'groupName?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'accessType?': 'string',
      'applicationKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': PageBeanGroupDetailsSchema['~standard'] },
})

export const getRestApi3GroupMemberHandler = defineHandler({
  query: {
    '~standard': type({
      'groupname?': 'string',
      'groupId?': 'string',
      'includeInactiveUsers?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PageBeanUserDetailsSchema['~standard'] },
})

export const postRestApi3GroupUserHandler = defineHandler({
  query: { '~standard': type({ 'groupname?': 'string', 'groupId?': 'string' })['~standard'] },
  json: { '~standard': UpdateUserToGroupBeanSchema['~standard'] },
  response: { '~standard': GroupSchema['~standard'] },
})

export const deleteRestApi3GroupUserHandler = defineHandler({
  query: {
    '~standard': type({
      'groupname?': 'string',
      'groupId?': 'string',
      'username?': 'string',
      accountId: type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
    })['~standard'],
  },
})

export const getRestApi3GroupsPickerHandler = defineHandler({
  query: {
    '~standard': type({
      'accountId?': 'string',
      'query?': 'string',
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'excludeId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'caseInsensitive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'userName?': 'string',
    })['~standard'],
  },
  response: { '~standard': FoundGroupsSchema['~standard'] },
})

export const getRestApi3GroupuserpickerHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'showAvatar?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fieldId?': 'string',
      'projectId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'issueTypeId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'avatarSize?': type.enumerated(
        'xsmall',
        'xsmall@2x',
        'xsmall@3x',
        'small',
        'small@2x',
        'small@3x',
        'medium',
        'medium@2x',
        'medium@3x',
        'large',
        'large@2x',
        'large@3x',
        'xlarge',
        'xlarge@2x',
        'xlarge@3x',
        'xxlarge',
        'xxlarge@2x',
        'xxlarge@3x',
        'xxxlarge',
        'xxxlarge@2x',
        'xxxlarge@3x',
      ),
      'caseInsensitive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'excludeConnectAddons?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': FoundUsersAndGroupsSchema['~standard'] },
})

export const getRestApi3InstanceLicenseHandler = defineHandler({
  response: { '~standard': LicenseSchema['~standard'] },
})

export const postRestApi3IssueHandler = defineHandler({
  query: {
    '~standard': type({
      'updateHistory?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IssueUpdateDetailsSchema['~standard'] },
  response: { '~standard': CreatedIssueSchema['~standard'] },
})

export const postRestApi3IssueBulkHandler = defineHandler({
  json: { '~standard': IssuesUpdateBeanSchema['~standard'] },
  response: { '~standard': CreatedIssuesSchema['~standard'] },
})

export const getRestApi3IssueCreatemetaHandler = defineHandler({
  query: {
    '~standard': type({
      'projectIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'projectKeys?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'issuetypeIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'issuetypeNames?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'expand?': 'string',
    })['~standard'],
  },
  response: { '~standard': IssueCreateMetadataSchema['~standard'] },
})

export const getRestApi3IssuePickerHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'currentJQL?': 'string',
      'currentIssueKey?': 'string',
      'currentProjectId?': 'string',
      'showSubTasks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'showSubTaskParent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IssuePickerSuggestionsSchema['~standard'] },
})

export const postRestApi3IssuePropertiesHandler = defineHandler({
  json: { '~standard': IssueEntityPropertiesSchema['~standard'] },
})

export const postRestApi3IssuePropertiesMultiHandler = defineHandler({
  json: { '~standard': MultiIssueEntityPropertiesSchema['~standard'] },
})

export const putRestApi3IssuePropertiesPropertyKeyHandler = defineHandler({
  param: { '~standard': type({ propertyKey: 'string' })['~standard'] },
  json: { '~standard': BulkIssuePropertyUpdateRequestSchema['~standard'] },
})

export const deleteRestApi3IssuePropertiesPropertyKeyHandler = defineHandler({
  param: { '~standard': type({ propertyKey: 'string' })['~standard'] },
  json: { '~standard': IssueFilterForBulkPropertyDeleteSchema['~standard'] },
})

export const postRestApi3IssueWatchingHandler = defineHandler({
  json: { '~standard': IssueListSchema['~standard'] },
  response: { '~standard': BulkIssueIsWatchingSchema['~standard'] },
})

export const getRestApi3IssueIssueIdOrKeyHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'fieldsByKeys?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand?': 'string',
      'properties?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'updateHistory?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IssueBeanSchema['~standard'] },
})

export const putRestApi3IssueIssueIdOrKeyHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'notifyUsers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'overrideScreenSecurity?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'overrideEditableFlag?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  json: { '~standard': IssueUpdateDetailsSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3IssueIssueIdOrKeyHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  query: { '~standard': type({ 'deleteSubtasks?': "'true' | 'false'" })['~standard'] },
})

export const putRestApi3IssueIssueIdOrKeyAssigneeHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postRestApi3IssueIssueIdOrKeyAttachmentsHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  form: { '~standard': type('File')['~standard'] },
  response: { '~standard': type(AttachmentSchema).array()['~standard'] },
})

export const getRestApi3IssueIssueIdOrKeyChangelogHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PageBeanChangelogSchema['~standard'] },
})

export const postRestApi3IssueIssueIdOrKeyChangelogListHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  json: { '~standard': IssueChangelogIdsSchema['~standard'] },
  response: { '~standard': PageOfChangelogsSchema['~standard'] },
})

export const getRestApi3IssueIssueIdOrKeyCommentHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'orderBy?': "'created' | '-created' | '+created'",
      'expand?': 'string',
    })['~standard'],
  },
  response: { '~standard': PageOfCommentsSchema['~standard'] },
})

export const postRestApi3IssueIssueIdOrKeyCommentHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  json: { '~standard': CommentSchema['~standard'] },
  response: { '~standard': CommentSchema['~standard'] },
})

export const getRestApi3IssueIssueIdOrKeyCommentIdHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string', id: 'string' })['~standard'] },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': CommentSchema['~standard'] },
})

export const putRestApi3IssueIssueIdOrKeyCommentIdHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'notifyUsers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'overrideEditableFlag?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'expand?': 'string',
    })['~standard'],
  },
  json: { '~standard': CommentSchema['~standard'] },
  response: { '~standard': CommentSchema['~standard'] },
})

export const deleteRestApi3IssueIssueIdOrKeyCommentIdHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string', id: 'string' })['~standard'] },
})

export const getRestApi3IssueIssueIdOrKeyEditmetaHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'overrideScreenSecurity?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'overrideEditableFlag?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': IssueUpdateMetadataSchema['~standard'] },
})

export const postRestApi3IssueIssueIdOrKeyNotifyHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  json: { '~standard': NotificationSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestApi3IssueIssueIdOrKeyPropertiesHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  response: { '~standard': PropertyKeysSchema['~standard'] },
})

export const getRestApi3IssueIssueIdOrKeyPropertiesPropertyKeyHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string', propertyKey: 'string' })['~standard'] },
  response: { '~standard': EntityPropertySchema['~standard'] },
})

export const putRestApi3IssueIssueIdOrKeyPropertiesPropertyKeyHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string', propertyKey: 'string' })['~standard'] },
  json: { '~standard': type('unknown')['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3IssueIssueIdOrKeyPropertiesPropertyKeyHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string', propertyKey: 'string' })['~standard'] },
})

export const getRestApi3IssueIssueIdOrKeyRemotelinkHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  query: { '~standard': type({ 'globalId?': 'string' })['~standard'] },
  response: { '~standard': RemoteIssueLinkSchema['~standard'] },
})

export const postRestApi3IssueIssueIdOrKeyRemotelinkHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  json: { '~standard': RemoteIssueLinkRequestSchema['~standard'] },
  response: { '~standard': RemoteIssueLinkIdentifiesSchema['~standard'] },
})

export const deleteRestApi3IssueIssueIdOrKeyRemotelinkHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  query: { '~standard': type({ globalId: 'string' })['~standard'] },
})

export const getRestApi3IssueIssueIdOrKeyRemotelinkLinkIdHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string', linkId: 'string' })['~standard'] },
  response: { '~standard': RemoteIssueLinkSchema['~standard'] },
})

export const putRestApi3IssueIssueIdOrKeyRemotelinkLinkIdHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string', linkId: 'string' })['~standard'] },
  json: { '~standard': RemoteIssueLinkRequestSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3IssueIssueIdOrKeyRemotelinkLinkIdHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string', linkId: 'string' })['~standard'] },
})

export const getRestApi3IssueIssueIdOrKeyTransitionsHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'expand?': 'string',
      'transitionId?': 'string',
      'skipRemoteOnlyCondition?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeUnavailableTransitions?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'sortByOpsBarAndStatus?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': TransitionsSchema['~standard'] },
})

export const postRestApi3IssueIssueIdOrKeyTransitionsHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  json: { '~standard': IssueUpdateDetailsSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestApi3IssueIssueIdOrKeyVotesHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  response: { '~standard': VotesSchema['~standard'] },
})

export const postRestApi3IssueIssueIdOrKeyVotesHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3IssueIssueIdOrKeyVotesHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
})

export const getRestApi3IssueIssueIdOrKeyWatchersHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  response: { '~standard': WatchersSchema['~standard'] },
})

export const postRestApi3IssueIssueIdOrKeyWatchersHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  json: { '~standard': type('string')['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3IssueIssueIdOrKeyWatchersHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'username?': 'string',
      'accountId?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
    })['~standard'],
  },
})

export const getRestApi3IssueIssueIdOrKeyWorklogHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'startedAfter?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'startedBefore?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'expand?': 'string',
    })['~standard'],
  },
  response: { '~standard': PageOfWorklogsSchema['~standard'] },
})

export const postRestApi3IssueIssueIdOrKeyWorklogHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'notifyUsers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjustEstimate?': "'new' | 'leave' | 'manual' | 'auto'",
      'newEstimate?': 'string',
      'reduceBy?': 'string',
      'expand?': 'string',
      'overrideEditableFlag?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  json: { '~standard': WorklogSchema['~standard'] },
  response: { '~standard': WorklogSchema['~standard'] },
})

export const getRestApi3IssueIssueIdOrKeyWorklogIdHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string', id: 'string' })['~standard'] },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': WorklogSchema['~standard'] },
})

export const putRestApi3IssueIssueIdOrKeyWorklogIdHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'notifyUsers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjustEstimate?': "'new' | 'leave' | 'manual' | 'auto'",
      'newEstimate?': 'string',
      'expand?': 'string',
      'overrideEditableFlag?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  json: { '~standard': WorklogSchema['~standard'] },
  response: { '~standard': WorklogSchema['~standard'] },
})

export const deleteRestApi3IssueIssueIdOrKeyWorklogIdHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'notifyUsers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjustEstimate?': "'new' | 'leave' | 'manual' | 'auto'",
      'newEstimate?': 'string',
      'increaseBy?': 'string',
      'overrideEditableFlag?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
})

export const getRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string', worklogId: 'string' })['~standard'] },
  response: { '~standard': PropertyKeysSchema['~standard'] },
})

export const getRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKeyHandler =
  defineHandler({
    param: {
      '~standard': type({ issueIdOrKey: 'string', worklogId: 'string', propertyKey: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': EntityPropertySchema['~standard'] },
  })

export const putRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKeyHandler =
  defineHandler({
    param: {
      '~standard': type({ issueIdOrKey: 'string', worklogId: 'string', propertyKey: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': type('unknown')['~standard'] },
    response: { '~standard': type('unknown')['~standard'] },
  })

export const deleteRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKeyHandler =
  defineHandler({
    param: {
      '~standard': type({ issueIdOrKey: 'string', worklogId: 'string', propertyKey: 'string' })[
        '~standard'
      ],
    },
  })

export const postRestApi3IssueLinkHandler = defineHandler({
  json: { '~standard': LinkIssueRequestJsonBeanSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestApi3IssueLinkLinkIdHandler = defineHandler({
  param: { '~standard': type({ linkId: 'string' })['~standard'] },
  response: { '~standard': IssueLinkSchema['~standard'] },
})

export const deleteRestApi3IssueLinkLinkIdHandler = defineHandler({
  param: { '~standard': type({ linkId: 'string' })['~standard'] },
})

export const getRestApi3IssueLinkTypeHandler = defineHandler({
  response: { '~standard': IssueLinkTypesSchema['~standard'] },
})

export const postRestApi3IssueLinkTypeHandler = defineHandler({
  json: { '~standard': IssueLinkTypeSchema['~standard'] },
  response: { '~standard': IssueLinkTypeSchema['~standard'] },
})

export const getRestApi3IssueLinkTypeIssueLinkTypeIdHandler = defineHandler({
  param: { '~standard': type({ issueLinkTypeId: 'string' })['~standard'] },
  response: { '~standard': IssueLinkTypeSchema['~standard'] },
})

export const putRestApi3IssueLinkTypeIssueLinkTypeIdHandler = defineHandler({
  param: { '~standard': type({ issueLinkTypeId: 'string' })['~standard'] },
  json: { '~standard': IssueLinkTypeSchema['~standard'] },
  response: { '~standard': IssueLinkTypeSchema['~standard'] },
})

export const deleteRestApi3IssueLinkTypeIssueLinkTypeIdHandler = defineHandler({
  param: { '~standard': type({ issueLinkTypeId: 'string' })['~standard'] },
})

export const getRestApi3IssuesecurityschemesHandler = defineHandler({
  response: { '~standard': SecuritySchemesSchema['~standard'] },
})

export const getRestApi3IssuesecurityschemesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': SecuritySchemeSchema['~standard'] },
})

export const getRestApi3IssuesecurityschemesIssueSecuritySchemeIdMembersHandler = defineHandler({
  param: {
    '~standard': type({
      issueSecuritySchemeId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'issueSecurityLevelId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'expand?': 'string',
    })['~standard'],
  },
  response: { '~standard': PageBeanIssueSecurityLevelMemberSchema['~standard'] },
})

export const getRestApi3IssuetypeHandler = defineHandler({
  response: { '~standard': type(IssueTypeDetailsSchema).array()['~standard'] },
})

export const postRestApi3IssuetypeHandler = defineHandler({
  json: { '~standard': IssueTypeCreateBeanSchema['~standard'] },
  response: { '~standard': IssueTypeDetailsSchema['~standard'] },
})

export const getRestApi3IssuetypeProjectHandler = defineHandler({
  query: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'level?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(IssueTypeDetailsSchema).array()['~standard'] },
})

export const getRestApi3IssuetypeIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': IssueTypeDetailsSchema['~standard'] },
})

export const putRestApi3IssuetypeIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': IssueTypeUpdateBeanSchema['~standard'] },
  response: { '~standard': IssueTypeDetailsSchema['~standard'] },
})

export const deleteRestApi3IssuetypeIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'alternativeIssueTypeId?': 'string' })['~standard'] },
})

export const getRestApi3IssuetypeIdAlternativesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type(IssueTypeDetailsSchema).array()['~standard'] },
})

export const postRestApi3IssuetypeIdAvatar2Handler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'x?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'y?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      size: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': AvatarSchema['~standard'] },
})

export const getRestApi3IssuetypeIssueTypeIdPropertiesHandler = defineHandler({
  param: { '~standard': type({ issueTypeId: 'string' })['~standard'] },
  response: { '~standard': PropertyKeysSchema['~standard'] },
})

export const getRestApi3IssuetypeIssueTypeIdPropertiesPropertyKeyHandler = defineHandler({
  param: { '~standard': type({ issueTypeId: 'string', propertyKey: 'string' })['~standard'] },
  response: { '~standard': EntityPropertySchema['~standard'] },
})

export const putRestApi3IssuetypeIssueTypeIdPropertiesPropertyKeyHandler = defineHandler({
  param: { '~standard': type({ issueTypeId: 'string', propertyKey: 'string' })['~standard'] },
  json: { '~standard': type('unknown')['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3IssuetypeIssueTypeIdPropertiesPropertyKeyHandler = defineHandler({
  param: { '~standard': type({ issueTypeId: 'string', propertyKey: 'string' })['~standard'] },
})

export const getRestApi3IssuetypeschemeHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'orderBy?': "'name' | '-name' | '+name' | 'id' | '-id' | '+id'",
      'expand?': 'string',
      'queryString?': 'string',
    })['~standard'],
  },
  response: { '~standard': PageBeanIssueTypeSchemeSchema['~standard'] },
})

export const postRestApi3IssuetypeschemeHandler = defineHandler({
  json: { '~standard': IssueTypeSchemeDetailsSchema['~standard'] },
  response: { '~standard': IssueTypeSchemeIDSchema['~standard'] },
})

export const getRestApi3IssuetypeschemeMappingHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'issueTypeSchemeId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    })['~standard'],
  },
  response: { '~standard': PageBeanIssueTypeSchemeMappingSchema['~standard'] },
})

export const getRestApi3IssuetypeschemeProjectHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      projectId: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    })['~standard'],
  },
  response: { '~standard': PageBeanIssueTypeSchemeProjectsSchema['~standard'] },
})

export const putRestApi3IssuetypeschemeProjectHandler = defineHandler({
  json: { '~standard': IssueTypeSchemeProjectAssociationSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putRestApi3IssuetypeschemeIssueTypeSchemeIdHandler = defineHandler({
  param: {
    '~standard': type({
      issueTypeSchemeId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': IssueTypeSchemeUpdateDetailsSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3IssuetypeschemeIssueTypeSchemeIdHandler = defineHandler({
  param: {
    '~standard': type({
      issueTypeSchemeId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetypeHandler = defineHandler({
  param: {
    '~standard': type({
      issueTypeSchemeId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': IssueTypeIdsSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetypeMoveHandler = defineHandler({
  param: {
    '~standard': type({
      issueTypeSchemeId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': OrderOfIssueTypesSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetypeIssueTypeIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        issueTypeSchemeId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        issueTypeId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      })['~standard'],
    },
    response: { '~standard': type('unknown')['~standard'] },
  })

export const getRestApi3IssuetypescreenschemeHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'queryString?': 'string',
      'orderBy?': "'name' | '-name' | '+name' | 'id' | '-id' | '+id'",
      'expand?': 'string',
    })['~standard'],
  },
  response: { '~standard': PageBeanIssueTypeScreenSchemeSchema['~standard'] },
})

export const postRestApi3IssuetypescreenschemeHandler = defineHandler({
  json: { '~standard': IssueTypeScreenSchemeDetailsSchema['~standard'] },
  response: { '~standard': IssueTypeScreenSchemeIdSchema['~standard'] },
})

export const getRestApi3IssuetypescreenschemeMappingHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'issueTypeScreenSchemeId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    })['~standard'],
  },
  response: { '~standard': PageBeanIssueTypeScreenSchemeItemSchema['~standard'] },
})

export const getRestApi3IssuetypescreenschemeProjectHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      projectId: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    })['~standard'],
  },
  response: { '~standard': PageBeanIssueTypeScreenSchemesProjectsSchema['~standard'] },
})

export const putRestApi3IssuetypescreenschemeProjectHandler = defineHandler({
  json: { '~standard': IssueTypeScreenSchemeProjectAssociationSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdHandler = defineHandler({
  param: { '~standard': type({ issueTypeScreenSchemeId: 'string' })['~standard'] },
  json: { '~standard': IssueTypeScreenSchemeUpdateDetailsSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdHandler = defineHandler({
  param: { '~standard': type({ issueTypeScreenSchemeId: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMappingHandler = defineHandler({
  param: { '~standard': type({ issueTypeScreenSchemeId: 'string' })['~standard'] },
  json: { '~standard': IssueTypeScreenSchemeMappingDetailsSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMappingDefaultHandler =
  defineHandler({
    param: { '~standard': type({ issueTypeScreenSchemeId: 'string' })['~standard'] },
    json: { '~standard': UpdateDefaultScreenSchemeSchema['~standard'] },
    response: { '~standard': type('unknown')['~standard'] },
  })

export const postRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMappingRemoveHandler =
  defineHandler({
    param: { '~standard': type({ issueTypeScreenSchemeId: 'string' })['~standard'] },
    json: { '~standard': IssueTypeIdsSchema['~standard'] },
    response: { '~standard': type('unknown')['~standard'] },
  })

export const getRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdProjectHandler = defineHandler({
  param: {
    '~standard': type({
      issueTypeScreenSchemeId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'query?': 'string',
    })['~standard'],
  },
  response: { '~standard': PageBeanProjectDetailsSchema['~standard'] },
})

export const getRestApi3JqlAutocompletedataHandler = defineHandler({
  response: { '~standard': JQLReferenceDataSchema['~standard'] },
})

export const postRestApi3JqlAutocompletedataHandler = defineHandler({
  json: { '~standard': SearchAutoCompleteFilterSchema['~standard'] },
  response: { '~standard': JQLReferenceDataSchema['~standard'] },
})

export const getRestApi3JqlAutocompletedataSuggestionsHandler = defineHandler({
  query: {
    '~standard': type({
      'fieldName?': 'string',
      'fieldValue?': 'string',
      'predicateName?': 'string',
      'predicateValue?': 'string',
    })['~standard'],
  },
  response: { '~standard': AutoCompleteSuggestionsSchema['~standard'] },
})

export const getRestApi3JqlFunctionComputationHandler = defineHandler({
  query: {
    '~standard': type({
      'functionKey?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'orderBy?': 'string',
      'filter?': 'string',
    })['~standard'],
  },
  response: { '~standard': PageBeanJqlFunctionPrecomputationBeanSchema['~standard'] },
})

export const postRestApi3JqlFunctionComputationHandler = defineHandler({
  json: { '~standard': JqlFunctionPrecomputationUpdateRequestBeanSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postRestApi3JqlMatchHandler = defineHandler({
  json: { '~standard': IssuesAndJQLQueriesSchema['~standard'] },
  response: { '~standard': IssueMatchesSchema['~standard'] },
})

export const postRestApi3JqlParseHandler = defineHandler({
  query: { '~standard': type({ 'validation?': "'strict' | 'warn' | 'none'" })['~standard'] },
  json: { '~standard': JqlQueriesToParseSchema['~standard'] },
  response: { '~standard': ParsedJqlQueriesSchema['~standard'] },
})

export const postRestApi3JqlPdcleanerHandler = defineHandler({
  json: { '~standard': JQLPersonalDataMigrationRequestSchema['~standard'] },
  response: { '~standard': ConvertedJQLQueriesSchema['~standard'] },
})

export const postRestApi3JqlSanitizeHandler = defineHandler({
  json: { '~standard': JqlQueriesToSanitizeSchema['~standard'] },
  response: { '~standard': SanitizedJqlQueriesSchema['~standard'] },
})

export const getRestApi3LabelHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PageBeanStringSchema['~standard'] },
})

export const getRestApi3LicenseApproximateLicenseCountHandler = defineHandler({
  response: { '~standard': LicenseMetricSchema['~standard'] },
})

export const getRestApi3LicenseApproximateLicenseCountProductApplicationKeyHandler = defineHandler({
  param: { '~standard': type({ applicationKey: 'string' })['~standard'] },
  response: { '~standard': LicenseMetricSchema['~standard'] },
})

export const getRestApi3MypermissionsHandler = defineHandler({
  query: {
    '~standard': type({
      'projectKey?': 'string',
      'projectId?': 'string',
      'issueKey?': 'string',
      'issueId?': 'string',
      'permissions?': 'string',
      'projectUuid?': 'string',
      'projectConfigurationUuid?': 'string',
      'commentId?': 'string',
    })['~standard'],
  },
  response: { '~standard': PermissionsSchema['~standard'] },
})

export const getRestApi3MypreferencesHandler = defineHandler({
  query: { '~standard': type({ key: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const putRestApi3MypreferencesHandler = defineHandler({
  query: { '~standard': type({ key: 'string' })['~standard'] },
  json: { '~standard': type('string')['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3MypreferencesHandler = defineHandler({
  query: { '~standard': type({ key: 'string' })['~standard'] },
})

export const getRestApi3MypreferencesLocaleHandler = defineHandler({
  response: { '~standard': LocaleSchema['~standard'] },
})

export const putRestApi3MypreferencesLocaleHandler = defineHandler({
  json: { '~standard': LocaleSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3MypreferencesLocaleHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestApi3MyselfHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const getRestApi3NotificationschemeHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': 'string',
      'maxResults?': 'string',
      'id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'projectId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'onlyDefault?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand?': 'string',
    })['~standard'],
  },
  response: { '~standard': PageBeanNotificationSchemeSchema['~standard'] },
})

export const postRestApi3NotificationschemeHandler = defineHandler({
  json: { '~standard': CreateNotificationSchemeDetailsSchema['~standard'] },
  response: { '~standard': NotificationSchemeIdSchema['~standard'] },
})

export const getRestApi3NotificationschemeProjectHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': 'string',
      'maxResults?': 'string',
      'notificationSchemeId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'projectId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    })['~standard'],
  },
  response: { '~standard': PageBeanNotificationSchemeAndProjectMappingJsonBeanSchema['~standard'] },
})

export const getRestApi3NotificationschemeIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': NotificationSchemeSchema['~standard'] },
})

export const putRestApi3NotificationschemeIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': UpdateNotificationSchemeDetailsSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putRestApi3NotificationschemeIdNotificationHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': AddNotificationsDetailsSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3NotificationschemeNotificationSchemeIdHandler = defineHandler({
  param: { '~standard': type({ notificationSchemeId: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3NotificationschemeNotificationSchemeIdNotificationNotificationIdHandler =
  defineHandler({
    param: {
      '~standard': type({ notificationSchemeId: 'string', notificationId: 'string' })['~standard'],
    },
    response: { '~standard': type('unknown')['~standard'] },
  })

export const getRestApi3PermissionsHandler = defineHandler({
  response: { '~standard': PermissionsSchema['~standard'] },
})

export const postRestApi3PermissionsCheckHandler = defineHandler({
  json: { '~standard': BulkPermissionsRequestBeanSchema['~standard'] },
  response: { '~standard': BulkPermissionGrantsSchema['~standard'] },
})

export const postRestApi3PermissionsProjectHandler = defineHandler({
  json: { '~standard': PermissionsKeysBeanSchema['~standard'] },
  response: { '~standard': PermittedProjectsSchema['~standard'] },
})

export const getRestApi3PermissionschemeHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': PermissionSchemesSchema['~standard'] },
})

export const postRestApi3PermissionschemeHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  json: { '~standard': PermissionSchemeSchema['~standard'] },
  response: { '~standard': PermissionSchemeSchema['~standard'] },
})

export const getRestApi3PermissionschemeSchemeIdHandler = defineHandler({
  param: {
    '~standard': type({
      schemeId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': PermissionSchemeSchema['~standard'] },
})

export const putRestApi3PermissionschemeSchemeIdHandler = defineHandler({
  param: {
    '~standard': type({
      schemeId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  json: { '~standard': PermissionSchemeSchema['~standard'] },
  response: { '~standard': PermissionSchemeSchema['~standard'] },
})

export const deleteRestApi3PermissionschemeSchemeIdHandler = defineHandler({
  param: {
    '~standard': type({
      schemeId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getRestApi3PermissionschemeSchemeIdPermissionHandler = defineHandler({
  param: {
    '~standard': type({
      schemeId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': PermissionGrantsSchema['~standard'] },
})

export const postRestApi3PermissionschemeSchemeIdPermissionHandler = defineHandler({
  param: {
    '~standard': type({
      schemeId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  json: { '~standard': PermissionGrantSchema['~standard'] },
  response: { '~standard': PermissionGrantSchema['~standard'] },
})

export const getRestApi3PermissionschemeSchemeIdPermissionPermissionIdHandler = defineHandler({
  param: {
    '~standard': type({
      schemeId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      permissionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': PermissionGrantSchema['~standard'] },
})

export const deleteRestApi3PermissionschemeSchemeIdPermissionPermissionIdHandler = defineHandler({
  param: {
    '~standard': type({
      schemeId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      permissionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getRestApi3PriorityHandler = defineHandler({
  response: { '~standard': type(PrioritySchema).array()['~standard'] },
})

export const postRestApi3PriorityHandler = defineHandler({
  json: { '~standard': CreatePriorityDetailsSchema['~standard'] },
  response: { '~standard': PriorityIdSchema['~standard'] },
})

export const putRestApi3PriorityDefaultHandler = defineHandler({
  json: { '~standard': SetDefaultPriorityRequestSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putRestApi3PriorityMoveHandler = defineHandler({
  json: { '~standard': ReorderIssuePrioritiesSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestApi3PrioritySearchHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': 'string',
      'maxResults?': 'string',
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'onlyDefault?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': PageBeanPrioritySchema['~standard'] },
})

export const getRestApi3PriorityIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': PrioritySchema['~standard'] },
})

export const putRestApi3PriorityIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': UpdatePriorityDetailsSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3PriorityIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ replaceWith: 'string' })['~standard'] },
})

export const getRestApi3ProjectHandler = defineHandler({
  query: {
    '~standard': type({
      'expand?': 'string',
      'recent?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'properties?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type(ProjectSchema).array()['~standard'] },
})

export const postRestApi3ProjectHandler = defineHandler({
  json: { '~standard': CreateProjectDetailsSchema['~standard'] },
  response: { '~standard': ProjectIdentifiersSchema['~standard'] },
})

export const getRestApi3ProjectRecentHandler = defineHandler({
  query: {
    '~standard': type({
      'expand?': 'string',
      'properties?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringListSchema).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type(ProjectSchema).array()['~standard'] },
})

export const getRestApi3ProjectSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'orderBy?': type.enumerated(
        'category',
        '-category',
        '+category',
        'key',
        '-key',
        '+key',
        'name',
        '-name',
        '+name',
        'owner',
        '-owner',
        '+owner',
        'issueCount',
        '-issueCount',
        '+issueCount',
        'lastIssueUpdatedDate',
        '-lastIssueUpdatedDate',
        '+lastIssueUpdatedDate',
        'archivedDate',
        '+archivedDate',
        '-archivedDate',
        'deletedDate',
        '+deletedDate',
        '-deletedDate',
      ),
      'id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'keys?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'query?': 'string',
      'typeKey?': 'string',
      'categoryId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'action?': "'view' | 'browse' | 'edit'",
      'expand?': 'string',
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'live' | 'archived' | 'deleted'").array(),
      ),
      'properties?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringListSchema).array(),
      ),
      'propertyQuery?': 'string',
    })['~standard'],
  },
  response: { '~standard': PageBeanProjectSchema['~standard'] },
})

export const getRestApi3ProjectTypeHandler = defineHandler({
  response: { '~standard': type(ProjectTypeSchema).array()['~standard'] },
})

export const getRestApi3ProjectTypeAccessibleHandler = defineHandler({
  response: { '~standard': type(ProjectTypeSchema).array()['~standard'] },
})

export const getRestApi3ProjectTypeProjectTypeKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectTypeKey: "'software' | 'service_desk' | 'business' | 'product_discovery'",
    })['~standard'],
  },
  response: { '~standard': ProjectTypeSchema['~standard'] },
})

export const getRestApi3ProjectTypeProjectTypeKeyAccessibleHandler = defineHandler({
  param: {
    '~standard': type({
      projectTypeKey: "'software' | 'service_desk' | 'business' | 'product_discovery'",
    })['~standard'],
  },
  response: { '~standard': ProjectTypeSchema['~standard'] },
})

export const getRestApi3ProjectProjectIdOrKeyHandler = defineHandler({
  param: { '~standard': type({ projectIdOrKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'expand?': 'string',
      'properties?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const putRestApi3ProjectProjectIdOrKeyHandler = defineHandler({
  param: { '~standard': type({ projectIdOrKey: 'string' })['~standard'] },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  json: { '~standard': UpdateProjectDetailsSchema['~standard'] },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const deleteRestApi3ProjectProjectIdOrKeyHandler = defineHandler({
  param: { '~standard': type({ projectIdOrKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'enableUndo?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postRestApi3ProjectProjectIdOrKeyArchiveHandler = defineHandler({
  param: { '~standard': type({ projectIdOrKey: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putRestApi3ProjectProjectIdOrKeyAvatarHandler = defineHandler({
  param: { '~standard': type({ projectIdOrKey: 'string' })['~standard'] },
  json: { '~standard': AvatarSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3ProjectProjectIdOrKeyAvatarIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectIdOrKey: 'string',
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const postRestApi3ProjectProjectIdOrKeyAvatar2Handler = defineHandler({
  param: { '~standard': type({ projectIdOrKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'x?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'y?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': AvatarSchema['~standard'] },
})

export const getRestApi3ProjectProjectIdOrKeyAvatarsHandler = defineHandler({
  param: { '~standard': type({ projectIdOrKey: 'string' })['~standard'] },
  response: { '~standard': ProjectAvatarsSchema['~standard'] },
})

export const getRestApi3ProjectProjectIdOrKeyComponentHandler = defineHandler({
  param: { '~standard': type({ projectIdOrKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'orderBy?':
        "'description' | '-description' | '+description' | 'issueCount' | '-issueCount' | '+issueCount' | 'lead' | '-lead' | '+lead' | 'name' | '-name' | '+name'",
      'query?': 'string',
    })['~standard'],
  },
  response: { '~standard': PageBeanComponentWithIssueCountSchema['~standard'] },
})

export const getRestApi3ProjectProjectIdOrKeyComponentsHandler = defineHandler({
  param: { '~standard': type({ projectIdOrKey: 'string' })['~standard'] },
  response: { '~standard': type(ProjectComponentSchema).array()['~standard'] },
})

export const postRestApi3ProjectProjectIdOrKeyDeleteHandler = defineHandler({
  param: { '~standard': type({ projectIdOrKey: 'string' })['~standard'] },
})

export const getRestApi3ProjectProjectIdOrKeyFeaturesHandler = defineHandler({
  param: { '~standard': type({ projectIdOrKey: 'string' })['~standard'] },
  response: { '~standard': ContainerForProjectFeaturesSchema['~standard'] },
})

export const putRestApi3ProjectProjectIdOrKeyFeaturesFeatureKeyHandler = defineHandler({
  param: { '~standard': type({ projectIdOrKey: 'string', featureKey: 'string' })['~standard'] },
  json: { '~standard': ProjectFeatureStateSchema['~standard'] },
  response: { '~standard': ContainerForProjectFeaturesSchema['~standard'] },
})

export const getRestApi3ProjectProjectIdOrKeyPropertiesHandler = defineHandler({
  param: { '~standard': type({ projectIdOrKey: 'string' })['~standard'] },
  response: { '~standard': PropertyKeysSchema['~standard'] },
})

export const getRestApi3ProjectProjectIdOrKeyPropertiesPropertyKeyHandler = defineHandler({
  param: { '~standard': type({ projectIdOrKey: 'string', propertyKey: 'string' })['~standard'] },
  response: { '~standard': EntityPropertySchema['~standard'] },
})

export const putRestApi3ProjectProjectIdOrKeyPropertiesPropertyKeyHandler = defineHandler({
  param: { '~standard': type({ projectIdOrKey: 'string', propertyKey: 'string' })['~standard'] },
  json: { '~standard': type('unknown')['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3ProjectProjectIdOrKeyPropertiesPropertyKeyHandler = defineHandler({
  param: { '~standard': type({ projectIdOrKey: 'string', propertyKey: 'string' })['~standard'] },
})

export const postRestApi3ProjectProjectIdOrKeyRestoreHandler = defineHandler({
  param: { '~standard': type({ projectIdOrKey: 'string' })['~standard'] },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const getRestApi3ProjectProjectIdOrKeyRoleHandler = defineHandler({
  param: { '~standard': type({ projectIdOrKey: 'string' })['~standard'] },
  response: { '~standard': type({ '[string]': 'string.url' })['~standard'] },
})

export const getRestApi3ProjectProjectIdOrKeyRoleIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectIdOrKey: 'string',
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'excludeInactiveUsers?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': ProjectRoleSchema['~standard'] },
})

export const putRestApi3ProjectProjectIdOrKeyRoleIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectIdOrKey: 'string',
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': ProjectRoleActorsUpdateBeanSchema['~standard'] },
  response: { '~standard': ProjectRoleSchema['~standard'] },
})

export const postRestApi3ProjectProjectIdOrKeyRoleIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectIdOrKey: 'string',
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': ActorsMapSchema['~standard'] },
  response: { '~standard': ProjectRoleSchema['~standard'] },
})

export const deleteRestApi3ProjectProjectIdOrKeyRoleIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectIdOrKey: 'string',
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'user?': 'string', 'group?': 'string', 'groupId?': 'string' })['~standard'],
  },
})

export const getRestApi3ProjectProjectIdOrKeyRoledetailsHandler = defineHandler({
  param: { '~standard': type({ projectIdOrKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'currentMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'excludeConnectAddons?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': type(ProjectRoleDetailsSchema).array()['~standard'] },
})

export const getRestApi3ProjectProjectIdOrKeyStatusesHandler = defineHandler({
  param: { '~standard': type({ projectIdOrKey: 'string' })['~standard'] },
  response: { '~standard': type(IssueTypeWithStatusSchema).array()['~standard'] },
})

export const putRestApi3ProjectProjectIdOrKeyTypeNewProjectTypeKeyHandler = defineHandler({
  param: {
    '~standard': type({
      projectIdOrKey: 'string',
      newProjectTypeKey: "'software' | 'service_desk' | 'business'",
    })['~standard'],
  },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const getRestApi3ProjectProjectIdOrKeyVersionHandler = defineHandler({
  param: { '~standard': type({ projectIdOrKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'orderBy?':
        "'description' | '-description' | '+description' | 'name' | '-name' | '+name' | 'releaseDate' | '-releaseDate' | '+releaseDate' | 'sequence' | '-sequence' | '+sequence' | 'startDate' | '-startDate' | '+startDate'",
      'query?': 'string',
      'status?': 'string',
      'expand?': 'string',
    })['~standard'],
  },
  response: { '~standard': PageBeanVersionSchema['~standard'] },
})

export const getRestApi3ProjectProjectIdOrKeyVersionsHandler = defineHandler({
  param: { '~standard': type({ projectIdOrKey: 'string' })['~standard'] },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': type(VersionSchema).array()['~standard'] },
})

export const getRestApi3ProjectProjectIdEmailHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ProjectEmailAddressSchema['~standard'] },
})

export const putRestApi3ProjectProjectIdEmailHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': ProjectEmailAddressSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestApi3ProjectProjectIdHierarchyHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ProjectIssueTypeHierarchySchema['~standard'] },
})

export const getRestApi3ProjectProjectKeyOrIdIssuesecuritylevelschemeHandler = defineHandler({
  param: { '~standard': type({ projectKeyOrId: 'string' })['~standard'] },
  response: { '~standard': SecuritySchemeSchema['~standard'] },
})

export const getRestApi3ProjectProjectKeyOrIdNotificationschemeHandler = defineHandler({
  param: { '~standard': type({ projectKeyOrId: 'string' })['~standard'] },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': NotificationSchemeSchema['~standard'] },
})

export const getRestApi3ProjectProjectKeyOrIdPermissionschemeHandler = defineHandler({
  param: { '~standard': type({ projectKeyOrId: 'string' })['~standard'] },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': PermissionSchemeSchema['~standard'] },
})

export const putRestApi3ProjectProjectKeyOrIdPermissionschemeHandler = defineHandler({
  param: { '~standard': type({ projectKeyOrId: 'string' })['~standard'] },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  json: { '~standard': IdBeanSchema['~standard'] },
  response: { '~standard': PermissionSchemeSchema['~standard'] },
})

export const getRestApi3ProjectProjectKeyOrIdSecuritylevelHandler = defineHandler({
  param: { '~standard': type({ projectKeyOrId: 'string' })['~standard'] },
  response: { '~standard': ProjectIssueSecurityLevelsSchema['~standard'] },
})

export const getRestApi3ProjectCategoryHandler = defineHandler({
  response: { '~standard': type(ProjectCategorySchema).array()['~standard'] },
})

export const postRestApi3ProjectCategoryHandler = defineHandler({
  json: { '~standard': ProjectCategorySchema['~standard'] },
  response: { '~standard': ProjectCategorySchema['~standard'] },
})

export const getRestApi3ProjectCategoryIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ProjectCategorySchema['~standard'] },
})

export const putRestApi3ProjectCategoryIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': ProjectCategorySchema['~standard'] },
  response: { '~standard': UpdatedProjectCategorySchema['~standard'] },
})

export const deleteRestApi3ProjectCategoryIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getRestApi3ProjectvalidateKeyHandler = defineHandler({
  query: { '~standard': type({ 'key?': 'string' })['~standard'] },
  response: { '~standard': ErrorCollectionSchema['~standard'] },
})

export const getRestApi3ProjectvalidateValidProjectKeyHandler = defineHandler({
  query: { '~standard': type({ 'key?': 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getRestApi3ProjectvalidateValidProjectNameHandler = defineHandler({
  query: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getRestApi3ResolutionHandler = defineHandler({
  response: { '~standard': type(ResolutionSchema).array()['~standard'] },
})

export const postRestApi3ResolutionHandler = defineHandler({
  json: { '~standard': CreateResolutionDetailsSchema['~standard'] },
  response: { '~standard': ResolutionIdSchema['~standard'] },
})

export const putRestApi3ResolutionDefaultHandler = defineHandler({
  json: { '~standard': SetDefaultResolutionRequestSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putRestApi3ResolutionMoveHandler = defineHandler({
  json: { '~standard': ReorderIssueResolutionsRequestSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestApi3ResolutionSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': 'string',
      'maxResults?': 'string',
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'onlyDefault?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': PageBeanResolutionJsonBeanSchema['~standard'] },
})

export const getRestApi3ResolutionIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ResolutionSchema['~standard'] },
})

export const putRestApi3ResolutionIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': UpdateResolutionDetailsSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3ResolutionIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ replaceWith: 'string' })['~standard'] },
})

export const getRestApi3RoleHandler = defineHandler({
  response: { '~standard': type(ProjectRoleSchema).array()['~standard'] },
})

export const postRestApi3RoleHandler = defineHandler({
  json: { '~standard': CreateUpdateRoleRequestBeanSchema['~standard'] },
  response: { '~standard': ProjectRoleSchema['~standard'] },
})

export const getRestApi3RoleIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ProjectRoleSchema['~standard'] },
})

export const putRestApi3RoleIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': CreateUpdateRoleRequestBeanSchema['~standard'] },
  response: { '~standard': ProjectRoleSchema['~standard'] },
})

export const postRestApi3RoleIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': CreateUpdateRoleRequestBeanSchema['~standard'] },
  response: { '~standard': ProjectRoleSchema['~standard'] },
})

export const deleteRestApi3RoleIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'swap?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getRestApi3RoleIdActorsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ProjectRoleSchema['~standard'] },
})

export const postRestApi3RoleIdActorsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': ActorInputBeanSchema['~standard'] },
  response: { '~standard': ProjectRoleSchema['~standard'] },
})

export const deleteRestApi3RoleIdActorsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'user?': 'string', 'groupId?': 'string', 'group?': 'string' })['~standard'],
  },
  response: { '~standard': ProjectRoleSchema['~standard'] },
})

export const getRestApi3ScreensHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'queryString?': 'string',
      'scope?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'GLOBAL' | 'TEMPLATE' | 'PROJECT'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'orderBy?': "'name' | '-name' | '+name' | 'id' | '-id' | '+id'",
    })['~standard'],
  },
  response: { '~standard': PageBeanScreenSchema['~standard'] },
})

export const postRestApi3ScreensHandler = defineHandler({
  json: { '~standard': ScreenDetailsSchema['~standard'] },
  response: { '~standard': ScreenSchema['~standard'] },
})

export const postRestApi3ScreensAddToDefaultFieldIdHandler = defineHandler({
  param: { '~standard': type({ fieldId: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putRestApi3ScreensScreenIdHandler = defineHandler({
  param: {
    '~standard': type({
      screenId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': UpdateScreenDetailsSchema['~standard'] },
  response: { '~standard': ScreenSchema['~standard'] },
})

export const deleteRestApi3ScreensScreenIdHandler = defineHandler({
  param: {
    '~standard': type({
      screenId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getRestApi3ScreensScreenIdAvailableFieldsHandler = defineHandler({
  param: {
    '~standard': type({
      screenId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': type(ScreenableFieldSchema).array()['~standard'] },
})

export const getRestApi3ScreensScreenIdTabsHandler = defineHandler({
  param: {
    '~standard': type({
      screenId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'projectKey?': 'string' })['~standard'] },
  response: { '~standard': type(ScreenableTabSchema).array()['~standard'] },
})

export const postRestApi3ScreensScreenIdTabsHandler = defineHandler({
  param: {
    '~standard': type({
      screenId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': ScreenableTabSchema['~standard'] },
  response: { '~standard': ScreenableTabSchema['~standard'] },
})

export const putRestApi3ScreensScreenIdTabsTabIdHandler = defineHandler({
  param: {
    '~standard': type({
      screenId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      tabId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': ScreenableTabSchema['~standard'] },
  response: { '~standard': ScreenableTabSchema['~standard'] },
})

export const deleteRestApi3ScreensScreenIdTabsTabIdHandler = defineHandler({
  param: {
    '~standard': type({
      screenId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      tabId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getRestApi3ScreensScreenIdTabsTabIdFieldsHandler = defineHandler({
  param: {
    '~standard': type({
      screenId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      tabId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'projectKey?': 'string' })['~standard'] },
  response: { '~standard': type(ScreenableFieldSchema).array()['~standard'] },
})

export const postRestApi3ScreensScreenIdTabsTabIdFieldsHandler = defineHandler({
  param: {
    '~standard': type({
      screenId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      tabId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': AddFieldBeanSchema['~standard'] },
  response: { '~standard': ScreenableFieldSchema['~standard'] },
})

export const deleteRestApi3ScreensScreenIdTabsTabIdFieldsIdHandler = defineHandler({
  param: {
    '~standard': type({
      screenId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      tabId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      id: 'string',
    })['~standard'],
  },
})

export const postRestApi3ScreensScreenIdTabsTabIdFieldsIdMoveHandler = defineHandler({
  param: {
    '~standard': type({
      screenId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      tabId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      id: 'string',
    })['~standard'],
  },
  json: { '~standard': MoveFieldBeanSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postRestApi3ScreensScreenIdTabsTabIdMovePosHandler = defineHandler({
  param: {
    '~standard': type({
      screenId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      tabId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      pos: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestApi3ScreenschemeHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'expand?': 'string',
      'queryString?': 'string',
      'orderBy?': "'name' | '-name' | '+name' | 'id' | '-id' | '+id'",
    })['~standard'],
  },
  response: { '~standard': PageBeanScreenSchemeSchema['~standard'] },
})

export const postRestApi3ScreenschemeHandler = defineHandler({
  json: { '~standard': ScreenSchemeDetailsSchema['~standard'] },
  response: { '~standard': ScreenSchemeIdSchema['~standard'] },
})

export const putRestApi3ScreenschemeScreenSchemeIdHandler = defineHandler({
  param: { '~standard': type({ screenSchemeId: 'string' })['~standard'] },
  json: { '~standard': UpdateScreenSchemeDetailsSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3ScreenschemeScreenSchemeIdHandler = defineHandler({
  param: { '~standard': type({ screenSchemeId: 'string' })['~standard'] },
})

export const getRestApi3SearchHandler = defineHandler({
  query: {
    '~standard': type({
      'jql?': 'string',
      'startAt?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'validateQuery?': "'strict' | 'warn' | 'none' | 'true' | 'false'",
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'expand?': 'string',
      'properties?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'fieldsByKeys?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': SearchResultsSchema['~standard'] },
})

export const postRestApi3SearchHandler = defineHandler({
  json: { '~standard': SearchRequestBeanSchema['~standard'] },
  response: { '~standard': SearchResultsSchema['~standard'] },
})

export const getRestApi3SecuritylevelIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SecurityLevelSchema['~standard'] },
})

export const getRestApi3ServerInfoHandler = defineHandler({
  response: { '~standard': ServerInformationSchema['~standard'] },
})

export const getRestApi3SettingsColumnsHandler = defineHandler({
  response: { '~standard': type(ColumnItemSchema).array()['~standard'] },
})

export const putRestApi3SettingsColumnsHandler = defineHandler({
  form: {
    '~standard': type('unknown')
      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
      .to('string[]')['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestApi3StatusHandler = defineHandler({
  response: { '~standard': type(StatusDetailsSchema).array()['~standard'] },
})

export const getRestApi3StatusIdOrNameHandler = defineHandler({
  param: { '~standard': type({ idOrName: 'string' })['~standard'] },
  response: { '~standard': StatusDetailsSchema['~standard'] },
})

export const getRestApi3StatuscategoryHandler = defineHandler({
  response: { '~standard': type(StatusCategorySchema).array()['~standard'] },
})

export const getRestApi3StatuscategoryIdOrKeyHandler = defineHandler({
  param: { '~standard': type({ idOrKey: 'string' })['~standard'] },
  response: { '~standard': StatusCategorySchema['~standard'] },
})

export const getRestApi3StatusesHandler = defineHandler({
  query: {
    '~standard': type({
      'expand?': 'string',
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type(JiraStatusSchema).array()['~standard'] },
})

export const putRestApi3StatusesHandler = defineHandler({
  json: { '~standard': StatusUpdateRequestSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postRestApi3StatusesHandler = defineHandler({
  json: { '~standard': StatusCreateRequestSchema['~standard'] },
  response: { '~standard': type(JiraStatusSchema).array()['~standard'] },
})

export const deleteRestApi3StatusesHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestApi3StatusesSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'expand?': 'string',
      'projectId?': 'string',
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'searchString?': type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
      'statusCategory?': 'string',
    })['~standard'],
  },
  response: { '~standard': PageOfStatusesSchema['~standard'] },
})

export const getRestApi3TaskTaskIdHandler = defineHandler({
  param: { '~standard': type({ taskId: 'string' })['~standard'] },
  response: { '~standard': TaskProgressBeanObjectSchema['~standard'] },
})

export const postRestApi3TaskTaskIdCancelHandler = defineHandler({
  param: { '~standard': type({ taskId: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestApi3UiModificationsHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'expand?': 'string',
    })['~standard'],
  },
  response: { '~standard': PageBeanUiModificationDetailsSchema['~standard'] },
})

export const postRestApi3UiModificationsHandler = defineHandler({
  json: { '~standard': CreateUiModificationDetailsSchema['~standard'] },
  response: { '~standard': UiModificationIdentifiersSchema['~standard'] },
})

export const putRestApi3UiModificationsUiModificationIdHandler = defineHandler({
  param: { '~standard': type({ uiModificationId: 'string' })['~standard'] },
  json: { '~standard': UpdateUiModificationDetailsSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3UiModificationsUiModificationIdHandler = defineHandler({
  param: { '~standard': type({ uiModificationId: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestApi3UniversalAvatarTypeTypeOwnerEntityIdHandler = defineHandler({
  param: {
    '~standard': type({ type: "'project' | 'issuetype'", entityId: 'string' })['~standard'],
  },
  response: { '~standard': AvatarsSchema['~standard'] },
})

export const postRestApi3UniversalAvatarTypeTypeOwnerEntityIdHandler = defineHandler({
  param: {
    '~standard': type({ type: "'project' | 'issuetype'", entityId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'x?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'y?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      size: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': AvatarSchema['~standard'] },
})

export const deleteRestApi3UniversalAvatarTypeTypeOwnerOwningObjectIdAvatarIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        type: "'project' | 'issuetype'",
        owningObjectId: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      })['~standard'],
    },
  })

export const getRestApi3UniversalAvatarViewTypeTypeHandler = defineHandler({
  param: { '~standard': type({ type: "'issuetype' | 'project'" })['~standard'] },
  query: {
    '~standard': type({
      'size?': "'xsmall' | 'small' | 'medium' | 'large' | 'xlarge'",
      'format?': "'png' | 'svg'",
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getRestApi3UniversalAvatarViewTypeTypeAvatarIdHandler = defineHandler({
  param: {
    '~standard': type({
      type: "'issuetype' | 'project'",
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'size?': "'xsmall' | 'small' | 'medium' | 'large' | 'xlarge'",
      'format?': "'png' | 'svg'",
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getRestApi3UniversalAvatarViewTypeTypeOwnerEntityIdHandler = defineHandler({
  param: {
    '~standard': type({ type: "'issuetype' | 'project'", entityId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'size?': "'xsmall' | 'small' | 'medium' | 'large' | 'xlarge'",
      'format?': "'png' | 'svg'",
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getRestApi3UserHandler = defineHandler({
  query: {
    '~standard': type({
      'accountId?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      'username?': 'string',
      'key?': 'string',
      'expand?': 'string',
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const postRestApi3UserHandler = defineHandler({
  json: { '~standard': NewUserDetailsSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const deleteRestApi3UserHandler = defineHandler({
  query: {
    '~standard': type({
      accountId: type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      'username?': 'string',
      'key?': 'string',
    })['~standard'],
  },
})

export const getRestApi3UserAssignableMultiProjectSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'username?': 'string',
      'accountId?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      projectKeys: 'string',
      'startAt?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(UserSchema).array()['~standard'] },
})

export const getRestApi3UserAssignableSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'sessionId?': 'string',
      'username?': 'string',
      'accountId?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      'project?': 'string',
      'issueKey?': 'string',
      'startAt?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'actionDescriptorId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'recommend?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(UserSchema).array()['~standard'] },
})

export const getRestApi3UserBulkHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'username?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'key?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      accountId: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': PageBeanUserSchema['~standard'] },
})

export const getRestApi3UserBulkMigrationHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'username?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'key?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type(UserMigrationBeanSchema).array()['~standard'] },
})

export const getRestApi3UserColumnsHandler = defineHandler({
  query: {
    '~standard': type({
      'accountId?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      'username?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ColumnItemSchema).array()['~standard'] },
})

export const putRestApi3UserColumnsHandler = defineHandler({
  query: {
    '~standard': type({
      'accountId?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
    })['~standard'],
  },
  form: {
    '~standard': type('unknown')
      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
      .to('string[]')['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3UserColumnsHandler = defineHandler({
  query: {
    '~standard': type({
      'accountId?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      'username?': 'string',
    })['~standard'],
  },
})

export const getRestApi3UserEmailHandler = defineHandler({
  query: {
    '~standard': type({
      accountId: type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
    })['~standard'],
  },
  response: { '~standard': UnrestrictedUserEmailSchema['~standard'] },
})

export const getRestApi3UserEmailBulkHandler = defineHandler({
  query: {
    '~standard': type({
      accountId: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': UnrestrictedUserEmailSchema['~standard'] },
})

export const getRestApi3UserGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      accountId: type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      'username?': 'string',
      'key?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(GroupNameSchema).array()['~standard'] },
})

export const getRestApi3UserPermissionSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'username?': 'string',
      'accountId?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      permissions: 'string',
      'issueKey?': 'string',
      'projectKey?': 'string',
      'startAt?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(UserSchema).array()['~standard'] },
})

export const getRestApi3UserPickerHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'showAvatar?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'excludeAccountIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'avatarSize?': 'string',
      'excludeConnectUsers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': FoundUsersSchema['~standard'] },
})

export const getRestApi3UserPropertiesHandler = defineHandler({
  query: {
    '~standard': type({
      'accountId?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      'userKey?': 'string',
      'username?': 'string',
    })['~standard'],
  },
  response: { '~standard': PropertyKeysSchema['~standard'] },
})

export const getRestApi3UserPropertiesPropertyKeyHandler = defineHandler({
  param: { '~standard': type({ propertyKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'accountId?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      'userKey?': 'string',
      'username?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntityPropertySchema['~standard'] },
})

export const putRestApi3UserPropertiesPropertyKeyHandler = defineHandler({
  param: { '~standard': type({ propertyKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'accountId?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      'userKey?': 'string',
      'username?': 'string',
    })['~standard'],
  },
  json: { '~standard': type('unknown')['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteRestApi3UserPropertiesPropertyKeyHandler = defineHandler({
  param: { '~standard': type({ propertyKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'accountId?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      'userKey?': 'string',
      'username?': 'string',
    })['~standard'],
  },
})

export const getRestApi3UserSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'username?': 'string',
      'accountId?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      'startAt?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'property?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(UserSchema).array()['~standard'] },
})

export const getRestApi3UserSearchQueryHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PageBeanUserSchema['~standard'] },
})

export const getRestApi3UserSearchQueryKeyHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PageBeanUserKeySchema['~standard'] },
})

export const getRestApi3UserViewissueSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'username?': 'string',
      'accountId?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      'issueKey?': 'string',
      'projectKey?': 'string',
      'startAt?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(UserSchema).array()['~standard'] },
})

export const getRestApi3UsersHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(UserSchema).array()['~standard'] },
})

export const getRestApi3UsersSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(UserSchema).array()['~standard'] },
})

export const postRestApi3VersionHandler = defineHandler({
  json: { '~standard': VersionSchema['~standard'] },
  response: { '~standard': VersionSchema['~standard'] },
})

export const getRestApi3VersionIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': VersionSchema['~standard'] },
})

export const putRestApi3VersionIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': VersionSchema['~standard'] },
  response: { '~standard': VersionSchema['~standard'] },
})

export const deleteRestApi3VersionIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'moveFixIssuesTo?': 'string', 'moveAffectedIssuesTo?': 'string' })[
      '~standard'
    ],
  },
})

export const putRestApi3VersionIdMergetoMoveIssuesToHandler = defineHandler({
  param: { '~standard': type({ id: 'string', moveIssuesTo: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postRestApi3VersionIdMoveHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': VersionMoveBeanSchema['~standard'] },
  response: { '~standard': VersionSchema['~standard'] },
})

export const getRestApi3VersionIdRelatedIssueCountsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': VersionIssueCountsSchema['~standard'] },
})

export const postRestApi3VersionIdRemoveAndSwapHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': DeleteAndReplaceVersionBeanSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestApi3VersionIdUnresolvedIssueCountHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': VersionUnresolvedIssuesCountSchema['~standard'] },
})

export const getRestApi3WebhookHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PageBeanWebhookSchema['~standard'] },
})

export const postRestApi3WebhookHandler = defineHandler({
  json: { '~standard': WebhookRegistrationDetailsSchema['~standard'] },
  response: { '~standard': ContainerForRegisteredWebhooksSchema['~standard'] },
})

export const deleteRestApi3WebhookHandler = defineHandler({
  json: { '~standard': ContainerForWebhookIDsSchema['~standard'] },
})

export const getRestApi3WebhookFailedHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': FailedWebhooksSchema['~standard'] },
})

export const putRestApi3WebhookRefreshHandler = defineHandler({
  json: { '~standard': ContainerForWebhookIDsSchema['~standard'] },
  response: { '~standard': WebhooksExpirationDateSchema['~standard'] },
})

export const getRestApi3WorkflowHandler = defineHandler({
  query: { '~standard': type({ 'workflowName?': 'string' })['~standard'] },
  response: { '~standard': type(DeprecatedWorkflowSchema).array()['~standard'] },
})

export const postRestApi3WorkflowHandler = defineHandler({
  json: { '~standard': CreateWorkflowDetailsSchema['~standard'] },
  response: { '~standard': WorkflowIDsSchema['~standard'] },
})

export const getRestApi3WorkflowRuleConfigHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 50'),
      types: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'postfunction' | 'condition' | 'validator'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'keys?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'workflowNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'withTags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand?': 'string',
    })['~standard'],
  },
  response: { '~standard': PageBeanWorkflowTransitionRulesSchema['~standard'] },
})

export const putRestApi3WorkflowRuleConfigHandler = defineHandler({
  json: { '~standard': WorkflowTransitionRulesUpdateSchema['~standard'] },
  response: { '~standard': WorkflowTransitionRulesUpdateErrorsSchema['~standard'] },
})

export const putRestApi3WorkflowRuleConfigDeleteHandler = defineHandler({
  json: { '~standard': WorkflowsWithTransitionRulesDetailsSchema['~standard'] },
  response: { '~standard': WorkflowTransitionRulesUpdateErrorsSchema['~standard'] },
})

export const getRestApi3WorkflowSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'workflowName?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'expand?': 'string',
      'queryString?': 'string',
      'orderBy?':
        "'name' | '-name' | '+name' | 'created' | '-created' | '+created' | 'updated' | '+updated' | '-updated'",
      'isActive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': PageBeanWorkflowSchema['~standard'] },
})

export const getRestApi3WorkflowTransitionsTransitionIdPropertiesHandler = defineHandler({
  param: {
    '~standard': type({
      transitionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'includeReservedKeys?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'key?': 'string',
      workflowName: 'string',
      'workflowMode?': "'live' | 'draft'",
    })['~standard'],
  },
  response: { '~standard': WorkflowTransitionPropertySchema['~standard'] },
})

export const putRestApi3WorkflowTransitionsTransitionIdPropertiesHandler = defineHandler({
  param: {
    '~standard': type({
      transitionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      key: 'string',
      workflowName: 'string',
      'workflowMode?': "'live' | 'draft'",
    })['~standard'],
  },
  json: { '~standard': WorkflowTransitionPropertySchema['~standard'] },
  response: { '~standard': WorkflowTransitionPropertySchema['~standard'] },
})

export const postRestApi3WorkflowTransitionsTransitionIdPropertiesHandler = defineHandler({
  param: {
    '~standard': type({
      transitionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      key: 'string',
      workflowName: 'string',
      'workflowMode?': "'live' | 'draft'",
    })['~standard'],
  },
  json: { '~standard': WorkflowTransitionPropertySchema['~standard'] },
  response: { '~standard': WorkflowTransitionPropertySchema['~standard'] },
})

export const deleteRestApi3WorkflowTransitionsTransitionIdPropertiesHandler = defineHandler({
  param: {
    '~standard': type({
      transitionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      key: 'string',
      workflowName: 'string',
      'workflowMode?': "'live' | 'draft'",
    })['~standard'],
  },
})

export const deleteRestApi3WorkflowEntityIdHandler = defineHandler({
  param: { '~standard': type({ entityId: 'string' })['~standard'] },
})

export const getRestApi3WorkflowschemeHandler = defineHandler({
  query: {
    '~standard': type({
      'startAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PageBeanWorkflowSchemeSchema['~standard'] },
})

export const postRestApi3WorkflowschemeHandler = defineHandler({
  json: { '~standard': WorkflowSchemeSchema['~standard'] },
  response: { '~standard': WorkflowSchemeSchema['~standard'] },
})

export const getRestApi3WorkflowschemeProjectHandler = defineHandler({
  query: {
    '~standard': type({
      projectId: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 100'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    })['~standard'],
  },
  response: { '~standard': ContainerOfWorkflowSchemeAssociationsSchema['~standard'] },
})

export const putRestApi3WorkflowschemeProjectHandler = defineHandler({
  json: { '~standard': WorkflowSchemeProjectAssociationSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestApi3WorkflowschemeIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'returnDraftIfExists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': WorkflowSchemeSchema['~standard'] },
})

export const putRestApi3WorkflowschemeIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': WorkflowSchemeSchema['~standard'] },
  response: { '~standard': WorkflowSchemeSchema['~standard'] },
})

export const deleteRestApi3WorkflowschemeIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postRestApi3WorkflowschemeIdCreatedraftHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': WorkflowSchemeSchema['~standard'] },
})

export const getRestApi3WorkflowschemeIdDefaultHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'returnDraftIfExists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': DefaultWorkflowSchema['~standard'] },
})

export const putRestApi3WorkflowschemeIdDefaultHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': DefaultWorkflowSchema['~standard'] },
  response: { '~standard': WorkflowSchemeSchema['~standard'] },
})

export const deleteRestApi3WorkflowschemeIdDefaultHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'updateDraftIfNeeded?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': WorkflowSchemeSchema['~standard'] },
})

export const getRestApi3WorkflowschemeIdDraftHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': WorkflowSchemeSchema['~standard'] },
})

export const putRestApi3WorkflowschemeIdDraftHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': WorkflowSchemeSchema['~standard'] },
  response: { '~standard': WorkflowSchemeSchema['~standard'] },
})

export const deleteRestApi3WorkflowschemeIdDraftHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getRestApi3WorkflowschemeIdDraftDefaultHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': DefaultWorkflowSchema['~standard'] },
})

export const putRestApi3WorkflowschemeIdDraftDefaultHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': DefaultWorkflowSchema['~standard'] },
  response: { '~standard': WorkflowSchemeSchema['~standard'] },
})

export const deleteRestApi3WorkflowschemeIdDraftDefaultHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': WorkflowSchemeSchema['~standard'] },
})

export const getRestApi3WorkflowschemeIdDraftIssuetypeIssueTypeHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      issueType: 'string',
    })['~standard'],
  },
  response: { '~standard': IssueTypeWorkflowMappingSchema['~standard'] },
})

export const putRestApi3WorkflowschemeIdDraftIssuetypeIssueTypeHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      issueType: 'string',
    })['~standard'],
  },
  json: { '~standard': IssueTypeWorkflowMappingSchema['~standard'] },
  response: { '~standard': WorkflowSchemeSchema['~standard'] },
})

export const deleteRestApi3WorkflowschemeIdDraftIssuetypeIssueTypeHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      issueType: 'string',
    })['~standard'],
  },
  response: { '~standard': WorkflowSchemeSchema['~standard'] },
})

export const postRestApi3WorkflowschemeIdDraftPublishHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': PublishDraftWorkflowSchemeSchema['~standard'] },
})

export const getRestApi3WorkflowschemeIdDraftWorkflowHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'workflowName?': 'string' })['~standard'] },
  response: { '~standard': IssueTypesWorkflowMappingSchema['~standard'] },
})

export const putRestApi3WorkflowschemeIdDraftWorkflowHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ workflowName: 'string' })['~standard'] },
  json: { '~standard': IssueTypesWorkflowMappingSchema['~standard'] },
  response: { '~standard': WorkflowSchemeSchema['~standard'] },
})

export const deleteRestApi3WorkflowschemeIdDraftWorkflowHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ workflowName: 'string' })['~standard'] },
})

export const getRestApi3WorkflowschemeIdIssuetypeIssueTypeHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      issueType: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'returnDraftIfExists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IssueTypeWorkflowMappingSchema['~standard'] },
})

export const putRestApi3WorkflowschemeIdIssuetypeIssueTypeHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      issueType: 'string',
    })['~standard'],
  },
  json: { '~standard': IssueTypeWorkflowMappingSchema['~standard'] },
  response: { '~standard': WorkflowSchemeSchema['~standard'] },
})

export const deleteRestApi3WorkflowschemeIdIssuetypeIssueTypeHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      issueType: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'updateDraftIfNeeded?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': WorkflowSchemeSchema['~standard'] },
})

export const getRestApi3WorkflowschemeIdWorkflowHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'workflowName?': 'string',
      'returnDraftIfExists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IssueTypesWorkflowMappingSchema['~standard'] },
})

export const putRestApi3WorkflowschemeIdWorkflowHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ workflowName: 'string' })['~standard'] },
  json: { '~standard': IssueTypesWorkflowMappingSchema['~standard'] },
  response: { '~standard': WorkflowSchemeSchema['~standard'] },
})

export const deleteRestApi3WorkflowschemeIdWorkflowHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      workflowName: 'string',
      'updateDraftIfNeeded?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getRestApi3WorklogDeletedHandler = defineHandler({
  query: {
    '~standard': type({
      'since?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ChangedWorklogsSchema['~standard'] },
})

export const postRestApi3WorklogListHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  json: { '~standard': WorklogIdsRequestBeanSchema['~standard'] },
  response: { '~standard': type(WorklogSchema).array()['~standard'] },
})

export const getRestApi3WorklogUpdatedHandler = defineHandler({
  query: {
    '~standard': type({
      'since?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'expand?': 'string',
    })['~standard'],
  },
  response: { '~standard': ChangedWorklogsSchema['~standard'] },
})

export const getRestAtlassianConnect1AddonsAddonKeyPropertiesHandler = defineHandler({
  param: { '~standard': type({ addonKey: 'string' })['~standard'] },
  response: { '~standard': PropertyKeysSchema['~standard'] },
})

export const getRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKeyHandler = defineHandler({
  param: { '~standard': type({ addonKey: 'string', propertyKey: 'string' })['~standard'] },
  response: { '~standard': EntityPropertySchema['~standard'] },
})

export const putRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKeyHandler = defineHandler({
  param: { '~standard': type({ addonKey: 'string', propertyKey: 'string' })['~standard'] },
  json: { '~standard': type('unknown')['~standard'] },
  response: { '~standard': OperationMessageSchema['~standard'] },
})

export const deleteRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKeyHandler = defineHandler({
  param: { '~standard': type({ addonKey: 'string', propertyKey: 'string' })['~standard'] },
})

export const getRestAtlassianConnect1AppModuleDynamicHandler = defineHandler({
  response: { '~standard': ConnectModulesSchema['~standard'] },
})

export const postRestAtlassianConnect1AppModuleDynamicHandler = defineHandler({
  json: { '~standard': ConnectModulesSchema['~standard'] },
})

export const deleteRestAtlassianConnect1AppModuleDynamicHandler = defineHandler({
  query: {
    '~standard': type({
      'moduleKey?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const putRestAtlassianConnect1MigrationFieldHandler = defineHandler({
  header: { '~standard': type({ 'atlassian-transfer-id': 'string.uuid' })['~standard'] },
  json: { '~standard': ConnectCustomFieldValuesSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putRestAtlassianConnect1MigrationPropertiesEntityTypeHandler = defineHandler({
  param: {
    '~standard': type({
      entityType:
        "'IssueProperty' | 'CommentProperty' | 'DashboardItemProperty' | 'IssueTypeProperty' | 'ProjectProperty' | 'UserProperty' | 'WorklogProperty' | 'BoardProperty' | 'SprintProperty'",
    })['~standard'],
  },
  header: { '~standard': type({ 'atlassian-transfer-id': 'string.uuid' })['~standard'] },
  json: {
    '~standard': type(type(EntityPropertyDetailsSchema).array()).and(type('1 <= unknown[] <= 50'))[
      '~standard'
    ],
  },
})

export const postRestAtlassianConnect1MigrationWorkflowRuleSearchHandler = defineHandler({
  header: { '~standard': type({ 'atlassian-transfer-id': 'string.uuid' })['~standard'] },
  json: { '~standard': WorkflowRulesSearchSchema['~standard'] },
  response: { '~standard': WorkflowRulesSearchDetailsSchema['~standard'] },
})
