import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActorInputBeanSchema = v.partial(
  v.strictObject({
    group: v.pipe(
      v.array(v.string()),
      v.description(
        'The name of the group to add as a default actor. This parameter cannot be used with the `groupId` parameter. As a group\'s name can change,use of `groupId` is recommended. This parameter accepts a comma-separated list. For example, `"group":["project-admin", "jira-developers"]`.',
      ),
    ),
    groupId: v.pipe(
      v.array(v.string()),
      v.description(
        'The ID of the group to add as a default actor. This parameter cannot be used with the `group` parameter This parameter accepts a comma-separated list. For example, `"groupId":["77f6ab39-e755-4570-a6ae-2d7a8df0bcb8", "0c011f85-69ed-49c4-a801-3b18d0f771bc"]`.',
      ),
    ),
    user: v.pipe(
      v.array(v.string()),
      v.description(
        'The account IDs of the users to add as default actors. This parameter accepts a comma-separated list. For example, `"user":["5b10a2844c20165700ede21g", "5b109f2e9729b51b54dc274d"]`.',
      ),
    ),
  }),
)

export type ActorInputBean = v.InferOutput<typeof ActorInputBeanSchema>

export const ActorsMapSchema = v.partial(
  v.strictObject({
    group: v.pipe(
      v.array(v.string()),
      v.description(
        "The name of the group to add. This parameter cannot be used with the `groupId` parameter. As a group's name can change, use of `groupId` is recommended.",
      ),
    ),
    groupId: v.pipe(
      v.array(v.string()),
      v.description(
        'The ID of the group to add. This parameter cannot be used with the `group` parameter.',
      ),
    ),
    user: v.pipe(v.array(v.string()), v.description('The user account ID of the user to add.')),
  }),
)

export type ActorsMap = v.InferOutput<typeof ActorsMapSchema>

export const AddFieldBeanSchema = v.strictObject({
  fieldId: v.pipe(v.string(), v.description('The ID of the field to add.')),
})

export type AddFieldBean = v.InferOutput<typeof AddFieldBeanSchema>

export const AddGroupBeanSchema = v.looseObject({
  name: v.pipe(v.string(), v.description('The name of the group.')),
})

export type AddGroupBean = v.InferOutput<typeof AddGroupBeanSchema>

export const NotificationSchemeEventTypeIdSchema = v.pipe(
  v.looseObject({
    id: v.pipe(
      v.string(),
      v.description('The ID of the notification scheme event.'),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.description('The ID of an event that is being mapped to notifications.'),
  v.metadata({ writeOnly: true }),
)

export type NotificationSchemeEventTypeId = v.InferOutput<
  typeof NotificationSchemeEventTypeIdSchema
>

export const NotificationSchemeNotificationDetailsSchema = v.pipe(
  v.looseObject({
    notificationType: v.pipe(
      v.string(),
      v.description('The notification type, e.g `CurrentAssignee`, `Group`, `EmailAddress`.'),
      v.metadata({ writeOnly: true }),
    ),
    parameter: v.optional(
      v.pipe(
        v.string(),
        v.description('The value corresponding to the specified notification type.'),
        v.metadata({ writeOnly: true }),
      ),
    ),
  }),
  v.description('Details of a notification within a notification scheme.'),
  v.metadata({ writeOnly: true }),
)

export type NotificationSchemeNotificationDetails = v.InferOutput<
  typeof NotificationSchemeNotificationDetailsSchema
>

export const NotificationSchemeEventDetailsSchema = v.pipe(
  v.looseObject({
    event: v.pipe(NotificationSchemeEventTypeIdSchema, v.description('The ID of the event.')),
    notifications: v.pipe(
      v.array(NotificationSchemeNotificationDetailsSchema),
      v.description('The list of notifications mapped to a specified event.'),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.description('Details of a notification scheme event.'),
  v.metadata({ writeOnly: true }),
)

export type NotificationSchemeEventDetails = v.InferOutput<
  typeof NotificationSchemeEventDetailsSchema
>

export const AddNotificationsDetailsSchema = v.pipe(
  v.looseObject({
    notificationSchemeEvents: v.pipe(
      v.array(NotificationSchemeEventDetailsSchema),
      v.description('The list of notifications which should be added to the notification scheme.'),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.description('Details of notifications which should be added to the notification scheme.'),
)

export type AddNotificationsDetails = v.InferOutput<typeof AddNotificationsDetailsSchema>

export const AnnouncementBannerConfigurationSchema = v.pipe(
  v.partial(
    v.strictObject({
      hashId: v.pipe(
        v.string(),
        v.description('Hash of the banner data. The client detects updates by comparing hash IDs.'),
        v.metadata({ readOnly: true }),
      ),
      isDismissible: v.pipe(
        v.boolean(),
        v.description('Flag indicating if the announcement banner can be dismissed by the user.'),
        v.metadata({ readOnly: true }),
      ),
      isEnabled: v.pipe(
        v.boolean(),
        v.description('Flag indicating if the announcement banner is enabled or not.'),
        v.metadata({ readOnly: true }),
      ),
      message: v.pipe(
        v.string(),
        v.description('The text on the announcement banner.'),
        v.metadata({ readOnly: true }),
      ),
      visibility: v.pipe(
        v.picklist(['PUBLIC', 'PRIVATE']),
        v.description('Visibility of the announcement banner.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Announcement banner configuration.'),
)

export type AnnouncementBannerConfiguration = v.InferOutput<
  typeof AnnouncementBannerConfigurationSchema
>

export const AnnouncementBannerConfigurationUpdateSchema = v.pipe(
  v.partial(
    v.strictObject({
      isDismissible: v.pipe(
        v.boolean(),
        v.description('Flag indicating if the announcement banner can be dismissed by the user.'),
      ),
      isEnabled: v.pipe(
        v.boolean(),
        v.description('Flag indicating if the announcement banner is enabled or not.'),
      ),
      message: v.pipe(v.string(), v.description('The text on the announcement banner.')),
      visibility: v.pipe(
        v.string(),
        v.description('Visibility of the announcement banner. Can be public or private.'),
      ),
    }),
  ),
  v.description('Configuration of the announcement banner.'),
  v.metadata({ writeOnly: true }),
)

export type AnnouncementBannerConfigurationUpdate = v.InferOutput<
  typeof AnnouncementBannerConfigurationUpdateSchema
>

export const ApplicationSchema = v.pipe(
  v.partial(
    v.looseObject({
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the application. Used in conjunction with the (remote) object icon title to display a tooltip for the link\'s icon. The tooltip takes the format "\\[application name\\] icon title". Blank items are excluded from the tooltip title. If both items are blank, the icon tooltop displays as "Web Link". Grouping and sorting of links may place links without an application name last.',
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The name-spaced type of the application, used by registered rendering apps.',
        ),
      ),
    }),
  ),
  v.description('The application the linked item is in.'),
)

export type Application = v.InferOutput<typeof ApplicationSchema>

export const ApplicationPropertySchema = v.pipe(
  v.partial(
    v.strictObject({
      allowedValues: v.pipe(
        v.array(v.string()),
        v.description('The allowed values, if applicable.'),
      ),
      defaultValue: v.pipe(
        v.string(),
        v.description('The default value of the application property.'),
      ),
      desc: v.pipe(v.string(), v.description('The description of the application property.')),
      example: v.string(),
      id: v.pipe(
        v.string(),
        v.description('The ID of the application property. The ID and key are the same.'),
      ),
      key: v.pipe(
        v.string(),
        v.description('The key of the application property. The ID and key are the same.'),
      ),
      name: v.pipe(v.string(), v.description('The name of the application property.')),
      type: v.pipe(v.string(), v.description('The data type of the application property.')),
      value: v.pipe(v.string(), v.description('The new value.')),
    }),
  ),
  v.description('Details of an application property.'),
)

export type ApplicationProperty = v.InferOutput<typeof ApplicationPropertySchema>

export const GroupNameSchema = v.pipe(
  v.partial(
    v.strictObject({
      groupId: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The ID of the group, which uniquely identifies the group across all Atlassian products. For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*.',
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of group.')),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL for these group details.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details about a group.'),
)

export type GroupName = v.InferOutput<typeof GroupNameSchema>

export const ApplicationRoleSchema = v.pipe(
  v.partial(
    v.strictObject({
      defaultGroups: v.pipe(
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          "The groups that are granted default access for this application role. As a group's name can change, use of `defaultGroupsDetails` is recommended to identify a groups.",
        ),
      ),
      defaultGroupsDetails: v.pipe(
        v.array(GroupNameSchema),
        v.description('The groups that are granted default access for this application role.'),
      ),
      defined: v.pipe(v.boolean(), v.description('Deprecated.')),
      groupDetails: v.pipe(
        v.array(GroupNameSchema),
        v.description('The groups associated with the application role.'),
      ),
      groups: v.pipe(
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          "The groups associated with the application role. As a group's name can change, use of `groupDetails` is recommended to identify a groups.",
        ),
      ),
      hasUnlimitedSeats: v.boolean(),
      key: v.pipe(v.string(), v.description('The key of the application role.')),
      name: v.pipe(v.string(), v.description('The display name of the application role.')),
      numberOfSeats: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum count of users on your license.'),
      ),
      platform: v.pipe(
        v.boolean(),
        v.description('Indicates if the application role belongs to Jira platform (`jira-core`).'),
      ),
      remainingSeats: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The count of users remaining on your license.'),
      ),
      selectedByDefault: v.pipe(
        v.boolean(),
        v.description(
          'Determines whether this application role should be selected by default on user creation.',
        ),
      ),
      userCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of users counting against your license.'),
      ),
      userCountDescription: v.pipe(
        v.string(),
        v.description(
          'The [type of users](https://confluence.atlassian.com/x/lRW3Ng) being counted against your license.',
        ),
      ),
    }),
  ),
  v.description('Details of an application role.'),
)

export type ApplicationRole = v.InferOutput<typeof ApplicationRoleSchema>

export const FieldConfigurationToIssueTypeMappingSchema = v.pipe(
  v.strictObject({
    fieldConfigurationId: v.pipe(
      v.string(),
      v.description('The ID of the field configuration.'),
      v.metadata({ writeOnly: true }),
    ),
    issueTypeId: v.pipe(
      v.string(),
      v.description(
        'The ID of the issue type or *default*. When set to *default* this field configuration issue type item applies to all issue types without a field configuration. An issue type can be included only once in a request.',
      ),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.description('The field configuration to issue type mapping.'),
  v.metadata({ writeOnly: true }),
)

export type FieldConfigurationToIssueTypeMapping = v.InferOutput<
  typeof FieldConfigurationToIssueTypeMappingSchema
>

export const AssociateFieldConfigurationsWithIssueTypesRequestSchema = v.pipe(
  v.strictObject({
    mappings: v.pipe(
      v.pipe(
        v.array(FieldConfigurationToIssueTypeMappingSchema),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Field configuration to issue type mappings.'),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.description('Details of a field configuration to issue type mappings.'),
)

export type AssociateFieldConfigurationsWithIssueTypesRequest = v.InferOutput<
  typeof AssociateFieldConfigurationsWithIssueTypesRequestSchema
>

export const AssociatedItemBeanSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description('The ID of the associated record.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the associated record.'),
        v.metadata({ readOnly: true }),
      ),
      parentId: v.pipe(
        v.string(),
        v.description('The ID of the associated parent record.'),
        v.metadata({ readOnly: true }),
      ),
      parentName: v.pipe(
        v.string(),
        v.description('The name of the associated parent record.'),
        v.metadata({ readOnly: true }),
      ),
      typeName: v.pipe(
        v.string(),
        v.description('The type of the associated record.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details of an item associated with the changed record.'),
)

export type AssociatedItemBean = v.InferOutput<typeof AssociatedItemBeanSchema>

export const AvatarUrlsBeanSchema = v.partial(
  v.strictObject({
    '16x16': v.pipe(
      v.pipe(v.string(), v.url()),
      v.description("The URL of the item's 16x16 pixel avatar."),
    ),
    '24x24': v.pipe(
      v.pipe(v.string(), v.url()),
      v.description("The URL of the item's 24x24 pixel avatar."),
    ),
    '32x32': v.pipe(
      v.pipe(v.string(), v.url()),
      v.description("The URL of the item's 32x32 pixel avatar."),
    ),
    '48x48': v.pipe(
      v.pipe(v.string(), v.url()),
      v.description("The URL of the item's 48x48 pixel avatar."),
    ),
  }),
)

export type AvatarUrlsBean = v.InferOutput<typeof AvatarUrlsBeanSchema>

export const UserDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountId: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description(
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
        ),
      ),
      accountType: v.pipe(
        v.string(),
        v.description(
          "The type of account represented by this user. This will be one of 'atlassian' (normal users), 'app' (application user) or 'customer' (Jira Service Desk customer user)",
        ),
        v.metadata({ readOnly: true }),
      ),
      active: v.pipe(
        v.boolean(),
        v.description('Whether the user is active.'),
        v.metadata({ readOnly: true }),
      ),
      avatarUrls: v.pipe(
        AvatarUrlsBeanSchema,
        v.description('The avatars of the user.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'The display name of the user. Depending on the user’s privacy settings, this may return an alternative value.',
        ),
        v.metadata({ readOnly: true }),
      ),
      emailAddress: v.pipe(
        v.string(),
        v.description(
          'The email address of the user. Depending on the user’s privacy settings, this may be returned as null.',
        ),
        v.metadata({ readOnly: true }),
      ),
      key: v.pipe(
        v.string(),
        v.description(
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        ),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.string(),
        v.description('The URL of the user.'),
        v.metadata({ readOnly: true }),
      ),
      timeZone: v.pipe(
        v.string(),
        v.description(
          "The time zone specified in the user's profile. Depending on the user’s privacy settings, this may be returned as null.",
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    "User details permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
  ),
)

export type UserDetails = v.InferOutput<typeof UserDetailsSchema>

export const AttachmentSchema = v.pipe(
  v.partial(
    v.looseObject({
      author: v.pipe(
        UserDetailsSchema,
        v.description('Details of the user who added the attachment.'),
        v.metadata({ readOnly: true }),
      ),
      content: v.pipe(
        v.string(),
        v.description('The content of the attachment.'),
        v.metadata({ readOnly: true }),
      ),
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The datetime the attachment was created.'),
        v.metadata({ readOnly: true }),
      ),
      filename: v.pipe(
        v.string(),
        v.description('The file name of the attachment.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the attachment.'),
        v.metadata({ readOnly: true }),
      ),
      mimeType: v.pipe(
        v.string(),
        v.description('The MIME type of the attachment.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.string(),
        v.description('The URL of the attachment details response.'),
        v.metadata({ readOnly: true }),
      ),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The size of the attachment.'),
        v.metadata({ readOnly: true }),
      ),
      thumbnail: v.pipe(
        v.string(),
        v.description('The URL of a thumbnail representing the attachment.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details about an attachment.'),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const AttachmentArchiveEntrySchema = v.partial(
  v.strictObject({
    abbreviatedName: v.string(),
    entryIndex: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    mediaType: v.string(),
    name: v.string(),
    size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type AttachmentArchiveEntry = v.InferOutput<typeof AttachmentArchiveEntrySchema>

export const AttachmentArchiveSchema = v.partial(
  v.strictObject({
    entries: v.array(AttachmentArchiveEntrySchema),
    moreAvailable: v.boolean(),
    totalEntryCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    totalNumberOfEntriesAvailable: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type AttachmentArchive = v.InferOutput<typeof AttachmentArchiveSchema>

export const AttachmentArchiveImplSchema = v.partial(
  v.strictObject({
    entries: v.pipe(
      v.array(AttachmentArchiveEntrySchema),
      v.description('The list of the items included in the archive.'),
    ),
    totalEntryCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of items in the archive.'),
    ),
  }),
)

export type AttachmentArchiveImpl = v.InferOutput<typeof AttachmentArchiveImplSchema>

export const AttachmentArchiveItemReadableSchema = v.pipe(
  v.partial(
    v.strictObject({
      index: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The position of the item within the archive.'),
        v.metadata({ readOnly: true }),
      ),
      label: v.pipe(
        v.string(),
        v.description('The label for the archive item.'),
        v.metadata({ readOnly: true }),
      ),
      mediaType: v.pipe(
        v.string(),
        v.description('The MIME type of the archive item.'),
        v.metadata({ readOnly: true }),
      ),
      path: v.pipe(
        v.string(),
        v.description('The path of the archive item.'),
        v.metadata({ readOnly: true }),
      ),
      size: v.pipe(
        v.string(),
        v.description('The size of the archive item.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Metadata for an item in an attachment archive.'),
)

export type AttachmentArchiveItemReadable = v.InferOutput<
  typeof AttachmentArchiveItemReadableSchema
>

export const AttachmentArchiveMetadataReadableSchema = v.pipe(
  v.partial(
    v.strictObject({
      entries: v.pipe(
        v.array(AttachmentArchiveItemReadableSchema),
        v.description('The list of the items included in the archive.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the attachment.'),
        v.metadata({ readOnly: true }),
      ),
      mediaType: v.pipe(
        v.string(),
        v.description('The MIME type of the attachment.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the archive file.'),
        v.metadata({ readOnly: true }),
      ),
      totalEntryCount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items included in the archive.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Metadata for an archive (for example a zip) and its contents.'),
)

export type AttachmentArchiveMetadataReadable = v.InferOutput<
  typeof AttachmentArchiveMetadataReadableSchema
>

export const ListWrapperCallbackApplicationRoleSchema = v.partial(v.strictObject({}))

export type ListWrapperCallbackApplicationRole = v.InferOutput<
  typeof ListWrapperCallbackApplicationRoleSchema
>

export const SimpleListWrapperApplicationRoleSchema = v.partial(
  v.strictObject({
    callback: ListWrapperCallbackApplicationRoleSchema,
    items: v.array(ApplicationRoleSchema),
    'max-results': v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pagingCallback: ListWrapperCallbackApplicationRoleSchema,
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SimpleListWrapperApplicationRole = v.InferOutput<
  typeof SimpleListWrapperApplicationRoleSchema
>

export const ListWrapperCallbackGroupNameSchema = v.partial(v.strictObject({}))

export type ListWrapperCallbackGroupName = v.InferOutput<typeof ListWrapperCallbackGroupNameSchema>

export const SimpleListWrapperGroupNameSchema = v.partial(
  v.strictObject({
    callback: ListWrapperCallbackGroupNameSchema,
    items: v.array(GroupNameSchema),
    'max-results': v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pagingCallback: ListWrapperCallbackGroupNameSchema,
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SimpleListWrapperGroupName = v.InferOutput<typeof SimpleListWrapperGroupNameSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountId: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description(
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*. Required in requests.',
        ),
      ),
      accountType: v.pipe(
        v.picklist(['atlassian', 'app', 'customer', 'unknown']),
        v.description(
          'The user account type. Can take the following values:\n\n *  `atlassian` regular Atlassian user account\n *  `app` system account used for Connect applications and OAuth to represent external systems\n *  `customer` Jira Service Desk account representing an external service desk',
        ),
        v.metadata({ readOnly: true }),
      ),
      active: v.pipe(
        v.boolean(),
        v.description('Whether the user is active.'),
        v.metadata({ readOnly: true }),
      ),
      applicationRoles: v.pipe(
        SimpleListWrapperApplicationRoleSchema,
        v.description('The application roles the user is assigned to.'),
        v.metadata({ readOnly: true }),
      ),
      avatarUrls: v.pipe(
        AvatarUrlsBeanSchema,
        v.description('The avatars of the user.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'The display name of the user. Depending on the user’s privacy setting, this may return an alternative value.',
        ),
        v.metadata({ readOnly: true }),
      ),
      emailAddress: v.pipe(
        v.string(),
        v.description(
          'The email address of the user. Depending on the user’s privacy setting, this may be returned as null.',
        ),
        v.metadata({ readOnly: true }),
      ),
      expand: v.pipe(
        v.string(),
        v.description('Expand options that include additional user details in the response.'),
        v.metadata({ readOnly: true }),
      ),
      groups: v.pipe(
        SimpleListWrapperGroupNameSchema,
        v.description('The groups that the user belongs to.'),
        v.metadata({ readOnly: true }),
      ),
      key: v.pipe(
        v.string(),
        v.description(
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        ),
      ),
      locale: v.pipe(
        v.string(),
        v.description(
          'The locale of the user. Depending on the user’s privacy setting, this may be returned as null.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        ),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the user.'),
        v.metadata({ readOnly: true }),
      ),
      timeZone: v.pipe(
        v.string(),
        v.description(
          "The time zone specified in the user's profile. Depending on the user’s privacy setting, this may be returned as null.",
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    "A user with details as permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
  ),
)

export type User = v.InferOutput<typeof UserSchema>

export const AttachmentMetadataSchema = v.pipe(
  v.partial(
    v.strictObject({
      author: v.pipe(
        UserSchema,
        v.description('Details of the user who attached the file.'),
        v.metadata({ readOnly: true }),
      ),
      content: v.pipe(
        v.string(),
        v.description('The URL of the attachment.'),
        v.metadata({ readOnly: true }),
      ),
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The datetime the attachment was created.'),
        v.metadata({ readOnly: true }),
      ),
      filename: v.pipe(
        v.string(),
        v.description('The name of the attachment file.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the attachment.'),
        v.metadata({ readOnly: true }),
      ),
      mimeType: v.pipe(
        v.string(),
        v.description('The MIME type of the attachment.'),
        v.metadata({ readOnly: true }),
      ),
      properties: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.metadata({ readOnly: true }))),
        v.description('Additional properties of the attachment.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the attachment metadata details.'),
        v.metadata({ readOnly: true }),
      ),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The size of the attachment.'),
        v.metadata({ readOnly: true }),
      ),
      thumbnail: v.pipe(
        v.string(),
        v.description('The URL of a thumbnail representing the attachment.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Metadata for an issue attachment.'),
)

export type AttachmentMetadata = v.InferOutput<typeof AttachmentMetadataSchema>

export const AttachmentSettingsSchema = v.pipe(
  v.partial(
    v.strictObject({
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether the ability to add attachments is enabled.'),
        v.metadata({ readOnly: true }),
      ),
      uploadLimit: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The maximum size of attachments permitted, in bytes.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description("Details of the instance's attachment settings."),
)

export type AttachmentSettings = v.InferOutput<typeof AttachmentSettingsSchema>

export const ChangedValueBeanSchema = v.pipe(
  v.partial(
    v.strictObject({
      changedFrom: v.pipe(
        v.string(),
        v.description('The value of the field before the change.'),
        v.metadata({ readOnly: true }),
      ),
      changedTo: v.pipe(
        v.string(),
        v.description('The value of the field after the change.'),
        v.metadata({ readOnly: true }),
      ),
      fieldName: v.pipe(
        v.string(),
        v.description('The name of the field changed.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details of names changed in the record event.'),
)

export type ChangedValueBean = v.InferOutput<typeof ChangedValueBeanSchema>

export const AuditRecordBeanSchema = v.pipe(
  v.partial(
    v.strictObject({
      associatedItems: v.pipe(
        v.array(AssociatedItemBeanSchema),
        v.description('The list of items associated with the changed record.'),
        v.metadata({ readOnly: true }),
      ),
      authorKey: v.pipe(
        v.string(),
        v.description(
          'Deprecated, use `authorAccountId` instead. The key of the user who created the audit record.',
        ),
        v.metadata({ readOnly: true }),
      ),
      category: v.pipe(
        v.string(),
        v.description(
          'The category of the audit record. For a list of these categories, see the help article [Auditing in Jira applications](https://confluence.atlassian.com/x/noXKM).',
        ),
        v.metadata({ readOnly: true }),
      ),
      changedValues: v.pipe(
        v.array(ChangedValueBeanSchema),
        v.description('The list of values changed in the record event.'),
        v.metadata({ readOnly: true }),
      ),
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time on which the audit record was created.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of the audit record.'),
        v.metadata({ readOnly: true }),
      ),
      eventSource: v.pipe(
        v.string(),
        v.description('The event the audit record originated from.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the audit record.'),
        v.metadata({ readOnly: true }),
      ),
      objectItem: AssociatedItemBeanSchema,
      remoteAddress: v.pipe(
        v.string(),
        v.description(
          'The URL of the computer where the creation of the audit record was initiated.',
        ),
        v.metadata({ readOnly: true }),
      ),
      summary: v.pipe(
        v.string(),
        v.description('The summary of the audit record.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('An audit record.'),
)

export type AuditRecordBean = v.InferOutput<typeof AuditRecordBeanSchema>

export const AuditRecordsSchema = v.pipe(
  v.partial(
    v.strictObject({
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The requested or default limit on the number of audit items to be returned.',
        ),
        v.metadata({ readOnly: true }),
      ),
      offset: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of audit items skipped before the first item in this list.'),
        v.metadata({ readOnly: true }),
      ),
      records: v.pipe(
        v.array(AuditRecordBeanSchema),
        v.description('The list of audit items.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The total number of audit items returned.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Container for a list of audit records.'),
)

export type AuditRecords = v.InferOutput<typeof AuditRecordsSchema>

export const AutoCompleteSuggestionSchema = v.pipe(
  v.partial(
    v.strictObject({
      displayName: v.pipe(
        v.string(),
        v.description(
          'The display name of a suggested item. If `fieldValue` or `predicateValue` are provided, the matching text is highlighted with the HTML bold tag.',
        ),
      ),
      value: v.pipe(v.string(), v.description('The value of a suggested item.')),
    }),
  ),
  v.description('A field auto-complete suggestion.'),
)

export type AutoCompleteSuggestion = v.InferOutput<typeof AutoCompleteSuggestionSchema>

export const AutoCompleteSuggestionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      results: v.pipe(
        v.array(AutoCompleteSuggestionSchema),
        v.description('The list of suggested item.'),
      ),
    }),
  ),
  v.description('The results from a JQL query.'),
)

export type AutoCompleteSuggestions = v.InferOutput<typeof AutoCompleteSuggestionsSchema>

export const AvailableDashboardGadgetSchema = v.pipe(
  v.strictObject({
    moduleKey: v.optional(
      v.pipe(
        v.string(),
        v.description('The module key of the gadget type.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    title: v.pipe(
      v.string(),
      v.description('The title of the gadget.'),
      v.metadata({ readOnly: true }),
    ),
    uri: v.optional(
      v.pipe(
        v.string(),
        v.description('The URI of the gadget type.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('The details of the available dashboard gadget.'),
)

export type AvailableDashboardGadget = v.InferOutput<typeof AvailableDashboardGadgetSchema>

export const AvailableDashboardGadgetsResponseSchema = v.pipe(
  v.strictObject({
    gadgets: v.pipe(
      v.array(AvailableDashboardGadgetSchema),
      v.description('The list of available gadgets.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('The list of available gadgets.'),
)

export type AvailableDashboardGadgetsResponse = v.InferOutput<
  typeof AvailableDashboardGadgetsResponseSchema
>

export const AvatarSchema = v.pipe(
  v.looseObject({
    fileName: v.optional(
      v.pipe(
        v.string(),
        v.description('The file name of the avatar icon. Returned for system avatars.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    id: v.pipe(v.string(), v.description('The ID of the avatar.')),
    isDeletable: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the avatar can be deleted.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    isSelected: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether the avatar is used in Jira. For example, shown as a project's avatar.",
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    isSystemAvatar: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the avatar is a system avatar.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    owner: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The owner of the avatar. For a system avatar the owner is null (and nothing is returned). For non-system avatars this is the appropriate identifier, such as the ID for a project or the account ID for a user.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    urls: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        v.description('The list of avatar icon URLs.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('Details of an avatar.'),
)

export type Avatar = v.InferOutput<typeof AvatarSchema>

export const AvatarsSchema = v.pipe(
  v.partial(
    v.strictObject({
      custom: v.pipe(
        v.array(AvatarSchema),
        v.description('Custom avatars list.'),
        v.metadata({ readOnly: true }),
      ),
      system: v.pipe(
        v.array(AvatarSchema),
        v.description('System avatars list.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details about system and custom avatars.'),
)

export type Avatars = v.InferOutput<typeof AvatarsSchema>

export const CustomFieldOptionCreateSchema = v.pipe(
  v.strictObject({
    disabled: v.optional(v.pipe(v.boolean(), v.description('Whether the option is disabled.'))),
    optionId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'For cascading options, the ID of the custom field object containing the cascading option.',
        ),
      ),
    ),
    value: v.pipe(v.string(), v.description('The value of the custom field option.')),
  }),
  v.description('Details of a custom field option to create.'),
)

export type CustomFieldOptionCreate = v.InferOutput<typeof CustomFieldOptionCreateSchema>

export const BulkCustomFieldOptionCreateRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      options: v.pipe(
        v.array(CustomFieldOptionCreateSchema),
        v.description('Details of options to create.'),
      ),
    }),
  ),
  v.description('Details of the options to create for a custom field.'),
  v.metadata({ writeOnly: true }),
)

export type BulkCustomFieldOptionCreateRequest = v.InferOutput<
  typeof BulkCustomFieldOptionCreateRequestSchema
>

export const CustomFieldOptionUpdateSchema = v.pipe(
  v.strictObject({
    disabled: v.optional(v.pipe(v.boolean(), v.description('Whether the option is disabled.'))),
    id: v.pipe(v.string(), v.description('The ID of the custom field option.')),
    value: v.optional(v.pipe(v.string(), v.description('The value of the custom field option.'))),
  }),
  v.description('Details of a custom field option for a context.'),
)

export type CustomFieldOptionUpdate = v.InferOutput<typeof CustomFieldOptionUpdateSchema>

export const BulkCustomFieldOptionUpdateRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      options: v.pipe(
        v.array(CustomFieldOptionUpdateSchema),
        v.description('Details of the options to update.'),
      ),
    }),
  ),
  v.description('Details of the options to update for a custom field.'),
  v.metadata({ writeOnly: true }),
)

export type BulkCustomFieldOptionUpdateRequest = v.InferOutput<
  typeof BulkCustomFieldOptionUpdateRequestSchema
>

export const BulkIssueIsWatchingSchema = v.pipe(
  v.partial(
    v.strictObject({
      issuesIsWatching: v.pipe(
        v.record(v.string(), v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
        v.description('The map of issue ID to boolean watch status.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A container for the watch status of a list of issues.'),
)

export type BulkIssueIsWatching = v.InferOutput<typeof BulkIssueIsWatchingSchema>

export const IssueFilterForBulkPropertySetSchema = v.pipe(
  v.partial(
    v.strictObject({
      currentValue: v.pipe(
        v.any(),
        v.description('The value of properties to perform the bulk operation on.'),
      ),
      entityIds: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('List of issues to perform the bulk operation on.'),
      ),
      hasProperty: v.pipe(
        v.boolean(),
        v.description(
          'Whether the bulk operation occurs only when the property is present on or absent from an issue.',
        ),
      ),
    }),
  ),
  v.description('Bulk operation filter details.'),
)

export type IssueFilterForBulkPropertySet = v.InferOutput<
  typeof IssueFilterForBulkPropertySetSchema
>

export const BulkIssuePropertyUpdateRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      expression: v.pipe(
        v.string(),
        v.description(
          'EXPERIMENTAL. The Jira expression to calculate the value of the property. The value of the expression must be an object that can be converted to JSON, such as a number, boolean, string, list, or map. The context variables available to the expression are `issue` and `user`. Issues for which the expression returns a value whose JSON representation is longer than 32768 characters are ignored.',
        ),
      ),
      filter: v.pipe(
        IssueFilterForBulkPropertySetSchema,
        v.description('The bulk operation filter.'),
      ),
      value: v.pipe(
        v.any(),
        v.description(
          'The value of the property. The value must be a [valid](https://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.',
        ),
      ),
    }),
  ),
  v.description('Bulk issue property update request details.'),
)

export type BulkIssuePropertyUpdateRequest = v.InferOutput<
  typeof BulkIssuePropertyUpdateRequestSchema
>

export const ErrorCollectionSchema = v.pipe(
  v.partial(
    v.strictObject({
      errorMessages: v.pipe(
        v.array(v.string()),
        v.description(
          'The list of error messages produced by this operation. For example, "input parameter \'key\' must be provided"',
        ),
      ),
      errors: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'The list of errors by parameter returned by the operation. For example,"projectKey": "Project keys must start with an uppercase letter, followed by one or more uppercase alphanumeric characters."',
        ),
      ),
      status: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.description('Error messages from an operation.'),
)

export type ErrorCollection = v.InferOutput<typeof ErrorCollectionSchema>

export const BulkOperationErrorResultSchema = v.partial(
  v.strictObject({
    elementErrors: ErrorCollectionSchema,
    failedElementNumber: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    status: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type BulkOperationErrorResult = v.InferOutput<typeof BulkOperationErrorResultSchema>

export const BulkProjectPermissionGrantsSchema = v.pipe(
  v.strictObject({
    issues: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('IDs of the issues the user has the permission for.'),
    ),
    permission: v.pipe(v.string(), v.description('A project permission,')),
    projects: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('IDs of the projects the user has the permission for.'),
    ),
  }),
  v.description(
    'List of project permissions and the projects and issues those permissions grant access to.',
  ),
)

export type BulkProjectPermissionGrants = v.InferOutput<typeof BulkProjectPermissionGrantsSchema>

export const BulkPermissionGrantsSchema = v.pipe(
  v.strictObject({
    globalPermissions: v.pipe(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('List of permissions granted to the user.'),
    ),
    projectPermissions: v.pipe(
      v.pipe(
        v.array(BulkProjectPermissionGrantsSchema),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'List of project permissions and the projects and issues those permissions provide access to.',
      ),
    ),
  }),
  v.description('Details of global and project permissions granted to the user.'),
)

export type BulkPermissionGrants = v.InferOutput<typeof BulkPermissionGrantsSchema>

export const BulkProjectPermissionsSchema = v.pipe(
  v.strictObject({
    issues: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('List of issue IDs.'),
      ),
    ),
    permissions: v.pipe(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('List of project permissions.'),
    ),
    projects: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('List of project IDs.'),
      ),
    ),
  }),
  v.description('Details of project permissions and associated issues and projects to look up.'),
)

export type BulkProjectPermissions = v.InferOutput<typeof BulkProjectPermissionsSchema>

export const BulkPermissionsRequestBeanSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountId: v.pipe(v.string(), v.description('The account ID of a user.')),
      globalPermissions: v.pipe(
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Global permissions to look up.'),
      ),
      projectPermissions: v.pipe(
        v.pipe(
          v.array(BulkProjectPermissionsSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Project permissions with associated projects and issues to look up.'),
      ),
    }),
  ),
  v.description(
    'Details of global permissions to look up and project permissions with associated projects and issues to look up.',
  ),
)

export type BulkPermissionsRequestBean = v.InferOutput<typeof BulkPermissionsRequestBeanSchema>

export const ChangeDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      field: v.pipe(
        v.string(),
        v.description('The name of the field changed.'),
        v.metadata({ readOnly: true }),
      ),
      fieldId: v.pipe(
        v.string(),
        v.description('The ID of the field changed.'),
        v.metadata({ readOnly: true }),
      ),
      fieldtype: v.pipe(
        v.string(),
        v.description('The type of the field changed.'),
        v.metadata({ readOnly: true }),
      ),
      from: v.pipe(
        v.string(),
        v.description('The details of the original value.'),
        v.metadata({ readOnly: true }),
      ),
      fromString: v.pipe(
        v.string(),
        v.description('The details of the original value as a string.'),
        v.metadata({ readOnly: true }),
      ),
      to: v.pipe(
        v.string(),
        v.description('The details of the new value.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A change item.'),
)

export type ChangeDetails = v.InferOutput<typeof ChangeDetailsSchema>

export const ChangeFilterOwnerSchema = v.pipe(
  v.strictObject({
    accountId: v.pipe(v.string(), v.description('The account ID of the new owner.')),
  }),
  v.description('The account ID of the new owner.'),
  v.metadata({ writeOnly: true }),
)

export type ChangeFilterOwner = v.InferOutput<typeof ChangeFilterOwnerSchema>

export const EntityPropertySchema = v.pipe(
  v.partial(
    v.strictObject({
      key: v.pipe(
        v.string(),
        v.description('The key of the property. Required on create and update.'),
      ),
      value: v.pipe(
        v.any(),
        v.description('The value of the property. Required on create and update.'),
      ),
    }),
  ),
  v.description(
    'An entity property, for more information see [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/).',
  ),
)

export type EntityProperty = v.InferOutput<typeof EntityPropertySchema>

export const ChangedWorklogSchema = v.pipe(
  v.partial(
    v.strictObject({
      properties: v.pipe(
        v.array(EntityPropertySchema),
        v.description('Details of properties associated with the change.'),
        v.metadata({ readOnly: true }),
      ),
      updatedTime: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The datetime of the change.'),
        v.metadata({ readOnly: true }),
      ),
      worklogId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the worklog.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details of a changed worklog.'),
)

export type ChangedWorklog = v.InferOutput<typeof ChangedWorklogSchema>

export const ChangedWorklogsSchema = v.pipe(
  v.partial(
    v.strictObject({
      lastPage: v.boolean(),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the next list of changed worklogs.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of this changed worklogs list.'),
        v.metadata({ readOnly: true }),
      ),
      since: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The datetime of the first worklog item in the list.'),
        v.metadata({ readOnly: true }),
      ),
      until: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The datetime of the last worklog item in the list.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(ChangedWorklogSchema),
        v.description('Changed worklog list.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('List of changed worklogs.'),
)

export type ChangedWorklogs = v.InferOutput<typeof ChangedWorklogsSchema>

export const HistoryMetadataParticipantSchema = v.pipe(
  v.partial(
    v.looseObject({
      avatarUrl: v.pipe(
        v.string(),
        v.description(
          'The URL to an avatar for the user or system associated with a history record.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('The display name of the user or system associated with a history record.'),
      ),
      displayNameKey: v.pipe(
        v.string(),
        v.description(
          'The key of the display name of the user or system associated with a history record.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the user or system associated with a history record.'),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the user or system associated with a history record.'),
      ),
      url: v.pipe(
        v.string(),
        v.description('The URL of the user or system associated with a history record.'),
      ),
    }),
  ),
  v.description('Details of user or system associated with a issue history metadata item.'),
)

export type HistoryMetadataParticipant = v.InferOutput<typeof HistoryMetadataParticipantSchema>

export const HistoryMetadataSchema = v.pipe(
  v.partial(
    v.looseObject({
      activityDescription: v.pipe(
        v.string(),
        v.description('The activity described in the history record.'),
      ),
      activityDescriptionKey: v.pipe(
        v.string(),
        v.description('The key of the activity described in the history record.'),
      ),
      actor: v.pipe(
        HistoryMetadataParticipantSchema,
        v.description('Details of the user whose action created the history record.'),
      ),
      cause: v.pipe(
        HistoryMetadataParticipantSchema,
        v.description('Details of the cause that triggered the creation the history record.'),
      ),
      description: v.pipe(v.string(), v.description('The description of the history record.')),
      descriptionKey: v.pipe(
        v.string(),
        v.description('The description key of the history record.'),
      ),
      emailDescription: v.pipe(
        v.string(),
        v.description('The description of the email address associated the history record.'),
      ),
      emailDescriptionKey: v.pipe(
        v.string(),
        v.description('The description key of the email address associated the history record.'),
      ),
      extraData: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Additional arbitrary information about the history record.'),
      ),
      generator: v.pipe(
        HistoryMetadataParticipantSchema,
        v.description('Details of the system that generated the history record.'),
      ),
      type: v.pipe(v.string(), v.description('The type of the history record.')),
    }),
  ),
  v.description('Details of issue history metadata.'),
)

export type HistoryMetadata = v.InferOutput<typeof HistoryMetadataSchema>

export const ChangelogSchema = v.pipe(
  v.partial(
    v.strictObject({
      author: v.pipe(
        UserDetailsSchema,
        v.description('The user who made the change.'),
        v.metadata({ readOnly: true }),
      ),
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date on which the change took place.'),
        v.metadata({ readOnly: true }),
      ),
      historyMetadata: v.pipe(
        HistoryMetadataSchema,
        v.description('The history metadata associated with the changed.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the changelog.'),
        v.metadata({ readOnly: true }),
      ),
      items: v.pipe(
        v.array(ChangeDetailsSchema),
        v.description('The list of items changed.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A changelog.'),
)

export type Changelog = v.InferOutput<typeof ChangelogSchema>

export const ColumnItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      label: v.pipe(v.string(), v.description('The issue navigator column label.')),
      value: v.pipe(v.string(), v.description('The issue navigator column value.')),
    }),
  ),
  v.description('Details of an issue navigator column item.'),
)

export type ColumnItem = v.InferOutput<typeof ColumnItemSchema>

export const VisibilitySchema = v.pipe(
  v.partial(
    v.looseObject({
      identifier: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The ID of the group or the name of the role that visibility of this item is restricted to.',
        ),
      ),
      type: v.pipe(
        v.picklist(['group', 'role']),
        v.description('Whether visibility of this item is restricted to a group or role.'),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          'The name of the group or role that visibility of this item is restricted to. Please note that the name of a group is mutable, to reliably identify a group use `identifier`.',
        ),
      ),
    }),
  ),
  v.description('The group or role to which this item is visible.'),
)

export type Visibility = v.InferOutput<typeof VisibilitySchema>

export const CommentSchema = v.pipe(
  v.partial(
    v.looseObject({
      author: v.pipe(
        UserDetailsSchema,
        v.description('The ID of the user who created the comment.'),
        v.metadata({ readOnly: true }),
      ),
      body: v.pipe(
        v.any(),
        v.description(
          'The comment text in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/).',
        ),
      ),
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time at which the comment was created.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the comment.'),
        v.metadata({ readOnly: true }),
      ),
      jsdAuthorCanSeeRequest: v.pipe(
        v.boolean(),
        v.description(
          'Whether the comment was added from an email sent by a person who is not part of the issue. See [Allow external emails to be added as comments on issues](https://support.atlassian.com/jira-service-management-cloud/docs/allow-external-emails-to-be-added-as-comments-on-issues/)for information on setting up this feature.',
        ),
        v.metadata({ readOnly: true }),
      ),
      jsdPublic: v.pipe(
        v.boolean(),
        v.description(
          "Whether the comment is visible in Jira Service Desk. Defaults to true when comments are created in the Jira Cloud Platform. This includes when the site doesn't use Jira Service Desk or the project isn't a Jira Service Desk project and, therefore, there is no Jira Service Desk for the issue to be visible on. To create a comment with its visibility in Jira Service Desk set to false, use the Jira Service Desk REST API [Create request comment](https://developer.atlassian.com/cloud/jira/service-desk/rest/#api-rest-servicedeskapi-request-issueIdOrKey-comment-post) operation.",
        ),
        v.metadata({ readOnly: true }),
      ),
      properties: v.pipe(
        v.array(EntityPropertySchema),
        v.description('A list of comment properties. Optional on create and update.'),
      ),
      renderedBody: v.pipe(
        v.string(),
        v.description('The rendered version of the comment.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.string(),
        v.description('The URL of the comment.'),
        v.metadata({ readOnly: true }),
      ),
      updateAuthor: v.pipe(
        UserDetailsSchema,
        v.description('The ID of the user who updated the comment last.'),
        v.metadata({ readOnly: true }),
      ),
      updated: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time at which the comment was updated last.'),
        v.metadata({ readOnly: true }),
      ),
      visibility: v.pipe(
        VisibilitySchema,
        v.description(
          'The group or role to which this comment is visible. Optional on create and update.',
        ),
      ),
    }),
  ),
  v.description('A comment.'),
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const ComponentIssuesCountSchema = v.pipe(
  v.partial(
    v.strictObject({
      issueCount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The count of issues assigned to a component.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL for this count of issues for a component.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Count of issues assigned to a component.'),
)

export type ComponentIssuesCount = v.InferOutput<typeof ComponentIssuesCountSchema>

export const ComponentWithIssueCountSchema = v.pipe(
  v.partial(
    v.strictObject({
      assignee: v.pipe(
        UserSchema,
        v.description(
          'The details of the user associated with `assigneeType`, if any. See `realAssignee` for details of the user assigned to issues created with this component.',
        ),
      ),
      assigneeType: v.pipe(
        v.picklist(['PROJECT_DEFAULT', 'COMPONENT_LEAD', 'PROJECT_LEAD', 'UNASSIGNED']),
        v.description(
          'The nominal user type used to determine the assignee for issues created with this component. See `realAssigneeType` for details on how the type of the user, and hence the user, assigned to issues is determined. Takes the following values:\n\n *  `PROJECT_LEAD` the assignee to any issues created with this component is nominally the lead for the project the component is in.\n *  `COMPONENT_LEAD` the assignee to any issues created with this component is nominally the lead for the component.\n *  `UNASSIGNED` an assignee is not set for issues created with this component.\n *  `PROJECT_DEFAULT` the assignee to any issues created with this component is nominally the default assignee for the project that the component is in.',
        ),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description for the component.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the component.'),
        v.metadata({ readOnly: true }),
      ),
      isAssigneeTypeValid: v.pipe(
        v.boolean(),
        v.description(
          'Whether a user is associated with `assigneeType`. For example, if the `assigneeType` is set to `COMPONENT_LEAD` but the component lead is not set, then `false` is returned.',
        ),
        v.metadata({ readOnly: true }),
      ),
      issueCount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Count of issues for the component.'),
        v.metadata({ readOnly: true }),
      ),
      lead: v.pipe(UserSchema, v.description("The user details for the component's lead user.")),
      name: v.pipe(
        v.string(),
        v.description('The name for the component.'),
        v.metadata({ readOnly: true }),
      ),
      project: v.pipe(
        v.string(),
        v.description('The key of the project to which the component is assigned.'),
        v.metadata({ readOnly: true }),
      ),
      projectId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Not used.'),
        v.metadata({ readOnly: true }),
      ),
      realAssignee: v.pipe(
        UserSchema,
        v.description(
          'The user assigned to issues created with this component, when `assigneeType` does not identify a valid assignee.',
        ),
      ),
      realAssigneeType: v.pipe(
        v.picklist(['PROJECT_DEFAULT', 'COMPONENT_LEAD', 'PROJECT_LEAD', 'UNASSIGNED']),
        v.description(
          'The type of the assignee that is assigned to issues created with this component, when an assignee cannot be set from the `assigneeType`. For example, `assigneeType` is set to `COMPONENT_LEAD` but no component lead is set. This property is set to one of the following values:\n\n *  `PROJECT_LEAD` when `assigneeType` is `PROJECT_LEAD` and the project lead has permission to be assigned issues in the project that the component is in.\n *  `COMPONENT_LEAD` when `assignee`Type is `COMPONENT_LEAD` and the component lead has permission to be assigned issues in the project that the component is in.\n *  `UNASSIGNED` when `assigneeType` is `UNASSIGNED` and Jira is configured to allow unassigned issues.\n *  `PROJECT_DEFAULT` when none of the preceding cases are true.',
        ),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL for this count of the issues contained in the component.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details about a component with a count of the issues it contains.'),
)

export type ComponentWithIssueCount = v.InferOutput<typeof ComponentWithIssueCountSchema>

export const JqlQueryFieldEntityPropertySchema = v.pipe(
  v.object({
    entity: v.pipe(
      v.string(),
      v.description('The object on which the property is set.'),
      v.metadata({ examples: ['issue'] }),
    ),
    key: v.pipe(
      v.string(),
      v.description('The key of the property.'),
      v.metadata({ examples: ['stats'] }),
    ),
    path: v.pipe(
      v.string(),
      v.description('The path in the property value to query.'),
      v.metadata({ examples: ['comments.count'] }),
    ),
    type: v.optional(
      v.pipe(
        v.picklist(['number', 'string', 'text', 'date', 'user']),
        v.description(
          'The type of the property value extraction. Not available if the extraction for the property is not registered on the instance with the [Entity property](https://developer.atlassian.com/cloud/jira/platform/modules/entity-property/) module.',
        ),
        v.metadata({ examples: ['number'] }),
      ),
    ),
  }),
  v.description('Details of an entity property.'),
)

export type JqlQueryFieldEntityProperty = v.InferOutput<typeof JqlQueryFieldEntityPropertySchema>

export const JqlQueryFieldSchema = v.pipe(
  v.strictObject({
    encodedName: v.optional(
      v.pipe(
        v.string(),
        v.description('The encoded name of the field, which can be used directly in a JQL query.'),
      ),
    ),
    name: v.pipe(v.string(), v.description('The name of the field.')),
    property: v.optional(
      v.pipe(
        v.array(JqlQueryFieldEntityPropertySchema),
        v.description(
          'When the field refers to a value in an entity property, details of the entity property value.',
        ),
      ),
    ),
  }),
  v.description(
    'A field used in a JQL query. See [Advanced searching - fields reference](https://confluence.atlassian.com/x/dAiiLQ) for more information about fields in JQL queries.',
  ),
)

export type JqlQueryField = v.InferOutput<typeof JqlQueryFieldSchema>

export const ValueOperandSchema = v.pipe(
  v.object({
    encodedValue: v.optional(
      v.pipe(
        v.string(),
        v.description('Encoded value, which can be used directly in a JQL query.'),
      ),
    ),
    value: v.pipe(v.string(), v.description('The operand value.')),
  }),
  v.description('An operand that is a user-provided value.'),
)

export type ValueOperand = v.InferOutput<typeof ValueOperandSchema>

export const FunctionOperandSchema = v.pipe(
  v.object({
    arguments: v.pipe(v.array(v.string()), v.description('The list of function arguments.')),
    encodedOperand: v.optional(
      v.pipe(
        v.string(),
        v.description('Encoded operand, which can be used directly in a JQL query.'),
      ),
    ),
    function: v.pipe(v.string(), v.description('The name of the function.')),
  }),
  v.description(
    'An operand that is a function. See [Advanced searching - functions reference](https://confluence.atlassian.com/x/dwiiLQ) for more information about JQL functions.',
  ),
)

export type FunctionOperand = v.InferOutput<typeof FunctionOperandSchema>

export const KeywordOperandSchema = v.pipe(
  v.object({
    keyword: v.pipe(v.literal('empty'), v.description('The keyword that is the operand value.')),
  }),
  v.description(
    'An operand that is a JQL keyword. See [Advanced searching - keywords reference](https://confluence.atlassian.com/jiracorecloud/advanced-searching-keywords-reference-765593717.html#Advancedsearching-keywordsreference-EMPTYEMPTY) for more information about operand keywords.',
  ),
)

export type KeywordOperand = v.InferOutput<typeof KeywordOperandSchema>

export const JqlQueryUnitaryOperandSchema = v.pipe(
  v.union([ValueOperandSchema, FunctionOperandSchema, KeywordOperandSchema]),
  v.description('An operand that can be part of a list operand.'),
)

export type JqlQueryUnitaryOperand = v.InferOutput<typeof JqlQueryUnitaryOperandSchema>

export const ListOperandSchema = v.pipe(
  v.object({
    encodedOperand: v.optional(
      v.pipe(
        v.string(),
        v.description('Encoded operand, which can be used directly in a JQL query.'),
      ),
    ),
    values: v.pipe(
      v.array(JqlQueryUnitaryOperandSchema),
      v.description('The list of operand values.'),
    ),
  }),
  v.description('An operand that is a list of values.'),
)

export type ListOperand = v.InferOutput<typeof ListOperandSchema>

export const JqlQueryClauseOperandSchema = v.pipe(
  v.union([ListOperandSchema, ValueOperandSchema, FunctionOperandSchema, KeywordOperandSchema]),
  v.description('Details of an operand in a JQL clause.'),
)

export type JqlQueryClauseOperand = v.InferOutput<typeof JqlQueryClauseOperandSchema>

export const FieldValueClauseSchema = v.pipe(
  v.object({
    field: JqlQueryFieldSchema,
    operand: JqlQueryClauseOperandSchema,
    operator: v.pipe(
      v.picklist(['=', '!=', '>', '<', '>=', '<=', 'in', 'not in', '~', '~=', 'is', 'is not']),
      v.description('The operator between the field and operand.'),
    ),
  }),
  v.description(
    'A clause that asserts the current value of a field. For example, `summary ~ test`.',
  ),
)

export type FieldValueClause = v.InferOutput<typeof FieldValueClauseSchema>

export const JqlQueryClauseTimePredicateSchema = v.pipe(
  v.object({
    operand: JqlQueryClauseOperandSchema,
    operator: v.pipe(
      v.picklist(['before', 'after', 'from', 'to', 'on', 'during', 'by']),
      v.description('The operator between the field and the operand.'),
    ),
  }),
  v.description('A time predicate for a temporal JQL clause.'),
)

export type JqlQueryClauseTimePredicate = v.InferOutput<typeof JqlQueryClauseTimePredicateSchema>

export const FieldWasClauseSchema = v.pipe(
  v.object({
    field: JqlQueryFieldSchema,
    operand: JqlQueryClauseOperandSchema,
    operator: v.pipe(
      v.picklist(['was', 'was in', 'was not in', 'was not']),
      v.description('The operator between the field and operand.'),
    ),
    predicates: v.pipe(
      v.array(JqlQueryClauseTimePredicateSchema),
      v.description('The list of time predicates.'),
    ),
  }),
  v.description(
    'A clause that asserts a previous value of a field. For example, `status WAS "Resolved" BY currentUser() BEFORE "2019/02/02"`. See [WAS](https://confluence.atlassian.com/x/dgiiLQ#Advancedsearching-operatorsreference-WASWAS) for more information about the WAS operator.',
  ),
)

export type FieldWasClause = v.InferOutput<typeof FieldWasClauseSchema>

export const FieldChangedClauseSchema = v.pipe(
  v.object({
    field: JqlQueryFieldSchema,
    operator: v.pipe(v.literal('changed'), v.description('The operator applied to the field.')),
    predicates: v.pipe(
      v.array(JqlQueryClauseTimePredicateSchema),
      v.description('The list of time predicates.'),
    ),
  }),
  v.description(
    'A clause that asserts whether a field was changed. For example, `status CHANGED AFTER startOfMonth(-1M)`.See [CHANGED](https://confluence.atlassian.com/x/dgiiLQ#Advancedsearching-operatorsreference-CHANGEDCHANGED) for more information about the CHANGED operator.',
  ),
)

export type FieldChangedClause = v.InferOutput<typeof FieldChangedClauseSchema>

type CompoundClauseType = {
  clauses: v.InferOutput<typeof JqlQueryClauseSchema>[]
  operator: 'and' | 'or' | 'not'
}

export const CompoundClauseSchema: v.GenericSchema<CompoundClauseType> = v.pipe(
  v.object({
    clauses: v.pipe(
      v.array(v.lazy(() => JqlQueryClauseSchema)),
      v.description('The list of nested clauses.'),
    ),
    operator: v.pipe(
      v.picklist(['and', 'or', 'not']),
      v.description('The operator between the clauses.'),
    ),
  }),
  v.description(
    'A JQL query clause that consists of nested clauses. For example, `(labels in (urgent, blocker) OR lastCommentedBy = currentUser()). Note that, where nesting is not defined, the parser nests JQL clauses based on the operator precedence. For example, "A OR B AND C" is parsed as "(A OR B) AND C". See Setting the precedence of operators for more information about precedence in JQL queries.`',
  ),
)

export type CompoundClause = v.InferOutput<typeof CompoundClauseSchema>

type JqlQueryClauseType =
  | v.InferOutput<typeof CompoundClauseSchema>
  | v.InferOutput<typeof FieldValueClauseSchema>
  | v.InferOutput<typeof FieldWasClauseSchema>
  | v.InferOutput<typeof FieldChangedClauseSchema>

export const JqlQueryClauseSchema: v.GenericSchema<JqlQueryClauseType> = v.pipe(
  v.union([
    v.lazy(() => CompoundClauseSchema),
    FieldValueClauseSchema,
    FieldWasClauseSchema,
    FieldChangedClauseSchema,
  ]),
  v.description('A JQL query clause.'),
)

export type JqlQueryClause = v.InferOutput<typeof JqlQueryClauseSchema>

export const TimeTrackingConfigurationSchema = v.pipe(
  v.strictObject({
    defaultUnit: v.pipe(
      v.picklist(['minute', 'hour', 'day', 'week']),
      v.description('The default unit of time applied to logged time.'),
    ),
    timeFormat: v.pipe(
      v.picklist(['pretty', 'days', 'hours']),
      v.description("The format that will appear on an issue's *Time Spent* field."),
    ),
    workingDaysPerWeek: v.pipe(v.number(), v.description('The number of days in a working week.')),
    workingHoursPerDay: v.pipe(v.number(), v.description('The number of hours in a working day.')),
  }),
  v.description('Details of the time tracking configuration.'),
)

export type TimeTrackingConfiguration = v.InferOutput<typeof TimeTrackingConfigurationSchema>

export const ConfigurationSchema = v.pipe(
  v.partial(
    v.strictObject({
      attachmentsEnabled: v.pipe(
        v.boolean(),
        v.description('Whether the ability to add attachments to issues is enabled.'),
        v.metadata({ readOnly: true }),
      ),
      issueLinkingEnabled: v.pipe(
        v.boolean(),
        v.description('Whether the ability to link issues is enabled.'),
        v.metadata({ readOnly: true }),
      ),
      subTasksEnabled: v.pipe(
        v.boolean(),
        v.description('Whether the ability to create subtasks for issues is enabled.'),
        v.metadata({ readOnly: true }),
      ),
      timeTrackingConfiguration: v.pipe(
        TimeTrackingConfigurationSchema,
        v.description('The configuration of time tracking.'),
        v.metadata({ readOnly: true }),
      ),
      timeTrackingEnabled: v.pipe(
        v.boolean(),
        v.description('Whether the ability to track time is enabled. This property is deprecated.'),
        v.metadata({ readOnly: true }),
      ),
      unassignedIssuesAllowed: v.pipe(
        v.boolean(),
        v.description(
          'Whether the ability to create unassigned issues is enabled. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.',
        ),
        v.metadata({ readOnly: true }),
      ),
      votingEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether the ability for users to vote on issues is enabled. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.',
        ),
        v.metadata({ readOnly: true }),
      ),
      watchingEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether the ability for users to watch issues is enabled. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details about the configuration of Jira.'),
)

export type Configuration = v.InferOutput<typeof ConfigurationSchema>

export const ConnectCustomFieldValueSchema = v.pipe(
  v.object({
    _type: v.pipe(
      v.picklist([
        'StringIssueField',
        'NumberIssueField',
        'RichTextIssueField',
        'SingleSelectIssueField',
        'MultiSelectIssueField',
        'TextIssueField',
      ]),
      v.description('The type of custom field.'),
      v.metadata({ writeOnly: true }),
    ),
    fieldID: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The custom field ID.'),
      v.metadata({ writeOnly: true }),
    ),
    issueID: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The issue ID.'),
      v.metadata({ writeOnly: true }),
    ),
    number: v.optional(
      v.pipe(
        v.number(),
        v.description('The value of number type custom field when `_type` is `NumberIssueField`.'),
      ),
    ),
    optionID: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The value of single select and multiselect custom field type when `_type` is `SingleSelectIssueField` or `MultiSelectIssueField`.',
        ),
      ),
    ),
    richText: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The value of richText type custom field when `_type` is `RichTextIssueField`.',
        ),
      ),
    ),
    string: v.optional(
      v.pipe(
        v.string(),
        v.description('The value of string type custom field when `_type` is `StringIssueField`.'),
      ),
    ),
    text: v.optional(
      v.pipe(
        v.string(),
        v.description('The value of of text custom field type when `_type` is `TextIssueField`.'),
      ),
    ),
  }),
  v.description('A list of custom field details.'),
  v.metadata({ writeOnly: true }),
)

export type ConnectCustomFieldValue = v.InferOutput<typeof ConnectCustomFieldValueSchema>

export const ConnectCustomFieldValuesSchema = v.pipe(
  v.partial(
    v.strictObject({
      updateValueList: v.pipe(
        v.array(ConnectCustomFieldValueSchema),
        v.description('The list of custom field update details.'),
      ),
    }),
  ),
  v.description('Details of updates for a custom field.'),
  v.metadata({ writeOnly: true }),
)

export type ConnectCustomFieldValues = v.InferOutput<typeof ConnectCustomFieldValuesSchema>

export const ConnectModuleSchema = v.pipe(
  v.object({}),
  v.description(
    'A [Connect module](https://developer.atlassian.com/cloud/jira/platform/about-jira-modules/) in the same format as in the\n[app descriptor](https://developer.atlassian.com/cloud/jira/platform/app-descriptor/).',
  ),
  v.metadata({
    examples: [
      {
        description: { value: 'field with team' },
        extractions: [{ name: 'categoryName', path: 'category', type: 'text' }],
        key: 'team-field',
        name: { value: 'Team' },
        type: 'single_select',
      },
    ],
  }),
)

export type ConnectModule = v.InferOutput<typeof ConnectModuleSchema>

export const ConnectModulesSchema = v.pipe(
  v.object({
    modules: v.pipe(
      v.array(ConnectModuleSchema),
      v.description(
        'A list of app modules in the same format as the `modules` property in the\n[app descriptor](https://developer.atlassian.com/cloud/jira/platform/app-descriptor/).',
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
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
    ],
  }),
)

export type ConnectModules = v.InferOutput<typeof ConnectModulesSchema>

export const RuleConfigurationSchema = v.pipe(
  v.strictObject({
    disabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('EXPERIMENTAL: Whether the rule is disabled.'),
    ),
    tag: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description(
          'EXPERIMENTAL: A tag used to filter rules in [Get workflow transition rule configurations](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-workflow-transition-rules/#api-rest-api-3-workflow-rule-config-get).',
        ),
      ),
    ),
    value: v.pipe(
      v.string(),
      v.description(
        'Configuration of the rule, as it is stored by the Connect app on the rule configuration page.',
      ),
    ),
  }),
  v.description('A rule configuration.'),
)

export type RuleConfiguration = v.InferOutput<typeof RuleConfigurationSchema>

export const WorkflowTransitionSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The transition ID.'),
    ),
    name: v.pipe(v.string(), v.description('The transition name.')),
  }),
  v.description('A workflow transition.'),
)

export type WorkflowTransition = v.InferOutput<typeof WorkflowTransitionSchema>

export const ConnectWorkflowTransitionRuleSchema = v.pipe(
  v.strictObject({
    configuration: RuleConfigurationSchema,
    id: v.pipe(v.string(), v.description('The ID of the transition rule.')),
    key: v.pipe(
      v.string(),
      v.description('The key of the rule, as defined in the Connect app descriptor.'),
      v.metadata({ readOnly: true }),
    ),
    transition: v.optional(v.pipe(WorkflowTransitionSchema, v.metadata({ readOnly: true }))),
  }),
  v.description('A workflow transition rule.'),
)

export type ConnectWorkflowTransitionRule = v.InferOutput<
  typeof ConnectWorkflowTransitionRuleSchema
>

export const ProjectFeatureSchema = v.pipe(
  v.partial(
    v.strictObject({
      feature: v.pipe(v.string(), v.description('The key of the feature.')),
      imageUri: v.pipe(v.string(), v.description('URI for the image representing the feature.')),
      localisedDescription: v.pipe(
        v.string(),
        v.description('Localized display description for the feature.'),
      ),
      localisedName: v.pipe(v.string(), v.description('Localized display name for the feature.')),
      prerequisites: v.pipe(
        v.array(v.string()),
        v.description('List of keys of the features required to enable the feature.'),
      ),
      projectId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the project.'),
      ),
      state: v.pipe(
        v.picklist(['ENABLED', 'DISABLED', 'COMING_SOON']),
        v.description(
          'The state of the feature. When updating the state of a feature, only ENABLED and DISABLED are supported. Responses can contain all values',
        ),
      ),
      toggleLocked: v.pipe(
        v.boolean(),
        v.description('Whether the state of the feature can be updated.'),
      ),
    }),
  ),
  v.description('Details of a project feature.'),
)

export type ProjectFeature = v.InferOutput<typeof ProjectFeatureSchema>

export const ContainerForProjectFeaturesSchema = v.pipe(
  v.partial(
    v.strictObject({
      features: v.pipe(v.array(ProjectFeatureSchema), v.description('The project features.')),
    }),
  ),
  v.description('The list of features on a project.'),
)

export type ContainerForProjectFeatures = v.InferOutput<typeof ContainerForProjectFeaturesSchema>

export const RegisteredWebhookSchema = v.pipe(
  v.partial(
    v.strictObject({
      createdWebhookId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the webhook. Returned if the webhook is created.'),
      ),
      errors: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('Error messages specifying why the webhook creation failed.'),
          ),
        ),
        v.description('Error messages specifying why the webhook creation failed.'),
      ),
    }),
  ),
  v.description(
    "ID of a registered webhook or error messages explaining why a webhook wasn't registered.",
  ),
)

export type RegisteredWebhook = v.InferOutput<typeof RegisteredWebhookSchema>

export const ContainerForRegisteredWebhooksSchema = v.pipe(
  v.partial(
    v.strictObject({
      webhookRegistrationResult: v.pipe(
        v.array(RegisteredWebhookSchema),
        v.description('A list of registered webhooks.'),
      ),
    }),
  ),
  v.description(
    'Container for a list of registered webhooks. Webhook details are returned in the same order as the request.',
  ),
)

export type ContainerForRegisteredWebhooks = v.InferOutput<
  typeof ContainerForRegisteredWebhooksSchema
>

export const ContainerForWebhookIDsSchema = v.pipe(
  v.strictObject({
    webhookIds: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('A list of webhook IDs.'),
        ),
      ),
      v.description('A list of webhook IDs.'),
    ),
  }),
  v.description('Container for a list of webhook IDs.'),
)

export type ContainerForWebhookIDs = v.InferOutput<typeof ContainerForWebhookIDsSchema>

export const UpdatedProjectCategorySchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.pipe(
        v.string(),
        v.description('The name of the project category.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the project category.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The description of the project category.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.string(),
        v.description('The URL of the project category.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A project category.'),
)

export type UpdatedProjectCategory = v.InferOutput<typeof UpdatedProjectCategorySchema>

export const ProjectDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      avatarUrls: v.pipe(
        AvatarUrlsBeanSchema,
        v.description("The URLs of the project's avatars."),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(v.string(), v.description('The ID of the project.')),
      key: v.pipe(
        v.string(),
        v.description('The key of the project.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the project.'),
        v.metadata({ readOnly: true }),
      ),
      projectCategory: v.pipe(
        UpdatedProjectCategorySchema,
        v.description('The category the project belongs to.'),
        v.metadata({ readOnly: true }),
      ),
      projectTypeKey: v.pipe(
        v.picklist(['software', 'service_desk', 'business']),
        v.description(
          'The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes) of the project.',
        ),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.string(),
        v.description('The URL of the project details.'),
        v.metadata({ readOnly: true }),
      ),
      simplified: v.pipe(
        v.boolean(),
        v.description('Whether or not the project is simplified.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details about a project.'),
)

export type ProjectDetails = v.InferOutput<typeof ProjectDetailsSchema>

export const ScopeSchema = v.pipe(
  v.partial(
    v.looseObject({
      project: v.pipe(
        ProjectDetailsSchema,
        v.description('The project the item has scope in.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist(['PROJECT', 'TEMPLATE']),
        v.description('The type of scope.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'The projects the item is associated with. Indicated for items associated with [next-gen projects](https://confluence.atlassian.com/x/loMyO).',
  ),
)

export type Scope = v.InferOutput<typeof ScopeSchema>

export const IssueTypeDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      avatarId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description("The ID of the issue type's avatar."),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of the issue type.'),
        v.metadata({ readOnly: true }),
      ),
      entityId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique ID for next-gen projects.'),
        v.metadata({ readOnly: true }),
      ),
      hierarchyLevel: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Hierarchy level of the issue type.'),
        v.metadata({ readOnly: true }),
      ),
      iconUrl: v.pipe(
        v.string(),
        v.description("The URL of the issue type's avatar."),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the issue type.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the issue type.'),
        v.metadata({ readOnly: true }),
      ),
      scope: v.pipe(
        ScopeSchema,
        v.description('Details of the next-gen projects the issue type is available in.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.string(),
        v.description('The URL of these issue type details.'),
        v.metadata({ readOnly: true }),
      ),
      subtask: v.pipe(
        v.boolean(),
        v.description('Whether this issue type is used to create subtasks.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details about an issue type.'),
)

export type IssueTypeDetails = v.InferOutput<typeof IssueTypeDetailsSchema>

export const WorkflowSchemeSchema = v.pipe(
  v.partial(
    v.strictObject({
      defaultWorkflow: v.pipe(
        v.string(),
        v.description(
          'The name of the default workflow for the workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira. If `defaultWorkflow` is not specified when creating a workflow scheme, it is set to *Jira Workflow (jira)*.',
        ),
      ),
      description: v.pipe(v.string(), v.description('The description of the workflow scheme.')),
      draft: v.pipe(
        v.boolean(),
        v.description('Whether the workflow scheme is a draft or not.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the workflow scheme.'),
        v.metadata({ readOnly: true }),
      ),
      issueTypeMappings: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'The issue type to workflow mappings, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
        ),
      ),
      issueTypes: v.pipe(
        v.record(v.string(), IssueTypeDetailsSchema),
        v.description('The issue types available in Jira.'),
        v.metadata({ readOnly: true }),
      ),
      lastModified: v.pipe(
        v.string(),
        v.description(
          'The date-time that the draft workflow scheme was last modified. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.',
        ),
        v.metadata({ readOnly: true }),
      ),
      lastModifiedUser: v.pipe(
        UserSchema,
        v.description(
          'The user that last modified the draft workflow scheme. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the workflow scheme. The name must be unique. The maximum length is 255 characters. Required when creating a workflow scheme.',
        ),
      ),
      originalDefaultWorkflow: v.pipe(
        v.string(),
        v.description(
          'For draft workflow schemes, this property is the name of the default workflow for the original workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira.',
        ),
        v.metadata({ readOnly: true }),
      ),
      originalIssueTypeMappings: v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ readOnly: true }))),
        v.description(
          'For draft workflow schemes, this property is the issue type to workflow mappings for the original workflow scheme, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
        ),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      updateDraftIfNeeded: v.pipe(
        v.boolean(),
        v.description(
          'Whether to create or update a draft workflow scheme when updating an active workflow scheme. An active workflow scheme is a workflow scheme that is used by at least one project. The following examples show how this property works:\n\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `true`: If a draft workflow scheme exists, it is updated. Otherwise, a draft workflow scheme is created.\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `false`: An error is returned, as active workflow schemes cannot be updated.\n *  Update an inactive workflow scheme with `updateDraftIfNeeded` set to `true`: The workflow scheme is updated, as inactive workflow schemes do not require drafts to update.\n\nDefaults to `false`.',
        ),
      ),
    }),
  ),
  v.description('Details about a workflow scheme.'),
)

export type WorkflowScheme = v.InferOutput<typeof WorkflowSchemeSchema>

export const WorkflowSchemeAssociationsSchema = v.pipe(
  v.strictObject({
    projectIds: v.pipe(
      v.array(v.string()),
      v.description('The list of projects that use the workflow scheme.'),
    ),
    workflowScheme: v.pipe(WorkflowSchemeSchema, v.description('The workflow scheme.')),
  }),
  v.description('A workflow scheme along with a list of projects that use it.'),
)

export type WorkflowSchemeAssociations = v.InferOutput<typeof WorkflowSchemeAssociationsSchema>

export const ContainerOfWorkflowSchemeAssociationsSchema = v.pipe(
  v.strictObject({
    values: v.pipe(
      v.array(WorkflowSchemeAssociationsSchema),
      v.description('A list of workflow schemes together with projects they are associated with.'),
    ),
  }),
  v.description(
    'A container for a list of workflow schemes together with the projects they are associated with.',
  ),
)

export type ContainerOfWorkflowSchemeAssociations = v.InferOutput<
  typeof ContainerOfWorkflowSchemeAssociationsSchema
>

export const ContextSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the context.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the context.'),
        v.metadata({ readOnly: true }),
      ),
      scope: v.pipe(ScopeSchema, v.description('The scope of the context.')),
    }),
  ),
  v.description('A context.'),
)

export type Context = v.InferOutput<typeof ContextSchema>

export const ContextForProjectAndIssueTypeSchema = v.pipe(
  v.strictObject({
    contextId: v.pipe(v.string(), v.description('The ID of the custom field context.')),
    issueTypeId: v.pipe(v.string(), v.description('The ID of the issue type.')),
    projectId: v.pipe(v.string(), v.description('The ID of the project.')),
  }),
  v.description('The project and issue type mapping with a matching custom field context.'),
)

export type ContextForProjectAndIssueType = v.InferOutput<
  typeof ContextForProjectAndIssueTypeSchema
>

export const ContextualConfigurationSchema = v.pipe(
  v.strictObject({
    configuration: v.optional(v.pipe(v.any(), v.description('The field configuration.'))),
    fieldContextId: v.pipe(
      v.string(),
      v.description('The ID of the field context the configuration is associated with.'),
      v.metadata({ readOnly: true }),
    ),
    id: v.pipe(v.string(), v.description('The ID of the configuration.')),
    schema: v.optional(v.pipe(v.any(), v.description('The field value schema.'))),
  }),
  v.description('Details of the contextual configuration for a custom field.'),
)

export type ContextualConfiguration = v.InferOutput<typeof ContextualConfigurationSchema>

export const JQLQueryWithUnknownUsersSchema = v.pipe(
  v.partial(
    v.strictObject({
      convertedQuery: v.pipe(
        v.string(),
        v.description(
          "The converted query, with accountIDs instead of user identifiers, or 'unknown' for users that could not be found",
        ),
      ),
      originalQuery: v.pipe(v.string(), v.description('The original query, for reference')),
    }),
  ),
  v.description('JQL queries that contained users that could not be found'),
)

export type JQLQueryWithUnknownUsers = v.InferOutput<typeof JQLQueryWithUnknownUsersSchema>

export const ConvertedJQLQueriesSchema = v.pipe(
  v.partial(
    v.strictObject({
      queriesWithUnknownUsers: v.pipe(
        v.array(JQLQueryWithUnknownUsersSchema),
        v.description(
          'List of queries containing user information that could not be mapped to an existing user',
        ),
      ),
      queryStrings: v.pipe(
        v.array(v.string()),
        v.description(
          'The list of converted query strings with account IDs in place of user identifiers.',
        ),
      ),
    }),
  ),
  v.description('The converted JQL queries.'),
)

export type ConvertedJQLQueries = v.InferOutput<typeof ConvertedJQLQueriesSchema>

export const CreateCustomFieldContextSchema = v.pipe(
  v.strictObject({
    description: v.optional(v.pipe(v.string(), v.description('The description of the context.'))),
    id: v.optional(
      v.pipe(v.string(), v.description('The ID of the context.'), v.metadata({ readOnly: true })),
    ),
    issueTypeIds: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'The list of issue types IDs for the context. If the list is empty, the context refers to all issue types.',
        ),
      ),
    ),
    name: v.pipe(v.string(), v.description('The name of the context.')),
    projectIds: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'The list of project IDs associated with the context. If the list is empty, the context is global.',
        ),
      ),
    ),
  }),
  v.description('The details of a created custom field context.'),
)

export type CreateCustomFieldContext = v.InferOutput<typeof CreateCustomFieldContextSchema>

export const CreateNotificationSchemeDetailsSchema = v.pipe(
  v.looseObject({
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(4000)),
        v.description('The description of the notification scheme.'),
        v.metadata({ writeOnly: true }),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The name of the notification scheme. Must be unique (case-insensitive).'),
      v.metadata({ writeOnly: true }),
    ),
    notificationSchemeEvents: v.optional(
      v.pipe(
        v.array(NotificationSchemeEventDetailsSchema),
        v.description(
          'The list of notifications which should be added to the notification scheme.',
        ),
        v.metadata({ writeOnly: true }),
      ),
    ),
  }),
  v.description('Details of an notification scheme.'),
)

export type CreateNotificationSchemeDetails = v.InferOutput<
  typeof CreateNotificationSchemeDetailsSchema
>

export const CreatePriorityDetailsSchema = v.pipe(
  v.looseObject({
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The description of the priority.'),
        v.metadata({ writeOnly: true }),
      ),
    ),
    iconUrl: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The URL of an icon for the priority. Accepted protocols are HTTP and HTTPS. Built in icons can also be used.',
        ),
        v.metadata({ writeOnly: true }),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(60)),
      v.description('The name of the priority. Must be unique.'),
      v.metadata({ writeOnly: true }),
    ),
    statusColor: v.pipe(
      v.string(),
      v.description('The status color of the priority in 3-digit or 6-digit hexadecimal format.'),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.description('Details of an issue priority.'),
)

export type CreatePriorityDetails = v.InferOutput<typeof CreatePriorityDetailsSchema>

export const CreateProjectDetailsSchema = v.pipe(
  v.strictObject({
    assigneeType: v.optional(
      v.pipe(
        v.picklist(['PROJECT_LEAD', 'UNASSIGNED']),
        v.description('The default assignee when creating issues for this project.'),
      ),
    ),
    avatarId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description("An integer value for the project's avatar."),
      ),
    ),
    categoryId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          "The ID of the project's category. A complete list of category IDs is found using the [Get all project categories](#api-rest-api-3-projectCategory-get) operation.",
        ),
      ),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description('A brief description of the project.')),
    ),
    fieldConfigurationScheme: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The ID of the field configuration scheme for the project. Use the [Get all field configuration schemes](#api-rest-api-3-fieldconfigurationscheme-get) operation to get a list of field configuration scheme IDs. If you specify the field configuration scheme you cannot specify the project template key.',
        ),
      ),
    ),
    issueSecurityScheme: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The ID of the issue security scheme for the project, which enables you to control who can and cannot view issues. Use the [Get issue security schemes](#api-rest-api-3-issuesecurityschemes-get) resource to get all issue security scheme IDs.',
        ),
      ),
    ),
    issueTypeScheme: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The ID of the issue type scheme for the project. Use the [Get all issue type schemes](#api-rest-api-3-issuetypescheme-get) operation to get a list of issue type scheme IDs. If you specify the issue type scheme you cannot specify the project template key.',
        ),
      ),
    ),
    issueTypeScreenScheme: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The ID of the issue type screen scheme for the project. Use the [Get all issue type screen schemes](#api-rest-api-3-issuetypescreenscheme-get) operation to get a list of issue type screen scheme IDs. If you specify the issue type screen scheme you cannot specify the project template key.',
        ),
      ),
    ),
    key: v.pipe(
      v.string(),
      v.description(
        'Project keys must be unique and start with an uppercase letter followed by one or more uppercase alphanumeric characters. The maximum length is 10 characters.',
      ),
    ),
    lead: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This parameter is deprecated because of privacy changes. Use `leadAccountId` instead. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. The user name of the project lead. Either `lead` or `leadAccountId` must be set when creating a project. Cannot be provided with `leadAccountId`.',
        ),
      ),
    ),
    leadAccountId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description(
          'The account ID of the project lead. Either `lead` or `leadAccountId` must be set when creating a project. Cannot be provided with `lead`.',
        ),
      ),
    ),
    name: v.pipe(v.string(), v.description('The name of the project.')),
    notificationScheme: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The ID of the notification scheme for the project. Use the [Get notification schemes](#api-rest-api-3-notificationscheme-get) resource to get a list of notification scheme IDs.',
        ),
      ),
    ),
    permissionScheme: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The ID of the permission scheme for the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to see a list of all permission scheme IDs.',
        ),
      ),
    ),
    projectTemplateKey: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'A predefined configuration for a project. The type of the `projectTemplateKey` must match with the type of the `projectTypeKey`.',
        ),
      ),
    ),
    projectTypeKey: v.optional(
      v.pipe(
        v.picklist(['software', 'service_desk', 'business']),
        v.description(
          "The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes), which defines the application-specific feature set. If you don't specify the project template you have to specify the project type.",
        ),
      ),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('A link to information about this project, such as project documentation'),
      ),
    ),
    workflowScheme: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The ID of the workflow scheme for the project. Use the [Get all workflow schemes](#api-rest-api-3-workflowscheme-get) operation to get a list of workflow scheme IDs. If you specify the workflow scheme you cannot specify the project template key.',
        ),
      ),
    ),
  }),
  v.description('Details about the project.'),
)

export type CreateProjectDetails = v.InferOutput<typeof CreateProjectDetailsSchema>

export const CreateResolutionDetailsSchema = v.pipe(
  v.looseObject({
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The description of the resolution.'),
        v.metadata({ writeOnly: true }),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(60)),
      v.description('The name of the resolution. Must be unique (case-insensitive).'),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.description('Details of an issue resolution.'),
)

export type CreateResolutionDetails = v.InferOutput<typeof CreateResolutionDetailsSchema>

export const UiModificationContextDetailsSchema = v.pipe(
  v.strictObject({
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the UI modification context.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    isAvailable: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether a context is available. For example, when a project is deleted the context becomes unavailable.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    issueTypeId: v.pipe(v.string(), v.description('The issue type ID of the context.')),
    projectId: v.pipe(v.string(), v.description('The project ID of the context.')),
    viewType: v.pipe(
      v.string(),
      v.description('The view type of the context. Only `GIC` (Global Issue Create) is supported.'),
    ),
  }),
  v.description(
    "The details of a UI modification's context, which define where to activate the UI modification.",
  ),
  v.metadata({ writeOnly: true }),
)

export type UiModificationContextDetails = v.InferOutput<typeof UiModificationContextDetailsSchema>

export const CreateUiModificationDetailsSchema = v.pipe(
  v.strictObject({
    contexts: v.optional(
      v.pipe(
        v.array(UiModificationContextDetailsSchema),
        v.description(
          'List of contexts of the UI modification. The maximum number of contexts is 1000.',
        ),
        v.metadata({ writeOnly: true }),
      ),
    ),
    data: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The data of the UI modification. The maximum size of the data is 50000 characters.',
        ),
        v.metadata({ writeOnly: true }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The description of the UI modification. The maximum length is 255 characters.',
        ),
        v.metadata({ writeOnly: true }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the UI modification. The maximum length is 255 characters.'),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.description('The details of a UI modification.'),
)

export type CreateUiModificationDetails = v.InferOutput<typeof CreateUiModificationDetailsSchema>

export const CreateUpdateRoleRequestBeanSchema = v.partial(
  v.strictObject({
    description: v.pipe(
      v.string(),
      v.description(
        'A description of the project role. Required when fully updating a project role. Optional when creating or partially updating a project role.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the project role. Must be unique. Cannot begin or end with whitespace. The maximum length is 255 characters. Required when creating a project role. Optional when partially updating a project role.',
      ),
    ),
  }),
)

export type CreateUpdateRoleRequestBean = v.InferOutput<typeof CreateUpdateRoleRequestBeanSchema>

type CreateWorkflowConditionType = {
  conditions?: CreateWorkflowConditionType[] | undefined
  configuration?: { [key: string]: { [key: string]: unknown } } | undefined
  operator?: 'AND' | 'OR' | undefined
  type?: string | undefined
}

export const CreateWorkflowConditionSchema: v.GenericSchema<CreateWorkflowConditionType> = v.pipe(
  v.partial(
    v.strictObject({
      conditions: v.pipe(
        v.array(v.lazy(() => CreateWorkflowConditionSchema)),
        v.description('The list of workflow conditions.'),
      ),
      configuration: v.pipe(
        v.record(
          v.string(),
          v.pipe(v.any(), v.description('EXPERIMENTAL. The configuration of the transition rule.')),
        ),
        v.description('EXPERIMENTAL. The configuration of the transition rule.'),
      ),
      operator: v.pipe(
        v.picklist(['AND', 'OR']),
        v.description('The compound condition operator.'),
      ),
      type: v.pipe(v.string(), v.description('The type of the transition rule.')),
    }),
  ),
  v.description('A workflow transition condition.'),
)

export type CreateWorkflowCondition = v.InferOutput<typeof CreateWorkflowConditionSchema>

export const CreateWorkflowStatusDetailsSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The ID of the status.')),
    properties: v.optional(
      v.pipe(v.record(v.string(), v.string()), v.description('The properties of the status.')),
    ),
  }),
  v.description('The details of a transition status.'),
  v.metadata({ writeOnly: true }),
)

export type CreateWorkflowStatusDetails = v.InferOutput<typeof CreateWorkflowStatusDetailsSchema>

export const CreateWorkflowTransitionRuleSchema = v.pipe(
  v.strictObject({
    configuration: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(v.any(), v.description('EXPERIMENTAL. The configuration of the transition rule.')),
        ),
        v.description('EXPERIMENTAL. The configuration of the transition rule.'),
      ),
    ),
    type: v.pipe(v.string(), v.description('The type of the transition rule.')),
  }),
  v.description('A workflow transition rule.'),
)

export type CreateWorkflowTransitionRule = v.InferOutput<typeof CreateWorkflowTransitionRuleSchema>

export const CreateWorkflowTransitionRulesDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      conditions: v.pipe(CreateWorkflowConditionSchema, v.description('The workflow conditions.')),
      postFunctions: v.pipe(
        v.array(CreateWorkflowTransitionRuleSchema),
        v.description(
          'The workflow post functions.\n\n**Note:** The default post functions are always added to the *initial* transition, as in:\n\n    "postFunctions": [\n        {\n            "type": "IssueCreateFunction"\n        },\n        {\n            "type": "IssueReindexFunction"\n        },\n        {\n            "type": "FireIssueEventFunction",\n            "configuration": {\n                "event": {\n                    "id": "1",\n                    "name": "issue_created"\n                }\n            }\n        }\n    ]\n\n**Note:** The default post functions are always added to the *global* and *directed* transitions, as in:\n\n    "postFunctions": [\n        {\n            "type": "UpdateIssueStatusFunction"\n        },\n        {\n            "type": "CreateCommentFunction"\n        },\n        {\n            "type": "GenerateChangeHistoryFunction"\n        },\n        {\n            "type": "IssueReindexFunction"\n        },\n        {\n            "type": "FireIssueEventFunction",\n            "configuration": {\n                "event": {\n                    "id": "13",\n                    "name": "issue_generic"\n                }\n            }\n        }\n    ]',
        ),
      ),
      validators: v.pipe(
        v.array(CreateWorkflowTransitionRuleSchema),
        v.description(
          'The workflow validators.\n\n**Note:** The default permission validator is always added to the *initial* transition, as in:\n\n    "validators": [\n        {\n            "type": "PermissionValidator",\n            "configuration": {\n                "permissionKey": "CREATE_ISSUES"\n            }\n        }\n    ]',
        ),
      ),
    }),
  ),
  v.description('The details of a workflow transition rules.'),
  v.metadata({ writeOnly: true }),
)

export type CreateWorkflowTransitionRulesDetails = v.InferOutput<
  typeof CreateWorkflowTransitionRulesDetailsSchema
>

export const CreateWorkflowTransitionScreenDetailsSchema = v.pipe(
  v.strictObject({ id: v.pipe(v.string(), v.description('The ID of the screen.')) }),
  v.description('The details of a transition screen.'),
  v.metadata({ writeOnly: true }),
)

export type CreateWorkflowTransitionScreenDetails = v.InferOutput<
  typeof CreateWorkflowTransitionScreenDetailsSchema
>

export const CreateWorkflowTransitionDetailsSchema = v.pipe(
  v.strictObject({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('The description of the transition. The maximum length is 1000 characters.'),
      ),
    ),
    from: v.optional(
      v.pipe(v.array(v.string()), v.description('The statuses the transition can start from.')),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the transition. The maximum length is 60 characters.'),
    ),
    properties: v.optional(
      v.pipe(v.record(v.string(), v.string()), v.description('The properties of the transition.')),
    ),
    rules: v.optional(
      v.pipe(
        CreateWorkflowTransitionRulesDetailsSchema,
        v.description('The rules of the transition.'),
      ),
    ),
    screen: v.optional(
      v.pipe(
        CreateWorkflowTransitionScreenDetailsSchema,
        v.description('The screen of the transition.'),
      ),
    ),
    to: v.pipe(v.string(), v.description('The status the transition goes to.')),
    type: v.pipe(
      v.picklist(['global', 'initial', 'directed']),
      v.description('The type of the transition.'),
    ),
  }),
  v.description('The details of a workflow transition.'),
  v.metadata({ writeOnly: true }),
)

export type CreateWorkflowTransitionDetails = v.InferOutput<
  typeof CreateWorkflowTransitionDetailsSchema
>

export const CreateWorkflowDetailsSchema = v.pipe(
  v.strictObject({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('The description of the workflow. The maximum length is 1000 characters.'),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the workflow. The name must be unique. The maximum length is 255 characters. Characters can be separated by a whitespace but the name cannot start or end with a whitespace.',
      ),
    ),
    statuses: v.pipe(
      v.pipe(
        v.array(CreateWorkflowStatusDetailsSchema),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'The statuses of the workflow. Any status that does not include a transition is added to the workflow without a transition.',
      ),
    ),
    transitions: v.pipe(
      v.array(CreateWorkflowTransitionDetailsSchema),
      v.description(
        "The transitions of the workflow. For the request to be valid, these transitions must:\n\n *  include one *initial* transition.\n *  not use the same name for a *global* and *directed* transition.\n *  have a unique name for each *global* transition.\n *  have a unique 'to' status for each *global* transition.\n *  have unique names for each transition from a status.\n *  not have a 'from' status on *initial* and *global* transitions.\n *  have a 'from' status on *directed* transitions.\n\nAll the transition statuses must be included in `statuses`.",
      ),
    ),
  }),
  v.description('The details of a workflow.'),
  v.metadata({ writeOnly: true }),
)

export type CreateWorkflowDetails = v.InferOutput<typeof CreateWorkflowDetailsSchema>

export const WarningCollectionSchema = v.partial(v.strictObject({ warnings: v.array(v.string()) }))

export type WarningCollection = v.InferOutput<typeof WarningCollectionSchema>

export const NestedResponseSchema = v.partial(
  v.strictObject({
    errorCollection: ErrorCollectionSchema,
    status: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    warningCollection: WarningCollectionSchema,
  }),
)

export type NestedResponse = v.InferOutput<typeof NestedResponseSchema>

export const CreatedIssueSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description('The ID of the created issue or subtask.'),
        v.metadata({ readOnly: true }),
      ),
      key: v.pipe(
        v.string(),
        v.description('The key of the created issue or subtask.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.string(),
        v.description('The URL of the created issue or subtask.'),
        v.metadata({ readOnly: true }),
      ),
      transition: v.pipe(
        NestedResponseSchema,
        v.description('The response code and messages related to any requested transition.'),
        v.metadata({ readOnly: true }),
      ),
      watchers: v.pipe(
        NestedResponseSchema,
        v.description('The response code and messages related to any requested watchers.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details about a created issue or subtask.'),
)

export type CreatedIssue = v.InferOutput<typeof CreatedIssueSchema>

export const CreatedIssuesSchema = v.pipe(
  v.partial(
    v.strictObject({
      errors: v.pipe(
        v.array(BulkOperationErrorResultSchema),
        v.description('Error details for failed issue creation requests.'),
        v.metadata({ readOnly: true }),
      ),
      issues: v.pipe(
        v.array(CreatedIssueSchema),
        v.description('Details of the issues created.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details about the issues created and the errors for requests that failed.'),
)

export type CreatedIssues = v.InferOutput<typeof CreatedIssuesSchema>

export const UserContextVariableSchema = v.pipe(
  v.object({
    accountId: v.pipe(v.string(), v.description('The account ID of the user.')),
    type: v.pipe(v.string(), v.description('Type of custom context variable.')),
  }),
  v.description(
    'A [user](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#user) specified as an Atlassian account ID.',
  ),
)

export type UserContextVariable = v.InferOutput<typeof UserContextVariableSchema>

export const IssueContextVariableSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The issue ID.'),
      ),
    ),
    key: v.optional(v.pipe(v.string(), v.description('The issue key.'))),
    type: v.pipe(v.string(), v.description('Type of custom context variable.')),
  }),
  v.description(
    'An [issue](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue) specified by ID or key. All the fields of the issue object are available in the Jira expression.',
  ),
)

export type IssueContextVariable = v.InferOutput<typeof IssueContextVariableSchema>

export const JsonContextVariableSchema = v.pipe(
  v.object({
    type: v.pipe(v.string(), v.description('Type of custom context variable.')),
    value: v.optional(
      v.pipe(v.object({}), v.description('A JSON object containing custom content.')),
    ),
  }),
  v.description('A JSON object with custom content.'),
)

export type JsonContextVariable = v.InferOutput<typeof JsonContextVariableSchema>

export const CustomContextVariableSchema = v.union([
  v.intersect([UserContextVariableSchema, v.object({ type: v.literal('user') })]),
  v.intersect([IssueContextVariableSchema, v.object({ type: v.literal('issue') })]),
  v.intersect([JsonContextVariableSchema, v.object({ type: v.literal('json') })]),
])

export type CustomContextVariable = v.InferOutput<typeof CustomContextVariableSchema>

export const CustomFieldConfigurationsSchema = v.pipe(
  v.strictObject({
    configurations: v.pipe(
      v.pipe(
        v.array(ContextualConfigurationSchema),
        v.minLength(1),
        v.maxLength(1000),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('The list of custom field configuration details.'),
    ),
  }),
  v.description('Details of configurations for a custom field.'),
  v.metadata({ writeOnly: true }),
)

export type CustomFieldConfigurations = v.InferOutput<typeof CustomFieldConfigurationsSchema>

export const CustomFieldContextSchema = v.pipe(
  v.strictObject({
    description: v.pipe(v.string(), v.description('The description of the context.')),
    id: v.pipe(v.string(), v.description('The ID of the context.')),
    isAnyIssueType: v.pipe(
      v.boolean(),
      v.description('Whether the context apply to all issue types.'),
    ),
    isGlobalContext: v.pipe(v.boolean(), v.description('Whether the context is global.')),
    name: v.pipe(v.string(), v.description('The name of the context.')),
  }),
  v.description('The details of a custom field context.'),
)

export type CustomFieldContext = v.InferOutput<typeof CustomFieldContextSchema>

export const CustomFieldContextDefaultValueCascadingOptionSchema = v.pipe(
  v.object({
    cascadingOptionId: v.optional(
      v.pipe(v.string(), v.description('The ID of the default cascading option.')),
    ),
    contextId: v.pipe(v.string(), v.description('The ID of the context.')),
    optionId: v.pipe(v.string(), v.description('The ID of the default option.')),
    type: v.string(),
  }),
  v.description('The default value for a cascading select custom field.'),
)

export type CustomFieldContextDefaultValueCascadingOption = v.InferOutput<
  typeof CustomFieldContextDefaultValueCascadingOptionSchema
>

export const CustomFieldContextDefaultValueMultipleOptionSchema = v.pipe(
  v.object({
    contextId: v.pipe(v.string(), v.description('The ID of the context.')),
    optionIds: v.pipe(
      v.array(v.pipe(v.string(), v.description('The list of IDs of the default options.'))),
      v.description('The list of IDs of the default options.'),
    ),
    type: v.string(),
  }),
  v.description('The default value for a multi-select custom field.'),
)

export type CustomFieldContextDefaultValueMultipleOption = v.InferOutput<
  typeof CustomFieldContextDefaultValueMultipleOptionSchema
>

export const CustomFieldContextDefaultValueSingleOptionSchema = v.pipe(
  v.object({
    contextId: v.pipe(v.string(), v.description('The ID of the context.')),
    optionId: v.pipe(v.string(), v.description('The ID of the default option.')),
    type: v.string(),
  }),
  v.description('The default value for a single select custom field.'),
)

export type CustomFieldContextDefaultValueSingleOption = v.InferOutput<
  typeof CustomFieldContextDefaultValueSingleOptionSchema
>

export const UserFilterSchema = v.pipe(
  v.object({
    enabled: v.pipe(v.boolean(), v.description('Whether the filter is enabled.')),
    groups: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description(
                'User groups autocomplete suggestion users must belong to. If not provided, the default values are used. A maximum of 10 groups can be provided.',
              ),
            ),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'User groups autocomplete suggestion users must belong to. If not provided, the default values are used. A maximum of 10 groups can be provided.',
        ),
      ),
    ),
    roleIds: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'Roles that autocomplete suggestion users must belong to. If not provided, the default values are used. A maximum of 10 roles can be provided.',
              ),
            ),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'Roles that autocomplete suggestion users must belong to. If not provided, the default values are used. A maximum of 10 roles can be provided.',
        ),
      ),
    ),
  }),
  v.description('Filter for a User Picker (single) custom field.'),
)

export type UserFilter = v.InferOutput<typeof UserFilterSchema>

export const CustomFieldContextSingleUserPickerDefaultsSchema = v.pipe(
  v.object({
    accountId: v.pipe(v.string(), v.description('The ID of the default user.')),
    contextId: v.pipe(v.string(), v.description('The ID of the context.')),
    type: v.string(),
    userFilter: UserFilterSchema,
  }),
  v.description('Defaults for a User Picker (single) custom field.'),
)

export type CustomFieldContextSingleUserPickerDefaults = v.InferOutput<
  typeof CustomFieldContextSingleUserPickerDefaultsSchema
>

export const CustomFieldContextDefaultValueMultiUserPickerSchema = v.pipe(
  v.object({
    accountIds: v.pipe(
      v.array(v.pipe(v.string(), v.description('The IDs of the default users.'))),
      v.description('The IDs of the default users.'),
    ),
    contextId: v.pipe(v.string(), v.description('The ID of the context.')),
    type: v.string(),
  }),
  v.description('The default value for a User Picker (multiple) custom field.'),
)

export type CustomFieldContextDefaultValueMultiUserPicker = v.InferOutput<
  typeof CustomFieldContextDefaultValueMultiUserPickerSchema
>

export const CustomFieldContextDefaultValueSingleGroupPickerSchema = v.pipe(
  v.object({
    contextId: v.pipe(v.string(), v.description('The ID of the context.')),
    groupId: v.pipe(v.string(), v.description('The ID of the the default group.')),
    type: v.string(),
  }),
  v.description('The default value for a group picker custom field.'),
)

export type CustomFieldContextDefaultValueSingleGroupPicker = v.InferOutput<
  typeof CustomFieldContextDefaultValueSingleGroupPickerSchema
>

export const CustomFieldContextDefaultValueMultipleGroupPickerSchema = v.pipe(
  v.object({
    contextId: v.pipe(v.string(), v.description('The ID of the context.')),
    groupIds: v.pipe(
      v.pipe(
        v.array(v.pipe(v.string(), v.description('The IDs of the default groups.'))),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('The IDs of the default groups.'),
    ),
    type: v.string(),
  }),
  v.description('The default value for a multiple group picker custom field.'),
)

export type CustomFieldContextDefaultValueMultipleGroupPicker = v.InferOutput<
  typeof CustomFieldContextDefaultValueMultipleGroupPickerSchema
>

export const CustomFieldContextDefaultValueDateSchema = v.pipe(
  v.object({
    date: v.optional(
      v.pipe(
        v.string(),
        v.description('The default date in ISO format. Ignored if `useCurrent` is true.'),
      ),
    ),
    type: v.string(),
    useCurrent: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether to use the current date.'),
    ),
  }),
  v.description('The default value for a Date custom field.'),
)

export type CustomFieldContextDefaultValueDate = v.InferOutput<
  typeof CustomFieldContextDefaultValueDateSchema
>

export const CustomFieldContextDefaultValueDateTimeSchema = v.pipe(
  v.object({
    dateTime: v.optional(
      v.pipe(
        v.string(),
        v.description('The default date-time in ISO format. Ignored if `useCurrent` is true.'),
      ),
    ),
    type: v.string(),
    useCurrent: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether to use the current date.'),
    ),
  }),
  v.description('The default value for a date time custom field.'),
)

export type CustomFieldContextDefaultValueDateTime = v.InferOutput<
  typeof CustomFieldContextDefaultValueDateTimeSchema
>

export const CustomFieldContextDefaultValueURLSchema = v.pipe(
  v.object({
    contextId: v.pipe(v.string(), v.description('The ID of the context.')),
    type: v.string(),
    url: v.pipe(v.string(), v.description('The default URL.')),
  }),
  v.description('The default value for a URL custom field.'),
)

export type CustomFieldContextDefaultValueURL = v.InferOutput<
  typeof CustomFieldContextDefaultValueURLSchema
>

export const CustomFieldContextDefaultValueProjectSchema = v.pipe(
  v.object({
    contextId: v.pipe(v.string(), v.description('The ID of the context.')),
    projectId: v.pipe(v.string(), v.description('The ID of the default project.')),
    type: v.string(),
  }),
  v.description('The default value for a project custom field.'),
)

export type CustomFieldContextDefaultValueProject = v.InferOutput<
  typeof CustomFieldContextDefaultValueProjectSchema
>

export const CustomFieldContextDefaultValueFloatSchema = v.pipe(
  v.object({
    number: v.pipe(v.number(), v.description('The default floating-point number.')),
    type: v.string(),
  }),
  v.description('Default value for a float (number) custom field.'),
)

export type CustomFieldContextDefaultValueFloat = v.InferOutput<
  typeof CustomFieldContextDefaultValueFloatSchema
>

export const CustomFieldContextDefaultValueLabelsSchema = v.pipe(
  v.object({
    labels: v.pipe(
      v.array(v.pipe(v.string(), v.description('The default labels value.'))),
      v.description('The default labels value.'),
    ),
    type: v.string(),
  }),
  v.description('Default value for a labels custom field.'),
)

export type CustomFieldContextDefaultValueLabels = v.InferOutput<
  typeof CustomFieldContextDefaultValueLabelsSchema
>

export const CustomFieldContextDefaultValueTextFieldSchema = v.pipe(
  v.object({
    text: v.optional(
      v.pipe(v.string(), v.description('The default text. The maximum length is 254 characters.')),
    ),
    type: v.string(),
  }),
  v.description('The default text for a text custom field.'),
)

export type CustomFieldContextDefaultValueTextField = v.InferOutput<
  typeof CustomFieldContextDefaultValueTextFieldSchema
>

export const CustomFieldContextDefaultValueTextAreaSchema = v.pipe(
  v.object({
    text: v.optional(
      v.pipe(
        v.string(),
        v.description('The default text. The maximum length is 32767 characters.'),
      ),
    ),
    type: v.string(),
  }),
  v.description('The default text for a text area custom field.'),
)

export type CustomFieldContextDefaultValueTextArea = v.InferOutput<
  typeof CustomFieldContextDefaultValueTextAreaSchema
>

export const CustomFieldContextDefaultValueReadOnlySchema = v.pipe(
  v.object({
    text: v.optional(
      v.pipe(v.string(), v.description('The default text. The maximum length is 255 characters.')),
    ),
    type: v.string(),
  }),
  v.description('The default text for a read only custom field.'),
)

export type CustomFieldContextDefaultValueReadOnly = v.InferOutput<
  typeof CustomFieldContextDefaultValueReadOnlySchema
>

export const CustomFieldContextDefaultValueSingleVersionPickerSchema = v.pipe(
  v.object({
    type: v.string(),
    versionId: v.pipe(v.string(), v.description('The ID of the default version.')),
    versionOrder: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The order the pickable versions are displayed in. If not provided, the released-first order is used. Available version orders are `"releasedFirst"` and `"unreleasedFirst"`.',
        ),
      ),
    ),
  }),
  v.description('The default value for a version picker custom field.'),
)

export type CustomFieldContextDefaultValueSingleVersionPicker = v.InferOutput<
  typeof CustomFieldContextDefaultValueSingleVersionPickerSchema
>

export const CustomFieldContextDefaultValueMultipleVersionPickerSchema = v.pipe(
  v.object({
    type: v.string(),
    versionIds: v.pipe(
      v.pipe(
        v.array(v.pipe(v.string(), v.description('The IDs of the default versions.'))),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('The IDs of the default versions.'),
    ),
    versionOrder: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The order the pickable versions are displayed in. If not provided, the released-first order is used. Available version orders are `"releasedFirst"` and `"unreleasedFirst"`.',
        ),
      ),
    ),
  }),
  v.description('The default value for a multiple version picker custom field.'),
)

export type CustomFieldContextDefaultValueMultipleVersionPicker = v.InferOutput<
  typeof CustomFieldContextDefaultValueMultipleVersionPickerSchema
>

export const CustomFieldContextDefaultValueForgeStringFieldSchema = v.pipe(
  v.object({
    contextId: v.pipe(v.string(), v.description('The ID of the context.')),
    text: v.optional(
      v.pipe(v.string(), v.description('The default text. The maximum length is 254 characters.')),
    ),
    type: v.string(),
  }),
  v.description('The default text for a Forge string custom field.'),
)

export type CustomFieldContextDefaultValueForgeStringField = v.InferOutput<
  typeof CustomFieldContextDefaultValueForgeStringFieldSchema
>

export const CustomFieldContextDefaultValueForgeMultiStringFieldSchema = v.pipe(
  v.object({
    type: v.string(),
    values: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description(
              'List of string values. The maximum length for a value is 254 characters.',
            ),
          ),
        ),
        v.description('List of string values. The maximum length for a value is 254 characters.'),
      ),
    ),
  }),
  v.description('The default text for a Forge collection of strings custom field.'),
)

export type CustomFieldContextDefaultValueForgeMultiStringField = v.InferOutput<
  typeof CustomFieldContextDefaultValueForgeMultiStringFieldSchema
>

export const CustomFieldContextDefaultValueForgeObjectFieldSchema = v.pipe(
  v.object({
    object: v.optional(v.pipe(v.object({}), v.description('The default JSON object.'))),
    type: v.string(),
  }),
  v.description('The default value for a Forge object custom field.'),
)

export type CustomFieldContextDefaultValueForgeObjectField = v.InferOutput<
  typeof CustomFieldContextDefaultValueForgeObjectFieldSchema
>

export const CustomFieldContextDefaultValueForgeDateTimeFieldSchema = v.pipe(
  v.object({
    contextId: v.pipe(v.string(), v.description('The ID of the context.')),
    dateTime: v.optional(
      v.pipe(
        v.string(),
        v.description('The default date-time in ISO format. Ignored if `useCurrent` is true.'),
      ),
    ),
    type: v.string(),
    useCurrent: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether to use the current date.'),
    ),
  }),
  v.description('The default value for a Forge date time custom field.'),
)

export type CustomFieldContextDefaultValueForgeDateTimeField = v.InferOutput<
  typeof CustomFieldContextDefaultValueForgeDateTimeFieldSchema
>

export const CustomFieldContextDefaultValueForgeGroupFieldSchema = v.pipe(
  v.object({
    contextId: v.pipe(v.string(), v.description('The ID of the context.')),
    groupId: v.pipe(v.string(), v.description('The ID of the the default group.')),
    type: v.string(),
  }),
  v.description('The default value for a Forge group custom field.'),
)

export type CustomFieldContextDefaultValueForgeGroupField = v.InferOutput<
  typeof CustomFieldContextDefaultValueForgeGroupFieldSchema
>

export const CustomFieldContextDefaultValueForgeMultiGroupFieldSchema = v.pipe(
  v.object({
    contextId: v.pipe(v.string(), v.description('The ID of the context.')),
    groupIds: v.pipe(
      v.pipe(
        v.array(v.pipe(v.string(), v.description('The IDs of the default groups.'))),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('The IDs of the default groups.'),
    ),
    type: v.string(),
  }),
  v.description('The default value for a Forge collection of groups custom field.'),
)

export type CustomFieldContextDefaultValueForgeMultiGroupField = v.InferOutput<
  typeof CustomFieldContextDefaultValueForgeMultiGroupFieldSchema
>

export const CustomFieldContextDefaultValueForgeNumberFieldSchema = v.pipe(
  v.object({
    contextId: v.pipe(v.string(), v.description('The ID of the context.')),
    number: v.pipe(v.number(), v.description('The default floating-point number.')),
    type: v.string(),
  }),
  v.description('Default value for a Forge number custom field.'),
)

export type CustomFieldContextDefaultValueForgeNumberField = v.InferOutput<
  typeof CustomFieldContextDefaultValueForgeNumberFieldSchema
>

export const CustomFieldContextDefaultValueForgeUserFieldSchema = v.pipe(
  v.object({
    accountId: v.pipe(v.string(), v.description('The ID of the default user.')),
    contextId: v.pipe(v.string(), v.description('The ID of the context.')),
    type: v.string(),
    userFilter: UserFilterSchema,
  }),
  v.description('Defaults for a Forge user custom field.'),
)

export type CustomFieldContextDefaultValueForgeUserField = v.InferOutput<
  typeof CustomFieldContextDefaultValueForgeUserFieldSchema
>

export const CustomFieldContextDefaultValueForgeMultiUserFieldSchema = v.pipe(
  v.object({
    accountIds: v.pipe(
      v.array(v.pipe(v.string(), v.description('The IDs of the default users.'))),
      v.description('The IDs of the default users.'),
    ),
    contextId: v.pipe(v.string(), v.description('The ID of the context.')),
    type: v.string(),
  }),
  v.description('Defaults for a Forge collection of users custom field.'),
)

export type CustomFieldContextDefaultValueForgeMultiUserField = v.InferOutput<
  typeof CustomFieldContextDefaultValueForgeMultiUserFieldSchema
>

export const CustomFieldContextDefaultValueSchema = v.union([
  v.intersect([
    CustomFieldContextDefaultValueCascadingOptionSchema,
    v.object({ type: v.literal('option.cascading') }),
  ]),
  v.intersect([
    CustomFieldContextDefaultValueMultipleOptionSchema,
    v.object({ type: v.literal('option.multiple') }),
  ]),
  v.intersect([
    CustomFieldContextDefaultValueSingleOptionSchema,
    v.object({ type: v.literal('option.single') }),
  ]),
  v.intersect([
    CustomFieldContextSingleUserPickerDefaultsSchema,
    v.object({ type: v.literal('single.user.select') }),
  ]),
  v.intersect([
    CustomFieldContextDefaultValueMultiUserPickerSchema,
    v.object({ type: v.literal('multi.user.select') }),
  ]),
  v.intersect([
    CustomFieldContextDefaultValueSingleGroupPickerSchema,
    v.object({ type: v.literal('grouppicker.single') }),
  ]),
  v.intersect([
    CustomFieldContextDefaultValueMultipleGroupPickerSchema,
    v.object({ type: v.literal('grouppicker.multiple') }),
  ]),
  v.intersect([
    CustomFieldContextDefaultValueDateSchema,
    v.object({ type: v.literal('datepicker') }),
  ]),
  v.intersect([
    CustomFieldContextDefaultValueDateTimeSchema,
    v.object({ type: v.literal('datetimepicker') }),
  ]),
  v.intersect([CustomFieldContextDefaultValueURLSchema, v.object({ type: v.literal('url') })]),
  v.intersect([
    CustomFieldContextDefaultValueProjectSchema,
    v.object({ type: v.literal('project') }),
  ]),
  v.intersect([CustomFieldContextDefaultValueFloatSchema, v.object({ type: v.literal('float') })]),
  v.intersect([
    CustomFieldContextDefaultValueLabelsSchema,
    v.object({ type: v.literal('labels') }),
  ]),
  v.intersect([
    CustomFieldContextDefaultValueTextFieldSchema,
    v.object({ type: v.literal('textfield') }),
  ]),
  v.intersect([
    CustomFieldContextDefaultValueTextAreaSchema,
    v.object({ type: v.literal('textarea') }),
  ]),
  v.intersect([
    CustomFieldContextDefaultValueReadOnlySchema,
    v.object({ type: v.literal('readonly') }),
  ]),
  v.intersect([
    CustomFieldContextDefaultValueSingleVersionPickerSchema,
    v.object({ type: v.literal('version.single') }),
  ]),
  v.intersect([
    CustomFieldContextDefaultValueMultipleVersionPickerSchema,
    v.object({ type: v.literal('version.multiple') }),
  ]),
  v.intersect([
    CustomFieldContextDefaultValueForgeStringFieldSchema,
    v.object({ type: v.literal('forge.string') }),
  ]),
  v.intersect([
    CustomFieldContextDefaultValueForgeMultiStringFieldSchema,
    v.object({ type: v.literal('forge.string.list') }),
  ]),
  v.intersect([
    CustomFieldContextDefaultValueForgeObjectFieldSchema,
    v.object({ type: v.literal('forge.object') }),
  ]),
  v.intersect([
    CustomFieldContextDefaultValueForgeDateTimeFieldSchema,
    v.object({ type: v.literal('forge.datetime') }),
  ]),
  v.intersect([
    CustomFieldContextDefaultValueForgeGroupFieldSchema,
    v.object({ type: v.literal('forge.group') }),
  ]),
  v.intersect([
    CustomFieldContextDefaultValueForgeMultiGroupFieldSchema,
    v.object({ type: v.literal('forge.group.list') }),
  ]),
  v.intersect([
    CustomFieldContextDefaultValueForgeNumberFieldSchema,
    v.object({ type: v.literal('forge.number') }),
  ]),
  v.intersect([
    CustomFieldContextDefaultValueForgeUserFieldSchema,
    v.object({ type: v.literal('forge.user') }),
  ]),
  v.intersect([
    CustomFieldContextDefaultValueForgeMultiUserFieldSchema,
    v.object({ type: v.literal('forge.user.list') }),
  ]),
])

export type CustomFieldContextDefaultValue = v.InferOutput<
  typeof CustomFieldContextDefaultValueSchema
>

export const CustomFieldContextDefaultValueUpdateSchema = v.pipe(
  v.partial(v.strictObject({ defaultValues: v.array(CustomFieldContextDefaultValueSchema) })),
  v.description('Default values to update.'),
)

export type CustomFieldContextDefaultValueUpdate = v.InferOutput<
  typeof CustomFieldContextDefaultValueUpdateSchema
>

export const CustomFieldContextOptionSchema = v.pipe(
  v.strictObject({
    disabled: v.pipe(v.boolean(), v.description('Whether the option is disabled.')),
    id: v.pipe(v.string(), v.description('The ID of the custom field option.')),
    optionId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'For cascading options, the ID of the custom field option containing the cascading option.',
        ),
      ),
    ),
    value: v.pipe(v.string(), v.description('The value of the custom field option.')),
  }),
  v.description('Details of the custom field options for a context.'),
)

export type CustomFieldContextOption = v.InferOutput<typeof CustomFieldContextOptionSchema>

export const CustomFieldContextProjectMappingSchema = v.pipe(
  v.strictObject({
    contextId: v.pipe(
      v.string(),
      v.description('The ID of the context.'),
      v.metadata({ readOnly: true }),
    ),
    isGlobalContext: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether context is global.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    projectId: v.optional(
      v.pipe(v.string(), v.description('The ID of the project.'), v.metadata({ readOnly: true })),
    ),
  }),
  v.description('Details of a context to project association.'),
)

export type CustomFieldContextProjectMapping = v.InferOutput<
  typeof CustomFieldContextProjectMappingSchema
>

export const CustomFieldContextUpdateDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.pipe(
        v.string(),
        v.description(
          'The description of the custom field context. The maximum length is 255 characters.',
        ),
        v.metadata({ writeOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the custom field context. The name must be unique. The maximum length is 255 characters.',
        ),
        v.metadata({ writeOnly: true }),
      ),
    }),
  ),
  v.description('Details of a custom field context.'),
)

export type CustomFieldContextUpdateDetails = v.InferOutput<
  typeof CustomFieldContextUpdateDetailsSchema
>

export const CustomFieldCreatedContextOptionsListSchema = v.pipe(
  v.partial(
    v.strictObject({
      options: v.pipe(
        v.array(CustomFieldContextOptionSchema),
        v.description('The created custom field options.'),
      ),
    }),
  ),
  v.description('A list of custom field options for a context.'),
)

export type CustomFieldCreatedContextOptionsList = v.InferOutput<
  typeof CustomFieldCreatedContextOptionsListSchema
>

export const CustomFieldDefinitionJsonBeanSchema = v.strictObject({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('The description of the custom field, which is displayed in Jira.'),
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description(
      'The name of the custom field, which is displayed in Jira. This is not the unique identifier.',
    ),
  ),
  searcherKey: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description(
        "The searcher defines the way the field is searched in Jira. For example, *com.atlassian.jira.plugin.system.customfieldtypes:grouppickersearcher*.  \nThe search UI (basic search and JQL search) will display different operations and values for the field, based on the field searcher. You must specify a searcher that is valid for the field type, as listed below (abbreviated values shown):\n\n *  `cascadingselect`: `cascadingselectsearcher`\n *  `datepicker`: `daterange`\n *  `datetime`: `datetimerange`\n *  `float`: `exactnumber` or `numberrange`\n *  `grouppicker`: `grouppickersearcher`\n *  `importid`: `exactnumber` or `numberrange`\n *  `labels`: `labelsearcher`\n *  `multicheckboxes`: `multiselectsearcher`\n *  `multigrouppicker`: `multiselectsearcher`\n *  `multiselect`: `multiselectsearcher`\n *  `multiuserpicker`: `userpickergroupsearcher`\n *  `multiversion`: `versionsearcher`\n *  `project`: `projectsearcher`\n *  `radiobuttons`: `multiselectsearcher`\n *  `readonlyfield`: `textsearcher`\n *  `select`: `multiselectsearcher`\n *  `textarea`: `textsearcher`\n *  `textfield`: `textsearcher`\n *  `url`: `exacttextsearcher`\n *  `userpicker`: `userpickergroupsearcher`\n *  `version`: `versionsearcher`\n\nIf no searcher is provided, the field isn't searchable. However, [Forge custom fields](https://developer.atlassian.com/platform/forge/manifest-reference/modules/#jira-custom-field-type--beta-) have a searcher set automatically, so are always searchable.",
      ),
    ),
  ),
  type: v.pipe(
    v.string(),
    v.description(
      'The type of the custom field. These built-in custom field types are available:\n\n *  `cascadingselect`: Enables values to be selected from two levels of select lists (value: `com.atlassian.jira.plugin.system.customfieldtypes:cascadingselect`)\n *  `datepicker`: Stores a date using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:datepicker`)\n *  `datetime`: Stores a date with a time component (value: `com.atlassian.jira.plugin.system.customfieldtypes:datetime`)\n *  `float`: Stores and validates a numeric (floating point) input (value: `com.atlassian.jira.plugin.system.customfieldtypes:float`)\n *  `grouppicker`: Stores a user group using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:grouppicker`)\n *  `importid`: A read-only field that stores the ID the issue had in the system it was imported from (value: `com.atlassian.jira.plugin.system.customfieldtypes:importid`)\n *  `labels`: Stores labels (value: `com.atlassian.jira.plugin.system.customfieldtypes:labels`)\n *  `multicheckboxes`: Stores multiple values using checkboxes (value: ``)\n *  `multigrouppicker`: Stores multiple user groups using a picker control (value: ``)\n *  `multiselect`: Stores multiple values using a select list (value: `com.atlassian.jira.plugin.system.customfieldtypes:multicheckboxes`)\n *  `multiuserpicker`: Stores multiple users using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:multigrouppicker`)\n *  `multiversion`: Stores multiple versions from the versions available in a project using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:multiversion`)\n *  `project`: Stores a project from a list of projects that the user is permitted to view (value: `com.atlassian.jira.plugin.system.customfieldtypes:project`)\n *  `radiobuttons`: Stores a value using radio buttons (value: `com.atlassian.jira.plugin.system.customfieldtypes:radiobuttons`)\n *  `readonlyfield`: Stores a read-only text value, which can only be populated via the API (value: `com.atlassian.jira.plugin.system.customfieldtypes:readonlyfield`)\n *  `select`: Stores a value from a configurable list of options (value: `com.atlassian.jira.plugin.system.customfieldtypes:select`)\n *  `textarea`: Stores a long text string using a multiline text area (value: `com.atlassian.jira.plugin.system.customfieldtypes:textarea`)\n *  `textfield`: Stores a text string using a single-line text box (value: `com.atlassian.jira.plugin.system.customfieldtypes:textfield`)\n *  `url`: Stores a URL (value: `com.atlassian.jira.plugin.system.customfieldtypes:url`)\n *  `userpicker`: Stores a user using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:userpicker`)\n *  `version`: Stores a version using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:version`)\n\nTo create a field based on a [Forge custom field type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/#jira-custom-field-type--beta-), use the ID of the Forge custom field type as the value. For example, `ari:cloud:ecosystem::extension/e62f20a2-4b61-4dbe-bfb9-9a88b5e3ac84/548c5df1-24aa-4f7c-bbbb-3038d947cb05/static/my-cf-type-key`.',
    ),
  ),
})

export type CustomFieldDefinitionJsonBean = v.InferOutput<
  typeof CustomFieldDefinitionJsonBeanSchema
>

export const CustomFieldOptionSchema = v.pipe(
  v.partial(
    v.strictObject({
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of these custom field option details.'),
        v.metadata({ readOnly: true }),
      ),
      value: v.pipe(
        v.string(),
        v.description('The value of the custom field option.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details of a custom option for a field.'),
)

export type CustomFieldOption = v.InferOutput<typeof CustomFieldOptionSchema>

export const CustomFieldReplacementSchema = v.pipe(
  v.partial(
    v.strictObject({
      customFieldId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the custom field in which to replace the version number.'),
      ),
      moveTo: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The version number to use as a replacement for the deleted version.'),
      ),
    }),
  ),
  v.description('Details about the replacement for a deleted version.'),
)

export type CustomFieldReplacement = v.InferOutput<typeof CustomFieldReplacementSchema>

export const CustomFieldUpdatedContextOptionsListSchema = v.pipe(
  v.partial(
    v.strictObject({
      options: v.pipe(
        v.array(CustomFieldOptionUpdateSchema),
        v.description('The updated custom field options.'),
      ),
    }),
  ),
  v.description('A list of custom field options for a context.'),
)

export type CustomFieldUpdatedContextOptionsList = v.InferOutput<
  typeof CustomFieldUpdatedContextOptionsListSchema
>

export const CustomFieldValueUpdateSchema = v.pipe(
  v.strictObject({
    issueIds: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ writeOnly: true }),
        ),
      ),
      v.description('The list of issue IDs.'),
      v.metadata({ writeOnly: true }),
    ),
    value: v.pipe(
      v.any(),
      v.description(
        'The value for the custom field. The value must be compatible with the [custom field type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/#data-types) as follows:\n\n *  `string` the value must be a string.\n *  `number` the value must be a number.\n *  `datetime` the value must be a string that represents a date in the ISO format or the simplified extended ISO format. For example, `"2023-01-18T12:00:00-03:00"` or `"2023-01-18T12:00:00.000Z"`. However, the milliseconds part is ignored.\n *  `user` the value must be an object that contains the `accountId` field.\n *  `group` the value must be an object that contains the group `name` or `groupId` field. Because group names can change, we recommend using `groupId`.\n\nA list of appropriate values must be provided if the field is of the `list` [collection type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/#collection-types).',
      ),
    ),
  }),
  v.description('A list of issue IDs and the value to update a custom field to.'),
  v.metadata({ writeOnly: true }),
)

export type CustomFieldValueUpdate = v.InferOutput<typeof CustomFieldValueUpdateSchema>

export const CustomFieldValueUpdateDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      updates: v.pipe(
        v.array(CustomFieldValueUpdateSchema),
        v.description('The list of custom field update details.'),
      ),
    }),
  ),
  v.description('Details of updates for a custom field.'),
  v.metadata({ writeOnly: true }),
)

export type CustomFieldValueUpdateDetails = v.InferOutput<
  typeof CustomFieldValueUpdateDetailsSchema
>

export const ProjectComponentSchema = v.pipe(
  v.partial(
    v.strictObject({
      assignee: v.pipe(
        UserSchema,
        v.description(
          'The details of the user associated with `assigneeType`, if any. See `realAssignee` for details of the user assigned to issues created with this component.',
        ),
        v.metadata({ readOnly: true }),
      ),
      assigneeType: v.pipe(
        v.picklist(['PROJECT_DEFAULT', 'COMPONENT_LEAD', 'PROJECT_LEAD', 'UNASSIGNED']),
        v.description(
          'The nominal user type used to determine the assignee for issues created with this component. See `realAssigneeType` for details on how the type of the user, and hence the user, assigned to issues is determined. Can take the following values:\n\n *  `PROJECT_LEAD` the assignee to any issues created with this component is nominally the lead for the project the component is in.\n *  `COMPONENT_LEAD` the assignee to any issues created with this component is nominally the lead for the component.\n *  `UNASSIGNED` an assignee is not set for issues created with this component.\n *  `PROJECT_DEFAULT` the assignee to any issues created with this component is nominally the default assignee for the project that the component is in.\n\nDefault value: `PROJECT_DEFAULT`.  \nOptional when creating or updating a component.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The description for the component. Optional when creating or updating a component.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the component.'),
        v.metadata({ readOnly: true }),
      ),
      isAssigneeTypeValid: v.pipe(
        v.boolean(),
        v.description(
          'Whether a user is associated with `assigneeType`. For example, if the `assigneeType` is set to `COMPONENT_LEAD` but the component lead is not set, then `false` is returned.',
        ),
        v.metadata({ readOnly: true }),
      ),
      lead: v.pipe(
        UserSchema,
        v.description("The user details for the component's lead user."),
        v.metadata({ readOnly: true }),
      ),
      leadAccountId: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description(
          "The accountId of the component's lead user. The accountId uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.",
        ),
        v.metadata({ writeOnly: true }),
      ),
      leadUserName: v.pipe(
        v.string(),
        v.description(
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The unique name for the component in the project. Required when creating a component. Optional when updating a component. The maximum length is 255 characters.',
        ),
      ),
      project: v.pipe(
        v.string(),
        v.description(
          "The key of the project the component is assigned to. Required when creating a component. Can't be updated.",
        ),
      ),
      projectId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the project the component is assigned to.'),
        v.metadata({ readOnly: true }),
      ),
      realAssignee: v.pipe(
        UserSchema,
        v.description(
          'The user assigned to issues created with this component, when `assigneeType` does not identify a valid assignee.',
        ),
        v.metadata({ readOnly: true }),
      ),
      realAssigneeType: v.pipe(
        v.picklist(['PROJECT_DEFAULT', 'COMPONENT_LEAD', 'PROJECT_LEAD', 'UNASSIGNED']),
        v.description(
          'The type of the assignee that is assigned to issues created with this component, when an assignee cannot be set from the `assigneeType`. For example, `assigneeType` is set to `COMPONENT_LEAD` but no component lead is set. This property is set to one of the following values:\n\n *  `PROJECT_LEAD` when `assigneeType` is `PROJECT_LEAD` and the project lead has permission to be assigned issues in the project that the component is in.\n *  `COMPONENT_LEAD` when `assignee`Type is `COMPONENT_LEAD` and the component lead has permission to be assigned issues in the project that the component is in.\n *  `UNASSIGNED` when `assigneeType` is `UNASSIGNED` and Jira is configured to allow unassigned issues.\n *  `PROJECT_DEFAULT` when none of the preceding cases are true.',
        ),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the component.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details about a project component.'),
)

export type ProjectComponent = v.InferOutput<typeof ProjectComponentSchema>

export const ProjectInsightSchema = v.pipe(
  v.partial(
    v.strictObject({
      lastIssueUpdateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The last issue update time.'),
        v.metadata({ readOnly: true }),
      ),
      totalIssueCount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Total issue count.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Additional details about a project.'),
)

export type ProjectInsight = v.InferOutput<typeof ProjectInsightSchema>

export const SimplifiedHierarchyLevelSchema = v.partial(
  v.strictObject({
    aboveLevelId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The ID of the level above this one in the hierarchy. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
      ),
    ),
    belowLevelId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The ID of the level below this one in the hierarchy. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
      ),
    ),
    externalUuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The external UUID of the hierarchy level. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
      ),
    ),
    hierarchyLevelNumber: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The ID of the hierarchy level. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
      ),
    ),
    issueTypeIds: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('The issue types available in this hierarchy level.'),
    ),
    level: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The level of this item in the hierarchy.'),
    ),
    name: v.pipe(v.string(), v.description('The name of this hierarchy level.')),
    projectConfigurationId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The ID of the project configuration. This property is deprecated, see [Change oticen: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
      ),
    ),
  }),
)

export type SimplifiedHierarchyLevel = v.InferOutput<typeof SimplifiedHierarchyLevelSchema>

export const HierarchySchema = v.pipe(
  v.partial(
    v.strictObject({
      baseLevelId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The ID of the base level. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
        ),
      ),
      levels: v.pipe(
        v.array(SimplifiedHierarchyLevelSchema),
        v.description('Details about the hierarchy level.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The project issue type hierarchy.'),
)

export type Hierarchy = v.InferOutput<typeof HierarchySchema>

export const ProjectLandingPageInfoSchema = v.partial(
  v.strictObject({
    attributes: v.record(v.string(), v.string()),
    boardId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    boardName: v.string(),
    projectKey: v.string(),
    projectType: v.string(),
    queueCategory: v.string(),
    queueId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    queueName: v.string(),
    simpleBoard: v.boolean(),
    simplified: v.boolean(),
    url: v.string(),
  }),
)

export type ProjectLandingPageInfo = v.InferOutput<typeof ProjectLandingPageInfoSchema>

export const ProjectPermissionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      canEdit: v.pipe(
        v.boolean(),
        v.description('Whether the logged user can edit the project.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Permissions which a user has on a project.'),
)

export type ProjectPermissions = v.InferOutput<typeof ProjectPermissionsSchema>

export const ProjectCategorySchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.pipe(v.string(), v.description('The description of the project category.')),
      id: v.pipe(
        v.string(),
        v.description('The ID of the project category.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the project category. Required on create, optional on update.'),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the project category.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A project category.'),
)

export type ProjectCategory = v.InferOutput<typeof ProjectCategorySchema>

export const VersionIssuesStatusSchema = v.pipe(
  v.partial(
    v.looseObject({
      done: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Count of issues with status *done*.'),
        v.metadata({ readOnly: true }),
      ),
      inProgress: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Count of issues with status *in progress*.'),
        v.metadata({ readOnly: true }),
      ),
      toDo: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Count of issues with status *to do*.'),
        v.metadata({ readOnly: true }),
      ),
      unmapped: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Count of issues with a status other than *to do*, *in progress*, and *done*.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Counts of the number of issues in various statuses.'),
)

export type VersionIssuesStatus = v.InferOutput<typeof VersionIssuesStatusSchema>

export const SimpleLinkSchema = v.pipe(
  v.partial(
    v.strictObject({
      href: v.string(),
      iconClass: v.string(),
      id: v.string(),
      label: v.string(),
      styleClass: v.string(),
      title: v.string(),
      weight: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.description('Details about the operations available in this version.'),
)

export type SimpleLink = v.InferOutput<typeof SimpleLinkSchema>

export const VersionSchema = v.pipe(
  v.partial(
    v.strictObject({
      archived: v.pipe(
        v.boolean(),
        v.description(
          'Indicates that the version is archived. Optional when creating or updating a version.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The description of the version. Optional when creating or updating a version.',
        ),
      ),
      expand: v.pipe(
        v.string(),
        v.description(
          'Use [expand](em>#expansion) to include additional information about version in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `operations` Returns the list of operations available for this version.\n *  `issuesstatus` Returns the count of issues in this version for each of the status categories *to do*, *in progress*, *done*, and *unmapped*. The *unmapped* property contains a count of issues with a status other than *to do*, *in progress*, and *done*.\n\nOptional for create and update.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the version.'),
        v.metadata({ readOnly: true }),
      ),
      issuesStatusForFixVersion: v.pipe(
        VersionIssuesStatusSchema,
        v.description(
          'If the expand option `issuesstatus` is used, returns the count of issues in this version for each of the status categories *to do*, *in progress*, *done*, and *unmapped*. The *unmapped* property contains a count of issues with a status other than *to do*, *in progress*, and *done*.',
        ),
        v.metadata({ readOnly: true }),
      ),
      moveUnfixedIssuesTo: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'The URL of the self link to the version to which all unfixed issues are moved when a version is released. Not applicable when creating a version. Optional when updating a version.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The unique name of the version. Required when creating a version. Optional when updating a version. The maximum length is 255 characters.',
        ),
      ),
      operations: v.pipe(
        v.array(SimpleLinkSchema),
        v.description(
          'If the expand option `operations` is used, returns the list of operations available for this version.',
        ),
        v.metadata({ readOnly: true }),
      ),
      overdue: v.pipe(
        v.boolean(),
        v.description('Indicates that the version is overdue.'),
        v.metadata({ readOnly: true }),
      ),
      project: v.pipe(v.string(), v.description('Deprecated. Use `projectId`.')),
      projectId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The ID of the project to which this version is attached. Required when creating a version. Not applicable when updating a version.',
        ),
      ),
      releaseDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The release date of the version. Expressed in ISO 8601 format (yyyy-mm-dd). Optional when creating or updating a version.',
        ),
      ),
      released: v.pipe(
        v.boolean(),
        v.description(
          'Indicates that the version is released. If the version is released a request to release again is ignored. Not applicable when creating a version. Optional when updating a version.',
        ),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the version.'),
        v.metadata({ readOnly: true }),
      ),
      startDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The start date of the version. Expressed in ISO 8601 format (yyyy-mm-dd). Optional when creating or updating a version.',
        ),
      ),
      userReleaseDate: v.pipe(
        v.string(),
        v.description(
          "The date on which work on this version is expected to finish, expressed in the instance's *Day/Month/Year Format* date format.",
        ),
        v.metadata({ readOnly: true }),
      ),
      userStartDate: v.pipe(
        v.string(),
        v.description(
          "The date on which work on this version is expected to start, expressed in the instance's *Day/Month/Year Format* date format.",
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details about a project version.'),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const ProjectSchema = v.pipe(
  v.partial(
    v.strictObject({
      archived: v.pipe(
        v.boolean(),
        v.description('Whether the project is archived.'),
        v.metadata({ readOnly: true }),
      ),
      archivedBy: v.pipe(
        UserSchema,
        v.description('The user who archived the project.'),
        v.metadata({ readOnly: true }),
      ),
      archivedDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date when the project was archived.'),
        v.metadata({ readOnly: true }),
      ),
      assigneeType: v.pipe(
        v.picklist(['PROJECT_LEAD', 'UNASSIGNED']),
        v.description('The default assignee when creating issues for this project.'),
        v.metadata({ readOnly: true }),
      ),
      avatarUrls: v.pipe(
        AvatarUrlsBeanSchema,
        v.description("The URLs of the project's avatars."),
        v.metadata({ readOnly: true }),
      ),
      components: v.pipe(
        v.array(ProjectComponentSchema),
        v.description('List of the components contained in the project.'),
        v.metadata({ readOnly: true }),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('Whether the project is marked as deleted.'),
        v.metadata({ readOnly: true }),
      ),
      deletedBy: v.pipe(
        UserSchema,
        v.description('The user who marked the project as deleted.'),
        v.metadata({ readOnly: true }),
      ),
      deletedDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date when the project was marked as deleted.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description('A brief description of the project.'),
        v.metadata({ readOnly: true }),
      ),
      email: v.pipe(v.string(), v.description('An email address associated with the project.')),
      expand: v.pipe(
        v.string(),
        v.description('Expand options that include additional project details in the response.'),
        v.metadata({ readOnly: true }),
      ),
      favourite: v.pipe(
        v.boolean(),
        v.description('Whether the project is selected as a favorite.'),
      ),
      id: v.pipe(v.string(), v.description('The ID of the project.')),
      insight: v.pipe(
        ProjectInsightSchema,
        v.description('Insights about the project.'),
        v.metadata({ readOnly: true }),
      ),
      isPrivate: v.pipe(
        v.boolean(),
        v.description('Whether the project is private.'),
        v.metadata({ readOnly: true }),
      ),
      issueTypeHierarchy: v.pipe(
        HierarchySchema,
        v.description('The issue type hierarchy for the project.'),
        v.metadata({ readOnly: true }),
      ),
      issueTypes: v.pipe(
        v.array(IssueTypeDetailsSchema),
        v.description('List of the issue types available in the project.'),
        v.metadata({ readOnly: true }),
      ),
      key: v.pipe(
        v.string(),
        v.description('The key of the project.'),
        v.metadata({ readOnly: true }),
      ),
      landingPageInfo: v.pipe(
        ProjectLandingPageInfoSchema,
        v.description('The project landing page info.'),
        v.metadata({ readOnly: true }),
      ),
      lead: v.pipe(
        UserSchema,
        v.description('The username of the project lead.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the project.'),
        v.metadata({ readOnly: true }),
      ),
      permissions: v.pipe(
        ProjectPermissionsSchema,
        v.description('User permissions on the project'),
        v.metadata({ readOnly: true }),
      ),
      projectCategory: v.pipe(
        ProjectCategorySchema,
        v.description('The category the project belongs to.'),
        v.metadata({ readOnly: true }),
      ),
      projectTypeKey: v.pipe(
        v.picklist(['software', 'service_desk', 'business']),
        v.description(
          'The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes) of the project.',
        ),
        v.metadata({ readOnly: true }),
      ),
      properties: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.metadata({ readOnly: true }))),
        v.description('Map of project properties'),
        v.metadata({ readOnly: true }),
      ),
      retentionTillDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date when the project is deleted permanently.'),
        v.metadata({ readOnly: true }),
      ),
      roles: v.pipe(
        v.record(v.string(), v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        v.description(
          'The name and self URL for each role defined in the project. For more information, see [Create project role](#api-rest-api-3-role-post).',
        ),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the project details.'),
        v.metadata({ readOnly: true }),
      ),
      simplified: v.pipe(
        v.boolean(),
        v.description('Whether the project is simplified.'),
        v.metadata({ readOnly: true }),
      ),
      style: v.pipe(
        v.picklist(['classic', 'next-gen']),
        v.description('The type of the project.'),
        v.metadata({ readOnly: true }),
      ),
      url: v.pipe(
        v.string(),
        v.description('A link to information about this project, such as project documentation.'),
        v.metadata({ readOnly: true }),
      ),
      uuid: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique ID for next-gen projects.'),
        v.metadata({ readOnly: true }),
      ),
      versions: v.pipe(
        v.array(VersionSchema),
        v.description(
          'The versions defined in the project. For more information, see [Create version](#api-rest-api-3-version-post).',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details about a project.'),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const ProjectRoleGroupSchema = v.pipe(
  v.partial(
    v.strictObject({
      displayName: v.pipe(v.string(), v.description('The display name of the group.')),
      groupId: v.pipe(v.string(), v.description('The ID of the group.')),
      name: v.pipe(
        v.string(),
        v.description(
          "The name of the group. As a group's name can change, use of `groupId` is recommended to identify the group.",
        ),
      ),
    }),
  ),
  v.description('Details of the group associated with the role.'),
)

export type ProjectRoleGroup = v.InferOutput<typeof ProjectRoleGroupSchema>

export const ProjectRoleUserSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountId: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description(
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*. Returns *unknown* if the record is deleted and corrupted, for example, as the result of a server import.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details of the user associated with the role.'),
)

export type ProjectRoleUser = v.InferOutput<typeof ProjectRoleUserSchema>

export const RoleActorSchema = v.pipe(
  v.partial(
    v.strictObject({
      actorGroup: v.pipe(ProjectRoleGroupSchema, v.metadata({ readOnly: true })),
      actorUser: v.pipe(ProjectRoleUserSchema, v.metadata({ readOnly: true })),
      avatarUrl: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The avatar of the role actor.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          "The display name of the role actor. For users, depending on the user’s privacy setting, this may return an alternative value for the user's name.",
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the role actor.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        ),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist(['atlassian-group-role-actor', 'atlassian-user-role-actor']),
        v.description('The type of role actor.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details about a user assigned to a project role.'),
)

export type RoleActor = v.InferOutput<typeof RoleActorSchema>

export const ProjectRoleSchema = v.pipe(
  v.partial(
    v.strictObject({
      actors: v.pipe(
        v.array(RoleActorSchema),
        v.description('The list of users who act in this role.'),
        v.metadata({ readOnly: true }),
      ),
      admin: v.pipe(
        v.boolean(),
        v.description('Whether this role is the admin role for the project.'),
        v.metadata({ readOnly: true }),
      ),
      currentUserRole: v.pipe(
        v.boolean(),
        v.description('Whether the calling user is part of this role.'),
      ),
      default: v.pipe(
        v.boolean(),
        v.description('Whether this role is the default role for the project'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of the project role.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the project role.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.string(), v.description('The name of the project role.')),
      roleConfigurable: v.pipe(
        v.boolean(),
        v.description('Whether the roles are configurable for this project.'),
        v.metadata({ readOnly: true }),
      ),
      scope: v.pipe(
        ScopeSchema,
        v.description(
          'The scope of the role. Indicated for roles associated with [next-gen projects](https://confluence.atlassian.com/x/loMyO).',
        ),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL the project role details.'),
        v.metadata({ readOnly: true }),
      ),
      translatedName: v.pipe(v.string(), v.description('The translated name of the project role.')),
    }),
  ),
  v.description('Details about the roles in a project.'),
)

export type ProjectRole = v.InferOutput<typeof ProjectRoleSchema>

export const UserBeanAvatarUrlsSchema = v.partial(
  v.strictObject({
    '16x16': v.pipe(
      v.pipe(v.string(), v.url()),
      v.description("The URL of the user's 16x16 pixel avatar."),
    ),
    '24x24': v.pipe(
      v.pipe(v.string(), v.url()),
      v.description("The URL of the user's 24x24 pixel avatar."),
    ),
    '32x32': v.pipe(
      v.pipe(v.string(), v.url()),
      v.description("The URL of the user's 32x32 pixel avatar."),
    ),
    '48x48': v.pipe(
      v.pipe(v.string(), v.url()),
      v.description("The URL of the user's 48x48 pixel avatar."),
    ),
  }),
)

export type UserBeanAvatarUrls = v.InferOutput<typeof UserBeanAvatarUrlsSchema>

export const UserBeanSchema = v.partial(
  v.strictObject({
    accountId: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(128)),
      v.description(
        'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
      ),
    ),
    active: v.pipe(v.boolean(), v.description('Whether the user is active.')),
    avatarUrls: v.pipe(UserBeanAvatarUrlsSchema, v.description('The avatars of the user.')),
    displayName: v.pipe(
      v.string(),
      v.description(
        'The display name of the user. Depending on the user’s privacy setting, this may return an alternative value.',
      ),
    ),
    key: v.pipe(
      v.string(),
      v.description(
        'This property is deprecated in favor of `accountId` because of privacy changes. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.  \nThe key of the user.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'This property is deprecated in favor of `accountId` because of privacy changes. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.  \nThe username of the user.',
      ),
    ),
    self: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL of the user.')),
  }),
)

export type UserBean = v.InferOutput<typeof UserBeanSchema>

export const SharePermissionSchema = v.pipe(
  v.strictObject({
    group: v.optional(
      v.pipe(
        GroupNameSchema,
        v.description(
          "The group that the filter is shared with. For a request, specify the `groupId` or `name` property for the group. As a group's name can change, use of `groupId` is recommended.",
        ),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The unique identifier of the share permission.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    project: v.optional(
      v.pipe(
        ProjectSchema,
        v.description(
          'The project that the filter is shared with. This is similar to the project object returned by [Get project](#api-rest-api-3-project-projectIdOrKey-get) but it contains a subset of the properties, which are: `self`, `id`, `key`, `assigneeType`, `name`, `roles`, `avatarUrls`, `projectType`, `simplified`.  \nFor a request, specify the `id` for the project.',
        ),
      ),
    ),
    role: v.optional(
      v.pipe(
        ProjectRoleSchema,
        v.description(
          'The project role that the filter is shared with.  \nFor a request, specify the `id` for the role. You must also specify the `project` object and `id` for the project that the role is in.',
        ),
      ),
    ),
    type: v.pipe(
      v.picklist([
        'user',
        'group',
        'project',
        'projectRole',
        'global',
        'loggedin',
        'authenticated',
        'project-unknown',
      ]),
      v.description(
        'The type of share permission:\n\n *  `user` Shared with a user.\n *  `group` Shared with a group. If set in a request, then specify `sharePermission.group` as well.\n *  `project` Shared with a project. If set in a request, then specify `sharePermission.project` as well.\n *  `projectRole` Share with a project role in a project. This value is not returned in responses. It is used in requests, where it needs to be specify with `projectId` and `projectRoleId`.\n *  `global` Shared globally. If set in a request, no other `sharePermission` properties need to be specified.\n *  `loggedin` Shared with all logged-in users. Note: This value is set in a request by specifying `authenticated` as the `type`.\n *  `project-unknown` Shared with a project that the user does not have access to. Cannot be set in a request.',
      ),
    ),
    user: v.optional(
      v.pipe(
        UserBeanSchema,
        v.description(
          'The user account ID that the filter is shared with. For a request, specify the `accountId` property for the user.',
        ),
      ),
    ),
  }),
  v.description('Details of a share permission for the filter.'),
)

export type SharePermission = v.InferOutput<typeof SharePermissionSchema>

export const DashboardSchema = v.pipe(
  v.partial(
    v.strictObject({
      automaticRefreshMs: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The automatic refresh interval for the dashboard in milliseconds.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.string(),
      editPermissions: v.pipe(
        v.array(SharePermissionSchema),
        v.description('The details of any edit share permissions for the dashboard.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the dashboard.'),
        v.metadata({ readOnly: true }),
      ),
      isFavourite: v.pipe(
        v.boolean(),
        v.description('Whether the dashboard is selected as a favorite by the user.'),
        v.metadata({ readOnly: true }),
      ),
      isWritable: v.pipe(
        v.boolean(),
        v.description('Whether the current user has permission to edit the dashboard.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the dashboard.'),
        v.metadata({ readOnly: true }),
      ),
      owner: v.pipe(
        UserBeanSchema,
        v.description('The owner of the dashboard.'),
        v.metadata({ readOnly: true }),
      ),
      popularity: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of users who have this dashboard as a favorite.'),
        v.metadata({ readOnly: true }),
      ),
      rank: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The rank of this dashboard.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of these dashboard details.'),
        v.metadata({ readOnly: true }),
      ),
      sharePermissions: v.pipe(
        v.array(SharePermissionSchema),
        v.description('The details of any view share permissions for the dashboard.'),
        v.metadata({ readOnly: true }),
      ),
      systemDashboard: v.pipe(
        v.boolean(),
        v.description('Whether the current dashboard is system dashboard.'),
        v.metadata({ readOnly: true }),
      ),
      view: v.pipe(
        v.string(),
        v.description('The URL of the dashboard.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details of a dashboard.'),
)

export type Dashboard = v.InferOutput<typeof DashboardSchema>

export const DashboardDetailsSchema = v.pipe(
  v.strictObject({
    description: v.optional(v.pipe(v.string(), v.description('The description of the dashboard.'))),
    editPermissions: v.pipe(
      v.array(SharePermissionSchema),
      v.description('The edit permissions for the dashboard.'),
    ),
    name: v.pipe(v.string(), v.description('The name of the dashboard.')),
    sharePermissions: v.pipe(
      v.array(SharePermissionSchema),
      v.description('The share permissions for the dashboard.'),
    ),
  }),
  v.description('Details of a dashboard.'),
)

export type DashboardDetails = v.InferOutput<typeof DashboardDetailsSchema>

export const DashboardGadgetPositionSchema = v.pipe(
  v.strictObject({
    'The column position of the gadget.': v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    'The row position of the gadget.': v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  v.description('Details of a gadget position.'),
  v.metadata({ writeOnly: true }),
)

export type DashboardGadgetPosition = v.InferOutput<typeof DashboardGadgetPositionSchema>

export const DashboardGadgetSchema = v.pipe(
  v.strictObject({
    color: v.pipe(
      v.picklist(['blue', 'red', 'yellow', 'green', 'cyan', 'purple', 'gray', 'white']),
      v.description(
        'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the gadget instance.'),
      v.metadata({ readOnly: true }),
    ),
    moduleKey: v.optional(
      v.pipe(
        v.string(),
        v.description('The module key of the gadget type.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    position: v.pipe(
      DashboardGadgetPositionSchema,
      v.description('The position of the gadget.'),
      v.metadata({ readOnly: true }),
    ),
    title: v.pipe(
      v.string(),
      v.description('The title of the gadget.'),
      v.metadata({ readOnly: true }),
    ),
    uri: v.optional(
      v.pipe(
        v.string(),
        v.description('The URI of the gadget type.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('Details of a gadget.'),
)

export type DashboardGadget = v.InferOutput<typeof DashboardGadgetSchema>

export const DashboardGadgetResponseSchema = v.pipe(
  v.strictObject({
    gadgets: v.pipe(
      v.array(DashboardGadgetSchema),
      v.description('The list of gadgets.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('The list of gadgets on the dashboard.'),
)

export type DashboardGadgetResponse = v.InferOutput<typeof DashboardGadgetResponseSchema>

export const DashboardGadgetSettingsSchema = v.pipe(
  v.partial(
    v.strictObject({
      color: v.pipe(
        v.string(),
        v.description(
          'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
        ),
        v.metadata({ writeOnly: true }),
      ),
      ignoreUriAndModuleKeyValidation: v.pipe(
        v.boolean(),
        v.description(
          "Whether to ignore the validation of module key and URI. For example, when a gadget is created that is a part of an application that isn't installed.",
        ),
        v.metadata({ writeOnly: true }),
      ),
      moduleKey: v.pipe(
        v.string(),
        v.description("The module key of the gadget type. Can't be provided with `uri`."),
        v.metadata({ writeOnly: true }),
      ),
      position: v.pipe(
        DashboardGadgetPositionSchema,
        v.description(
          'The position of the gadget. When the gadget is placed into the position, other gadgets in the same column are moved down to accommodate it.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description('The title of the gadget.'),
        v.metadata({ writeOnly: true }),
      ),
      uri: v.pipe(
        v.string(),
        v.description("The URI of the gadget type. Can't be provided with `moduleKey`."),
        v.metadata({ writeOnly: true }),
      ),
    }),
  ),
  v.description('Details of the settings for a dashboard gadget.'),
)

export type DashboardGadgetSettings = v.InferOutput<typeof DashboardGadgetSettingsSchema>

export const DashboardGadgetUpdateRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      color: v.pipe(
        v.string(),
        v.description(
          'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
        ),
        v.metadata({ writeOnly: true }),
      ),
      position: v.pipe(DashboardGadgetPositionSchema, v.description('The position of the gadget.')),
      title: v.pipe(
        v.string(),
        v.description('The title of the gadget.'),
        v.metadata({ writeOnly: true }),
      ),
    }),
  ),
  v.description('The details of the gadget to update.'),
)

export type DashboardGadgetUpdateRequest = v.InferOutput<typeof DashboardGadgetUpdateRequestSchema>

export const DefaultShareScopeSchema = v.pipe(
  v.strictObject({
    scope: v.pipe(
      v.picklist(['GLOBAL', 'AUTHENTICATED', 'PRIVATE']),
      v.description(
        'The scope of the default sharing for new filters and dashboards:\n\n *  `AUTHENTICATED` Shared with all logged-in users.\n *  `GLOBAL` Shared with all logged-in users. This shows as `AUTHENTICATED` in the response.\n *  `PRIVATE` Not shared with any users.',
      ),
    ),
  }),
  v.description('Details of the scope of the default sharing for new filters and dashboards.'),
)

export type DefaultShareScope = v.InferOutput<typeof DefaultShareScopeSchema>

export const DefaultWorkflowSchema = v.pipe(
  v.strictObject({
    updateDraftIfNeeded: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new default workflow. Defaults to `false`.',
        ),
      ),
    ),
    workflow: v.pipe(
      v.string(),
      v.description('The name of the workflow to set as the default workflow.'),
    ),
  }),
  v.description('Details about the default workflow.'),
)

export type DefaultWorkflow = v.InferOutput<typeof DefaultWorkflowSchema>

export const DeleteAndReplaceVersionBeanSchema = v.partial(
  v.strictObject({
    customFieldReplacementList: v.pipe(
      v.array(CustomFieldReplacementSchema),
      v.description(
        'An array of custom field IDs (`customFieldId`) and version IDs (`moveTo`) to update when the fields contain the deleted version.',
      ),
    ),
    moveAffectedIssuesTo: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The ID of the version to update `affectedVersion` to when the field contains the deleted version.',
      ),
    ),
    moveFixIssuesTo: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The ID of the version to update `fixVersion` to when the field contains the deleted version.',
      ),
    ),
  }),
)

export type DeleteAndReplaceVersionBean = v.InferOutput<typeof DeleteAndReplaceVersionBeanSchema>

export const DeprecatedWorkflowSchema = v.pipe(
  v.partial(
    v.strictObject({
      default: v.boolean(),
      description: v.pipe(
        v.string(),
        v.description('The description of the workflow.'),
        v.metadata({ readOnly: true }),
      ),
      lastModifiedDate: v.pipe(
        v.string(),
        v.description('The datetime the workflow was last modified.'),
        v.metadata({ readOnly: true }),
      ),
      lastModifiedUser: v.pipe(
        v.string(),
        v.description(
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        ),
        v.metadata({ readOnly: true }),
      ),
      lastModifiedUserAccountId: v.pipe(
        v.string(),
        v.description('The account ID of the user that last modified the workflow.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the workflow.'),
        v.metadata({ readOnly: true }),
      ),
      scope: v.pipe(
        ScopeSchema,
        v.description('The scope where this workflow applies'),
        v.metadata({ readOnly: true }),
      ),
      steps: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of steps included in the workflow.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details about a workflow.'),
)

export type DeprecatedWorkflow = v.InferOutput<typeof DeprecatedWorkflowSchema>

export const EntityPropertyDetailsSchema = v.object({
  entityId: v.pipe(
    v.number(),
    v.description('The entity property ID.'),
    v.metadata({ examples: [123] }),
  ),
  key: v.pipe(
    v.string(),
    v.description('The entity property key.'),
    v.metadata({ examples: ['mykey'] }),
  ),
  value: v.pipe(
    v.string(),
    v.description('The new value of the entity property.'),
    v.metadata({ examples: ['newValue'] }),
  ),
})

export type EntityPropertyDetails = v.InferOutput<typeof EntityPropertyDetailsSchema>

export const ErrorMessageSchema = v.pipe(
  v.strictObject({ message: v.pipe(v.string(), v.description('The error message.')) }),
  v.metadata({ examples: [{ message: 'The request is not from a Connect app.' }] }),
)

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const JsonTypeBeanSchema = v.pipe(
  v.strictObject({
    configuration: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.metadata({ readOnly: true }))),
        v.description('If the field is a custom field, the configuration of the field.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    custom: v.optional(
      v.pipe(
        v.string(),
        v.description('If the field is a custom field, the URI of the field.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    customId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('If the field is a custom field, the custom ID of the field.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    items: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'When the data type is an array, the name of the field items within the array.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    system: v.optional(
      v.pipe(
        v.string(),
        v.description('If the field is a system field, the name of the field.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description('The data type of the field.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('The schema of a field.'),
)

export type JsonTypeBean = v.InferOutput<typeof JsonTypeBeanSchema>

export const FieldDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      clauseNames: v.pipe(
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The names that can be used to reference the field in an advanced search. For more information, see [Advanced searching - fields reference](https://confluence.atlassian.com/x/gwORLQ).',
        ),
      ),
      custom: v.pipe(v.boolean(), v.description('Whether the field is a custom field.')),
      id: v.pipe(v.string(), v.description('The ID of the field.')),
      key: v.pipe(v.string(), v.description('The key of the field.')),
      name: v.pipe(v.string(), v.description('The name of the field.')),
      navigable: v.pipe(
        v.boolean(),
        v.description('Whether the field can be used as a column on the issue navigator.'),
      ),
      orderable: v.pipe(
        v.boolean(),
        v.description('Whether the content of the field can be used to order lists.'),
      ),
      schema: v.pipe(JsonTypeBeanSchema, v.description('The data schema for the field.')),
      scope: v.pipe(ScopeSchema, v.description('The scope of the field.')),
      searchable: v.pipe(
        v.boolean(),
        v.description('Whether the content of the field can be searched.'),
      ),
    }),
  ),
  v.description('Details about a field.'),
)

export type FieldDetails = v.InferOutput<typeof FieldDetailsSchema>

export const EventNotificationSchema = v.pipe(
  v.partial(
    v.strictObject({
      emailAddress: v.pipe(v.string(), v.description('The email address.')),
      expand: v.pipe(
        v.string(),
        v.description(
          'Expand options that include additional event notification details in the response.',
        ),
      ),
      field: v.pipe(FieldDetailsSchema, v.description('The custom user or group field.')),
      group: v.pipe(GroupNameSchema, v.description('The specified group.')),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the notification.'),
      ),
      notificationType: v.pipe(
        v.picklist([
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
        ]),
        v.description('Identifies the recipients of the notification.'),
      ),
      parameter: v.pipe(
        v.string(),
        v.description(
          "As a group's name can change, use of `recipient` is recommended. The identifier associated with the `notificationType` value that defines the receiver of the notification, where the receiver isn't implied by `notificationType` value. So, when `notificationType` is:\n\n *  `User` The `parameter` is the user account ID.\n *  `Group` The `parameter` is the group name.\n *  `ProjectRole` The `parameter` is the project role ID.\n *  `UserCustomField` The `parameter` is the ID of the custom field.\n *  `GroupCustomField` The `parameter` is the ID of the custom field.",
        ),
      ),
      projectRole: v.pipe(ProjectRoleSchema, v.description('The specified project role.')),
      recipient: v.pipe(
        v.string(),
        v.description(
          "The identifier associated with the `notificationType` value that defines the receiver of the notification, where the receiver isn't implied by the `notificationType` value. So, when `notificationType` is:\n\n *  `User`, `recipient` is the user account ID.\n *  `Group`, `recipient` is the group ID.\n *  `ProjectRole`, `recipient` is the project role ID.\n *  `UserCustomField`, `recipient` is the ID of the custom field.\n *  `GroupCustomField`, `recipient` is the ID of the custom field.",
        ),
      ),
      user: v.pipe(UserDetailsSchema, v.description('The specified user.')),
    }),
  ),
  v.description('Details about a notification associated with an event.'),
)

export type EventNotification = v.InferOutput<typeof EventNotificationSchema>

export const FailedWebhookSchema = v.pipe(
  v.strictObject({
    body: v.optional(v.pipe(v.string(), v.description('The webhook body.'))),
    failureTime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The time the webhook was added to the list of failed webhooks (that is, the time of the last failed retry).',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'The webhook ID, as sent in the `X-Atlassian-Webhook-Identifier` header with the webhook.',
      ),
    ),
    url: v.pipe(v.string(), v.description('The original webhook destination.')),
  }),
  v.description('Details about a failed webhook.'),
)

export type FailedWebhook = v.InferOutput<typeof FailedWebhookSchema>

export const FailedWebhooksSchema = v.pipe(
  v.strictObject({
    maxResults: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The maximum number of items on the page. If the list of values is shorter than this number, then there are no more pages.',
      ),
    ),
    next: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'The URL to the next page of results. Present only if the request returned at least one result.The next page may be empty at the time of receiving the response, but new failed webhooks may appear in time. You can save the URL to the next page and query for new results periodically (for example, every hour).',
        ),
      ),
    ),
    values: v.pipe(v.array(FailedWebhookSchema), v.description('The list of webhooks.')),
  }),
  v.description('A page of failed webhooks.'),
)

export type FailedWebhooks = v.InferOutput<typeof FailedWebhooksSchema>

export const FieldLastUsedSchema = v.pipe(
  v.partial(
    v.strictObject({
      type: v.pipe(
        v.picklist(['TRACKED', 'NOT_TRACKED', 'NO_INFORMATION']),
        v.description(
          'Last used value type:\n\n *  *TRACKED*: field is tracked and a last used date is available.\n *  *NOT\\_TRACKED*: field is not tracked, last used date is not available.\n *  *NO\\_INFORMATION*: field is tracked, but no last used date is available.',
        ),
      ),
      value: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date when the value of the field last changed.'),
      ),
    }),
  ),
  v.description('Information about the most recent use of a field.'),
)

export type FieldLastUsed = v.InferOutput<typeof FieldLastUsedSchema>

export const FieldSchema = v.pipe(
  v.strictObject({
    contextsCount: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of contexts where the field is used.'),
      ),
    ),
    description: v.optional(v.pipe(v.string(), v.description('The description of the field.'))),
    id: v.pipe(v.string(), v.description('The ID of the field.')),
    isLocked: v.optional(v.pipe(v.boolean(), v.description('Whether the field is locked.'))),
    isUnscreenable: v.optional(
      v.pipe(v.boolean(), v.description('Whether the field is shown on screen or not.')),
    ),
    key: v.optional(v.pipe(v.string(), v.description('The key of the field.'))),
    lastUsed: v.optional(FieldLastUsedSchema),
    name: v.pipe(v.string(), v.description('The name of the field.')),
    projectsCount: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of projects where the field is used.'),
      ),
    ),
    schema: JsonTypeBeanSchema,
    screensCount: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of screens where the field is used.'),
      ),
    ),
    searcherKey: v.optional(
      v.pipe(
        v.string(),
        v.description('The searcher key of the field. Returned for custom fields.'),
      ),
    ),
  }),
  v.description('Details of a field.'),
)

export type Field = v.InferOutput<typeof FieldSchema>

export const FieldConfigurationSchema = v.pipe(
  v.strictObject({
    description: v.pipe(v.string(), v.description('The description of the field configuration.')),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the field configuration.'),
    ),
    isDefault: v.optional(
      v.pipe(v.boolean(), v.description('Whether the field configuration is the default.')),
    ),
    name: v.pipe(v.string(), v.description('The name of the field configuration.')),
  }),
  v.description('Details of a field configuration.'),
)

export type FieldConfiguration = v.InferOutput<typeof FieldConfigurationSchema>

export const FieldConfigurationDetailsSchema = v.pipe(
  v.strictObject({
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The description of the field configuration.'),
        v.metadata({ writeOnly: true }),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The name of the field configuration. Must be unique.'),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.description('Details of a field configuration.'),
)

export type FieldConfigurationDetails = v.InferOutput<typeof FieldConfigurationDetailsSchema>

export const FieldConfigurationIssueTypeItemSchema = v.pipe(
  v.strictObject({
    fieldConfigurationId: v.pipe(v.string(), v.description('The ID of the field configuration.')),
    fieldConfigurationSchemeId: v.pipe(
      v.string(),
      v.description('The ID of the field configuration scheme.'),
    ),
    issueTypeId: v.pipe(
      v.string(),
      v.description(
        'The ID of the issue type or *default*. When set to *default* this field configuration issue type item applies to all issue types without a field configuration.',
      ),
    ),
  }),
  v.description('The field configuration for an issue type.'),
)

export type FieldConfigurationIssueTypeItem = v.InferOutput<
  typeof FieldConfigurationIssueTypeItemSchema
>

export const FieldConfigurationItemSchema = v.pipe(
  v.strictObject({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('The description of the field within the field configuration.'),
      ),
    ),
    id: v.pipe(v.string(), v.description('The ID of the field within the field configuration.')),
    isHidden: v.optional(
      v.pipe(v.boolean(), v.description('Whether the field is hidden in the field configuration.')),
    ),
    isRequired: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the field is required in the field configuration.'),
      ),
    ),
    renderer: v.optional(
      v.pipe(
        v.string(),
        v.description('The renderer type for the field within the field configuration.'),
      ),
    ),
  }),
  v.description('A field within a field configuration.'),
)

export type FieldConfigurationItem = v.InferOutput<typeof FieldConfigurationItemSchema>

export const FieldConfigurationItemsDetailsSchema = v.pipe(
  v.strictObject({
    fieldConfigurationItems: v.pipe(
      v.array(FieldConfigurationItemSchema),
      v.description('Details of fields in a field configuration.'),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.description('Details of field configuration items.'),
)

export type FieldConfigurationItemsDetails = v.InferOutput<
  typeof FieldConfigurationItemsDetailsSchema
>

export const FieldConfigurationSchemeSchema = v.pipe(
  v.strictObject({
    description: v.optional(
      v.pipe(v.string(), v.description('The description of the field configuration scheme.')),
    ),
    id: v.pipe(v.string(), v.description('The ID of the field configuration scheme.')),
    name: v.pipe(v.string(), v.description('The name of the field configuration scheme.')),
  }),
  v.description('Details of a field configuration scheme.'),
)

export type FieldConfigurationScheme = v.InferOutput<typeof FieldConfigurationSchemeSchema>

export const FieldConfigurationSchemeProjectAssociationSchema = v.pipe(
  v.strictObject({
    fieldConfigurationSchemeId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID of the field configuration scheme. If the field configuration scheme ID is `null`, the operation assigns the default field configuration scheme.',
        ),
        v.metadata({ writeOnly: true }),
      ),
    ),
    projectId: v.pipe(
      v.string(),
      v.description('The ID of the project.'),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.description('Associated field configuration scheme and project.'),
)

export type FieldConfigurationSchemeProjectAssociation = v.InferOutput<
  typeof FieldConfigurationSchemeProjectAssociationSchema
>

export const FieldConfigurationSchemeProjectsSchema = v.pipe(
  v.strictObject({
    fieldConfigurationScheme: v.optional(FieldConfigurationSchemeSchema),
    projectIds: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.description('The IDs of projects using the field configuration scheme.'),
        ),
      ),
      v.description('The IDs of projects using the field configuration scheme.'),
    ),
  }),
  v.description('Project list with assigned field configuration schema.'),
)

export type FieldConfigurationSchemeProjects = v.InferOutput<
  typeof FieldConfigurationSchemeProjectsSchema
>

export const FieldMetadataSchema = v.pipe(
  v.strictObject({
    allowedValues: v.optional(
      v.pipe(
        v.array(v.pipe(v.any(), v.metadata({ readOnly: true }))),
        v.description('The list of values allowed in the field.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    autoCompleteUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL that can be used to automatically complete the field.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    configuration: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.metadata({ readOnly: true }))),
        v.description('The configuration properties.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    defaultValue: v.optional(
      v.pipe(
        v.any(),
        v.description('The default value of the field.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    hasDefaultValue: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the field has a default value.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    key: v.pipe(v.string(), v.description('The key of the field.'), v.metadata({ readOnly: true })),
    name: v.pipe(
      v.string(),
      v.description('The name of the field.'),
      v.metadata({ readOnly: true }),
    ),
    operations: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      v.description('The list of operations that can be performed on the field.'),
      v.metadata({ readOnly: true }),
    ),
    required: v.pipe(
      v.boolean(),
      v.description('Whether the field is required.'),
      v.metadata({ readOnly: true }),
    ),
    schema: v.pipe(
      JsonTypeBeanSchema,
      v.description('The data type of the field.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('The metadata describing an issue field.'),
)

export type FieldMetadata = v.InferOutput<typeof FieldMetadataSchema>

export const FieldReferenceDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      auto: v.pipe(
        v.picklist(['true', 'false']),
        v.description('Whether the field provide auto-complete suggestions.'),
      ),
      cfid: v.pipe(
        v.string(),
        v.description('If the item is a custom field, the ID of the custom field.'),
      ),
      deprecated: v.pipe(
        v.picklist(['true', 'false']),
        v.description('Whether this field has been deprecated.'),
      ),
      deprecatedSearcherKey: v.pipe(
        v.string(),
        v.description('The searcher key of the field, only passed when the field is deprecated.'),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'The display name contains the following:\n\n *  for system fields, the field name. For example, `Summary`.\n *  for collapsed custom fields, the field name followed by a hyphen and then the field name and field type. For example, `Component - Component[Dropdown]`.\n *  for other custom fields, the field name followed by a hyphen and then the custom field ID. For example, `Component - cf[10061]`.',
        ),
      ),
      operators: v.pipe(
        v.array(v.string()),
        v.description('The valid search operators for the field.'),
      ),
      orderable: v.pipe(
        v.picklist(['true', 'false']),
        v.description("Whether the field can be used in a query's `ORDER BY` clause."),
      ),
      searchable: v.pipe(
        v.picklist(['true', 'false']),
        v.description('Whether the content of this field can be searched.'),
      ),
      types: v.pipe(v.array(v.string()), v.description('The data types of items in the field.')),
      value: v.pipe(v.string(), v.description('The field identifier.')),
    }),
  ),
  v.description('Details of a field that can be used in advanced searches.'),
)

export type FieldReferenceData = v.InferOutput<typeof FieldReferenceDataSchema>

export const FieldUpdateOperationSchema = v.pipe(
  v.partial(
    v.strictObject({
      add: v.pipe(
        v.any(),
        v.description('The value to add to the field.'),
        v.metadata({ examples: ['triaged'] }),
      ),
      copy: v.pipe(
        v.any(),
        v.description('The field value to copy from another issue.'),
        v.metadata({ examples: [{ issuelinks: { sourceIssues: [{ key: 'FP-5' }] } }] }),
      ),
      edit: v.pipe(
        v.any(),
        v.description('The value to edit in the field.'),
        v.metadata({ examples: [{ originalEstimate: '1w 1d', remainingEstimate: '4d' }] }),
      ),
      remove: v.pipe(
        v.any(),
        v.description('The value to removed from the field.'),
        v.metadata({ examples: ['blocker'] }),
      ),
      set: v.pipe(
        v.any(),
        v.description('The value to set in the field.'),
        v.metadata({ examples: ['A new summary'] }),
      ),
    }),
  ),
  v.description('Details of an operation to perform on a field.'),
)

export type FieldUpdateOperation = v.InferOutput<typeof FieldUpdateOperationSchema>

export const PrioritySchema = v.pipe(
  v.partial(
    v.looseObject({
      description: v.pipe(v.string(), v.description('The description of the issue priority.')),
      iconUrl: v.pipe(v.string(), v.description('The URL of the icon for the issue priority.')),
      id: v.pipe(v.string(), v.description('The ID of the issue priority.')),
      isDefault: v.pipe(v.boolean(), v.description('Whether this priority is the default.')),
      name: v.pipe(v.string(), v.description('The name of the issue priority.')),
      self: v.pipe(v.string(), v.description('The URL of the issue priority.')),
      statusColor: v.pipe(
        v.string(),
        v.description('The color used to indicate the issue priority.'),
      ),
    }),
  ),
  v.description('An issue priority.'),
)

export type Priority = v.InferOutput<typeof PrioritySchema>

export const StatusCategorySchema = v.pipe(
  v.partial(
    v.looseObject({
      colorName: v.pipe(
        v.string(),
        v.description('The name of the color used to represent the status category.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the status category.'),
        v.metadata({ readOnly: true }),
      ),
      key: v.pipe(
        v.string(),
        v.description('The key of the status category.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the status category.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.string(),
        v.description('The URL of the status category.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A status category.'),
)

export type StatusCategory = v.InferOutput<typeof StatusCategorySchema>

export const StatusDetailsSchema = v.pipe(
  v.partial(
    v.looseObject({
      description: v.pipe(
        v.string(),
        v.description('The description of the status.'),
        v.metadata({ readOnly: true }),
      ),
      iconUrl: v.pipe(
        v.string(),
        v.description('The URL of the icon used to represent the status.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the status.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the status.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.string(),
        v.description('The URL of the status.'),
        v.metadata({ readOnly: true }),
      ),
      statusCategory: v.pipe(
        StatusCategorySchema,
        v.description('The category assigned to the status.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A status.'),
)

export type StatusDetails = v.InferOutput<typeof StatusDetailsSchema>

export const TimeTrackingDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      originalEstimate: v.pipe(
        v.string(),
        v.description('The original estimate of time needed for this issue in readable format.'),
        v.metadata({ readOnly: true }),
      ),
      originalEstimateSeconds: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The original estimate of time needed for this issue in seconds.'),
        v.metadata({ readOnly: true }),
      ),
      remainingEstimate: v.pipe(
        v.string(),
        v.description('The remaining estimate of time needed for this issue in readable format.'),
        v.metadata({ readOnly: true }),
      ),
      remainingEstimateSeconds: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The remaining estimate of time needed for this issue in seconds.'),
        v.metadata({ readOnly: true }),
      ),
      timeSpent: v.pipe(
        v.string(),
        v.description('Time worked on this issue in readable format.'),
        v.metadata({ readOnly: true }),
      ),
      timeSpentSeconds: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Time worked on this issue in seconds.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Time tracking details.'),
)

export type TimeTrackingDetails = v.InferOutput<typeof TimeTrackingDetailsSchema>

export const FieldsSchema = v.pipe(
  v.partial(
    v.strictObject({
      assignee: v.pipe(
        UserDetailsSchema,
        v.description('The assignee of the linked issue.'),
        v.metadata({ readOnly: true }),
      ),
      issueType: v.pipe(
        IssueTypeDetailsSchema,
        v.description('The type of the linked issue.'),
        v.metadata({ readOnly: true }),
      ),
      issuetype: v.pipe(IssueTypeDetailsSchema, v.description('The type of the linked issue.')),
      priority: v.pipe(
        PrioritySchema,
        v.description('The priority of the linked issue.'),
        v.metadata({ readOnly: true }),
      ),
      status: v.pipe(
        StatusDetailsSchema,
        v.description('The status of the linked issue.'),
        v.metadata({ readOnly: true }),
      ),
      summary: v.pipe(
        v.string(),
        v.description('The summary description of the linked issue.'),
        v.metadata({ readOnly: true }),
      ),
      timetracking: v.pipe(
        TimeTrackingDetailsSchema,
        v.description('The time tracking of the linked issue.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Key fields from the linked issue.'),
)

export type Fields = v.InferOutput<typeof FieldsSchema>

export const UserListSchema = v.pipe(
  v.partial(
    v.strictObject({
      'end-index': v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The index of the last item returned on the page.'),
        v.metadata({ readOnly: true }),
      ),
      items: v.pipe(
        v.array(UserSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
      'max-results': v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of results that could be on the page.'),
        v.metadata({ readOnly: true }),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of items on the page.'),
        v.metadata({ readOnly: true }),
      ),
      'start-index': v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The index of the first item returned on the page.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A paginated list of users sharing the filter. This includes users that are members of the groups or can browse the projects that the filter is shared with.',
  ),
)

export type UserList = v.InferOutput<typeof UserListSchema>

export const FilterSubscriptionSchema = v.pipe(
  v.partial(
    v.strictObject({
      group: v.pipe(
        GroupNameSchema,
        v.description('The group subscribing to filter.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the filter subscription.'),
        v.metadata({ readOnly: true }),
      ),
      user: v.pipe(
        UserSchema,
        v.description('The user subscribing to filter.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details of a user or group subscribing to a filter.'),
)

export type FilterSubscription = v.InferOutput<typeof FilterSubscriptionSchema>

export const FilterSubscriptionsListSchema = v.pipe(
  v.partial(
    v.strictObject({
      'end-index': v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The index of the last item returned on the page.'),
        v.metadata({ readOnly: true }),
      ),
      items: v.pipe(
        v.array(FilterSubscriptionSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
      'max-results': v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of results that could be on the page.'),
        v.metadata({ readOnly: true }),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of items on the page.'),
        v.metadata({ readOnly: true }),
      ),
      'start-index': v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The index of the first item returned on the page.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A paginated list of subscriptions to a filter.'),
)

export type FilterSubscriptionsList = v.InferOutput<typeof FilterSubscriptionsListSchema>

export const FilterSchema = v.pipe(
  v.strictObject({
    description: v.optional(v.pipe(v.string(), v.description('A description of the filter.'))),
    editPermissions: v.optional(
      v.pipe(
        v.array(SharePermissionSchema),
        v.description('The groups and projects that can edit the filter.'),
      ),
    ),
    favourite: v.optional(
      v.pipe(v.boolean(), v.description('Whether the filter is selected as a favorite.')),
    ),
    favouritedCount: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The count of how many users have selected this filter as a favorite, including the filter owner.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique identifier for the filter.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    jql: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The JQL query for the filter. For example, *project = SSP AND issuetype = Bug*.',
        ),
      ),
    ),
    name: v.pipe(v.string(), v.description('The name of the filter. Must be unique.')),
    owner: v.optional(
      v.pipe(
        UserSchema,
        v.description(
          'The user who owns the filter. This is defaulted to the creator of the filter, however Jira administrators can change the owner of a shared filter in the admin settings.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    searchUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          "A URL to view the filter results in Jira, using the [Search for issues using JQL](#api-rest-api-3-filter-search-get) operation with the filter's JQL string to return the filter results. For example, *https://your-domain.atlassian.net/rest/api/3/search?jql=project+%3D+SSP+AND+issuetype+%3D+Bug*.",
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    self: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the filter.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    sharePermissions: v.optional(
      v.pipe(
        v.array(SharePermissionSchema),
        v.description('The groups and projects that the filter is shared with.'),
      ),
    ),
    sharedUsers: v.optional(
      v.pipe(
        UserListSchema,
        v.description(
          'A paginated list of the users that the filter is shared with. This includes users that are members of the groups or can browse the projects that the filter is shared with.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    subscriptions: v.optional(
      v.pipe(
        FilterSubscriptionsListSchema,
        v.description('A paginated list of the users that are subscribed to the filter.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    viewUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'A URL to view the filter results in Jira, using the ID of the filter. For example, *https://your-domain.atlassian.net/issues/?filter=10100*.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('Details about a filter.'),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const FilterDetailsSchema = v.pipe(
  v.strictObject({
    description: v.optional(v.pipe(v.string(), v.description('The description of the filter.'))),
    editPermissions: v.optional(
      v.pipe(
        v.array(SharePermissionSchema),
        v.description(
          'The groups and projects that can edit the filter. This can be specified when updating a filter, but not when creating a filter.',
        ),
      ),
    ),
    expand: v.optional(
      v.pipe(
        v.string(),
        v.description('Expand options that include additional filter details in the response.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    favourite: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the filter is selected as a favorite by any users, not including the filter owner.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    favouritedCount: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The count of how many users have selected this filter as a favorite, including the filter owner.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique identifier for the filter.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    jql: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The JQL query for the filter. For example, *project = SSP AND issuetype = Bug*.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    name: v.pipe(v.string(), v.description('The name of the filter.')),
    owner: v.optional(
      v.pipe(
        UserSchema,
        v.description(
          'The user who owns the filter. Defaults to the creator of the filter, however, Jira administrators can change the owner of a shared filter in the admin settings.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    searchUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          "A URL to view the filter results in Jira, using the [Search for issues using JQL](#api-rest-api-3-filter-search-get) operation with the filter's JQL string to return the filter results. For example, *https://your-domain.atlassian.net/rest/api/3/search?jql=project+%3D+SSP+AND+issuetype+%3D+Bug*.",
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    self: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the filter.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    sharePermissions: v.optional(
      v.pipe(
        v.array(SharePermissionSchema),
        v.description(
          'The groups and projects that the filter is shared with. This can be specified when updating a filter, but not when creating a filter.',
        ),
      ),
    ),
    subscriptions: v.optional(
      v.pipe(
        v.array(FilterSubscriptionSchema),
        v.description('The users that are subscribed to the filter.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    viewUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'A URL to view the filter results in Jira, using the ID of the filter. For example, *https://your-domain.atlassian.net/issues/?filter=10100*.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('Details of a filter.'),
)

export type FilterDetails = v.InferOutput<typeof FilterDetailsSchema>

export const GroupLabelSchema = v.pipe(
  v.partial(
    v.strictObject({
      text: v.pipe(v.string(), v.description('The group label name.')),
      title: v.pipe(v.string(), v.description('The title of the group label.')),
      type: v.pipe(
        v.picklist(['ADMIN', 'SINGLE', 'MULTIPLE']),
        v.description('The type of the group label.'),
      ),
    }),
  ),
  v.description('A group label.'),
)

export type GroupLabel = v.InferOutput<typeof GroupLabelSchema>

export const FoundGroupSchema = v.pipe(
  v.partial(
    v.strictObject({
      groupId: v.pipe(
        v.string(),
        v.description(
          'The ID of the group, which uniquely identifies the group across all Atlassian products. For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*.',
        ),
      ),
      html: v.pipe(
        v.string(),
        v.description(
          'The group name with the matched query string highlighted with the HTML bold tag.',
        ),
      ),
      labels: v.array(GroupLabelSchema),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the group. The name of a group is mutable, to reliably identify a group use ``groupId`.`',
        ),
      ),
    }),
  ),
  v.description('A group found in a search.'),
)

export type FoundGroup = v.InferOutput<typeof FoundGroupSchema>

export const FoundGroupsSchema = v.pipe(
  v.partial(
    v.strictObject({
      groups: v.array(FoundGroupSchema),
      header: v.pipe(
        v.string(),
        v.description(
          'Header text indicating the number of groups in the response and the total number of groups found in the search.',
        ),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of groups found in the search.'),
      ),
    }),
  ),
  v.description(
    'The list of groups found in a search, including header text (Showing X of Y matching groups) and total of matched groups.',
  ),
)

export type FoundGroups = v.InferOutput<typeof FoundGroupsSchema>

export const UserPickerUserSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountId: v.pipe(
        v.string(),
        v.description(
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
        ),
      ),
      avatarUrl: v.pipe(v.pipe(v.string(), v.url()), v.description('The avatar URL of the user.')),
      displayName: v.pipe(
        v.string(),
        v.description(
          'The display name of the user. Depending on the user’s privacy setting, this may be returned as null.',
        ),
      ),
      html: v.pipe(
        v.string(),
        v.description(
          'The display name, email address, and key of the user with the matched query string highlighted with the HTML bold tag.',
        ),
      ),
      key: v.pipe(
        v.string(),
        v.description(
          'This property is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'This property is no longer available . See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        ),
      ),
    }),
  ),
  v.description('A user found in a search.'),
)

export type UserPickerUser = v.InferOutput<typeof UserPickerUserSchema>

export const FoundUsersSchema = v.pipe(
  v.partial(
    v.strictObject({
      header: v.pipe(
        v.string(),
        v.description(
          'Header text indicating the number of users in the response and the total number of users found in the search.',
        ),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of users found in the search.'),
      ),
      users: v.array(UserPickerUserSchema),
    }),
  ),
  v.description(
    'The list of users found in a search, including header text (Showing X of Y matching users) and total of matched users.',
  ),
)

export type FoundUsers = v.InferOutput<typeof FoundUsersSchema>

export const FoundUsersAndGroupsSchema = v.pipe(
  v.partial(v.strictObject({ groups: FoundGroupsSchema, users: FoundUsersSchema })),
  v.description('List of users and groups found in a search.'),
)

export type FoundUsersAndGroups = v.InferOutput<typeof FoundUsersAndGroupsSchema>

export const FunctionReferenceDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      displayName: v.pipe(v.string(), v.description('The display name of the function.')),
      isList: v.pipe(
        v.picklist(['true', 'false']),
        v.description('Whether the function can take a list of arguments.'),
      ),
      types: v.pipe(v.array(v.string()), v.description('The data types returned by the function.')),
      value: v.pipe(v.string(), v.description('The function identifier.')),
    }),
  ),
  v.description('Details of functions that can be used in advanced searches.'),
)

export type FunctionReferenceData = v.InferOutput<typeof FunctionReferenceDataSchema>

export const GlobalScopeBeanSchema = v.partial(
  v.strictObject({
    attributes: v.pipe(
      v.pipe(
        v.array(v.picklist(['notSelectable', 'defaultValue'])),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        "Defines the behavior of the option in the global context.If notSelectable is set, the option cannot be set as the field's value. This is useful for archiving an option that has previously been selected but shouldn't be used anymore.If defaultValue is set, the option is selected by default.",
      ),
    ),
  }),
)

export type GlobalScopeBean = v.InferOutput<typeof GlobalScopeBeanSchema>

export const PagedListUserDetailsApplicationUserSchema = v.pipe(
  v.partial(
    v.strictObject({
      'end-index': v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The index of the last item returned on the page.'),
        v.metadata({ readOnly: true }),
      ),
      items: v.pipe(
        v.array(UserDetailsSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
      'max-results': v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of results that could be on the page.'),
        v.metadata({ readOnly: true }),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of items on the page.'),
        v.metadata({ readOnly: true }),
      ),
      'start-index': v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The index of the first item returned on the page.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A paged list. To access additional details append `[start-index:end-index]` to the expand request. For example, `?expand=sharedUsers[10:40]` returns a list starting at item 10 and finishing at item 40.',
  ),
)

export type PagedListUserDetailsApplicationUser = v.InferOutput<
  typeof PagedListUserDetailsApplicationUserSchema
>

export const GroupSchema = v.partial(
  v.strictObject({
    expand: v.pipe(
      v.string(),
      v.description('Expand options that include additional group details in the response.'),
      v.metadata({ readOnly: true }),
    ),
    groupId: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The ID of the group, which uniquely identifies the group across all Atlassian products. For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*.',
      ),
    ),
    name: v.pipe(v.string(), v.description('The name of group.')),
    self: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('The URL for these group details.'),
      v.metadata({ readOnly: true }),
    ),
    users: v.pipe(
      PagedListUserDetailsApplicationUserSchema,
      v.description(
        'A paginated list of the users that are members of the group. A maximum of 50 users is returned in the list, to access additional users append `[start-index:end-index]` to the expand request. For example, to access the next 50 users, use`?expand=users[51:100]`.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const GroupDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      groupId: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The ID of the group, which uniquely identifies the group across all Atlassian products. For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*.',
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the group.')),
    }),
  ),
  v.description('Details about a group.'),
)

export type GroupDetails = v.InferOutput<typeof GroupDetailsSchema>

export const HealthCheckResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.pipe(
        v.string(),
        v.description('The description of the Jira health check item.'),
      ),
      name: v.pipe(v.string(), v.description('The name of the Jira health check item.')),
      passed: v.pipe(
        v.boolean(),
        v.description('Whether the Jira health check item passed or failed.'),
      ),
    }),
  ),
  v.description('Jira instance health check results. Deprecated and no longer returned.'),
)

export type HealthCheckResult = v.InferOutput<typeof HealthCheckResultSchema>

export const IconSchema = v.pipe(
  v.partial(
    v.looseObject({
      link: v.pipe(
        v.string(),
        v.description(
          'The URL of the tooltip, used only for a status icon. If not set, the status icon in Jira is not clickable.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'The title of the icon. This is used as follows:\n\n *  For a status icon it is used as a tooltip on the icon. If not set, the status icon doesn\'t display a tooltip in Jira.\n *  For the remote object icon it is used in conjunction with the application name to display a tooltip for the link\'s icon. The tooltip takes the format "\\[application name\\] icon title". Blank itemsare excluded from the tooltip title. If both items are blank, the icon tooltop displays as "Web Link".',
        ),
      ),
      url16x16: v.pipe(
        v.string(),
        v.description('The URL of an icon that displays at 16x16 pixel in Jira.'),
      ),
    }),
  ),
  v.description(
    'An icon. If no icon is defined:\n\n *  for a status icon, no status icon displays in Jira.\n *  for the remote object icon, the default link icon displays in Jira.',
  ),
)

export type Icon = v.InferOutput<typeof IconSchema>

export const IconBeanSchema = v.pipe(
  v.partial(
    v.strictObject({
      link: v.pipe(
        v.string(),
        v.description('The URL of the tooltip, used only for a status icon.'),
      ),
      title: v.pipe(
        v.string(),
        v.description('The title of the icon, for use as a tooltip on the icon.'),
      ),
      url16x16: v.pipe(v.string(), v.description('The URL of a 16x16 pixel icon.')),
    }),
  ),
  v.description('An icon.'),
)

export type IconBean = v.InferOutput<typeof IconBeanSchema>

export const IdBeanSchema = v.strictObject({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'The ID of the permission scheme to associate with the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to get a list of permission scheme IDs.',
    ),
  ),
})

export type IdBean = v.InferOutput<typeof IdBeanSchema>

export const IdOrKeyBeanSchema = v.partial(
  v.strictObject({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the referenced item.'),
    ),
    key: v.pipe(v.string(), v.description('The key of the referenced item.')),
  }),
)

export type IdOrKeyBean = v.InferOutput<typeof IdOrKeyBeanSchema>

export const IncludedFieldsSchema = v.partial(
  v.strictObject({
    actuallyIncluded: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    excluded: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    included: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
)

export type IncludedFields = v.InferOutput<typeof IncludedFieldsSchema>

export const PageOfChangelogsSchema = v.pipe(
  v.partial(
    v.strictObject({
      histories: v.pipe(
        v.array(ChangelogSchema),
        v.description('The list of changelogs.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of results that could be on the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The index of the first item returned on the page.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of results on the page.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of changelogs.'),
)

export type PageOfChangelogs = v.InferOutput<typeof PageOfChangelogsSchema>

export const IssueUpdateMetadataSchema = v.pipe(
  v.partial(
    v.object({
      fields: v.pipe(v.record(v.string(), FieldMetadataSchema), v.metadata({ readOnly: true })),
    }),
  ),
  v.description('A list of editable field details.'),
)

export type IssueUpdateMetadata = v.InferOutput<typeof IssueUpdateMetadataSchema>

type LinkGroupType = {
  groups?: LinkGroupType[] | undefined
  header?: v.InferOutput<typeof SimpleLinkSchema> | undefined
  id?: string | undefined
  links?: v.InferOutput<typeof SimpleLinkSchema>[] | undefined
  styleClass?: string | undefined
  weight?: number | undefined
}

export const LinkGroupSchema: v.GenericSchema<LinkGroupType> = v.pipe(
  v.partial(
    v.strictObject({
      groups: v.array(v.lazy(() => LinkGroupSchema)),
      header: SimpleLinkSchema,
      id: v.string(),
      links: v.array(SimpleLinkSchema),
      styleClass: v.string(),
      weight: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.description('Details a link group, which defines issue operations.'),
)

export type LinkGroup = v.InferOutput<typeof LinkGroupSchema>

export const OperationsSchema = v.pipe(
  v.partial(
    v.looseObject({
      linkGroups: v.pipe(
        v.array(LinkGroupSchema),
        v.description('Details of the link groups defining issue operations.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details of the operations that can be performed on the issue.'),
)

export type Operations = v.InferOutput<typeof OperationsSchema>

export const IssueTransitionSchema = v.pipe(
  v.partial(
    v.looseObject({
      expand: v.pipe(
        v.string(),
        v.description('Expand options that include additional transition details in the response.'),
        v.metadata({ readOnly: true }),
      ),
      fields: v.pipe(
        v.record(v.string(), FieldMetadataSchema),
        v.description(
          'Details of the fields associated with the issue transition screen. Use this information to populate `fields` and `update` in a transition request.',
        ),
        v.metadata({ readOnly: true }),
      ),
      hasScreen: v.pipe(
        v.boolean(),
        v.description('Whether there is a screen associated with the issue transition.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'The ID of the issue transition. Required when specifying a transition to undertake.',
        ),
      ),
      isAvailable: v.pipe(
        v.boolean(),
        v.description('Whether the transition is available to be performed.'),
        v.metadata({ readOnly: true }),
      ),
      isConditional: v.pipe(
        v.boolean(),
        v.description(
          'Whether the issue has to meet criteria before the issue transition is applied.',
        ),
        v.metadata({ readOnly: true }),
      ),
      isGlobal: v.pipe(
        v.boolean(),
        v.description(
          'Whether the issue transition is global, that is, the transition is applied to issues regardless of their status.',
        ),
        v.metadata({ readOnly: true }),
      ),
      isInitial: v.pipe(
        v.boolean(),
        v.description('Whether this is the initial issue transition for the workflow.'),
        v.metadata({ readOnly: true }),
      ),
      looped: v.boolean(),
      name: v.pipe(
        v.string(),
        v.description('The name of the issue transition.'),
        v.metadata({ readOnly: true }),
      ),
      to: v.pipe(
        StatusDetailsSchema,
        v.description('Details of the issue status after the transition.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details of an issue transition.'),
)

export type IssueTransition = v.InferOutput<typeof IssueTransitionSchema>

export const IssueBeanSchema = v.pipe(
  v.partial(
    v.strictObject({
      changelog: v.pipe(
        PageOfChangelogsSchema,
        v.description('Details of changelogs associated with the issue.'),
        v.metadata({ readOnly: true }),
      ),
      editmeta: v.pipe(
        IssueUpdateMetadataSchema,
        v.description('The metadata for the fields on the issue that can be amended.'),
        v.metadata({ readOnly: true }),
      ),
      expand: v.pipe(
        v.string(),
        v.description('Expand options that include additional issue details in the response.'),
        v.metadata({ readOnly: true }),
      ),
      fields: v.record(v.string(), v.any()),
      fieldsToInclude: IncludedFieldsSchema,
      id: v.pipe(v.string(), v.description('The ID of the issue.'), v.metadata({ readOnly: true })),
      key: v.pipe(
        v.string(),
        v.description('The key of the issue.'),
        v.metadata({ readOnly: true }),
      ),
      names: v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ readOnly: true }))),
        v.description('The ID and name of each field present on the issue.'),
        v.metadata({ readOnly: true }),
      ),
      operations: v.pipe(
        OperationsSchema,
        v.description('The operations that can be performed on the issue.'),
        v.metadata({ readOnly: true }),
      ),
      properties: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.metadata({ readOnly: true }))),
        v.description('Details of the issue properties identified in the request.'),
        v.metadata({ readOnly: true }),
      ),
      renderedFields: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.metadata({ readOnly: true }))),
        v.description('The rendered value of each field present on the issue.'),
        v.metadata({ readOnly: true }),
      ),
      schema: v.pipe(
        v.record(v.string(), JsonTypeBeanSchema),
        v.description('The schema describing each field present on the issue.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the issue details.'),
        v.metadata({ readOnly: true }),
      ),
      transitions: v.pipe(
        v.array(IssueTransitionSchema),
        v.description('The transitions that can be performed on the issue.'),
        v.metadata({ readOnly: true }),
      ),
      versionedRepresentations: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.record(v.string(), v.pipe(v.any(), v.metadata({ readOnly: true }))),
            v.metadata({ readOnly: true }),
          ),
        ),
        v.description('The versions of each field on the issue.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details about an issue.'),
)

export type IssueBean = v.InferOutput<typeof IssueBeanSchema>

export const IssueChangelogIdsSchema = v.pipe(
  v.strictObject({
    changelogIds: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('The list of changelog IDs.'),
    ),
  }),
  v.description('A list of changelog IDs.'),
)

export type IssueChangelogIds = v.InferOutput<typeof IssueChangelogIdsSchema>

export const IssueCommentListRequestBeanSchema = v.strictObject({
  ids: v.pipe(
    v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The list of comment IDs. A maximum of 1000 IDs can be specified.'),
  ),
})

export type IssueCommentListRequestBean = v.InferOutput<typeof IssueCommentListRequestBeanSchema>

export const IssueTypeIssueCreateMetadataSchema = v.pipe(
  v.partial(
    v.strictObject({
      avatarId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description("The ID of the issue type's avatar."),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of the issue type.'),
        v.metadata({ readOnly: true }),
      ),
      entityId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique ID for next-gen projects.'),
        v.metadata({ readOnly: true }),
      ),
      expand: v.pipe(
        v.string(),
        v.description(
          'Expand options that include additional issue type metadata details in the response.',
        ),
        v.metadata({ readOnly: true }),
      ),
      fields: v.pipe(
        v.record(v.string(), FieldMetadataSchema),
        v.description('List of the fields available when creating an issue for the issue type.'),
        v.metadata({ readOnly: true }),
      ),
      hierarchyLevel: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Hierarchy level of the issue type.'),
        v.metadata({ readOnly: true }),
      ),
      iconUrl: v.pipe(
        v.string(),
        v.description("The URL of the issue type's avatar."),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the issue type.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the issue type.'),
        v.metadata({ readOnly: true }),
      ),
      scope: v.pipe(
        ScopeSchema,
        v.description('Details of the next-gen projects the issue type is available in.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.string(),
        v.description('The URL of these issue type details.'),
        v.metadata({ readOnly: true }),
      ),
      subtask: v.pipe(
        v.boolean(),
        v.description('Whether this issue type is used to create subtasks.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details of the issue creation metadata for an issue type.'),
)

export type IssueTypeIssueCreateMetadata = v.InferOutput<typeof IssueTypeIssueCreateMetadataSchema>

export const ProjectIssueCreateMetadataSchema = v.pipe(
  v.partial(
    v.strictObject({
      avatarUrls: v.pipe(
        AvatarUrlsBeanSchema,
        v.description(
          "List of the project's avatars, returning the avatar size and associated URL.",
        ),
        v.metadata({ readOnly: true }),
      ),
      expand: v.pipe(
        v.string(),
        v.description(
          'Expand options that include additional project issue create metadata details in the response.',
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the project.'),
        v.metadata({ readOnly: true }),
      ),
      issuetypes: v.pipe(
        v.array(IssueTypeIssueCreateMetadataSchema),
        v.description('List of the issue types supported by the project.'),
        v.metadata({ readOnly: true }),
      ),
      key: v.pipe(
        v.string(),
        v.description('The key of the project.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the project.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.string(),
        v.description('The URL of the project.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details of the issue creation metadata for a project.'),
)

export type ProjectIssueCreateMetadata = v.InferOutput<typeof ProjectIssueCreateMetadataSchema>

export const IssueCreateMetadataSchema = v.pipe(
  v.partial(
    v.strictObject({
      expand: v.pipe(
        v.string(),
        v.description('Expand options that include additional project details in the response.'),
        v.metadata({ readOnly: true }),
      ),
      projects: v.pipe(
        v.array(ProjectIssueCreateMetadataSchema),
        v.description('List of projects and their issue creation metadata.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The wrapper for the issue creation metadata for a list of projects.'),
)

export type IssueCreateMetadata = v.InferOutput<typeof IssueCreateMetadataSchema>

export const JsonNodeSchema = v.pipe(
  v.partial(
    v.strictObject({
      array: v.boolean(),
      bigDecimal: v.boolean(),
      bigInteger: v.boolean(),
      bigIntegerValue: v.pipe(v.number(), v.integer()),
      binary: v.boolean(),
      binaryValue: v.array(v.string()),
      boolean: v.boolean(),
      booleanValue: v.boolean(),
      containerNode: v.boolean(),
      decimalValue: v.number(),
      double: v.boolean(),
      doubleValue: v.number(),
      elements: v.object({}),
      fieldNames: v.object({}),
      fields: v.object({}),
      floatingPointNumber: v.boolean(),
      int: v.boolean(),
      intValue: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      integralNumber: v.boolean(),
      long: v.boolean(),
      longValue: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      missingNode: v.boolean(),
      null: v.boolean(),
      number: v.boolean(),
      numberType: v.picklist(['INT', 'LONG', 'BIG_INTEGER', 'FLOAT', 'DOUBLE', 'BIG_DECIMAL']),
      numberValue: v.number(),
      object: v.boolean(),
      pojo: v.boolean(),
      textValue: v.string(),
      textual: v.boolean(),
      valueAsBoolean: v.boolean(),
      valueAsDouble: v.number(),
      valueAsInt: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      valueAsLong: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      valueAsText: v.string(),
      valueNode: v.boolean(),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
  v.check((input) => Object.keys(input).length <= 10),
)

export type JsonNode = v.InferOutput<typeof JsonNodeSchema>

export const IssueEntityPropertiesSchema = v.pipe(
  v.partial(
    v.strictObject({
      entitiesIds: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.minLength(1),
          v.maxLength(10000),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('A list of entity property IDs.'),
      ),
      properties: v.pipe(
        v.record(v.string(), JsonNodeSchema),
        v.description('A list of entity property keys and values.'),
      ),
    }),
  ),
  v.description(
    'Lists of issues and entity properties. See [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/) for more information.',
  ),
)

export type IssueEntityProperties = v.InferOutput<typeof IssueEntityPropertiesSchema>

export const IssueEntityPropertiesForMultiUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        issueID: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The ID of the issue.'),
        ),
        properties: v.pipe(
          v.record(v.string(), JsonNodeSchema),
          v.description(
            'Entity properties to set on the issue. The maximum length of an issue property value is 32768 characters.',
          ),
        ),
      }),
    ),
    v.check((input) => Object.keys(input).length >= 1),
    v.check((input) => Object.keys(input).length <= 100),
  ),
  v.description(
    'An issue ID with entity property values. See [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/) for more information.',
  ),
)

export type IssueEntityPropertiesForMultiUpdate = v.InferOutput<
  typeof IssueEntityPropertiesForMultiUpdateSchema
>

export const IssueEventSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the event.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the event.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details about an issue event.'),
)

export type IssueEvent = v.InferOutput<typeof IssueEventSchema>

export const ProjectScopeBeanSchema = v.partial(
  v.strictObject({
    attributes: v.pipe(
      v.pipe(
        v.array(v.picklist(['notSelectable', 'defaultValue'])),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        "Defines the behavior of the option in the project.If notSelectable is set, the option cannot be set as the field's value. This is useful for archiving an option that has previously been selected but shouldn't be used anymore.If defaultValue is set, the option is selected by default.",
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description("The ID of the project that the option's behavior applies to."),
    ),
  }),
)

export type ProjectScopeBean = v.InferOutput<typeof ProjectScopeBeanSchema>

export const IssueFieldOptionScopeBeanSchema = v.partial(
  v.strictObject({
    global: v.pipe(
      GlobalScopeBeanSchema,
      v.description(
        'Defines the behavior of the option within the global context. If this property is set, even if set to an empty object, then the option is available in all projects.',
      ),
    ),
    projects: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('DEPRECATED'),
    ),
    projects2: v.pipe(
      v.pipe(
        v.array(ProjectScopeBeanSchema),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'Defines the projects in which the option is available and the behavior of the option within each project. Specify one object per project. The behavior of the option in a project context overrides the behavior in the global context.',
      ),
    ),
  }),
)

export type IssueFieldOptionScopeBean = v.InferOutput<typeof IssueFieldOptionScopeBeanSchema>

export const IssueFieldOptionConfigurationSchema = v.pipe(
  v.partial(
    v.strictObject({
      attributes: v.pipe(
        v.pipe(
          v.array(v.picklist(['notSelectable', 'defaultValue'])),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('DEPRECATED'),
      ),
      scope: v.pipe(
        IssueFieldOptionScopeBeanSchema,
        v.description(
          'Defines the projects that the option is available in. If the scope is not defined, then the option is available in all projects.',
        ),
      ),
    }),
  ),
  v.description('Details of the projects the option is available in.'),
)

export type IssueFieldOptionConfiguration = v.InferOutput<
  typeof IssueFieldOptionConfigurationSchema
>

export const IssueFieldOptionSchema = v.pipe(
  v.strictObject({
    config: v.optional(IssueFieldOptionConfigurationSchema),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        "The unique identifier for the option. This is only unique within the select field's set of options.",
      ),
    ),
    properties: v.optional(
      v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          'The properties of the object, as arbitrary key-value pairs. These properties can be searched using JQL, if the extractions (see [Issue Field Option Property Index](https://developer.atlassian.com/cloud/jira/platform/modules/issue-field-option-property-index/)) are defined in the descriptor for the issue field module.',
        ),
      ),
    ),
    value: v.pipe(v.string(), v.description("The option's name, which is displayed in Jira.")),
  }),
  v.description('Details of the options for a select list issue field.'),
)

export type IssueFieldOption = v.InferOutput<typeof IssueFieldOptionSchema>

export const IssueFieldOptionCreateBeanSchema = v.looseObject({
  config: v.optional(IssueFieldOptionConfigurationSchema),
  properties: v.optional(
    v.pipe(
      v.record(v.string(), v.any()),
      v.description(
        'The properties of the option as arbitrary key-value pairs. These properties can be searched using JQL, if the extractions (see https://developer.atlassian.com/cloud/jira/platform/modules/issue-field-option-property-index/) are defined in the descriptor for the issue field module.',
      ),
    ),
  ),
  value: v.pipe(v.string(), v.description("The option's name, which is displayed in Jira.")),
})

export type IssueFieldOptionCreateBean = v.InferOutput<typeof IssueFieldOptionCreateBeanSchema>

export const IssueFilterForBulkPropertyDeleteSchema = v.pipe(
  v.partial(
    v.strictObject({
      currentValue: v.pipe(
        v.any(),
        v.description('The value of properties to perform the bulk operation on.'),
      ),
      entityIds: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('List of issues to perform the bulk delete operation on.'),
      ),
    }),
  ),
  v.description('Bulk operation filter details.'),
)

export type IssueFilterForBulkPropertyDelete = v.InferOutput<
  typeof IssueFilterForBulkPropertyDeleteSchema
>

export const LinkedIssueSchema = v.pipe(
  v.partial(
    v.strictObject({
      fields: v.pipe(
        FieldsSchema,
        v.description('The fields associated with the issue.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description("The ID of an issue. Required if `key` isn't provided."),
      ),
      key: v.pipe(
        v.string(),
        v.description("The key of an issue. Required if `id` isn't provided."),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the issue.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The ID or key of a linked issue.'),
)

export type LinkedIssue = v.InferOutput<typeof LinkedIssueSchema>

export const IssueLinkTypeSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description(
          "The ID of the issue link type and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is the type of issue link. Required on create when `name` isn't provided. Otherwise, read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is read only.",
        ),
      ),
      inward: v.pipe(
        v.string(),
        v.description(
          'The description of the issue link type inward link and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "The name of the issue link type and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is the type of issue link. Required on create when `id` isn't provided. Otherwise, read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.",
        ),
      ),
      outward: v.pipe(
        v.string(),
        v.description(
          'The description of the issue link type outward link and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.',
        ),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the issue link type. Read only.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'This object is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it defines and reports on the type of link between the issues. Find a list of issue link types with [Get issue link types](#api-rest-api-3-issueLinkType-get).\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it defines and reports on issue link types.',
  ),
)

export type IssueLinkType = v.InferOutput<typeof IssueLinkTypeSchema>

export const IssueLinkSchema = v.pipe(
  v.strictObject({
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the issue link.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    inwardIssue: v.pipe(
      LinkedIssueSchema,
      v.description(
        'Provides details about the linked issue. If presenting this link in a user interface, use the `inward` field of the issue link type to label the link.',
      ),
    ),
    outwardIssue: v.pipe(
      LinkedIssueSchema,
      v.description(
        'Provides details about the linked issue. If presenting this link in a user interface, use the `outward` field of the issue link type to label the link.',
      ),
    ),
    self: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the issue link.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    type: v.pipe(IssueLinkTypeSchema, v.description('The type of link between the issues.')),
  }),
  v.description('Details of a link between issues.'),
)

export type IssueLink = v.InferOutput<typeof IssueLinkSchema>

export const IssueLinkTypesSchema = v.pipe(
  v.partial(
    v.strictObject({
      issueLinkTypes: v.pipe(
        v.array(IssueLinkTypeSchema),
        v.description('The issue link type bean.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A list of issue link type beans.'),
)

export type IssueLinkTypes = v.InferOutput<typeof IssueLinkTypesSchema>

export const IssueListSchema = v.pipe(
  v.strictObject({
    issueIds: v.pipe(v.array(v.string()), v.description('The list of issue IDs.')),
  }),
  v.description('A list of issue IDs.'),
)

export type IssueList = v.InferOutput<typeof IssueListSchema>

export const IssueMatchesForJQLSchema = v.pipe(
  v.strictObject({
    errors: v.pipe(
      v.pipe(
        v.array(v.pipe(v.string(), v.description('A list of errors.'))),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('A list of errors.'),
    ),
    matchedIssues: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('A list of issue IDs.'),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('A list of issue IDs.'),
    ),
  }),
  v.description(
    'A list of the issues matched to a JQL query or details of errors encountered during matching.',
  ),
)

export type IssueMatchesForJQL = v.InferOutput<typeof IssueMatchesForJQLSchema>

export const IssueMatchesSchema = v.pipe(
  v.strictObject({ matches: v.array(IssueMatchesForJQLSchema) }),
  v.description(
    'A list of matched issues or errors for each JQL query, in the order the JQL queries were passed.',
  ),
)

export type IssueMatches = v.InferOutput<typeof IssueMatchesSchema>

export const SuggestedIssueSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the issue.'),
        v.metadata({ readOnly: true }),
      ),
      img: v.pipe(
        v.string(),
        v.description("The URL of the issue type's avatar."),
        v.metadata({ readOnly: true }),
      ),
      key: v.pipe(
        v.string(),
        v.description('The key of the issue.'),
        v.metadata({ readOnly: true }),
      ),
      keyHtml: v.pipe(
        v.string(),
        v.description('The key of the issue in HTML format.'),
        v.metadata({ readOnly: true }),
      ),
      summary: v.pipe(
        v.string(),
        v.description(
          'The phrase containing the query string in HTML format, with the string highlighted with HTML bold tags.',
        ),
        v.metadata({ readOnly: true }),
      ),
      summaryText: v.pipe(
        v.string(),
        v.description('The phrase containing the query string, as plain text.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('An issue suggested for use in the issue picker auto-completion.'),
)

export type SuggestedIssue = v.InferOutput<typeof SuggestedIssueSchema>

export const IssuePickerSuggestionsIssueTypeSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description('The ID of the type of issues suggested for use in auto-completion.'),
        v.metadata({ readOnly: true }),
      ),
      issues: v.pipe(
        v.array(SuggestedIssueSchema),
        v.description('A list of issues suggested for use in auto-completion.'),
        v.metadata({ readOnly: true }),
      ),
      label: v.pipe(
        v.string(),
        v.description('The label of the type of issues suggested for use in auto-completion.'),
        v.metadata({ readOnly: true }),
      ),
      msg: v.pipe(
        v.string(),
        v.description(
          'If no issue suggestions are found, returns a message indicating no suggestions were found,',
        ),
        v.metadata({ readOnly: true }),
      ),
      sub: v.pipe(
        v.string(),
        v.description(
          'If issue suggestions are found, returns a message indicating the number of issues suggestions found and returned.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A type of issue suggested for use in auto-completion.'),
)

export type IssuePickerSuggestionsIssueType = v.InferOutput<
  typeof IssuePickerSuggestionsIssueTypeSchema
>

export const IssuePickerSuggestionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      sections: v.pipe(
        v.array(IssuePickerSuggestionsIssueTypeSchema),
        v.description('A list of issues for an issue type suggested for use in auto-completion.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A list of issues suggested for use in auto-completion.'),
)

export type IssuePickerSuggestions = v.InferOutput<typeof IssuePickerSuggestionsSchema>

export const PermissionHolderSchema = v.pipe(
  v.strictObject({
    expand: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Expand options that include additional permission holder details in the response.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    parameter: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "As a group's name can change, use of `value` is recommended. The identifier associated withthe `type` value that defines the holder of the permission.",
        ),
      ),
    ),
    type: v.pipe(v.string(), v.description('The type of permission holder.')),
    value: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The identifier associated with the `type` value that defines the holder of the permission.',
        ),
      ),
    ),
  }),
  v.description(
    'Details of a user, group, field, or project role that holds a permission. See [Holder object](../api-group-permission-schemes/#holder-object) in *Get all permission schemes* for more information.',
  ),
)

export type PermissionHolder = v.InferOutput<typeof PermissionHolderSchema>

export const IssueSecurityLevelMemberSchema = v.pipe(
  v.strictObject({
    holder: v.pipe(
      PermissionHolderSchema,
      v.description(
        'The user or group being granted the permission. It consists of a `type` and a type-dependent `parameter`. See [Holder object](../api-group-permission-schemes/#holder-object) in *Get all permission schemes* for more information.',
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the issue security level member.'),
    ),
    issueSecurityLevelId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the issue security level.'),
    ),
  }),
  v.description('Issue security level member.'),
)

export type IssueSecurityLevelMember = v.InferOutput<typeof IssueSecurityLevelMemberSchema>

export const IssueTypeCreateBeanSchema = v.strictObject({
  description: v.optional(v.pipe(v.string(), v.description('The description of the issue type.'))),
  hierarchyLevel: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The hierarchy level of the issue type. Use:\n\n *  `-1` for Subtask.\n *  `0` for Base.\n\nDefaults to `0`.',
      ),
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description('The unique name for the issue type. The maximum length is 60 characters.'),
  ),
  type: v.optional(
    v.pipe(
      v.picklist(['subtask', 'standard']),
      v.description(
        'Deprecated. Use `hierarchyLevel` instead. See the [deprecation notice](https://community.developer.atlassian.com/t/deprecation-of-the-epic-link-parent-link-and-other-related-fields-in-rest-apis-and-webhooks/54048) for details.\n\nWhether the issue type is `subtype` or `standard`. Defaults to `standard`.',
      ),
    ),
  ),
})

export type IssueTypeCreateBean = v.InferOutput<typeof IssueTypeCreateBeanSchema>

export const IssueTypeIdsSchema = v.pipe(
  v.strictObject({
    issueTypeIds: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
      v.description('The list of issue type IDs.'),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.description('The list of issue type IDs.'),
)

export type IssueTypeIds = v.InferOutput<typeof IssueTypeIdsSchema>

export const IssueTypeIdsToRemoveSchema = v.pipe(
  v.strictObject({
    issueTypeIds: v.pipe(
      v.array(v.string()),
      v.description(
        'The list of issue type IDs. Must contain unique values not longer than 255 characters and not be empty. Maximum of 100 IDs.',
      ),
    ),
  }),
  v.description('The list of issue type IDs to be removed from the field configuration scheme.'),
)

export type IssueTypeIdsToRemove = v.InferOutput<typeof IssueTypeIdsToRemoveSchema>

export const IssueTypeInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      avatarId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The avatar of the issue type.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the issue type.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the issue type.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details of an issue type.'),
)

export type IssueTypeInfo = v.InferOutput<typeof IssueTypeInfoSchema>

export const IssueTypeSchemeSchema = v.pipe(
  v.strictObject({
    defaultIssueTypeId: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the default issue type of the issue type scheme.'),
      ),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description('The description of the issue type scheme.')),
    ),
    id: v.pipe(v.string(), v.description('The ID of the issue type scheme.')),
    isDefault: v.optional(
      v.pipe(v.boolean(), v.description('Whether the issue type scheme is the default.')),
    ),
    name: v.pipe(v.string(), v.description('The name of the issue type scheme.')),
  }),
  v.description('Details of an issue type scheme.'),
)

export type IssueTypeScheme = v.InferOutput<typeof IssueTypeSchemeSchema>

export const IssueTypeSchemeDetailsSchema = v.pipe(
  v.strictObject({
    defaultIssueTypeId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID of the default issue type of the issue type scheme. This ID must be included in `issueTypeIds`.',
        ),
        v.metadata({ writeOnly: true }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The description of the issue type scheme. The maximum length is 4000 characters.',
        ),
        v.metadata({ writeOnly: true }),
      ),
    ),
    issueTypeIds: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
      v.description(
        'The list of issue types IDs of the issue type scheme. At least one standard issue type ID is required.',
      ),
      v.metadata({ writeOnly: true }),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the issue type scheme. The name must be unique. The maximum length is 255 characters.',
      ),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.description('Details of an issue type scheme and its associated issue types.'),
)

export type IssueTypeSchemeDetails = v.InferOutput<typeof IssueTypeSchemeDetailsSchema>

export const IssueTypeSchemeIDSchema = v.pipe(
  v.strictObject({
    issueTypeSchemeId: v.pipe(
      v.string(),
      v.description('The ID of the issue type scheme.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('The ID of an issue type scheme.'),
)

export type IssueTypeSchemeID = v.InferOutput<typeof IssueTypeSchemeIDSchema>

export const IssueTypeSchemeMappingSchema = v.pipe(
  v.strictObject({
    issueTypeId: v.pipe(v.string(), v.description('The ID of the issue type.')),
    issueTypeSchemeId: v.pipe(v.string(), v.description('The ID of the issue type scheme.')),
  }),
  v.description('Issue type scheme item.'),
)

export type IssueTypeSchemeMapping = v.InferOutput<typeof IssueTypeSchemeMappingSchema>

export const IssueTypeSchemeProjectAssociationSchema = v.pipe(
  v.strictObject({
    issueTypeSchemeId: v.pipe(
      v.string(),
      v.description('The ID of the issue type scheme.'),
      v.metadata({ writeOnly: true }),
    ),
    projectId: v.pipe(
      v.string(),
      v.description('The ID of the project.'),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.description('Details of the association between an issue type scheme and project.'),
)

export type IssueTypeSchemeProjectAssociation = v.InferOutput<
  typeof IssueTypeSchemeProjectAssociationSchema
>

export const IssueTypeSchemeProjectsSchema = v.pipe(
  v.strictObject({
    issueTypeScheme: v.pipe(
      IssueTypeSchemeSchema,
      v.description('Details of an issue type scheme.'),
    ),
    projectIds: v.pipe(
      v.array(v.string()),
      v.description('The IDs of the projects using the issue type scheme.'),
    ),
  }),
  v.description('Issue type scheme with a list of the projects that use it.'),
)

export type IssueTypeSchemeProjects = v.InferOutput<typeof IssueTypeSchemeProjectsSchema>

export const IssueTypeSchemeUpdateDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      defaultIssueTypeId: v.pipe(
        v.string(),
        v.description('The ID of the default issue type of the issue type scheme.'),
        v.metadata({ writeOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The description of the issue type scheme. The maximum length is 4000 characters.',
        ),
        v.metadata({ writeOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the issue type scheme. The name must be unique. The maximum length is 255 characters.',
        ),
        v.metadata({ writeOnly: true }),
      ),
    }),
  ),
  v.description(
    'Details of the name, description, and default issue type for an issue type scheme.',
  ),
)

export type IssueTypeSchemeUpdateDetails = v.InferOutput<typeof IssueTypeSchemeUpdateDetailsSchema>

export const IssueTypeScreenSchemeSchema = v.pipe(
  v.strictObject({
    description: v.optional(
      v.pipe(v.string(), v.description('The description of the issue type screen scheme.')),
    ),
    id: v.pipe(v.string(), v.description('The ID of the issue type screen scheme.')),
    name: v.pipe(v.string(), v.description('The name of the issue type screen scheme.')),
  }),
  v.description('Details of an issue type screen scheme.'),
)

export type IssueTypeScreenScheme = v.InferOutput<typeof IssueTypeScreenSchemeSchema>

export const IssueTypeScreenSchemeMappingSchema = v.pipe(
  v.strictObject({
    issueTypeId: v.pipe(
      v.string(),
      v.description(
        'The ID of the issue type or *default*. Only issue types used in classic projects are accepted. An entry for *default* must be provided and defines the mapping for all issue types without a screen scheme.',
      ),
      v.metadata({ writeOnly: true }),
    ),
    screenSchemeId: v.pipe(
      v.string(),
      v.description(
        'The ID of the screen scheme. Only screen schemes used in classic projects are accepted.',
      ),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.description('The IDs of the screen schemes for the issue type IDs.'),
  v.metadata({ writeOnly: true }),
)

export type IssueTypeScreenSchemeMapping = v.InferOutput<typeof IssueTypeScreenSchemeMappingSchema>

export const IssueTypeScreenSchemeDetailsSchema = v.pipe(
  v.strictObject({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The description of the issue type screen scheme. The maximum length is 255 characters.',
        ),
        v.metadata({ writeOnly: true }),
      ),
    ),
    issueTypeMappings: v.pipe(
      v.array(IssueTypeScreenSchemeMappingSchema),
      v.description(
        'The IDs of the screen schemes for the issue type IDs and *default*. A *default* entry is required to create an issue type screen scheme, it defines the mapping for all issue types without a screen scheme.',
      ),
      v.metadata({ writeOnly: true }),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the issue type screen scheme. The name must be unique. The maximum length is 255 characters.',
      ),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.description('The details of an issue type screen scheme.'),
)

export type IssueTypeScreenSchemeDetails = v.InferOutput<typeof IssueTypeScreenSchemeDetailsSchema>

export const IssueTypeScreenSchemeIdSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.string(),
      v.description('The ID of the issue type screen scheme.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('The ID of an issue type screen scheme.'),
)

export type IssueTypeScreenSchemeId = v.InferOutput<typeof IssueTypeScreenSchemeIdSchema>

export const IssueTypeScreenSchemeItemSchema = v.pipe(
  v.strictObject({
    issueTypeId: v.pipe(
      v.string(),
      v.description(
        "The ID of the issue type or *default*. Only issue types used in classic projects are accepted. When creating an issue screen scheme, an entry for *default* must be provided and defines the mapping for all issue types without a screen scheme. Otherwise, a *default* entry can't be provided.",
      ),
    ),
    issueTypeScreenSchemeId: v.pipe(
      v.string(),
      v.description('The ID of the issue type screen scheme.'),
    ),
    screenSchemeId: v.pipe(v.string(), v.description('The ID of the screen scheme.')),
  }),
  v.description('The screen scheme for an issue type.'),
)

export type IssueTypeScreenSchemeItem = v.InferOutput<typeof IssueTypeScreenSchemeItemSchema>

export const IssueTypeScreenSchemeMappingDetailsSchema = v.pipe(
  v.strictObject({
    issueTypeMappings: v.pipe(
      v.array(IssueTypeScreenSchemeMappingSchema),
      v.description(
        'The list of issue type to screen scheme mappings. A *default* entry cannot be specified because a default entry is added when an issue type screen scheme is created.',
      ),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.description('A list of issue type screen scheme mappings.'),
)

export type IssueTypeScreenSchemeMappingDetails = v.InferOutput<
  typeof IssueTypeScreenSchemeMappingDetailsSchema
>

export const IssueTypeScreenSchemeProjectAssociationSchema = v.pipe(
  v.partial(
    v.strictObject({
      issueTypeScreenSchemeId: v.pipe(
        v.string(),
        v.description('The ID of the issue type screen scheme.'),
        v.metadata({ writeOnly: true }),
      ),
      projectId: v.pipe(
        v.string(),
        v.description('The ID of the project.'),
        v.metadata({ writeOnly: true }),
      ),
    }),
  ),
  v.description('Associated issue type screen scheme and project.'),
)

export type IssueTypeScreenSchemeProjectAssociation = v.InferOutput<
  typeof IssueTypeScreenSchemeProjectAssociationSchema
>

export const IssueTypeScreenSchemeUpdateDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.pipe(
        v.string(),
        v.description(
          'The description of the issue type screen scheme. The maximum length is 255 characters.',
        ),
        v.metadata({ writeOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the issue type screen scheme. The name must be unique. The maximum length is 255 characters.',
        ),
        v.metadata({ writeOnly: true }),
      ),
    }),
  ),
  v.description('Details of an issue type screen scheme.'),
)

export type IssueTypeScreenSchemeUpdateDetails = v.InferOutput<
  typeof IssueTypeScreenSchemeUpdateDetailsSchema
>

export const IssueTypeScreenSchemesProjectsSchema = v.pipe(
  v.strictObject({
    issueTypeScreenScheme: v.pipe(
      IssueTypeScreenSchemeSchema,
      v.description('Details of an issue type screen scheme.'),
    ),
    projectIds: v.pipe(
      v.array(v.string()),
      v.description('The IDs of the projects using the issue type screen scheme.'),
    ),
  }),
  v.description('Issue type screen scheme with a list of the projects that use it.'),
)

export type IssueTypeScreenSchemesProjects = v.InferOutput<
  typeof IssueTypeScreenSchemesProjectsSchema
>

export const IssueTypeToContextMappingSchema = v.pipe(
  v.strictObject({
    contextId: v.pipe(v.string(), v.description('The ID of the context.')),
    isAnyIssueType: v.optional(
      v.pipe(v.boolean(), v.description('Whether the context is mapped to any issue type.')),
    ),
    issueTypeId: v.optional(v.pipe(v.string(), v.description('The ID of the issue type.'))),
  }),
  v.description('Mapping of an issue type to a context.'),
)

export type IssueTypeToContextMapping = v.InferOutput<typeof IssueTypeToContextMappingSchema>

export const IssueTypeUpdateBeanSchema = v.partial(
  v.strictObject({
    avatarId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of an issue type avatar.'),
    ),
    description: v.pipe(v.string(), v.description('The description of the issue type.')),
    name: v.pipe(
      v.string(),
      v.description('The unique name for the issue type. The maximum length is 60 characters.'),
    ),
  }),
)

export type IssueTypeUpdateBean = v.InferOutput<typeof IssueTypeUpdateBeanSchema>

export const IssueTypeWithStatusSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.string(),
      v.description('The ID of the issue type.'),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the issue type.'),
      v.metadata({ readOnly: true }),
    ),
    self: v.pipe(
      v.string(),
      v.description("The URL of the issue type's status details."),
      v.metadata({ readOnly: true }),
    ),
    statuses: v.pipe(
      v.array(StatusDetailsSchema),
      v.description('List of status details for the issue type.'),
      v.metadata({ readOnly: true }),
    ),
    subtask: v.pipe(
      v.boolean(),
      v.description('Whether this issue type represents subtasks.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('Status details for an issue type.'),
)

export type IssueTypeWithStatus = v.InferOutput<typeof IssueTypeWithStatusSchema>

export const IssueTypeWorkflowMappingSchema = v.pipe(
  v.partial(
    v.strictObject({
      issueType: v.pipe(
        v.string(),
        v.description(
          'The ID of the issue type. Not required if updating the issue type-workflow mapping.',
        ),
      ),
      updateDraftIfNeeded: v.pipe(
        v.boolean(),
        v.description(
          'Set to true to create or update the draft of a workflow scheme and update the mapping in the draft, when the workflow scheme cannot be edited. Defaults to `false`. Only applicable when updating the workflow-issue types mapping.',
        ),
      ),
      workflow: v.pipe(v.string(), v.description('The name of the workflow.')),
    }),
  ),
  v.description('Details about the mapping between an issue type and a workflow.'),
)

export type IssueTypeWorkflowMapping = v.InferOutput<typeof IssueTypeWorkflowMappingSchema>

export const IssueTypesWorkflowMappingSchema = v.pipe(
  v.partial(
    v.strictObject({
      defaultMapping: v.pipe(
        v.boolean(),
        v.description('Whether the workflow is the default workflow for the workflow scheme.'),
      ),
      issueTypes: v.pipe(v.array(v.string()), v.description('The list of issue type IDs.')),
      updateDraftIfNeeded: v.pipe(
        v.boolean(),
        v.description(
          'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new workflow-issue types mapping. Defaults to `false`.',
        ),
      ),
      workflow: v.pipe(
        v.string(),
        v.description(
          'The name of the workflow. Optional if updating the workflow-issue types mapping.',
        ),
      ),
    }),
  ),
  v.description('Details about the mapping between issue types and a workflow.'),
)

export type IssueTypesWorkflowMapping = v.InferOutput<typeof IssueTypesWorkflowMappingSchema>

export const IssueUpdateDetailsSchema = v.pipe(
  v.partial(
    v.looseObject({
      fields: v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          'List of issue screen fields to update, specifying the sub-field to update and its value for each field. This field provides a straightforward option when setting a sub-field. When multiple sub-fields or other operations are required, use `update`. Fields included in here cannot be included in `update`.',
        ),
      ),
      historyMetadata: v.pipe(
        HistoryMetadataSchema,
        v.description('Additional issue history details.'),
      ),
      properties: v.pipe(
        v.array(EntityPropertySchema),
        v.description('Details of issue properties to be add or update.'),
      ),
      transition: v.pipe(
        IssueTransitionSchema,
        v.description(
          'Details of a transition. Required when performing a transition, optional when creating or editing an issue.',
        ),
      ),
      update: v.pipe(
        v.record(v.string(), v.array(FieldUpdateOperationSchema)),
        v.description(
          'A Map containing the field field name and a list of operations to perform on the issue screen field. Note that fields included in here cannot be included in `fields`.',
        ),
      ),
    }),
  ),
  v.description('Details of an issue update request.'),
)

export type IssueUpdateDetails = v.InferOutput<typeof IssueUpdateDetailsSchema>

export const IssuesAndJQLQueriesSchema = v.pipe(
  v.strictObject({
    issueIds: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('A list of issue IDs.'),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('A list of issue IDs.'),
    ),
    jqls: v.pipe(
      v.array(v.pipe(v.string(), v.description('A list of JQL queries.'))),
      v.description('A list of JQL queries.'),
    ),
  }),
  v.description('List of issues and JQL queries.'),
)

export type IssuesAndJQLQueries = v.InferOutput<typeof IssuesAndJQLQueriesSchema>

export const IssuesJqlMetaDataBeanSchema = v.pipe(
  v.strictObject({
    count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of issues that were loaded in this evaluation.'),
    ),
    maxResults: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The maximum number of issues that could be loaded in this evaluation.'),
    ),
    startAt: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The index of the first issue.'),
    ),
    totalCount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The total number of issues the JQL returned.'),
    ),
    validationWarnings: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Any warnings related to the JQL query. Present only if the validation mode was set to `warn`.',
        ),
      ),
    ),
  }),
  v.description('The description of the page of issues loaded by the provided JQL query.'),
)

export type IssuesJqlMetaDataBean = v.InferOutput<typeof IssuesJqlMetaDataBeanSchema>

export const IssuesMetaBeanSchema = v.pipe(
  v.partial(v.strictObject({ jql: IssuesJqlMetaDataBeanSchema })),
  v.description('Meta data describing the `issues` context variable.'),
)

export type IssuesMetaBean = v.InferOutput<typeof IssuesMetaBeanSchema>

export const IssuesUpdateBeanSchema = v.partial(
  v.looseObject({ issueUpdates: v.array(IssueUpdateDetailsSchema) }),
)

export type IssuesUpdateBean = v.InferOutput<typeof IssuesUpdateBeanSchema>

export const JQLPersonalDataMigrationRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      queryStrings: v.pipe(
        v.array(v.string()),
        v.description('A list of queries with user identifiers. Maximum of 100 queries.'),
      ),
    }),
  ),
  v.description('The JQL queries to be converted.'),
)

export type JQLPersonalDataMigrationRequest = v.InferOutput<
  typeof JQLPersonalDataMigrationRequestSchema
>

export const JQLReferenceDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      jqlReservedWords: v.pipe(
        v.array(v.string()),
        v.description('List of JQL query reserved words.'),
      ),
      visibleFieldNames: v.pipe(
        v.array(FieldReferenceDataSchema),
        v.description('List of fields usable in JQL queries.'),
      ),
      visibleFunctionNames: v.pipe(
        v.array(FunctionReferenceDataSchema),
        v.description('List of functions usable in JQL queries.'),
      ),
    }),
  ),
  v.description('Lists of JQL reference data.'),
)

export type JQLReferenceData = v.InferOutput<typeof JQLReferenceDataSchema>

export const JexpJqlIssuesSchema = v.pipe(
  v.strictObject({
    maxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of issues to return from the JQL query. Inspect `meta.issues.jql.maxResults` in the response to ensure the maximum value has not been exceeded.',
        ),
      ),
    ),
    query: v.optional(v.pipe(v.string(), v.description('The JQL query.'))),
    startAt: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first issue to return from the JQL query.'),
      ),
    ),
    validation: v.pipe(
      v.optional(v.picklist(['strict', 'warn', 'none']), 'strict'),
      v.description('Determines how to validate the JQL query and treat the validation results.'),
    ),
  }),
  v.description(
    'The JQL specifying the issues available in the evaluated Jira expression under the `issues` context variable. Not all issues returned by the JQL query are loaded, only those described by the `startAt` and `maxResults` properties. To determine whether it is necessary to iterate to ensure all the issues returned by the JQL query are evaluated, inspect `meta.issues.jql.count` in the response.',
  ),
)

export type JexpJqlIssues = v.InferOutput<typeof JexpJqlIssuesSchema>

export const JexpIssuesSchema = v.pipe(
  v.partial(
    v.strictObject({
      jql: v.pipe(
        JexpJqlIssuesSchema,
        v.description(
          'The JQL query that specifies the set of issues available in the Jira expression.',
        ),
      ),
    }),
  ),
  v.description(
    'The JQL specifying the issues available in the evaluated Jira expression under the `issues` context variable.',
  ),
)

export type JexpIssues = v.InferOutput<typeof JexpIssuesSchema>

export const JiraExpressionComplexitySchema = v.pipe(
  v.strictObject({
    expensiveOperations: v.pipe(
      v.string(),
      v.description(
        'Information that can be used to determine how many [expensive operations](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#expensive-operations) the evaluation of the expression will perform. This information may be a formula or number. For example:\n\n *  `issues.map(i => i.comments)` performs as many expensive operations as there are issues on the issues list. So this parameter returns `N`, where `N` is the size of issue list.\n *  `new Issue(10010).comments` gets comments for one issue, so its complexity is `2` (`1` to retrieve issue 10010 from the database plus `1` to get its comments).',
      ),
    ),
    variables: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.string(),
            v.description(
              'Variables used in the formula, mapped to the parts of the expression they refer to.',
            ),
          ),
        ),
        v.description(
          'Variables used in the formula, mapped to the parts of the expression they refer to.',
        ),
      ),
    ),
  }),
  v.description('Details about the complexity of the analysed Jira expression.'),
)

export type JiraExpressionComplexity = v.InferOutput<typeof JiraExpressionComplexitySchema>

export const JiraExpressionValidationErrorSchema = v.pipe(
  v.strictObject({
    column: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The text column in which the error occurred.'),
      ),
    ),
    expression: v.optional(
      v.pipe(v.string(), v.description('The part of the expression in which the error occurred.')),
    ),
    line: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The text line in which the error occurred.'),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description('Details about the error.'),
      v.metadata({
        examples: [
          '!, -, typeof, (, IDENTIFIER, null, true, false, NUMBER, STRING, TEMPLATE_LITERAL, new, [ or { expected, > encountered.',
        ],
      }),
    ),
    type: v.pipe(v.picklist(['syntax', 'type', 'other']), v.description('The error type.')),
  }),
  v.description(
    'Details about syntax and type errors. The error details apply to the entire expression, unless the object includes:\n\n *  `line` and `column`\n *  `expression`',
  ),
)

export type JiraExpressionValidationError = v.InferOutput<
  typeof JiraExpressionValidationErrorSchema
>

export const JiraExpressionAnalysisSchema = v.pipe(
  v.strictObject({
    complexity: v.optional(JiraExpressionComplexitySchema),
    errors: v.optional(
      v.pipe(
        v.array(JiraExpressionValidationErrorSchema),
        v.description('A list of validation errors. Not included if the expression is valid.'),
      ),
    ),
    expression: v.pipe(v.string(), v.description('The analysed expression.')),
    type: v.optional(
      v.pipe(v.string(), v.description('EXPERIMENTAL. The inferred type of the expression.')),
    ),
    valid: v.pipe(
      v.boolean(),
      v.description(
        'Whether the expression is valid and the interpreter will evaluate it. Note that the expression may fail at runtime (for example, if it executes too many expensive operations).',
      ),
    ),
  }),
  v.description('Details about the analysed Jira expression.'),
)

export type JiraExpressionAnalysis = v.InferOutput<typeof JiraExpressionAnalysisSchema>

export const JiraExpressionEvalContextBeanSchema = v.partial(
  v.strictObject({
    board: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The ID of the board that is available under the `board` variable when evaluating the expression.',
      ),
    ),
    custom: v.pipe(
      v.array(CustomContextVariableSchema),
      v.description(
        'Custom context variables and their types. These variable types are available for use in a custom context:\n\n *  `user`: A [user](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#user) specified as an Atlassian account ID.\n *  `issue`: An [issue](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue) specified by ID or key. All the fields of the issue object are available in the Jira expression.\n *  `json`: A JSON object containing custom content.\n *  `list`: A JSON list of `user`, `issue`, or `json` variable types.',
      ),
    ),
    customerRequest: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The ID of the customer request that is available under the `customerRequest` variable when evaluating the expression. This is the same as the ID of the underlying Jira issue, but the customer request context variable will have a different type.',
      ),
    ),
    issue: v.pipe(
      IdOrKeyBeanSchema,
      v.description(
        'The issue that is available under the `issue` variable when evaluating the expression.',
      ),
    ),
    issues: v.pipe(
      JexpIssuesSchema,
      v.description(
        'The collection of issues that is available under the `issues` variable when evaluating the expression.',
      ),
    ),
    project: v.pipe(
      IdOrKeyBeanSchema,
      v.description(
        'The project that is available under the `project` variable when evaluating the expression.',
      ),
    ),
    serviceDesk: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The ID of the service desk that is available under the `serviceDesk` variable when evaluating the expression.',
      ),
    ),
    sprint: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The ID of the sprint that is available under the `sprint` variable when evaluating the expression.',
      ),
    ),
  }),
)

export type JiraExpressionEvalContextBean = v.InferOutput<
  typeof JiraExpressionEvalContextBeanSchema
>

export const JiraExpressionEvalRequestBeanSchema = v.strictObject({
  context: v.optional(
    v.pipe(
      JiraExpressionEvalContextBeanSchema,
      v.description('The context in which the Jira expression is evaluated.'),
    ),
  ),
  expression: v.pipe(
    v.string(),
    v.description('The Jira expression to evaluate.'),
    v.metadata({
      examples: [
        '{ key: issue.key, type: issue.issueType.name, links: issue.links.map(link => link.linkedIssue.id) }',
      ],
    }),
  ),
})

export type JiraExpressionEvalRequestBean = v.InferOutput<
  typeof JiraExpressionEvalRequestBeanSchema
>

export const JiraExpressionsComplexityValueBeanSchema = v.strictObject({
  limit: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The maximum allowed complexity. The evaluation will fail if this value is exceeded.',
    ),
  ),
  value: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The complexity value of the current expression.'),
  ),
})

export type JiraExpressionsComplexityValueBean = v.InferOutput<
  typeof JiraExpressionsComplexityValueBeanSchema
>

export const JiraExpressionsComplexityBeanSchema = v.strictObject({
  beans: v.pipe(
    JiraExpressionsComplexityValueBeanSchema,
    v.description('The number of Jira REST API beans returned in the response.'),
  ),
  expensiveOperations: v.pipe(
    JiraExpressionsComplexityValueBeanSchema,
    v.description(
      'The number of expensive operations executed while evaluating the expression. Expensive operations are those that load additional data, such as entity properties, comments, or custom fields.',
    ),
  ),
  primitiveValues: v.pipe(
    JiraExpressionsComplexityValueBeanSchema,
    v.description('The number of primitive values returned in the response.'),
  ),
  steps: v.pipe(
    JiraExpressionsComplexityValueBeanSchema,
    v.description(
      'The number of steps it took to evaluate the expression, where a step is a high-level operation performed by the expression. A step is an operation such as arithmetic, accessing a property, accessing a context variable, or calling a function.',
    ),
  ),
})

export type JiraExpressionsComplexityBean = v.InferOutput<
  typeof JiraExpressionsComplexityBeanSchema
>

export const JiraExpressionEvaluationMetaDataBeanSchema = v.partial(
  v.strictObject({
    complexity: v.pipe(
      JiraExpressionsComplexityBeanSchema,
      v.description(
        'Contains information about the expression complexity. For example, the number of steps it took to evaluate the expression.',
      ),
    ),
    issues: v.pipe(
      IssuesMetaBeanSchema,
      v.description(
        'Contains information about the `issues` variable in the context. For example, is the issues were loaded with JQL, information about the page will be included here.',
      ),
    ),
  }),
)

export type JiraExpressionEvaluationMetaDataBean = v.InferOutput<
  typeof JiraExpressionEvaluationMetaDataBeanSchema
>

export const JiraExpressionForAnalysisSchema = v.pipe(
  v.strictObject({
    contextVariables: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.string(),
            v.description(
              'Context variables and their types. The type checker assumes that <a href="https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#context-variables">common context variables</a>, such as <code>issue</code> or <code>project</code>, are available in context and sets their type. Use this property to override the default types or provide details of new variables.',
            ),
          ),
        ),
        v.description(
          'Context variables and their types. The type checker assumes that [common context variables](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#context-variables), such as `issue` or `project`, are available in context and sets their type. Use this property to override the default types or provide details of new variables.',
        ),
      ),
    ),
    expressions: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.description('The list of Jira expressions to analyse.'),
          v.metadata({ examples: ["issues.map(issue => issue.properties['property_key'])"] }),
        ),
      ),
      v.description('The list of Jira expressions to analyse.'),
      v.metadata({ examples: ["issues.map(issue => issue.properties['property_key'])"] }),
    ),
  }),
  v.description('Details of Jira expressions for analysis.'),
)

export type JiraExpressionForAnalysis = v.InferOutput<typeof JiraExpressionForAnalysisSchema>

export const JiraExpressionResultSchema = v.pipe(
  v.strictObject({
    meta: v.optional(
      v.pipe(
        JiraExpressionEvaluationMetaDataBeanSchema,
        v.description('Contains various characteristics of the performed expression evaluation.'),
      ),
    ),
    value: v.pipe(
      v.any(),
      v.description(
        "The value of the evaluated expression. It may be a primitive JSON value or a Jira REST API object. (Some expressions do not produce any meaningful results—for example, an expression that returns a lambda function—if that's the case a simple string representation is returned. These string representations should not be relied upon and may change without notice.)",
      ),
    ),
  }),
  v.description('The result of evaluating a Jira expression.'),
)

export type JiraExpressionResult = v.InferOutput<typeof JiraExpressionResultSchema>

export const JiraExpressionsAnalysisSchema = v.pipe(
  v.strictObject({
    results: v.pipe(
      v.array(JiraExpressionAnalysisSchema),
      v.description('The results of Jira expressions analysis.'),
    ),
  }),
  v.description('Details about the analysed Jira expression.'),
)

export type JiraExpressionsAnalysis = v.InferOutput<typeof JiraExpressionsAnalysisSchema>

export const ProjectIdSchema = v.pipe(
  v.strictObject({ id: v.pipe(v.string(), v.description('The ID of the project.')) }),
  v.description('Project ID details.'),
)

export type ProjectId = v.InferOutput<typeof ProjectIdSchema>

export const StatusScopeSchema = v.pipe(
  v.strictObject({
    project: v.optional(ProjectIdSchema),
    type: v.pipe(
      v.picklist(['PROJECT', 'GLOBAL']),
      v.description(
        'The scope of the status. `GLOBAL` for company-managed projects and `PROJECT` for team-managed projects.',
      ),
    ),
  }),
  v.description('The scope of the status.'),
)

export type StatusScope = v.InferOutput<typeof StatusScopeSchema>

export const ProjectIssueTypesSchema = v.pipe(
  v.partial(
    v.strictObject({
      issueTypes: v.pipe(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('IDs of the issue types'))),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('IDs of the issue types'),
      ),
      project: ProjectIdSchema,
    }),
  ),
  v.description(
    'Projects and issue types where the status is used. Only available if the `usages` expand is requested.',
  ),
)

export type ProjectIssueTypes = v.InferOutput<typeof ProjectIssueTypesSchema>

export const JiraStatusSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.pipe(v.string(), v.description('The description of the status.')),
      id: v.pipe(v.string(), v.description('The ID of the status.')),
      name: v.pipe(v.string(), v.description('The name of the status.')),
      scope: StatusScopeSchema,
      statusCategory: v.pipe(
        v.picklist(['TODO', 'IN_PROGRESS', 'DONE']),
        v.description('The category of the status.'),
      ),
      usages: v.pipe(
        v.pipe(
          v.array(ProjectIssueTypesSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'Projects and issue types where the status is used. Only available if the `usages` expand is requested.',
        ),
      ),
    }),
  ),
  v.description('Details of a status.'),
)

export type JiraStatus = v.InferOutput<typeof JiraStatusSchema>

export const JqlFunctionPrecomputationBeanSchema = v.pipe(
  v.partial(
    v.strictObject({
      arguments: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        v.metadata({ readOnly: true }),
      ),
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      field: v.pipe(v.string(), v.metadata({ readOnly: true })),
      functionKey: v.pipe(v.string(), v.metadata({ readOnly: true })),
      functionName: v.pipe(v.string(), v.metadata({ readOnly: true })),
      id: v.pipe(v.string(), v.metadata({ readOnly: true })),
      operator: v.pipe(v.string(), v.metadata({ readOnly: true })),
      updated: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      used: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      value: v.pipe(v.string(), v.metadata({ readOnly: true })),
    }),
  ),
  v.description('Jql function precomputation.'),
)

export type JqlFunctionPrecomputationBean = v.InferOutput<
  typeof JqlFunctionPrecomputationBeanSchema
>

export const JqlFunctionPrecomputationUpdateBeanSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ writeOnly: true }),
    ),
    value: v.pipe(v.string(), v.metadata({ writeOnly: true })),
  }),
  v.description('Precomputation id and its new value.'),
  v.metadata({ writeOnly: true }),
)

export type JqlFunctionPrecomputationUpdateBean = v.InferOutput<
  typeof JqlFunctionPrecomputationUpdateBeanSchema
>

export const JqlFunctionPrecomputationUpdateRequestBeanSchema = v.pipe(
  v.partial(v.strictObject({ values: v.array(JqlFunctionPrecomputationUpdateBeanSchema) })),
  v.description('List of pairs (id and value) for precomputation updates.'),
  v.metadata({ writeOnly: true }),
)

export type JqlFunctionPrecomputationUpdateRequestBean = v.InferOutput<
  typeof JqlFunctionPrecomputationUpdateRequestBeanSchema
>

export const JqlQueriesToParseSchema = v.pipe(
  v.strictObject({
    queries: v.pipe(
      v.array(v.pipe(v.string(), v.minCodePoints(1))),
      v.description('A list of queries to parse.'),
    ),
  }),
  v.description('A list of JQL queries to parse.'),
  v.metadata({ writeOnly: true }),
)

export type JqlQueriesToParse = v.InferOutput<typeof JqlQueriesToParseSchema>

export const JqlQueryToSanitizeSchema = v.pipe(
  v.strictObject({
    accountId: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
        v.description(
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
        ),
      ),
    ),
    query: v.pipe(v.string(), v.description('The query to sanitize.')),
  }),
  v.description(
    'The JQL query to sanitize for the account ID. If the account ID is null, sanitizing is performed for an anonymous user.',
  ),
  v.metadata({ writeOnly: true }),
)

export type JqlQueryToSanitize = v.InferOutput<typeof JqlQueryToSanitizeSchema>

export const JqlQueriesToSanitizeSchema = v.pipe(
  v.strictObject({
    queries: v.pipe(
      v.array(JqlQueryToSanitizeSchema),
      v.description(
        'The list of JQL queries to sanitize. Must contain unique values. Maximum of 20 queries.',
      ),
    ),
  }),
  v.description('The list of JQL queries to sanitize for the given account IDs.'),
  v.metadata({ writeOnly: true }),
)

export type JqlQueriesToSanitize = v.InferOutput<typeof JqlQueriesToSanitizeSchema>

export const JqlQueryOrderByClauseElementSchema = v.pipe(
  v.strictObject({
    direction: v.optional(
      v.pipe(
        v.picklist(['asc', 'desc']),
        v.description('The direction in which to order the results.'),
      ),
    ),
    field: JqlQueryFieldSchema,
  }),
  v.description('An element of the order-by JQL clause.'),
)

export type JqlQueryOrderByClauseElement = v.InferOutput<typeof JqlQueryOrderByClauseElementSchema>

export const JqlQueryOrderByClauseSchema = v.pipe(
  v.strictObject({
    fields: v.pipe(
      v.array(JqlQueryOrderByClauseElementSchema),
      v.description('The list of order-by clause fields and their ordering directives.'),
    ),
  }),
  v.description('Details of the order-by JQL clause.'),
)

export type JqlQueryOrderByClause = v.InferOutput<typeof JqlQueryOrderByClauseSchema>

export const JqlQuerySchema = v.pipe(
  v.partial(v.strictObject({ orderBy: JqlQueryOrderByClauseSchema, where: JqlQueryClauseSchema })),
  v.description('A parsed JQL query.'),
)

export type JqlQuery = v.InferOutput<typeof JqlQuerySchema>

export const LicensedApplicationSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.string(),
      v.description('The ID of the application.'),
      v.metadata({ readOnly: true }),
    ),
    plan: v.pipe(
      v.picklist(['UNLICENSED', 'FREE', 'PAID']),
      v.description('The licensing plan.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('Details about a licensed Jira application.'),
)

export type LicensedApplication = v.InferOutput<typeof LicensedApplicationSchema>

export const LicenseSchema = v.pipe(
  v.strictObject({
    applications: v.pipe(
      v.array(LicensedApplicationSchema),
      v.description('The applications under this license.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('Details about a license for the Jira instance.'),
)

export type License = v.InferOutput<typeof LicenseSchema>

export const LicenseMetricSchema = v.pipe(
  v.partial(
    v.strictObject({
      key: v.pipe(v.string(), v.description('The key of the license metric.')),
      value: v.pipe(v.string(), v.description('The value for the license metric.')),
    }),
  ),
  v.description('A license metric'),
)

export type LicenseMetric = v.InferOutput<typeof LicenseMetricSchema>

export const LinkIssueRequestJsonBeanSchema = v.strictObject({
  comment: v.optional(CommentSchema),
  inwardIssue: LinkedIssueSchema,
  outwardIssue: LinkedIssueSchema,
  type: IssueLinkTypeSchema,
})

export type LinkIssueRequestJsonBean = v.InferOutput<typeof LinkIssueRequestJsonBeanSchema>

export const LocaleSchema = v.pipe(
  v.partial(
    v.strictObject({
      locale: v.pipe(
        v.string(),
        v.description(
          'The locale code. The Java the locale format is used: a two character language code (ISO 639), an underscore, and two letter country code (ISO 3166). For example, en\\_US represents a locale of English (United States). Required on create.',
        ),
      ),
    }),
  ),
  v.description('Details of a locale.'),
)

export type Locale = v.InferOutput<typeof LocaleSchema>

export const MoveFieldBeanSchema = v.partial(
  v.strictObject({
    after: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        "The ID of the screen tab field after which to place the moved screen tab field. Required if `position` isn't provided.",
      ),
    ),
    position: v.pipe(
      v.picklist(['Earlier', 'Later', 'First', 'Last']),
      v.description(
        "The named position to which the screen tab field should be moved. Required if `after` isn't provided.",
      ),
    ),
  }),
)

export type MoveFieldBean = v.InferOutput<typeof MoveFieldBeanSchema>

export const MultiIssueEntityPropertiesSchema = v.pipe(
  v.partial(
    v.strictObject({
      issues: v.pipe(
        v.array(IssueEntityPropertiesForMultiUpdateSchema),
        v.description('A list of issue IDs and their respective properties.'),
      ),
    }),
  ),
  v.description(
    'A list of issues and their respective properties to set or update. See [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/) for more information.',
  ),
)

export type MultiIssueEntityProperties = v.InferOutput<typeof MultiIssueEntityPropertiesSchema>

export const MultipleCustomFieldValuesUpdateSchema = v.pipe(
  v.strictObject({
    customField: v.pipe(
      v.string(),
      v.description('The ID or key of the custom field. For example, `customfield_10010`.'),
      v.metadata({ writeOnly: true }),
    ),
    issueIds: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ writeOnly: true }),
        ),
      ),
      v.description('The list of issue IDs.'),
      v.metadata({ writeOnly: true }),
    ),
    value: v.pipe(
      v.any(),
      v.description(
        'The value for the custom field. The value must be compatible with the [custom field type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/#data-types) as follows:\n\n *  `string` the value must be a string.\n *  `number` the value must be a number.\n *  `datetime` the value must be a string that represents a date in the ISO format or the simplified extended ISO format. For example, `"2023-01-18T12:00:00-03:00"` or `"2023-01-18T12:00:00.000Z"`. However, the milliseconds part is ignored.\n *  `user` the value must be an object that contains the `accountId` field.\n *  `group` the value must be an object that contains the group `name` or `groupId` field. Because group names can change, we recommend using `groupId`.\n\nA list of appropriate values must be provided if the field is of the `list` [collection type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/#collection-types).',
      ),
    ),
  }),
  v.description('A custom field and its new value with a list of issue to update.'),
  v.metadata({ writeOnly: true }),
)

export type MultipleCustomFieldValuesUpdate = v.InferOutput<
  typeof MultipleCustomFieldValuesUpdateSchema
>

export const MultipleCustomFieldValuesUpdateDetailsSchema = v.pipe(
  v.partial(v.strictObject({ updates: v.array(MultipleCustomFieldValuesUpdateSchema) })),
  v.description('List of updates for a custom fields.'),
  v.metadata({ writeOnly: true }),
)

export type MultipleCustomFieldValuesUpdateDetails = v.InferOutput<
  typeof MultipleCustomFieldValuesUpdateDetailsSchema
>

export const NewUserDetailsSchema = v.pipe(
  v.looseObject({
    applicationKeys: v.optional(
      v.pipe(v.array(v.string()), v.description('Deprecated, do not use.')),
    ),
    displayName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This property is no longer available. If the user has an Atlassian account, their display name is not changed. If the user does not have an Atlassian account, they are sent an email asking them set up an account.',
        ),
      ),
    ),
    emailAddress: v.pipe(v.string(), v.description('The email address for the user.')),
    key: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This property is no longer available. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        ),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This property is no longer available. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        ),
      ),
    ),
    password: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This property is no longer available. If the user has an Atlassian account, their password is not changed. If the user does not have an Atlassian account, they are sent an email asking them set up an account.',
        ),
      ),
    ),
    self: v.optional(
      v.pipe(v.string(), v.description('The URL of the user.'), v.metadata({ readOnly: true })),
    ),
  }),
  v.description('The user details.'),
)

export type NewUserDetails = v.InferOutput<typeof NewUserDetailsSchema>

export const RestrictedPermissionSchema = v.pipe(
  v.partial(
    v.looseObject({
      id: v.pipe(
        v.string(),
        v.description(
          'The ID of the permission. Either `id` or `key` must be specified. Use [Get all permissions](#api-rest-api-3-permissions-get) to get the list of permissions.',
        ),
      ),
      key: v.pipe(
        v.string(),
        v.description(
          'The key of the permission. Either `id` or `key` must be specified. Use [Get all permissions](#api-rest-api-3-permissions-get) to get the list of permissions.',
        ),
      ),
    }),
  ),
  v.description('Details of the permission.'),
)

export type RestrictedPermission = v.InferOutput<typeof RestrictedPermissionSchema>

export const NotificationRecipientsRestrictionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      groupIds: v.pipe(
        v.array(v.string()),
        v.description('List of groupId memberships required to receive the notification.'),
      ),
      groups: v.pipe(
        v.array(GroupNameSchema),
        v.description('List of group memberships required to receive the notification.'),
      ),
      permissions: v.pipe(
        v.array(RestrictedPermissionSchema),
        v.description('List of permissions required to receive the notification.'),
      ),
    }),
  ),
  v.description(
    'Details of the group membership or permissions needed to receive the notification.',
  ),
)

export type NotificationRecipientsRestrictions = v.InferOutput<
  typeof NotificationRecipientsRestrictionsSchema
>

export const NotificationRecipientsSchema = v.pipe(
  v.partial(
    v.looseObject({
      assignee: v.pipe(
        v.boolean(),
        v.description("Whether the notification should be sent to the issue's assignees."),
      ),
      groupIds: v.pipe(
        v.array(v.string()),
        v.description('List of groupIds to receive the notification.'),
      ),
      groups: v.pipe(
        v.array(GroupNameSchema),
        v.description('List of groups to receive the notification.'),
      ),
      reporter: v.pipe(
        v.boolean(),
        v.description("Whether the notification should be sent to the issue's reporter."),
      ),
      users: v.pipe(
        v.array(UserDetailsSchema),
        v.description('List of users to receive the notification.'),
      ),
      voters: v.pipe(
        v.boolean(),
        v.description("Whether the notification should be sent to the issue's voters."),
      ),
      watchers: v.pipe(
        v.boolean(),
        v.description("Whether the notification should be sent to the issue's watchers."),
      ),
    }),
  ),
  v.description('Details of the users and groups to receive the notification.'),
)

export type NotificationRecipients = v.InferOutput<typeof NotificationRecipientsSchema>

export const NotificationSchema = v.pipe(
  v.partial(
    v.looseObject({
      htmlBody: v.pipe(
        v.string(),
        v.description('The HTML body of the email notification for the issue.'),
      ),
      restrict: v.pipe(
        NotificationRecipientsRestrictionsSchema,
        v.description('Restricts the notifications to users with the specified permissions.'),
      ),
      subject: v.pipe(
        v.string(),
        v.description(
          'The subject of the email notification for the issue. If this is not specified, then the subject is set to the issue key and summary.',
        ),
      ),
      textBody: v.pipe(
        v.string(),
        v.description('The plain text body of the email notification for the issue.'),
      ),
      to: v.pipe(
        NotificationRecipientsSchema,
        v.description('The recipients of the email notification for the issue.'),
      ),
    }),
  ),
  v.description('Details about a notification.'),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

type NotificationEventType = {
  description?: string | undefined
  id?: number | undefined
  name?: string | undefined
  templateEvent?: NotificationEventType | undefined
}

export const NotificationEventSchema: v.GenericSchema<NotificationEventType> = v.pipe(
  v.partial(
    v.strictObject({
      description: v.pipe(v.string(), v.description('The description of the event.')),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The ID of the event. The event can be a [Jira system event](https://confluence.atlassian.com/x/8YdKLg#Creatinganotificationscheme-eventsEvents) or a [custom event](https://confluence.atlassian.com/x/AIlKLg).',
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the event.')),
      templateEvent: v.pipe(
        v.lazy(() => NotificationEventSchema),
        v.description(
          'The template of the event. Only custom events configured by Jira administrators have template.',
        ),
      ),
    }),
  ),
  v.description('Details about a notification event.'),
)

export type NotificationEvent = v.InferOutput<typeof NotificationEventSchema>

export const NotificationSchemeEventSchema = v.pipe(
  v.partial(
    v.strictObject({
      event: NotificationEventSchema,
      notifications: v.array(EventNotificationSchema),
    }),
  ),
  v.description('Details about a notification scheme event.'),
)

export type NotificationSchemeEvent = v.InferOutput<typeof NotificationSchemeEventSchema>

export const NotificationSchemeSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.pipe(v.string(), v.description('The description of the notification scheme.')),
      expand: v.pipe(
        v.string(),
        v.description(
          'Expand options that include additional notification scheme details in the response.',
        ),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the notification scheme.'),
      ),
      name: v.pipe(v.string(), v.description('The name of the notification scheme.')),
      notificationSchemeEvents: v.pipe(
        v.array(NotificationSchemeEventSchema),
        v.description('The notification events and associated recipients.'),
      ),
      projects: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('The list of project IDs associated with the notification scheme.'),
      ),
      scope: v.pipe(ScopeSchema, v.description('The scope of the notification scheme.')),
      self: v.string(),
    }),
  ),
  v.description('Details about a notification scheme.'),
)

export type NotificationScheme = v.InferOutput<typeof NotificationSchemeSchema>

export const NotificationSchemeAndProjectMappingJsonBeanSchema = v.partial(
  v.strictObject({ notificationSchemeId: v.string(), projectId: v.string() }),
)

export type NotificationSchemeAndProjectMappingJsonBean = v.InferOutput<
  typeof NotificationSchemeAndProjectMappingJsonBeanSchema
>

export const NotificationSchemeIdSchema = v.pipe(
  v.looseObject({
    id: v.pipe(
      v.string(),
      v.description('The ID of a notification scheme.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('The ID of a notification scheme.'),
)

export type NotificationSchemeId = v.InferOutput<typeof NotificationSchemeIdSchema>

export const OperationMessageSchema = v.pipe(
  v.strictObject({
    message: v.pipe(
      v.string(),
      v.description('The human-readable message that describes the result.'),
    ),
    statusCode: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The status code of the response.'),
    ),
  }),
  v.metadata({ examples: [{ message: 'An example message.', statusCode: 200 }] }),
)

export type OperationMessage = v.InferOutput<typeof OperationMessageSchema>

export const OrderOfCustomFieldOptionsSchema = v.pipe(
  v.strictObject({
    after: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The ID of the custom field option or cascading option to place the moved options after. Required if `position` isn't provided.",
        ),
        v.metadata({ writeOnly: true }),
      ),
    ),
    customFieldOptionIds: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
      v.description(
        'A list of IDs of custom field options to move. The order of the custom field option IDs in the list is the order they are given after the move. The list must contain custom field options or cascading options, but not both.',
      ),
      v.metadata({ writeOnly: true }),
    ),
    position: v.optional(
      v.pipe(
        v.picklist(['First', 'Last']),
        v.description(
          "The position the custom field options should be moved to. Required if `after` isn't provided.",
        ),
        v.metadata({ writeOnly: true }),
      ),
    ),
  }),
  v.description(
    'An ordered list of custom field option IDs and information on where to move them.',
  ),
)

export type OrderOfCustomFieldOptions = v.InferOutput<typeof OrderOfCustomFieldOptionsSchema>

export const OrderOfIssueTypesSchema = v.pipe(
  v.strictObject({
    after: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The ID of the issue type to place the moved issue types after. Required if `position` isn't provided.",
        ),
        v.metadata({ writeOnly: true }),
      ),
    ),
    issueTypeIds: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
      v.description(
        'A list of the issue type IDs to move. The order of the issue type IDs in the list is the order they are given after the move.',
      ),
      v.metadata({ writeOnly: true }),
    ),
    position: v.optional(
      v.pipe(
        v.picklist(['First', 'Last']),
        v.description(
          "The position the issue types should be moved to. Required if `after` isn't provided.",
        ),
        v.metadata({ writeOnly: true }),
      ),
    ),
  }),
  v.description('An ordered list of issue type IDs and information about where to move them.'),
)

export type OrderOfIssueTypes = v.InferOutput<typeof OrderOfIssueTypesSchema>

export const PageBeanChangelogSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(ChangelogSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanChangelog = v.InferOutput<typeof PageBeanChangelogSchema>

export const PageBeanCommentSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(CommentSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanComment = v.InferOutput<typeof PageBeanCommentSchema>

export const PageBeanComponentWithIssueCountSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(ComponentWithIssueCountSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanComponentWithIssueCount = v.InferOutput<
  typeof PageBeanComponentWithIssueCountSchema
>

export const PageBeanContextSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(ContextSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanContext = v.InferOutput<typeof PageBeanContextSchema>

export const PageBeanContextForProjectAndIssueTypeSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(ContextForProjectAndIssueTypeSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanContextForProjectAndIssueType = v.InferOutput<
  typeof PageBeanContextForProjectAndIssueTypeSchema
>

export const PageBeanContextualConfigurationSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(ContextualConfigurationSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanContextualConfiguration = v.InferOutput<
  typeof PageBeanContextualConfigurationSchema
>

export const PageBeanCustomFieldContextSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(CustomFieldContextSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanCustomFieldContext = v.InferOutput<typeof PageBeanCustomFieldContextSchema>

export const PageBeanCustomFieldContextDefaultValueSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(CustomFieldContextDefaultValueSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanCustomFieldContextDefaultValue = v.InferOutput<
  typeof PageBeanCustomFieldContextDefaultValueSchema
>

export const PageBeanCustomFieldContextOptionSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(CustomFieldContextOptionSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanCustomFieldContextOption = v.InferOutput<
  typeof PageBeanCustomFieldContextOptionSchema
>

export const PageBeanCustomFieldContextProjectMappingSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(CustomFieldContextProjectMappingSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanCustomFieldContextProjectMapping = v.InferOutput<
  typeof PageBeanCustomFieldContextProjectMappingSchema
>

export const PageBeanDashboardSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(DashboardSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanDashboard = v.InferOutput<typeof PageBeanDashboardSchema>

export const PageBeanFieldSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(FieldSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanField = v.InferOutput<typeof PageBeanFieldSchema>

export const PageBeanFieldConfigurationDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(FieldConfigurationDetailsSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanFieldConfigurationDetails = v.InferOutput<
  typeof PageBeanFieldConfigurationDetailsSchema
>

export const PageBeanFieldConfigurationIssueTypeItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(FieldConfigurationIssueTypeItemSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanFieldConfigurationIssueTypeItem = v.InferOutput<
  typeof PageBeanFieldConfigurationIssueTypeItemSchema
>

export const PageBeanFieldConfigurationItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(FieldConfigurationItemSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanFieldConfigurationItem = v.InferOutput<
  typeof PageBeanFieldConfigurationItemSchema
>

export const PageBeanFieldConfigurationSchemeSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(FieldConfigurationSchemeSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanFieldConfigurationScheme = v.InferOutput<
  typeof PageBeanFieldConfigurationSchemeSchema
>

export const PageBeanFieldConfigurationSchemeProjectsSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(FieldConfigurationSchemeProjectsSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanFieldConfigurationSchemeProjects = v.InferOutput<
  typeof PageBeanFieldConfigurationSchemeProjectsSchema
>

export const PageBeanFilterDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(FilterDetailsSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanFilterDetails = v.InferOutput<typeof PageBeanFilterDetailsSchema>

export const PageBeanGroupDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(GroupDetailsSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanGroupDetails = v.InferOutput<typeof PageBeanGroupDetailsSchema>

export const PageBeanIssueFieldOptionSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(IssueFieldOptionSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanIssueFieldOption = v.InferOutput<typeof PageBeanIssueFieldOptionSchema>

export const PageBeanIssueSecurityLevelMemberSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(IssueSecurityLevelMemberSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanIssueSecurityLevelMember = v.InferOutput<
  typeof PageBeanIssueSecurityLevelMemberSchema
>

export const PageBeanIssueTypeSchemeSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(IssueTypeSchemeSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanIssueTypeScheme = v.InferOutput<typeof PageBeanIssueTypeSchemeSchema>

export const PageBeanIssueTypeSchemeMappingSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(IssueTypeSchemeMappingSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanIssueTypeSchemeMapping = v.InferOutput<
  typeof PageBeanIssueTypeSchemeMappingSchema
>

export const PageBeanIssueTypeSchemeProjectsSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(IssueTypeSchemeProjectsSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanIssueTypeSchemeProjects = v.InferOutput<
  typeof PageBeanIssueTypeSchemeProjectsSchema
>

export const PageBeanIssueTypeScreenSchemeSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(IssueTypeScreenSchemeSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanIssueTypeScreenScheme = v.InferOutput<
  typeof PageBeanIssueTypeScreenSchemeSchema
>

export const PageBeanIssueTypeScreenSchemeItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(IssueTypeScreenSchemeItemSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanIssueTypeScreenSchemeItem = v.InferOutput<
  typeof PageBeanIssueTypeScreenSchemeItemSchema
>

export const PageBeanIssueTypeScreenSchemesProjectsSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(IssueTypeScreenSchemesProjectsSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanIssueTypeScreenSchemesProjects = v.InferOutput<
  typeof PageBeanIssueTypeScreenSchemesProjectsSchema
>

export const PageBeanIssueTypeToContextMappingSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(IssueTypeToContextMappingSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanIssueTypeToContextMapping = v.InferOutput<
  typeof PageBeanIssueTypeToContextMappingSchema
>

export const PageBeanJqlFunctionPrecomputationBeanSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(JqlFunctionPrecomputationBeanSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanJqlFunctionPrecomputationBean = v.InferOutput<
  typeof PageBeanJqlFunctionPrecomputationBeanSchema
>

export const PageBeanNotificationSchemeSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(NotificationSchemeSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanNotificationScheme = v.InferOutput<typeof PageBeanNotificationSchemeSchema>

export const PageBeanNotificationSchemeAndProjectMappingJsonBeanSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(NotificationSchemeAndProjectMappingJsonBeanSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanNotificationSchemeAndProjectMappingJsonBean = v.InferOutput<
  typeof PageBeanNotificationSchemeAndProjectMappingJsonBeanSchema
>

export const PageBeanPrioritySchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(PrioritySchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanPriority = v.InferOutput<typeof PageBeanPrioritySchema>

export const PageBeanProjectSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(ProjectSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanProject = v.InferOutput<typeof PageBeanProjectSchema>

export const PageBeanProjectDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(ProjectDetailsSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanProjectDetails = v.InferOutput<typeof PageBeanProjectDetailsSchema>

export const ResolutionJsonBeanSchema = v.partial(
  v.strictObject({
    default: v.boolean(),
    description: v.string(),
    iconUrl: v.string(),
    id: v.string(),
    name: v.string(),
    self: v.string(),
  }),
)

export type ResolutionJsonBean = v.InferOutput<typeof ResolutionJsonBeanSchema>

export const PageBeanResolutionJsonBeanSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(ResolutionJsonBeanSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanResolutionJsonBean = v.InferOutput<typeof PageBeanResolutionJsonBeanSchema>

export const ScreenSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.pipe(
        v.string(),
        v.description('The description of the screen.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the screen.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the screen.'),
        v.metadata({ readOnly: true }),
      ),
      scope: v.pipe(ScopeSchema, v.description('The scope of the screen.')),
    }),
  ),
  v.description('A screen.'),
)

export type Screen = v.InferOutput<typeof ScreenSchema>

export const PageBeanScreenSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(ScreenSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanScreen = v.InferOutput<typeof PageBeanScreenSchema>

export const ScreenTypesSchema = v.pipe(
  v.pipe(
    v.strictObject({
      create: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The ID of the create screen.'),
        ),
      ),
      default: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The ID of the default screen. Required when creating a screen scheme.'),
        ),
      ),
      edit: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The ID of the edit screen.'),
        ),
      ),
      view: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The ID of the view screen.'),
        ),
      ),
    }),
    v.check((input) => ['defaultScreen'].every((key) => key in input)),
  ),
  v.description('The IDs of the screens for the screen types of the screen scheme.'),
  v.metadata({ writeOnly: true }),
)

export type ScreenTypes = v.InferOutput<typeof ScreenTypesSchema>

export const ScreenSchemeSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.pipe(v.string(), v.description('The description of the screen scheme.')),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the screen scheme.'),
      ),
      issueTypeScreenSchemes: v.pipe(
        PageBeanIssueTypeScreenSchemeSchema,
        v.description(
          'Details of the issue type screen schemes associated with the screen scheme.',
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the screen scheme.')),
      screens: v.pipe(
        ScreenTypesSchema,
        v.description('The IDs of the screens for the screen types of the screen scheme.'),
      ),
    }),
  ),
  v.description('A screen scheme.'),
)

export type ScreenScheme = v.InferOutput<typeof ScreenSchemeSchema>

export const PageBeanScreenSchemeSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(ScreenSchemeSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanScreenScheme = v.InferOutput<typeof PageBeanScreenSchemeSchema>

export const ScreenableTabSchema = v.pipe(
  v.strictObject({
    id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the screen tab.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the screen tab. The maximum length is 255 characters.'),
    ),
  }),
  v.description('A screen tab.'),
)

export type ScreenableTab = v.InferOutput<typeof ScreenableTabSchema>

export const ScreenWithTabSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.pipe(
        v.string(),
        v.description('The description of the screen.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the screen.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the screen.'),
        v.metadata({ readOnly: true }),
      ),
      scope: v.pipe(ScopeSchema, v.description('The scope of the screen.')),
      tab: v.pipe(ScreenableTabSchema, v.description('The tab for the screen.')),
    }),
  ),
  v.description('A screen with tab details.'),
)

export type ScreenWithTab = v.InferOutput<typeof ScreenWithTabSchema>

export const PageBeanScreenWithTabSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(ScreenWithTabSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanScreenWithTab = v.InferOutput<typeof PageBeanScreenWithTabSchema>

export const PageBeanStringSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanString = v.InferOutput<typeof PageBeanStringSchema>

export const UiModificationDetailsSchema = v.pipe(
  v.strictObject({
    contexts: v.optional(
      v.pipe(
        v.array(UiModificationContextDetailsSchema),
        v.description(
          'List of contexts of the UI modification. The maximum number of contexts is 1000.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    data: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The data of the UI modification. The maximum size of the data is 50000 characters.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The description of the UI modification. The maximum length is 255 characters.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('The ID of the UI modification.'),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the UI modification. The maximum length is 255 characters.'),
      v.metadata({ readOnly: true }),
    ),
    self: v.pipe(
      v.string(),
      v.description('The URL of the UI modification.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('The details of a UI modification.'),
)

export type UiModificationDetails = v.InferOutput<typeof UiModificationDetailsSchema>

export const PageBeanUiModificationDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(UiModificationDetailsSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanUiModificationDetails = v.InferOutput<
  typeof PageBeanUiModificationDetailsSchema
>

export const PageBeanUserSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(UserSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanUser = v.InferOutput<typeof PageBeanUserSchema>

export const PageBeanUserDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(UserDetailsSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanUserDetails = v.InferOutput<typeof PageBeanUserDetailsSchema>

export const UserKeySchema = v.pipe(
  v.partial(
    v.strictObject({
      accountId: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description(
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*. Returns *unknown* if the record is deleted and corrupted, for example, as the result of a server import.',
        ),
      ),
      key: v.pipe(
        v.string(),
        v.description(
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        ),
      ),
    }),
  ),
  v.description('List of user account IDs.'),
)

export type UserKey = v.InferOutput<typeof UserKeySchema>

export const PageBeanUserKeySchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(UserKeySchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanUserKey = v.InferOutput<typeof PageBeanUserKeySchema>

export const PageBeanVersionSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(VersionSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanVersion = v.InferOutput<typeof PageBeanVersionSchema>

export const WebhookSchema = v.pipe(
  v.strictObject({
    events: v.pipe(
      v.array(
        v.picklist([
          'jira:issue_created',
          'jira:issue_updated',
          'jira:issue_deleted',
          'comment_created',
          'comment_updated',
          'comment_deleted',
          'issue_property_set',
          'issue_property_deleted',
        ]),
      ),
      v.description('The Jira events that trigger the webhook.'),
    ),
    expirationDate: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The date after which the webhook is no longer sent. Use [Extend webhook life](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-webhooks/#api-rest-api-3-webhook-refresh-put) to extend the date.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    fieldIdsFilter: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description(
              'A list of field IDs. When the issue changelog contains any of the fields, the webhook <code>jira:issue_updated</code> is sent. If this parameter is not present, the app is notified about all field updates.',
            ),
          ),
        ),
        v.description(
          'A list of field IDs. When the issue changelog contains any of the fields, the webhook `jira:issue_updated` is sent. If this parameter is not present, the app is notified about all field updates.',
        ),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the webhook.'),
    ),
    issuePropertyKeysFilter: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description(
              'A list of issue property keys. A change of those issue properties triggers the <code>issue_property_set</code> or <code>issue_property_deleted</code> webhooks. If this parameter is not present, the app is notified about all issue property updates.',
            ),
          ),
        ),
        v.description(
          'A list of issue property keys. A change of those issue properties triggers the `issue_property_set` or `issue_property_deleted` webhooks. If this parameter is not present, the app is notified about all issue property updates.',
        ),
      ),
    ),
    jqlFilter: v.pipe(
      v.string(),
      v.description('The JQL filter that specifies which issues the webhook is sent for.'),
    ),
  }),
  v.description('A webhook.'),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const PageBeanWebhookSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(WebhookSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanWebhook = v.InferOutput<typeof PageBeanWebhookSchema>

export const PublishedWorkflowIdSchema = v.pipe(
  v.strictObject({
    entityId: v.optional(v.pipe(v.string(), v.description('The entity ID of the workflow.'))),
    name: v.pipe(v.string(), v.description('The name of the workflow.')),
  }),
  v.description('Properties that identify a published workflow.'),
)

export type PublishedWorkflowId = v.InferOutput<typeof PublishedWorkflowIdSchema>

export const WorkflowOperationsSchema = v.pipe(
  v.strictObject({
    canDelete: v.pipe(v.boolean(), v.description('Whether the workflow can be deleted.')),
    canEdit: v.pipe(v.boolean(), v.description('Whether the workflow can be updated.')),
  }),
  v.description('Operations allowed on a workflow'),
)

export type WorkflowOperations = v.InferOutput<typeof WorkflowOperationsSchema>

export const WorkflowSchemeIdNameSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The ID of the workflow scheme.')),
    name: v.pipe(v.string(), v.description('The name of the workflow scheme.')),
  }),
  v.description('The ID and the name of the workflow scheme.'),
)

export type WorkflowSchemeIdName = v.InferOutput<typeof WorkflowSchemeIdNameSchema>

export const WorkflowStatusSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The ID of the issue status.')),
    name: v.pipe(v.string(), v.description('The name of the status in the workflow.')),
    properties: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description(
              'Additional properties that modify the behavior of issues in this status. Supports the properties <code>jira.issue.editable</code> and <code>issueEditable</code> (deprecated) that indicate whether issues are editable.',
            ),
          ),
        ),
        v.description(
          'Additional properties that modify the behavior of issues in this status. Supports the properties `jira.issue.editable` and `issueEditable` (deprecated) that indicate whether issues are editable.',
        ),
      ),
    ),
  }),
  v.description('Details of a workflow status.'),
)

export type WorkflowStatus = v.InferOutput<typeof WorkflowStatusSchema>

export const WorkflowSimpleConditionSchema = v.pipe(
  v.object({
    configuration: v.optional(
      v.pipe(
        v.object({}),
        v.description('EXPERIMENTAL. The configuration of the transition rule.'),
      ),
    ),
    nodeType: v.string(),
    type: v.pipe(v.string(), v.description('The type of the transition rule.')),
  }),
  v.description(
    'A workflow transition rule condition. This object returns `nodeType` as `simple`.',
  ),
)

export type WorkflowSimpleCondition = v.InferOutput<typeof WorkflowSimpleConditionSchema>

type WorkflowConditionType =
  | v.InferOutput<typeof WorkflowSimpleConditionSchema>
  | v.InferOutput<typeof WorkflowCompoundConditionSchema>

export const WorkflowConditionSchema: v.GenericSchema<WorkflowConditionType> = v.pipe(
  v.union([
    v.intersect([WorkflowSimpleConditionSchema, v.object({ nodeType: v.literal('simple') })]),
    v.intersect([
      v.lazy(() => WorkflowCompoundConditionSchema),
      v.object({ nodeType: v.literal('compound') }),
    ]),
  ]),
  v.description('The workflow transition rule conditions tree.'),
)

export type WorkflowCondition = v.InferOutput<typeof WorkflowConditionSchema>

type WorkflowCompoundConditionType = {
  conditions: v.InferOutput<typeof WorkflowConditionSchema>[]
  nodeType: string
  operator: 'AND' | 'OR'
}

export const WorkflowCompoundConditionSchema: v.GenericSchema<WorkflowCompoundConditionType> =
  v.pipe(
    v.object({
      conditions: v.pipe(
        v.array(v.lazy(() => WorkflowConditionSchema)),
        v.description('The list of workflow conditions.'),
      ),
      nodeType: v.string(),
      operator: v.pipe(
        v.picklist(['AND', 'OR']),
        v.description('The compound condition operator.'),
      ),
    }),
    v.description(
      'A compound workflow transition rule condition. This object returns `nodeType` as `compound`.',
    ),
  )

export type WorkflowCompoundCondition = v.InferOutput<typeof WorkflowCompoundConditionSchema>

export const WorkflowTransitionRuleSchema = v.pipe(
  v.strictObject({
    configuration: v.optional(
      v.pipe(v.any(), v.description('EXPERIMENTAL. The configuration of the transition rule.')),
    ),
    type: v.pipe(v.string(), v.description('The type of the transition rule.')),
  }),
  v.description('A workflow transition rule.'),
)

export type WorkflowTransitionRule = v.InferOutput<typeof WorkflowTransitionRuleSchema>

export const WorkflowRulesSchema = v.pipe(
  v.partial(
    v.strictObject({
      conditionsTree: WorkflowConditionSchema,
      postFunctions: v.pipe(
        v.array(WorkflowTransitionRuleSchema),
        v.description('The workflow post functions.'),
      ),
      validators: v.pipe(
        v.array(WorkflowTransitionRuleSchema),
        v.description('The workflow validators.'),
      ),
    }),
  ),
  v.description('A collection of transition rules.'),
)

export type WorkflowRules = v.InferOutput<typeof WorkflowRulesSchema>

export const TransitionScreenDetailsSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The ID of the screen.')),
    name: v.optional(v.pipe(v.string(), v.description('The name of the screen.'))),
  }),
  v.description('The details of a transition screen.'),
)

export type TransitionScreenDetails = v.InferOutput<typeof TransitionScreenDetailsSchema>

export const TransitionSchema = v.pipe(
  v.strictObject({
    description: v.pipe(v.string(), v.description('The description of the transition.')),
    from: v.pipe(
      v.array(v.pipe(v.string(), v.description('The statuses the transition can start from.'))),
      v.description('The statuses the transition can start from.'),
    ),
    id: v.pipe(v.string(), v.description('The ID of the transition.')),
    name: v.pipe(v.string(), v.description('The name of the transition.')),
    properties: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('The properties of the transition.'))),
        v.description('The properties of the transition.'),
      ),
    ),
    rules: v.optional(WorkflowRulesSchema),
    screen: v.optional(TransitionScreenDetailsSchema),
    to: v.pipe(v.string(), v.description('The status the transition goes to.')),
    type: v.pipe(
      v.picklist(['global', 'initial', 'directed']),
      v.description('The type of the transition.'),
    ),
  }),
  v.description('Details of a workflow transition.'),
)

export type Transition = v.InferOutput<typeof TransitionSchema>

export const WorkflowSchema = v.pipe(
  v.strictObject({
    created: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The creation date of the workflow.'),
      ),
    ),
    description: v.pipe(v.string(), v.description('The description of the workflow.')),
    hasDraftWorkflow: v.optional(
      v.pipe(v.boolean(), v.description('Whether the workflow has a draft version.')),
    ),
    id: PublishedWorkflowIdSchema,
    isDefault: v.optional(
      v.pipe(v.boolean(), v.description('Whether this is the default workflow.')),
    ),
    operations: v.optional(WorkflowOperationsSchema),
    projects: v.optional(
      v.pipe(
        v.array(ProjectDetailsSchema),
        v.description('The projects the workflow is assigned to, through workflow schemes.'),
      ),
    ),
    schemes: v.optional(
      v.pipe(
        v.array(WorkflowSchemeIdNameSchema),
        v.description('The workflow schemes the workflow is assigned to.'),
      ),
    ),
    statuses: v.optional(
      v.pipe(v.array(WorkflowStatusSchema), v.description('The statuses of the workflow.')),
    ),
    transitions: v.optional(
      v.pipe(v.array(TransitionSchema), v.description('The transitions of the workflow.')),
    ),
    updated: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The last edited date of the workflow.'),
      ),
    ),
  }),
  v.description('Details about a workflow.'),
)

export type Workflow = v.InferOutput<typeof WorkflowSchema>

export const PageBeanWorkflowSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(WorkflowSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanWorkflow = v.InferOutput<typeof PageBeanWorkflowSchema>

export const PageBeanWorkflowSchemeSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(WorkflowSchemeSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanWorkflowScheme = v.InferOutput<typeof PageBeanWorkflowSchemeSchema>

export const WorkflowIdSchema = v.pipe(
  v.strictObject({
    draft: v.pipe(v.boolean(), v.description('Whether the workflow is in the draft state.')),
    name: v.pipe(v.string(), v.description('The name of the workflow.')),
  }),
  v.description('Properties that identify a workflow.'),
)

export type WorkflowId = v.InferOutput<typeof WorkflowIdSchema>

export const WorkflowTransitionRulesSchema = v.pipe(
  v.strictObject({
    conditions: v.optional(
      v.pipe(
        v.array(ConnectWorkflowTransitionRuleSchema),
        v.description('The list of conditions within the workflow.'),
      ),
    ),
    postFunctions: v.optional(
      v.pipe(
        v.array(ConnectWorkflowTransitionRuleSchema),
        v.description('The list of post functions within the workflow.'),
      ),
    ),
    validators: v.optional(
      v.pipe(
        v.array(ConnectWorkflowTransitionRuleSchema),
        v.description('The list of validators within the workflow.'),
      ),
    ),
    workflowId: WorkflowIdSchema,
  }),
  v.description('A workflow with transition rules.'),
)

export type WorkflowTransitionRules = v.InferOutput<typeof WorkflowTransitionRulesSchema>

export const PageBeanWorkflowTransitionRulesSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLast: v.pipe(
        v.boolean(),
        v.description('Whether this is the last page.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      nextPage: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('If there is another page of results, the URL of the next page.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(WorkflowTransitionRulesSchema),
        v.description('The list of items.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of items.'),
)

export type PageBeanWorkflowTransitionRules = v.InferOutput<
  typeof PageBeanWorkflowTransitionRulesSchema
>

export const PageOfCommentsSchema = v.pipe(
  v.partial(
    v.looseObject({
      comments: v.pipe(
        v.array(CommentSchema),
        v.description('The list of comments.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of items that could be returned.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The index of the first item returned.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of items returned.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page of comments.'),
)

export type PageOfComments = v.InferOutput<typeof PageOfCommentsSchema>

export const PageOfDashboardsSchema = v.pipe(
  v.partial(
    v.strictObject({
      dashboards: v.pipe(
        v.array(DashboardSchema),
        v.description('List of dashboards.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of results that could be on the page.'),
        v.metadata({ readOnly: true }),
      ),
      next: v.pipe(
        v.string(),
        v.description('The URL of the next page of results, if any.'),
        v.metadata({ readOnly: true }),
      ),
      prev: v.pipe(
        v.string(),
        v.description('The URL of the previous page of results, if any.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The index of the first item returned on the page.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of results on the page.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A page containing dashboard details.'),
)

export type PageOfDashboards = v.InferOutput<typeof PageOfDashboardsSchema>

export const PageOfStatusesSchema = v.partial(
  v.strictObject({
    isLast: v.pipe(v.boolean(), v.description('Whether this is the last page.')),
    maxResults: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The maximum number of items that could be returned.'),
    ),
    nextPage: v.pipe(v.string(), v.description('The URL of the next page of results, if any.')),
    self: v.pipe(v.string(), v.description('The URL of this page.')),
    startAt: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The index of the first item returned on the page.'),
    ),
    total: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of items that satisfy the search.'),
    ),
    values: v.pipe(v.array(JiraStatusSchema), v.description('The list of items.')),
  }),
)

export type PageOfStatuses = v.InferOutput<typeof PageOfStatusesSchema>

export const WorklogSchema = v.pipe(
  v.partial(
    v.looseObject({
      author: v.pipe(
        UserDetailsSchema,
        v.description('Details of the user who created the worklog.'),
        v.metadata({ readOnly: true }),
      ),
      comment: v.pipe(
        v.any(),
        v.description(
          'A comment about the worklog in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/). Optional when creating or updating a worklog.',
        ),
      ),
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The datetime on which the worklog was created.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the worklog record.'),
        v.metadata({ readOnly: true }),
      ),
      issueId: v.pipe(
        v.string(),
        v.description('The ID of the issue this worklog is for.'),
        v.metadata({ readOnly: true }),
      ),
      properties: v.pipe(
        v.array(EntityPropertySchema),
        v.description(
          'Details of properties for the worklog. Optional when creating or updating a worklog.',
        ),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the worklog item.'),
        v.metadata({ readOnly: true }),
      ),
      started: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The datetime on which the worklog effort was started. Required when creating a worklog. Optional when updating a worklog.',
        ),
      ),
      timeSpent: v.pipe(
        v.string(),
        v.description(
          "The time spent working on the issue as days (\\#d), hours (\\#h), or minutes (\\#m or \\#). Required when creating a worklog if `timeSpentSeconds` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpentSecond` is provided.",
        ),
      ),
      timeSpentSeconds: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          "The time in seconds spent working on the issue. Required when creating a worklog if `timeSpent` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpent` is provided.",
        ),
      ),
      updateAuthor: v.pipe(
        UserDetailsSchema,
        v.description('Details of the user who last updated the worklog.'),
        v.metadata({ readOnly: true }),
      ),
      updated: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The datetime on which the worklog was last updated.'),
        v.metadata({ readOnly: true }),
      ),
      visibility: v.pipe(
        VisibilitySchema,
        v.description(
          'Details about any restrictions in the visibility of the worklog. Optional when creating or updating a worklog.',
        ),
      ),
    }),
  ),
  v.description('Details of a worklog.'),
)

export type Worklog = v.InferOutput<typeof WorklogSchema>

export const PageOfWorklogsSchema = v.pipe(
  v.partial(
    v.looseObject({
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of results that could be on the page.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The index of the first item returned on the page.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of results on the page.'),
        v.metadata({ readOnly: true }),
      ),
      worklogs: v.pipe(
        v.array(WorklogSchema),
        v.description('List of worklogs.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Paginated list of worklog details'),
)

export type PageOfWorklogs = v.InferOutput<typeof PageOfWorklogsSchema>

export const PaginatedResponseCommentSchema = v.partial(
  v.strictObject({
    maxResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    results: v.array(CommentSchema),
    startAt: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type PaginatedResponseComment = v.InferOutput<typeof PaginatedResponseCommentSchema>

export const ParsedJqlQuerySchema = v.pipe(
  v.strictObject({
    errors: v.optional(
      v.pipe(
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The list of syntax or validation errors.'),
      ),
    ),
    query: v.pipe(v.string(), v.description('The JQL query that was parsed and validated.')),
    structure: v.optional(
      v.pipe(
        JqlQuerySchema,
        v.description('The syntax tree of the query. Empty if the query was invalid.'),
      ),
    ),
  }),
  v.description('Details of a parsed JQL query.'),
)

export type ParsedJqlQuery = v.InferOutput<typeof ParsedJqlQuerySchema>

export const ParsedJqlQueriesSchema = v.pipe(
  v.strictObject({
    queries: v.pipe(v.array(ParsedJqlQuerySchema), v.description('A list of parsed JQL queries.')),
  }),
  v.description('A list of parsed JQL queries.'),
)

export type ParsedJqlQueries = v.InferOutput<typeof ParsedJqlQueriesSchema>

export const PermissionGrantSchema = v.pipe(
  v.partial(
    v.strictObject({
      holder: v.pipe(
        PermissionHolderSchema,
        v.description(
          'The user or group being granted the permission. It consists of a `type`, a type-dependent `parameter` and a type-dependent `value`. See [Holder object](../api-group-permission-schemes/#holder-object) in *Get all permission schemes* for more information.',
        ),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the permission granted details.'),
        v.metadata({ readOnly: true }),
      ),
      permission: v.pipe(
        v.string(),
        v.description(
          'The permission to grant. This permission can be one of the built-in permissions or a custom permission added by an app. See [Built-in permissions](../api-group-permission-schemes/#built-in-permissions) in *Get all permission schemes* for more information about the built-in permissions. See the [project permission](https://developer.atlassian.com/cloud/jira/platform/modules/project-permission/) and [global permission](https://developer.atlassian.com/cloud/jira/platform/modules/global-permission/) module documentation for more information about custom permissions.',
        ),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the permission granted details.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details about a permission granted to a user or group.'),
)

export type PermissionGrant = v.InferOutput<typeof PermissionGrantSchema>

export const PermissionGrantsSchema = v.pipe(
  v.partial(
    v.strictObject({
      expand: v.pipe(
        v.string(),
        v.description(
          'Expand options that include additional permission grant details in the response.',
        ),
        v.metadata({ readOnly: true }),
      ),
      permissions: v.pipe(
        v.array(PermissionGrantSchema),
        v.description('Permission grants list.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('List of permission grants.'),
)

export type PermissionGrants = v.InferOutput<typeof PermissionGrantsSchema>

export const PermissionSchemeSchema = v.pipe(
  v.looseObject({
    description: v.optional(
      v.pipe(v.string(), v.description('A description for the permission scheme.')),
    ),
    expand: v.optional(
      v.pipe(
        v.string(),
        v.description('The expand options available for the permission scheme.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the permission scheme.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    name: v.pipe(v.string(), v.description('The name of the permission scheme. Must be unique.')),
    permissions: v.optional(
      v.pipe(
        v.array(PermissionGrantSchema),
        v.description(
          'The permission scheme to create or update. See [About permission schemes and grants](../api-group-permission-schemes/#about-permission-schemes-and-grants) for more information.',
        ),
      ),
    ),
    scope: v.optional(v.pipe(ScopeSchema, v.description('The scope of the permission scheme.'))),
    self: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the permission scheme.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('Details of a permission scheme.'),
)

export type PermissionScheme = v.InferOutput<typeof PermissionSchemeSchema>

export const PermissionSchemesSchema = v.pipe(
  v.partial(
    v.strictObject({
      permissionSchemes: v.pipe(
        v.array(PermissionSchemeSchema),
        v.description('Permission schemes list.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('List of all permission schemes.'),
)

export type PermissionSchemes = v.InferOutput<typeof PermissionSchemesSchema>

export const UserPermissionSchema = v.pipe(
  v.partial(
    v.looseObject({
      deprecatedKey: v.pipe(
        v.boolean(),
        v.description(
          'Indicate whether the permission key is deprecated. Note that deprecated keys cannot be used in the `permissions parameter of Get my permissions. Deprecated keys are not returned by Get all permissions.`',
        ),
      ),
      description: v.pipe(v.string(), v.description('The description of the permission.')),
      havePermission: v.pipe(
        v.boolean(),
        v.description('Whether the permission is available to the user in the queried context.'),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'The ID of the permission. Either `id` or `key` must be specified. Use [Get all permissions](#api-rest-api-3-permissions-get) to get the list of permissions.',
        ),
      ),
      key: v.pipe(
        v.string(),
        v.description(
          'The key of the permission. Either `id` or `key` must be specified. Use [Get all permissions](#api-rest-api-3-permissions-get) to get the list of permissions.',
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the permission.')),
      type: v.pipe(v.picklist(['GLOBAL', 'PROJECT']), v.description('The type of the permission.')),
    }),
  ),
  v.description('Details of a permission and its availability to a user.'),
)

export type UserPermission = v.InferOutput<typeof UserPermissionSchema>

export const PermissionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      permissions: v.pipe(
        v.record(v.string(), UserPermissionSchema),
        v.description('List of permissions.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details about permissions.'),
)

export type Permissions = v.InferOutput<typeof PermissionsSchema>

export const PermissionsKeysBeanSchema = v.strictObject({
  permissions: v.pipe(v.array(v.string()), v.description('A list of permission keys.')),
})

export type PermissionsKeysBean = v.InferOutput<typeof PermissionsKeysBeanSchema>

export const ProjectIdentifierBeanSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the project.'),
        v.metadata({ readOnly: true }),
      ),
      key: v.pipe(
        v.string(),
        v.description('The key of the project.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The identifiers for a project.'),
)

export type ProjectIdentifierBean = v.InferOutput<typeof ProjectIdentifierBeanSchema>

export const PermittedProjectsSchema = v.pipe(
  v.partial(
    v.strictObject({
      projects: v.pipe(
        v.array(ProjectIdentifierBeanSchema),
        v.description('A list of projects.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A list of projects in which a user is granted permissions.'),
)

export type PermittedProjects = v.InferOutput<typeof PermittedProjectsSchema>

export const PriorityIdSchema = v.pipe(
  v.looseObject({
    id: v.pipe(
      v.string(),
      v.description('The ID of the issue priority.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('The ID of an issue priority.'),
)

export type PriorityId = v.InferOutput<typeof PriorityIdSchema>

export const ProjectAvatarsSchema = v.pipe(
  v.partial(
    v.strictObject({
      custom: v.pipe(
        v.array(AvatarSchema),
        v.description('List of avatars added to Jira. These avatars may be deleted.'),
        v.metadata({ readOnly: true }),
      ),
      system: v.pipe(
        v.array(AvatarSchema),
        v.description('List of avatars included with Jira. These avatars cannot be deleted.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('List of project avatars.'),
)

export type ProjectAvatars = v.InferOutput<typeof ProjectAvatarsSchema>

export const ProjectEmailAddressSchema = v.pipe(
  v.partial(
    v.strictObject({
      emailAddress: v.pipe(v.string(), v.description('The email address.')),
      emailAddressStatus: v.pipe(
        v.array(v.string()),
        v.description('When using a custom domain, the status of the email address.'),
      ),
    }),
  ),
  v.description("A project's sender email address."),
)

export type ProjectEmailAddress = v.InferOutput<typeof ProjectEmailAddressSchema>

export const ProjectFeatureStateSchema = v.pipe(
  v.partial(
    v.strictObject({
      state: v.pipe(
        v.picklist(['ENABLED', 'DISABLED', 'COMING_SOON']),
        v.description('The feature state.'),
      ),
    }),
  ),
  v.description('Details of the feature state.'),
)

export type ProjectFeatureState = v.InferOutput<typeof ProjectFeatureStateSchema>

export const ProjectIdentifiersSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the created project.'),
      v.metadata({ readOnly: true }),
    ),
    key: v.pipe(
      v.string(),
      v.description('The key of the created project.'),
      v.metadata({ readOnly: true }),
    ),
    self: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('The URL of the created project.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('Identifiers for a project.'),
)

export type ProjectIdentifiers = v.InferOutput<typeof ProjectIdentifiersSchema>

export const ProjectIdsSchema = v.pipe(
  v.strictObject({
    projectIds: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
      v.description('The IDs of projects.'),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.description('A list of project IDs.'),
)

export type ProjectIds = v.InferOutput<typeof ProjectIdsSchema>

export const SecurityLevelSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.pipe(
        v.string(),
        v.description('The description of the issue level security item.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the issue level security item.'),
        v.metadata({ readOnly: true }),
      ),
      isDefault: v.pipe(
        v.boolean(),
        v.description('Whether the issue level security item is the default.'),
        v.metadata({ readOnly: true }),
      ),
      issueSecuritySchemeId: v.pipe(
        v.string(),
        v.description('The ID of the issue level security scheme.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the issue level security item.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.string(),
        v.description('The URL of the issue level security item.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details of an issue level security item.'),
)

export type SecurityLevel = v.InferOutput<typeof SecurityLevelSchema>

export const ProjectIssueSecurityLevelsSchema = v.pipe(
  v.strictObject({
    levels: v.pipe(
      v.array(SecurityLevelSchema),
      v.description('Issue level security items list.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('List of issue level security items in a project.'),
)

export type ProjectIssueSecurityLevels = v.InferOutput<typeof ProjectIssueSecurityLevelsSchema>

export const ProjectIssueTypesHierarchyLevelSchema = v.pipe(
  v.partial(
    v.strictObject({
      entityId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The ID of the issue type hierarchy level. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
        ),
        v.metadata({ readOnly: true }),
      ),
      issueTypes: v.pipe(
        v.array(IssueTypeInfoSchema),
        v.description('The list of issue types in the hierarchy level.'),
        v.metadata({ readOnly: true }),
      ),
      level: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The level of the issue type hierarchy level.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the issue type hierarchy level.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details of an issue type hierarchy level.'),
)

export type ProjectIssueTypesHierarchyLevel = v.InferOutput<
  typeof ProjectIssueTypesHierarchyLevelSchema
>

export const ProjectIssueTypeHierarchySchema = v.pipe(
  v.partial(
    v.strictObject({
      hierarchy: v.pipe(
        v.array(ProjectIssueTypesHierarchyLevelSchema),
        v.description('Details of an issue type hierarchy level.'),
        v.metadata({ readOnly: true }),
      ),
      projectId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the project.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The hierarchy of issue types within a project.'),
)

export type ProjectIssueTypeHierarchy = v.InferOutput<typeof ProjectIssueTypeHierarchySchema>

export const ProjectIssueTypeMappingSchema = v.pipe(
  v.strictObject({
    issueTypeId: v.pipe(
      v.string(),
      v.description('The ID of the issue type.'),
      v.metadata({ writeOnly: true }),
    ),
    projectId: v.pipe(
      v.string(),
      v.description('The ID of the project.'),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.description('The project and issue type mapping.'),
  v.metadata({ writeOnly: true }),
)

export type ProjectIssueTypeMapping = v.InferOutput<typeof ProjectIssueTypeMappingSchema>

export const ProjectIssueTypeMappingsSchema = v.pipe(
  v.strictObject({
    mappings: v.pipe(
      v.array(ProjectIssueTypeMappingSchema),
      v.description('The project and issue type mappings.'),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.description('The project and issue type mappings.'),
)

export type ProjectIssueTypeMappings = v.InferOutput<typeof ProjectIssueTypeMappingsSchema>

export const ProjectRoleActorsUpdateBeanSchema = v.partial(
  v.strictObject({
    categorisedActors: v.pipe(
      v.record(v.string(), v.array(v.string())),
      v.description(
        'The actors to add to the project role.\n\nAdd groups using:\n\n *  `atlassian-group-role-actor` and a list of group names.\n *  `atlassian-group-role-actor-id` and a list of group IDs.\n\nAs a group\'s name can change, use of `atlassian-group-role-actor-id` is recommended. For example, `"atlassian-group-role-actor-id":["eef79f81-0b89-4fca-a736-4be531a10869","77f6ab39-e755-4570-a6ae-2d7a8df0bcb8"]`.\n\nAdd users using `atlassian-user-role-actor` and a list of account IDs. For example, `"atlassian-user-role-actor":["12345678-9abc-def1-2345-6789abcdef12", "abcdef12-3456-789a-bcde-f123456789ab"]`.',
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The ID of the project role. Use [Get all project roles](#api-rest-api-3-role-get) to get a list of project role IDs.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type ProjectRoleActorsUpdateBean = v.InferOutput<typeof ProjectRoleActorsUpdateBeanSchema>

export const ProjectRoleDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      admin: v.pipe(
        v.boolean(),
        v.description('Whether this role is the admin role for the project.'),
        v.metadata({ readOnly: true }),
      ),
      default: v.pipe(
        v.boolean(),
        v.description('Whether this role is the default role for the project.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of the project role.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the project role.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.string(), v.description('The name of the project role.')),
      roleConfigurable: v.pipe(
        v.boolean(),
        v.description('Whether the roles are configurable for this project.'),
        v.metadata({ readOnly: true }),
      ),
      scope: v.pipe(
        ScopeSchema,
        v.description(
          'The scope of the role. Indicated for roles associated with [next-gen projects](https://confluence.atlassian.com/x/loMyO).',
        ),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL the project role details.'),
        v.metadata({ readOnly: true }),
      ),
      translatedName: v.pipe(v.string(), v.description('The translated name of the project role.')),
    }),
  ),
  v.description('Details about a project role.'),
)

export type ProjectRoleDetails = v.InferOutput<typeof ProjectRoleDetailsSchema>

export const ProjectTypeSchema = v.pipe(
  v.partial(
    v.strictObject({
      color: v.pipe(
        v.string(),
        v.description('The color of the project type.'),
        v.metadata({ readOnly: true }),
      ),
      descriptionI18nKey: v.pipe(
        v.string(),
        v.description("The key of the project type's description."),
        v.metadata({ readOnly: true }),
      ),
      formattedKey: v.pipe(
        v.string(),
        v.description('The formatted key of the project type.'),
        v.metadata({ readOnly: true }),
      ),
      icon: v.pipe(
        v.string(),
        v.description('The icon of the project type.'),
        v.metadata({ readOnly: true }),
      ),
      key: v.pipe(
        v.string(),
        v.description('The key of the project type.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details about a project type.'),
)

export type ProjectType = v.InferOutput<typeof ProjectTypeSchema>

export const PropertyKeySchema = v.pipe(
  v.partial(
    v.strictObject({
      key: v.pipe(
        v.string(),
        v.description('The key of the property.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.string(),
        v.description('The URL of the property.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Property key details.'),
)

export type PropertyKey = v.InferOutput<typeof PropertyKeySchema>

export const PropertyKeysSchema = v.pipe(
  v.partial(
    v.strictObject({
      keys: v.pipe(
        v.array(PropertyKeySchema),
        v.description('Property key details.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('List of property keys.'),
)

export type PropertyKeys = v.InferOutput<typeof PropertyKeysSchema>

export const StatusMappingSchema = v.pipe(
  v.strictObject({
    issueTypeId: v.pipe(v.string(), v.description('The ID of the issue type.')),
    newStatusId: v.pipe(v.string(), v.description('The ID of the new status.')),
    statusId: v.pipe(v.string(), v.description('The ID of the status.')),
  }),
  v.description('Details about the mapping from a status to a new status for an issue type.'),
)

export type StatusMapping = v.InferOutput<typeof StatusMappingSchema>

export const PublishDraftWorkflowSchemeSchema = v.pipe(
  v.partial(
    v.strictObject({
      statusMappings: v.pipe(
        v.pipe(
          v.array(StatusMappingSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Mappings of statuses to new statuses for issue types.'),
      ),
    }),
  ),
  v.description('Details about the status mappings for publishing a draft workflow scheme.'),
)

export type PublishDraftWorkflowScheme = v.InferOutput<typeof PublishDraftWorkflowSchemeSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.looseObject({
      icon: v.pipe(
        IconSchema,
        v.description(
          'Details of the icon representing the status. If not provided, no status icon displays in Jira.',
        ),
      ),
      resolved: v.pipe(
        v.boolean(),
        v.description(
          'Whether the item is resolved. If set to "true", the link to the issue is displayed in a strikethrough font, otherwise the link displays in normal font.',
        ),
      ),
    }),
  ),
  v.description('The status of the item.'),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const RemoteObjectSchema = v.pipe(
  v.looseObject({
    icon: v.optional(
      v.pipe(
        IconSchema,
        v.description(
          'Details of the icon for the item. If no icon is defined, the default link icon is used in Jira.',
        ),
      ),
    ),
    status: v.optional(v.pipe(StatusSchema, v.description('The status of the item.'))),
    summary: v.optional(v.pipe(v.string(), v.description('The summary details of the item.'))),
    title: v.pipe(v.string(), v.description('The title of the item.')),
    url: v.pipe(v.string(), v.description('The URL of the item.')),
  }),
  v.description('The linked item.'),
)

export type RemoteObject = v.InferOutput<typeof RemoteObjectSchema>

export const RemoteIssueLinkSchema = v.pipe(
  v.partial(
    v.strictObject({
      application: v.pipe(
        ApplicationSchema,
        v.description('Details of the remote application the linked item is in.'),
      ),
      globalId: v.pipe(
        v.string(),
        v.description(
          'The global ID of the link, such as the ID of the item on the remote system.',
        ),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the link.'),
      ),
      object: v.pipe(RemoteObjectSchema, v.description('Details of the item linked to.')),
      relationship: v.pipe(
        v.string(),
        v.description('Description of the relationship between the issue and the linked item.'),
      ),
      self: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL of the link.')),
    }),
  ),
  v.description('Details of an issue remote link.'),
)

export type RemoteIssueLink = v.InferOutput<typeof RemoteIssueLinkSchema>

export const RemoteIssueLinkIdentifiesSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The ID of the remote issue link, such as the ID of the item on the remote system.',
        ),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.string(),
        v.description('The URL of the remote issue link.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details of the identifiers for a created or updated remote issue link.'),
)

export type RemoteIssueLinkIdentifies = v.InferOutput<typeof RemoteIssueLinkIdentifiesSchema>

export const RemoteIssueLinkRequestSchema = v.pipe(
  v.looseObject({
    application: v.optional(
      v.pipe(
        ApplicationSchema,
        v.description(
          'Details of the remote application the linked item is in. For example, trello.',
        ),
      ),
    ),
    globalId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "An identifier for the remote item in the remote system. For example, the global ID for a remote item in Confluence would consist of the app ID and page ID, like this: `appId=456&pageId=123`.\n\nSetting this field enables the remote issue link details to be updated or deleted using remote system and item details as the record identifier, rather than using the record's Jira ID.\n\nThe maximum length is 255 characters.",
        ),
      ),
    ),
    object: v.pipe(RemoteObjectSchema, v.description('Details of the item linked to.')),
    relationship: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Description of the relationship between the issue and the linked item. If not set, the relationship description "links to" is used in Jira.',
        ),
      ),
    ),
  }),
  v.description('Details of a remote issue link.'),
)

export type RemoteIssueLinkRequest = v.InferOutput<typeof RemoteIssueLinkRequestSchema>

export const SimpleErrorCollectionSchema = v.partial(
  v.strictObject({
    errorMessages: v.pipe(
      v.array(v.string()),
      v.description(
        'The list of error messages produced by this operation. For example, "input parameter \'key\' must be provided"',
      ),
    ),
    errors: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'The list of errors by parameter returned by the operation. For example,"projectKey": "Project keys must start with an uppercase letter, followed by one or more uppercase alphanumeric characters."',
      ),
    ),
    httpStatusCode: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type SimpleErrorCollection = v.InferOutput<typeof SimpleErrorCollectionSchema>

export const RemoveOptionFromIssuesResultSchema = v.partial(
  v.strictObject({
    errors: v.pipe(
      SimpleErrorCollectionSchema,
      v.description(
        'A collection of errors related to unchanged issues. The collection size is limited, which means not all errors may be returned.',
      ),
    ),
    modifiedIssues: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('The IDs of the modified issues.'),
    ),
    unmodifiedIssues: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description(
        'The IDs of the unchanged issues, those issues where errors prevent modification.',
      ),
    ),
  }),
)

export type RemoveOptionFromIssuesResult = v.InferOutput<typeof RemoveOptionFromIssuesResultSchema>

export const ReorderIssuePrioritiesSchema = v.pipe(
  v.strictObject({
    after: v.optional(
      v.pipe(
        v.string(),
        v.description("The ID of the priority. Required if `position` isn't provided."),
        v.metadata({ writeOnly: true }),
      ),
    ),
    ids: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
      v.description(
        'The list of issue IDs to be reordered. Cannot contain duplicates nor after ID.',
      ),
      v.metadata({ writeOnly: true }),
    ),
    position: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The position for issue priorities to be moved to. Required if `after` isn't provided.",
        ),
        v.metadata({ writeOnly: true }),
      ),
    ),
  }),
  v.description('Change the order of issue priorities.'),
)

export type ReorderIssuePriorities = v.InferOutput<typeof ReorderIssuePrioritiesSchema>

export const ReorderIssueResolutionsRequestSchema = v.pipe(
  v.strictObject({
    after: v.optional(
      v.pipe(
        v.string(),
        v.description("The ID of the resolution. Required if `position` isn't provided."),
        v.metadata({ writeOnly: true }),
      ),
    ),
    ids: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
      v.description(
        'The list of resolution IDs to be reordered. Cannot contain duplicates nor after ID.',
      ),
      v.metadata({ writeOnly: true }),
    ),
    position: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The position for issue resolutions to be moved to. Required if `after` isn't provided.",
        ),
        v.metadata({ writeOnly: true }),
      ),
    ),
  }),
  v.description('Change the order of issue resolutions.'),
)

export type ReorderIssueResolutionsRequest = v.InferOutput<
  typeof ReorderIssueResolutionsRequestSchema
>

export const ResolutionSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.pipe(v.string(), v.description('The description of the issue resolution.')),
      id: v.pipe(v.string(), v.description('The ID of the issue resolution.')),
      name: v.pipe(v.string(), v.description('The name of the issue resolution.')),
      self: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL of the issue resolution.')),
    }),
  ),
  v.description('Details of an issue resolution.'),
)

export type Resolution = v.InferOutput<typeof ResolutionSchema>

export const ResolutionIdSchema = v.pipe(
  v.looseObject({
    id: v.pipe(
      v.string(),
      v.description('The ID of the issue resolution.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('The ID of an issue resolution.'),
)

export type ResolutionId = v.InferOutput<typeof ResolutionIdSchema>

export const RichTextSchema = v.partial(
  v.object({
    empty: v.boolean(),
    emptyAdf: v.boolean(),
    finalised: v.boolean(),
    valueSet: v.boolean(),
  }),
)

export type RichText = v.InferOutput<typeof RichTextSchema>

export const SanitizedJqlQuerySchema = v.pipe(
  v.partial(
    v.strictObject({
      accountId: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
        v.description('The account ID of the user for whom sanitization was performed.'),
      ),
      errors: v.pipe(ErrorCollectionSchema, v.description('The list of errors.')),
      initialQuery: v.pipe(v.string(), v.description('The initial query.')),
      sanitizedQuery: v.pipe(
        v.nullable(v.string()),
        v.description('The sanitized query, if there were no errors.'),
      ),
    }),
  ),
  v.description('Details of the sanitized JQL query.'),
)

export type SanitizedJqlQuery = v.InferOutput<typeof SanitizedJqlQuerySchema>

export const SanitizedJqlQueriesSchema = v.pipe(
  v.partial(
    v.strictObject({
      queries: v.pipe(
        v.array(SanitizedJqlQuerySchema),
        v.description('The list of sanitized JQL queries.'),
      ),
    }),
  ),
  v.description('The sanitized JQL queries for the given account IDs.'),
)

export type SanitizedJqlQueries = v.InferOutput<typeof SanitizedJqlQueriesSchema>

export const ScreenDetailsSchema = v.pipe(
  v.strictObject({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('The description of the screen. The maximum length is 255 characters.'),
        v.metadata({ writeOnly: true }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the screen. The name must be unique. The maximum length is 255 characters.',
      ),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.description('Details of a screen.'),
)

export type ScreenDetails = v.InferOutput<typeof ScreenDetailsSchema>

export const ScreenSchemeDetailsSchema = v.pipe(
  v.strictObject({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The description of the screen scheme. The maximum length is 255 characters.',
        ),
        v.metadata({ writeOnly: true }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the screen scheme. The name must be unique. The maximum length is 255 characters.',
      ),
      v.metadata({ writeOnly: true }),
    ),
    screens: v.pipe(
      ScreenTypesSchema,
      v.description(
        'The IDs of the screens for the screen types of the screen scheme. Only screens used in classic projects are accepted.',
      ),
    ),
  }),
  v.description('Details of a screen scheme.'),
)

export type ScreenSchemeDetails = v.InferOutput<typeof ScreenSchemeDetailsSchema>

export const ScreenSchemeIdSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the screen scheme.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('The ID of a screen scheme.'),
)

export type ScreenSchemeId = v.InferOutput<typeof ScreenSchemeIdSchema>

export const ScreenableFieldSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description('The ID of the screen tab field.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the screen tab field. Required on create and update. The maximum length is 255 characters.',
        ),
      ),
    }),
  ),
  v.description('A screen tab field.'),
)

export type ScreenableField = v.InferOutput<typeof ScreenableFieldSchema>

export const SearchAutoCompleteFilterSchema = v.pipe(
  v.strictObject({
    includeCollapsedFields: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Include collapsed fields for fields that have non-unique names.'),
    ),
    projectIds: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('List of project IDs used to filter the visible field details returned.'),
      ),
    ),
  }),
  v.description('Details of how to filter and list search auto complete information.'),
)

export type SearchAutoCompleteFilter = v.InferOutput<typeof SearchAutoCompleteFilterSchema>

export const SearchRequestBeanSchema = v.strictObject({
  expand: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        "Use [expand](em>#expansion) to include additional information about issues in the response. Note that, unlike the majority of instances where `expand` is specified, `expand` is defined as a list of values. The expand options are:\n\n *  `renderedFields` Returns field values rendered in HTML format.\n *  `names` Returns the display name of each field.\n *  `schema` Returns the schema describing a field type.\n *  `transitions` Returns all possible transitions for the issue.\n *  `operations` Returns all possible operations for the issue.\n *  `editmeta` Returns information about how each field can be edited.\n *  `changelog` Returns a list of recent updates to an issue, sorted by date, starting from the most recent.\n *  `versionedRepresentations` Instead of `fields`, returns `versionedRepresentations` a JSON array containing each version of a field's value, with the highest numbered item representing the most recent version.",
      ),
    ),
  ),
  fields: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'A list of fields to return for each issue, use it to retrieve a subset of fields. This parameter accepts a comma-separated list. Expand options include:\n\n *  `*all` Returns all fields.\n *  `*navigable` Returns navigable fields.\n *  Any issue field, prefixed with a minus to exclude.\n\nThe default is `*navigable`.\n\nExamples:\n\n *  `summary,comment` Returns the summary and comments fields only.\n *  `-description` Returns all navigable (default) fields except description.\n *  `*all,-comment` Returns all fields except comments.\n\nMultiple `fields` parameters can be included in a request.\n\nNote: All navigable fields are returned by default. This differs from [GET issue](#api-rest-api-3-issue-issueIdOrKey-get) where the default is all fields.',
      ),
    ),
  ),
  fieldsByKeys: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Reference fields by their key (rather than ID). The default is `false`.'),
    ),
  ),
  jql: v.optional(
    v.pipe(
      v.string(),
      v.description('A [JQL](https://confluence.atlassian.com/x/egORLQ) expression.'),
    ),
  ),
  maxResults: v.pipe(
    v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      50,
    ),
    v.description('The maximum number of items to return per page.'),
  ),
  properties: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'A list of up to 5 issue properties to include in the results. This parameter accepts a comma-separated list.',
      ),
    ),
  ),
  startAt: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The index of the first item to return in the page of results (page offset). The base index is `0`.',
      ),
    ),
  ),
  validateQuery: v.optional(
    v.pipe(
      v.picklist(['strict', 'warn', 'none', 'true', 'false']),
      v.description(
        'Determines how to validate the JQL query and treat the validation results. Supported values:\n\n *  `strict` Returns a 400 response code if any errors are found, along with a list of all errors (and warnings).\n *  `warn` Returns all errors as warnings.\n *  `none` No validation is performed.\n *  `true` *Deprecated* A legacy synonym for `strict`.\n *  `false` *Deprecated* A legacy synonym for `warn`.\n\nThe default is `strict`.\n\nNote: If the JQL is not correctly formed a 400 response code is returned, regardless of the `validateQuery` value.',
      ),
    ),
  ),
})

export type SearchRequestBean = v.InferOutput<typeof SearchRequestBeanSchema>

export const SearchResultsSchema = v.pipe(
  v.partial(
    v.strictObject({
      expand: v.pipe(
        v.string(),
        v.description(
          'Expand options that include additional search result details in the response.',
        ),
        v.metadata({ readOnly: true }),
      ),
      issues: v.pipe(
        v.array(IssueBeanSchema),
        v.description('The list of issues found by the search.'),
        v.metadata({ readOnly: true }),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of results that could be on the page.'),
        v.metadata({ readOnly: true }),
      ),
      names: v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ readOnly: true }))),
        v.description('The ID and name of each field in the search results.'),
        v.metadata({ readOnly: true }),
      ),
      schema: v.pipe(
        v.record(v.string(), JsonTypeBeanSchema),
        v.description('The schema describing the field types in the search results.'),
        v.metadata({ readOnly: true }),
      ),
      startAt: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The index of the first item returned on the page.'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of results on the page.'),
        v.metadata({ readOnly: true }),
      ),
      warningMessages: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        v.description('Any warnings related to the JQL query.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The result of a JQL search.'),
)

export type SearchResults = v.InferOutput<typeof SearchResultsSchema>

export const SecuritySchemeSchema = v.pipe(
  v.partial(
    v.strictObject({
      defaultSecurityLevelId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the default security level.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of the issue security scheme.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the issue security scheme.'),
        v.metadata({ readOnly: true }),
      ),
      levels: v.array(SecurityLevelSchema),
      name: v.pipe(
        v.string(),
        v.description('The name of the issue security scheme.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.string(),
        v.description('The URL of the issue security scheme.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details about a security scheme.'),
)

export type SecurityScheme = v.InferOutput<typeof SecuritySchemeSchema>

export const SecuritySchemesSchema = v.pipe(
  v.partial(
    v.strictObject({
      issueSecuritySchemes: v.pipe(
        v.array(SecuritySchemeSchema),
        v.description('List of security schemes.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('List of security schemes.'),
)

export type SecuritySchemes = v.InferOutput<typeof SecuritySchemesSchema>

export const ServerInformationSchema = v.pipe(
  v.partial(
    v.strictObject({
      baseUrl: v.pipe(v.string(), v.description('The base URL of the Jira instance.')),
      buildDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp when the Jira version was built.'),
      ),
      buildNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The build number of the Jira version.'),
      ),
      deploymentType: v.pipe(
        v.string(),
        v.description('The type of server deployment. This is always returned as *Cloud*.'),
      ),
      healthChecks: v.pipe(
        v.array(HealthCheckResultSchema),
        v.description('Jira instance health check results. Deprecated and no longer returned.'),
      ),
      scmInfo: v.pipe(v.string(), v.description('The unique identifier of the Jira version.')),
      serverTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time in Jira when this request was responded to.'),
      ),
      serverTitle: v.pipe(v.string(), v.description('The name of the Jira instance.')),
      version: v.pipe(v.string(), v.description('The version of Jira.')),
      versionNumbers: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description('The major, minor, and revision version numbers of the Jira version.'),
      ),
    }),
  ),
  v.description('Details about the Jira instance.'),
)

export type ServerInformation = v.InferOutput<typeof ServerInformationSchema>

export const ServiceManagementNavigationInfoSchema = v.partial(
  v.object({
    queueCategory: v.string(),
    queueId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    queueName: v.string(),
  }),
)

export type ServiceManagementNavigationInfo = v.InferOutput<
  typeof ServiceManagementNavigationInfoSchema
>

export const SetDefaultPriorityRequestSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.string(),
      v.description(
        'The ID of the new default issue priority. Must be an existing ID or null. Setting this to null erases the default priority setting.',
      ),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.description('The new default issue priority.'),
)

export type SetDefaultPriorityRequest = v.InferOutput<typeof SetDefaultPriorityRequestSchema>

export const SetDefaultResolutionRequestSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.string(),
      v.description(
        'The ID of the new default issue resolution. Must be an existing ID or null. Setting this to null erases the default resolution setting.',
      ),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.description('The new default issue resolution.'),
)

export type SetDefaultResolutionRequest = v.InferOutput<typeof SetDefaultResolutionRequestSchema>

export const SharePermissionInputBeanSchema = v.strictObject({
  accountId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The user account ID that the filter is shared with. For a request, specify the `accountId` property for the user.',
      ),
    ),
  ),
  groupId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The ID of the group, which uniquely identifies the group across all Atlassian products.For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*. Cannot be provided with `groupname`.',
      ),
    ),
  ),
  groupname: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The name of the group to share the filter with. Set `type` to `group`. Please note that the name of a group is mutable, to reliably identify a group use `groupId`.',
      ),
    ),
  ),
  projectId: v.optional(
    v.pipe(
      v.string(),
      v.description('The ID of the project to share the filter with. Set `type` to `project`.'),
    ),
  ),
  projectRoleId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The ID of the project role to share the filter with. Set `type` to `projectRole` and the `projectId` for the project that the role is in.',
      ),
    ),
  ),
  rights: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The rights for the share permission.'),
    ),
  ),
  type: v.pipe(
    v.picklist(['user', 'project', 'group', 'projectRole', 'global', 'authenticated']),
    v.description(
      'The type of the share permission.Specify the type as follows:\n\n *  `user` Share with a user.\n *  `group` Share with a group. Specify `groupname` as well.\n *  `project` Share with a project. Specify `projectId` as well.\n *  `projectRole` Share with a project role in a project. Specify `projectId` and `projectRoleId` as well.\n *  `global` Share globally, including anonymous users. If set, this type overrides all existing share permissions and must be deleted before any non-global share permissions is set.\n *  `authenticated` Share with all logged-in users. This shows as `loggedin` in the response. If set, this type overrides all existing share permissions and must be deleted before any non-global share permissions is set.',
    ),
  ),
})

export type SharePermissionInputBean = v.InferOutput<typeof SharePermissionInputBeanSchema>

export const SimpleApplicationPropertyBeanSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The ID of the application property.')),
    value: v.pipe(v.string(), v.description('The new value.')),
  }),
)

export type SimpleApplicationPropertyBean = v.InferOutput<
  typeof SimpleApplicationPropertyBeanSchema
>

export const SoftwareNavigationInfoSchema = v.partial(
  v.object({
    boardId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    boardName: v.string(),
    simpleBoard: v.boolean(),
    totalBoardsInProject: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type SoftwareNavigationInfo = v.InferOutput<typeof SoftwareNavigationInfoSchema>

export const StatusCreateSchema = v.pipe(
  v.strictObject({
    description: v.optional(v.pipe(v.string(), v.description('The description of the status.'))),
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The name of the status.'),
    ),
    statusCategory: v.pipe(
      v.picklist(['TODO', 'IN_PROGRESS', 'DONE']),
      v.description('The category of the status.'),
    ),
  }),
  v.description('Details of the status being created.'),
)

export type StatusCreate = v.InferOutput<typeof StatusCreateSchema>

export const StatusCreateRequestSchema = v.pipe(
  v.strictObject({
    scope: StatusScopeSchema,
    statuses: v.pipe(
      v.array(StatusCreateSchema),
      v.description('Details of the statuses being created.'),
    ),
  }),
  v.description('Details of the statuses being created and their scope.'),
)

export type StatusCreateRequest = v.InferOutput<typeof StatusCreateRequestSchema>

export const StatusUpdateSchema = v.pipe(
  v.strictObject({
    description: v.optional(v.pipe(v.string(), v.description('The description of the status.'))),
    id: v.pipe(v.string(), v.description('The ID of the status.')),
    name: v.pipe(v.string(), v.description('The name of the status.')),
    statusCategory: v.pipe(
      v.picklist(['TODO', 'IN_PROGRESS', 'DONE']),
      v.description('The category of the status.'),
    ),
  }),
  v.description('Details of the status being updated.'),
)

export type StatusUpdate = v.InferOutput<typeof StatusUpdateSchema>

export const StatusUpdateRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      statuses: v.pipe(
        v.array(StatusUpdateSchema),
        v.description('The list of statuses that will be updated.'),
      ),
    }),
  ),
  v.description('The list of statuses that will be updated.'),
)

export type StatusUpdateRequest = v.InferOutput<typeof StatusUpdateRequestSchema>

export const StringListSchema = v.partial(v.strictObject({}))

export type StringList = v.InferOutput<typeof StringListSchema>

export const SystemAvatarsSchema = v.pipe(
  v.partial(
    v.strictObject({
      system: v.pipe(
        v.array(AvatarSchema),
        v.description('A list of avatar details.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('List of system avatars.'),
)

export type SystemAvatars = v.InferOutput<typeof SystemAvatarsSchema>

export const TaskProgressBeanObjectSchema = v.pipe(
  v.strictObject({
    description: v.optional(v.pipe(v.string(), v.description('The description of the task.'))),
    elapsedRuntime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The execution time of the task, in milliseconds.'),
    ),
    finished: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('A timestamp recording when the task was finished.'),
      ),
    ),
    id: v.pipe(v.string(), v.description('The ID of the task.')),
    lastUpdate: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('A timestamp recording when the task progress was last updated.'),
    ),
    message: v.optional(
      v.pipe(v.string(), v.description('Information about the progress of the task.')),
    ),
    progress: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The progress of the task, as a percentage complete.'),
    ),
    result: v.optional(v.pipe(v.any(), v.description('The result of the task execution.'))),
    self: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL of the task.')),
    started: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('A timestamp recording when the task was started.'),
      ),
    ),
    status: v.pipe(
      v.picklist([
        'ENQUEUED',
        'RUNNING',
        'COMPLETE',
        'FAILED',
        'CANCEL_REQUESTED',
        'CANCELLED',
        'DEAD',
      ]),
      v.description('The status of the task.'),
    ),
    submitted: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('A timestamp recording when the task was submitted.'),
    ),
    submittedBy: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the user who submitted the task.'),
    ),
  }),
  v.description('Details about a task.'),
)

export type TaskProgressBeanObject = v.InferOutput<typeof TaskProgressBeanObjectSchema>

export const TaskProgressBeanRemoveOptionFromIssuesResultSchema = v.pipe(
  v.strictObject({
    description: v.optional(v.pipe(v.string(), v.description('The description of the task.'))),
    elapsedRuntime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The execution time of the task, in milliseconds.'),
    ),
    finished: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('A timestamp recording when the task was finished.'),
      ),
    ),
    id: v.pipe(v.string(), v.description('The ID of the task.')),
    lastUpdate: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('A timestamp recording when the task progress was last updated.'),
    ),
    message: v.optional(
      v.pipe(v.string(), v.description('Information about the progress of the task.')),
    ),
    progress: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The progress of the task, as a percentage complete.'),
    ),
    result: v.optional(
      v.pipe(
        RemoveOptionFromIssuesResultSchema,
        v.description('The result of the task execution.'),
      ),
    ),
    self: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL of the task.')),
    started: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('A timestamp recording when the task was started.'),
      ),
    ),
    status: v.pipe(
      v.picklist([
        'ENQUEUED',
        'RUNNING',
        'COMPLETE',
        'FAILED',
        'CANCEL_REQUESTED',
        'CANCELLED',
        'DEAD',
      ]),
      v.description('The status of the task.'),
    ),
    submitted: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('A timestamp recording when the task was submitted.'),
    ),
    submittedBy: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the user who submitted the task.'),
    ),
  }),
  v.description('Details about a task.'),
)

export type TaskProgressBeanRemoveOptionFromIssuesResult = v.InferOutput<
  typeof TaskProgressBeanRemoveOptionFromIssuesResultSchema
>

export const TimeTrackingProviderSchema = v.pipe(
  v.strictObject({
    key: v.pipe(
      v.string(),
      v.description('The key for the time tracking provider. For example, *JIRA*.'),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the time tracking provider. For example, *JIRA provided time tracking*.',
        ),
      ),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL of the configuration page for the time tracking provider app. For example, */example/config/url*. This property is only returned if the `adminPageKey` property is set in the module descriptor of the time tracking provider app.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('Details about the time tracking provider.'),
)

export type TimeTrackingProvider = v.InferOutput<typeof TimeTrackingProviderSchema>

export const TransitionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      expand: v.pipe(
        v.string(),
        v.description(
          'Expand options that include additional transitions details in the response.',
        ),
        v.metadata({ readOnly: true }),
      ),
      transitions: v.pipe(
        v.array(IssueTransitionSchema),
        v.description('List of issue transitions.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('List of issue transitions.'),
)

export type Transitions = v.InferOutput<typeof TransitionsSchema>

export const UiModificationIdentifiersSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.string(),
      v.description('The ID of the UI modification.'),
      v.metadata({ readOnly: true }),
    ),
    self: v.pipe(
      v.string(),
      v.description('The URL of the UI modification.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('Identifiers for a UI modification.'),
)

export type UiModificationIdentifiers = v.InferOutput<typeof UiModificationIdentifiersSchema>

export const UnrestrictedUserEmailSchema = v.partial(
  v.looseObject({
    accountId: v.pipe(v.string(), v.description('The accountId of the user')),
    email: v.pipe(v.string(), v.description('The email of the user')),
  }),
)

export type UnrestrictedUserEmail = v.InferOutput<typeof UnrestrictedUserEmailSchema>

export const UpdateCustomFieldDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.pipe(
        v.string(),
        v.description(
          'The description of the custom field. The maximum length is 40000 characters.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "The name of the custom field. It doesn't have to be unique. The maximum length is 255 characters.",
        ),
      ),
      searcherKey: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The searcher that defines the way the field is searched in Jira. It can be set to `null`, otherwise you must specify the valid searcher for the field type, as listed below (abbreviated values shown):\n\n *  `cascadingselect`: `cascadingselectsearcher`\n *  `datepicker`: `daterange`\n *  `datetime`: `datetimerange`\n *  `float`: `exactnumber` or `numberrange`\n *  `grouppicker`: `grouppickersearcher`\n *  `importid`: `exactnumber` or `numberrange`\n *  `labels`: `labelsearcher`\n *  `multicheckboxes`: `multiselectsearcher`\n *  `multigrouppicker`: `multiselectsearcher`\n *  `multiselect`: `multiselectsearcher`\n *  `multiuserpicker`: `userpickergroupsearcher`\n *  `multiversion`: `versionsearcher`\n *  `project`: `projectsearcher`\n *  `radiobuttons`: `multiselectsearcher`\n *  `readonlyfield`: `textsearcher`\n *  `select`: `multiselectsearcher`\n *  `textarea`: `textsearcher`\n *  `textfield`: `textsearcher`\n *  `url`: `exacttextsearcher`\n *  `userpicker`: `userpickergroupsearcher`\n *  `version`: `versionsearcher`',
        ),
      ),
    }),
  ),
  v.description('Details of a custom field.'),
  v.metadata({ writeOnly: true }),
)

export type UpdateCustomFieldDetails = v.InferOutput<typeof UpdateCustomFieldDetailsSchema>

export const UpdateDefaultScreenSchemeSchema = v.pipe(
  v.strictObject({
    screenSchemeId: v.pipe(
      v.string(),
      v.description('The ID of the screen scheme.'),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.description('The ID of a screen scheme.'),
)

export type UpdateDefaultScreenScheme = v.InferOutput<typeof UpdateDefaultScreenSchemeSchema>

export const UpdateFieldConfigurationSchemeDetailsSchema = v.pipe(
  v.strictObject({
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('The description of the field configuration scheme.'),
        v.metadata({ writeOnly: true }),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The name of the field configuration scheme. The name must be unique.'),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.description('The details of the field configuration scheme.'),
)

export type UpdateFieldConfigurationSchemeDetails = v.InferOutput<
  typeof UpdateFieldConfigurationSchemeDetailsSchema
>

export const UpdateNotificationSchemeDetailsSchema = v.pipe(
  v.partial(
    v.looseObject({
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(4000)),
        v.description('The description of the notification scheme.'),
        v.metadata({ writeOnly: true }),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The name of the notification scheme. Must be unique.'),
        v.metadata({ writeOnly: true }),
      ),
    }),
  ),
  v.description('Details of a notification scheme.'),
)

export type UpdateNotificationSchemeDetails = v.InferOutput<
  typeof UpdateNotificationSchemeDetailsSchema
>

export const UpdatePriorityDetailsSchema = v.pipe(
  v.partial(
    v.looseObject({
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The description of the priority.'),
        v.metadata({ writeOnly: true }),
      ),
      iconUrl: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The URL of an icon for the priority. Accepted protocols are HTTP and HTTPS. Built in icons can also be used.',
        ),
        v.metadata({ writeOnly: true }),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(60)),
        v.description('The name of the priority. Must be unique.'),
        v.metadata({ writeOnly: true }),
      ),
      statusColor: v.pipe(
        v.string(),
        v.description('The status color of the priority in 3-digit or 6-digit hexadecimal format.'),
        v.metadata({ writeOnly: true }),
      ),
    }),
  ),
  v.description('Details of an issue priority.'),
)

export type UpdatePriorityDetails = v.InferOutput<typeof UpdatePriorityDetailsSchema>

export const UpdateProjectDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      assigneeType: v.pipe(
        v.picklist(['PROJECT_LEAD', 'UNASSIGNED']),
        v.description('The default assignee when creating issues for this project.'),
      ),
      avatarId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description("An integer value for the project's avatar."),
      ),
      categoryId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          "The ID of the project's category. A complete list of category IDs is found using the [Get all project categories](#api-rest-api-3-projectCategory-get) operation. To remove the project category from the project, set the value to `-1.`",
        ),
      ),
      description: v.pipe(v.string(), v.description('A brief description of the project.')),
      issueSecurityScheme: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The ID of the issue security scheme for the project, which enables you to control who can and cannot view issues. Use the [Get issue security schemes](#api-rest-api-3-issuesecurityschemes-get) resource to get all issue security scheme IDs.',
        ),
      ),
      key: v.pipe(
        v.string(),
        v.description(
          'Project keys must be unique and start with an uppercase letter followed by one or more uppercase alphanumeric characters. The maximum length is 10 characters.',
        ),
      ),
      lead: v.pipe(
        v.string(),
        v.description(
          'This parameter is deprecated because of privacy changes. Use `leadAccountId` instead. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. The user name of the project lead. Cannot be provided with `leadAccountId`.',
        ),
      ),
      leadAccountId: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description('The account ID of the project lead. Cannot be provided with `lead`.'),
      ),
      name: v.pipe(v.string(), v.description('The name of the project.')),
      notificationScheme: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The ID of the notification scheme for the project. Use the [Get notification schemes](#api-rest-api-3-notificationscheme-get) resource to get a list of notification scheme IDs.',
        ),
      ),
      permissionScheme: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The ID of the permission scheme for the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to see a list of all permission scheme IDs.',
        ),
      ),
      url: v.pipe(
        v.string(),
        v.description('A link to information about this project, such as project documentation'),
      ),
    }),
  ),
  v.description('Details about the project.'),
)

export type UpdateProjectDetails = v.InferOutput<typeof UpdateProjectDetailsSchema>

export const UpdateResolutionDetailsSchema = v.pipe(
  v.looseObject({
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The description of the resolution.'),
        v.metadata({ writeOnly: true }),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(60)),
      v.description('The name of the resolution. Must be unique.'),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.description('Details of an issue resolution.'),
)

export type UpdateResolutionDetails = v.InferOutput<typeof UpdateResolutionDetailsSchema>

export const UpdateScreenDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.pipe(
        v.string(),
        v.description('The description of the screen. The maximum length is 255 characters.'),
        v.metadata({ writeOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the screen. The name must be unique. The maximum length is 255 characters.',
        ),
        v.metadata({ writeOnly: true }),
      ),
    }),
  ),
  v.description('Details of a screen.'),
)

export type UpdateScreenDetails = v.InferOutput<typeof UpdateScreenDetailsSchema>

export const UpdateScreenTypesSchema = v.pipe(
  v.partial(
    v.strictObject({
      create: v.pipe(
        v.string(),
        v.description(
          'The ID of the create screen. To remove the screen association, pass a null.',
        ),
        v.metadata({ writeOnly: true }),
      ),
      default: v.pipe(
        v.string(),
        v.description(
          'The ID of the default screen. When specified, must include a screen ID as a default screen is required.',
        ),
        v.metadata({ writeOnly: true }),
      ),
      edit: v.pipe(
        v.string(),
        v.description('The ID of the edit screen. To remove the screen association, pass a null.'),
        v.metadata({ writeOnly: true }),
      ),
      view: v.pipe(
        v.string(),
        v.description('The ID of the view screen. To remove the screen association, pass a null.'),
        v.metadata({ writeOnly: true }),
      ),
    }),
  ),
  v.description('The IDs of the screens for the screen types of the screen scheme.'),
  v.metadata({ writeOnly: true }),
)

export type UpdateScreenTypes = v.InferOutput<typeof UpdateScreenTypesSchema>

export const UpdateScreenSchemeDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.pipe(
        v.string(),
        v.description(
          'The description of the screen scheme. The maximum length is 255 characters.',
        ),
        v.metadata({ writeOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the screen scheme. The name must be unique. The maximum length is 255 characters.',
        ),
        v.metadata({ writeOnly: true }),
      ),
      screens: v.pipe(
        UpdateScreenTypesSchema,
        v.description(
          'The IDs of the screens for the screen types of the screen scheme. Only screens used in classic projects are accepted.',
        ),
      ),
    }),
  ),
  v.description('Details of a screen scheme.'),
)

export type UpdateScreenSchemeDetails = v.InferOutput<typeof UpdateScreenSchemeDetailsSchema>

export const UpdateUiModificationDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      contexts: v.pipe(
        v.array(UiModificationContextDetailsSchema),
        v.description(
          'List of contexts of the UI modification. The maximum number of contexts is 1000. If provided, replaces all existing contexts.',
        ),
        v.metadata({ writeOnly: true }),
      ),
      data: v.pipe(
        v.string(),
        v.description(
          'The data of the UI modification. The maximum size of the data is 50000 characters.',
        ),
        v.metadata({ writeOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The description of the UI modification. The maximum length is 255 characters.',
        ),
        v.metadata({ writeOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the UI modification. The maximum length is 255 characters.'),
        v.metadata({ writeOnly: true }),
      ),
    }),
  ),
  v.description('The details of a UI modification.'),
)

export type UpdateUiModificationDetails = v.InferOutput<typeof UpdateUiModificationDetailsSchema>

export const UpdateUserToGroupBeanSchema = v.partial(
  v.looseObject({
    accountId: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(128)),
      v.description(
        'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'This property is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      ),
    ),
  }),
)

export type UpdateUserToGroupBean = v.InferOutput<typeof UpdateUserToGroupBeanSchema>

export const UserMigrationBeanSchema = v.partial(
  v.strictObject({ accountId: v.string(), key: v.string(), username: v.string() }),
)

export type UserMigrationBean = v.InferOutput<typeof UserMigrationBeanSchema>

export const VersionUsageInCustomFieldSchema = v.pipe(
  v.partial(
    v.strictObject({
      customFieldId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the custom field.'),
        v.metadata({ readOnly: true }),
      ),
      fieldName: v.pipe(
        v.string(),
        v.description('The name of the custom field.'),
        v.metadata({ readOnly: true }),
      ),
      issueCountWithVersionInCustomField: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Count of the issues where the custom field contains the version.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('List of custom fields using the version.'),
)

export type VersionUsageInCustomField = v.InferOutput<typeof VersionUsageInCustomFieldSchema>

export const VersionIssueCountsSchema = v.pipe(
  v.partial(
    v.strictObject({
      customFieldUsage: v.pipe(
        v.array(VersionUsageInCustomFieldSchema),
        v.description('List of custom fields using the version.'),
        v.metadata({ readOnly: true }),
      ),
      issueCountWithCustomFieldsShowingVersion: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Count of issues where a version custom field is set to the version.'),
        v.metadata({ readOnly: true }),
      ),
      issuesAffectedCount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Count of issues where the `affectedVersion` is set to the version.'),
        v.metadata({ readOnly: true }),
      ),
      issuesFixedCount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Count of issues where the `fixVersion` is set to the version.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of these count details.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Various counts of issues within a version.'),
)

export type VersionIssueCounts = v.InferOutput<typeof VersionIssueCountsSchema>

export const VersionMoveBeanSchema = v.partial(
  v.strictObject({
    after: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'The URL (self link) of the version after which to place the moved version. Cannot be used with `position`.',
      ),
    ),
    position: v.pipe(
      v.picklist(['Earlier', 'Later', 'First', 'Last']),
      v.description(
        'An absolute position in which to place the moved version. Cannot be used with `after`.',
      ),
    ),
  }),
)

export type VersionMoveBean = v.InferOutput<typeof VersionMoveBeanSchema>

export const VersionUnresolvedIssuesCountSchema = v.pipe(
  v.partial(
    v.strictObject({
      issuesCount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Count of issues.'),
        v.metadata({ readOnly: true }),
      ),
      issuesUnresolvedCount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Count of unresolved issues.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of these count details.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description("Count of a version's unresolved issues."),
)

export type VersionUnresolvedIssuesCount = v.InferOutput<typeof VersionUnresolvedIssuesCountSchema>

export const VotesSchema = v.pipe(
  v.partial(
    v.strictObject({
      hasVoted: v.pipe(
        v.boolean(),
        v.description('Whether the user making this request has voted on the issue.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of these issue vote details.'),
        v.metadata({ readOnly: true }),
      ),
      voters: v.pipe(
        v.array(UserSchema),
        v.description(
          "List of the users who have voted on this issue. An empty list is returned when the calling user doesn't have the *View voters and watchers* project permission.",
        ),
        v.metadata({ readOnly: true }),
      ),
      votes: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of votes on the issue.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The details of votes on an issue.'),
)

export type Votes = v.InferOutput<typeof VotesSchema>

export const WatchersSchema = v.pipe(
  v.partial(
    v.strictObject({
      isWatching: v.pipe(
        v.boolean(),
        v.description('Whether the calling user is watching this issue.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.string(),
        v.description('The URL of these issue watcher details.'),
        v.metadata({ readOnly: true }),
      ),
      watchCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of users watching this issue.'),
        v.metadata({ readOnly: true }),
      ),
      watchers: v.pipe(
        v.array(UserDetailsSchema),
        v.description('Details of the users watching this issue.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The details of watchers on an issue.'),
)

export type Watchers = v.InferOutput<typeof WatchersSchema>

export const WebhookDetailsSchema = v.pipe(
  v.strictObject({
    events: v.pipe(
      v.array(
        v.picklist([
          'jira:issue_created',
          'jira:issue_updated',
          'jira:issue_deleted',
          'comment_created',
          'comment_updated',
          'comment_deleted',
          'issue_property_set',
          'issue_property_deleted',
        ]),
      ),
      v.description('The Jira events that trigger the webhook.'),
    ),
    fieldIdsFilter: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description(
              'A list of field IDs. When the issue changelog contains any of the fields, the webhook <code>jira:issue_updated</code> is sent. If this parameter is not present, the app is notified about all field updates.',
            ),
          ),
        ),
        v.description(
          'A list of field IDs. When the issue changelog contains any of the fields, the webhook `jira:issue_updated` is sent. If this parameter is not present, the app is notified about all field updates.',
        ),
      ),
    ),
    issuePropertyKeysFilter: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description(
              'A list of issue property keys. A change of those issue properties triggers the <code>issue_property_set</code> or <code>issue_property_deleted</code> webhooks. If this parameter is not present, the app is notified about all issue property updates.',
            ),
          ),
        ),
        v.description(
          'A list of issue property keys. A change of those issue properties triggers the `issue_property_set` or `issue_property_deleted` webhooks. If this parameter is not present, the app is notified about all issue property updates.',
        ),
      ),
    ),
    jqlFilter: v.pipe(
      v.string(),
      v.description(
        'The JQL filter that specifies which issues the webhook is sent for. Only a subset of JQL can be used. The supported elements are:\n\n *  Fields: `issueKey`, `project`, `issuetype`, `status`, `assignee`, `reporter`, `issue.property`, and `cf[id]`. For custom fields (`cf[id]`), only the epic label custom field is supported.".\n *  Operators: `=`, `!=`, `IN`, and `NOT IN`.',
      ),
    ),
  }),
  v.description('A list of webhooks.'),
)

export type WebhookDetails = v.InferOutput<typeof WebhookDetailsSchema>

export const WebhookRegistrationDetailsSchema = v.pipe(
  v.strictObject({
    url: v.pipe(
      v.string(),
      v.description(
        'The URL that specifies where to send the webhooks. This URL must use the same base URL as the Connect app. Only a single URL per app is allowed to be registered.',
      ),
    ),
    webhooks: v.pipe(v.array(WebhookDetailsSchema), v.description('A list of webhooks.')),
  }),
  v.description('Details of webhooks to register.'),
)

export type WebhookRegistrationDetails = v.InferOutput<typeof WebhookRegistrationDetailsSchema>

export const WebhooksExpirationDateSchema = v.pipe(
  v.strictObject({
    expirationDate: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The expiration date of all the refreshed webhooks.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('The date the refreshed webhooks expire.'),
)

export type WebhooksExpirationDate = v.InferOutput<typeof WebhooksExpirationDateSchema>

export const WorkManagementNavigationInfoSchema = v.partial(v.object({ boardName: v.string() }))

export type WorkManagementNavigationInfo = v.InferOutput<typeof WorkManagementNavigationInfoSchema>

export const WorkflowIDsSchema = v.pipe(
  v.strictObject({
    entityId: v.optional(v.pipe(v.string(), v.description('The entity ID of the workflow.'))),
    name: v.pipe(v.string(), v.description('The name of the workflow.')),
  }),
  v.description('The classic workflow identifiers.'),
)

export type WorkflowIDs = v.InferOutput<typeof WorkflowIDsSchema>

export const WorkflowRulesSearchSchema = v.pipe(
  v.object({
    expand: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use expand to include additional information in the response. This parameter accepts `transition` which, for each rule, returns information about the transition the rule is assigned to.',
        ),
        v.metadata({ examples: ['transition'] }),
      ),
    ),
    ruleIds: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Workflow rule ID.'),
            v.metadata({ examples: ['55d44f1d-c859-42e5-9c27-2c5ec3f340b1'] }),
          ),
        ),
        v.minLength(1),
        v.maxLength(10),
      ),
      v.description('The list of workflow rule IDs.'),
    ),
    workflowEntityId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The workflow ID.'),
      v.metadata({ examples: ['a498d711-685d-428d-8c3e-bc03bb450ea7'] }),
    ),
  }),
  v.description('Details of the workflow and its transition rules.'),
)

export type WorkflowRulesSearch = v.InferOutput<typeof WorkflowRulesSearchSchema>

export const WorkflowRulesSearchDetailsSchema = v.pipe(
  v.partial(
    v.object({
      invalidRules: v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Workflow rule ID.'),
            v.metadata({ examples: ['55d44f1d-c859-42e5-9c27-2c5ec3f340b1'] }),
          ),
        ),
        v.description(
          'List of workflow rule IDs that do not belong to the workflow or can not be found.',
        ),
      ),
      validRules: v.pipe(
        v.array(WorkflowTransitionRulesSchema),
        v.description('List of valid workflow transition rules.'),
      ),
      workflowEntityId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The workflow ID.'),
        v.metadata({ examples: ['a498d711-685d-428d-8c3e-bc03bb450ea7'] }),
      ),
    }),
  ),
  v.description('Details of workflow transition rules.'),
)

export type WorkflowRulesSearchDetails = v.InferOutput<typeof WorkflowRulesSearchDetailsSchema>

export const WorkflowSchemeProjectAssociationSchema = v.pipe(
  v.strictObject({
    projectId: v.pipe(v.string(), v.description('The ID of the project.')),
    workflowSchemeId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID of the workflow scheme. If the workflow scheme ID is `null`, the operation assigns the default workflow scheme.',
        ),
      ),
    ),
  }),
  v.description('An associated workflow scheme and project.'),
)

export type WorkflowSchemeProjectAssociation = v.InferOutput<
  typeof WorkflowSchemeProjectAssociationSchema
>

export const WorkflowTransitionPropertySchema = v.pipe(
  v.looseObject({
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the transition property.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    key: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The key of the transition property. Also known as the name of the transition property.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    value: v.pipe(v.string(), v.description('The value of the transition property.')),
  }),
  v.description('Details about the server Jira is running on.'),
)

export type WorkflowTransitionProperty = v.InferOutput<typeof WorkflowTransitionPropertySchema>

export const WorkflowTransitionRulesDetailsSchema = v.pipe(
  v.strictObject({
    workflowId: WorkflowIdSchema,
    workflowRuleIds: v.pipe(
      v.pipe(
        v.array(v.pipe(v.string(), v.description('The list of connect workflow rule IDs.'))),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('The list of connect workflow rule IDs.'),
    ),
  }),
  v.description('Details about a workflow configuration update request.'),
)

export type WorkflowTransitionRulesDetails = v.InferOutput<
  typeof WorkflowTransitionRulesDetailsSchema
>

export const WorkflowTransitionRulesUpdateSchema = v.pipe(
  v.strictObject({
    workflows: v.pipe(
      v.array(WorkflowTransitionRulesSchema),
      v.description('The list of workflows with transition rules to update.'),
    ),
  }),
  v.description('Details about a workflow configuration update request.'),
)

export type WorkflowTransitionRulesUpdate = v.InferOutput<
  typeof WorkflowTransitionRulesUpdateSchema
>

export const WorkflowTransitionRulesUpdateErrorDetailsSchema = v.pipe(
  v.strictObject({
    ruleUpdateErrors: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description(
                  "A list of transition rule update errors, indexed by the transition rule ID. Any transition rule that appears here wasn't updated.",
                ),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            "A list of transition rule update errors, indexed by the transition rule ID. Any transition rule that appears here wasn't updated.",
          ),
        ),
      ),
      v.description(
        "A list of transition rule update errors, indexed by the transition rule ID. Any transition rule that appears here wasn't updated.",
      ),
    ),
    updateErrors: v.pipe(
      v.pipe(
        v.array(
          v.pipe(v.string(), v.description('An error specifying why the workflow update failed.')),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'The list of errors that specify why the workflow update failed. The workflow was not updated if the list contains any entries.',
      ),
    ),
    workflowId: WorkflowIdSchema,
  }),
  v.description(
    'Details of any errors encountered while updating workflow transition rules for a workflow.',
  ),
)

export type WorkflowTransitionRulesUpdateErrorDetails = v.InferOutput<
  typeof WorkflowTransitionRulesUpdateErrorDetailsSchema
>

export const WorkflowTransitionRulesUpdateErrorsSchema = v.pipe(
  v.strictObject({
    updateResults: v.pipe(
      v.array(WorkflowTransitionRulesUpdateErrorDetailsSchema),
      v.description('A list of workflows.'),
    ),
  }),
  v.description('Details of any errors encountered while updating workflow transition rules.'),
)

export type WorkflowTransitionRulesUpdateErrors = v.InferOutput<
  typeof WorkflowTransitionRulesUpdateErrorsSchema
>

export const WorkflowsWithTransitionRulesDetailsSchema = v.pipe(
  v.strictObject({
    workflows: v.pipe(
      v.array(WorkflowTransitionRulesDetailsSchema),
      v.description('The list of workflows with transition rules to delete.'),
    ),
  }),
  v.description('Details of workflows and their transition rules to delete.'),
)

export type WorkflowsWithTransitionRulesDetails = v.InferOutput<
  typeof WorkflowsWithTransitionRulesDetailsSchema
>

export const WorklogIdsRequestBeanSchema = v.strictObject({
  ids: v.pipe(
    v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('A list of worklog IDs.'),
  ),
})

export type WorklogIdsRequestBean = v.InferOutput<typeof WorklogIdsRequestBeanSchema>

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
  response: AnnouncementBannerConfigurationSchema,
})

export const putRestApi3AnnouncementBannerHandler = defineHandler({
  json: AnnouncementBannerConfigurationUpdateSchema,
  response: v.any(),
})

export const postRestApi3AppFieldValueHandler = defineHandler({
  query: v.object({
    generateChangelog: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: MultipleCustomFieldValuesUpdateDetailsSchema,
  response: v.any(),
})

export const getRestApi3AppFieldFieldIdOrKeyContextConfigurationHandler = defineHandler({
  param: v.object({ fieldIdOrKey: v.string() }),
  query: v.object({
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    fieldContextId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    issueId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    projectKeyOrId: v.optional(v.string()),
    issueTypeId: v.optional(v.string()),
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: PageBeanContextualConfigurationSchema,
})

export const putRestApi3AppFieldFieldIdOrKeyContextConfigurationHandler = defineHandler({
  param: v.object({ fieldIdOrKey: v.string() }),
  json: CustomFieldConfigurationsSchema,
  response: v.any(),
})

export const putRestApi3AppFieldFieldIdOrKeyValueHandler = defineHandler({
  param: v.object({ fieldIdOrKey: v.string() }),
  query: v.object({
    generateChangelog: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: CustomFieldValueUpdateDetailsSchema,
  response: v.any(),
})

export const getRestApi3ApplicationPropertiesHandler = defineHandler({
  query: v.partial(
    v.object({ key: v.string(), permissionLevel: v.string(), keyFilter: v.string() }),
  ),
  response: v.array(ApplicationPropertySchema),
})

export const getRestApi3ApplicationPropertiesAdvancedSettingsHandler = defineHandler({
  response: v.array(ApplicationPropertySchema),
})

export const putRestApi3ApplicationPropertiesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: SimpleApplicationPropertyBeanSchema,
  response: ApplicationPropertySchema,
})

export const getRestApi3ApplicationroleHandler = defineHandler({
  response: v.array(ApplicationRoleSchema),
})

export const getRestApi3ApplicationroleKeyHandler = defineHandler({
  param: v.object({ key: v.pipe(v.string(), v.metadata({ examples: ['jira-software'] })) }),
  response: ApplicationRoleSchema,
})

export const getRestApi3AttachmentContentIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    redirect: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({}),
})

export const getRestApi3AttachmentMetaHandler = defineHandler({
  response: AttachmentSettingsSchema,
})

export const getRestApi3AttachmentThumbnailIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    redirect: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    fallbackToDefault: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    width: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    height: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: v.object({}),
})

export const getRestApi3AttachmentIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: AttachmentMetadataSchema,
})

export const deleteRestApi3AttachmentIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getRestApi3AttachmentIdExpandHumanHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: AttachmentArchiveMetadataReadableSchema,
})

export const getRestApi3AttachmentIdExpandRawHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: AttachmentArchiveImplSchema,
})

export const getRestApi3AuditingRecordHandler = defineHandler({
  query: v.object({
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1000',
      ),
      v.metadata({ default: 1000 }),
    ),
    filter: v.optional(v.string()),
    from: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    to: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: AuditRecordsSchema,
})

export const getRestApi3AvatarTypeSystemHandler = defineHandler({
  param: v.object({
    type: v.pipe(
      v.picklist(['issuetype', 'project', 'user']),
      v.metadata({ examples: ['project'] }),
    ),
  }),
  response: SystemAvatarsSchema,
})

export const postRestApi3CommentListHandler = defineHandler({
  query: v.partial(v.object({ expand: v.string() })),
  json: IssueCommentListRequestBeanSchema,
  response: PageBeanCommentSchema,
})

export const getRestApi3CommentCommentIdPropertiesHandler = defineHandler({
  param: v.object({ commentId: v.string() }),
  response: PropertyKeysSchema,
})

export const getRestApi3CommentCommentIdPropertiesPropertyKeyHandler = defineHandler({
  param: v.object({ commentId: v.string(), propertyKey: v.string() }),
  response: EntityPropertySchema,
})

export const putRestApi3CommentCommentIdPropertiesPropertyKeyHandler = defineHandler({
  param: v.object({ commentId: v.string(), propertyKey: v.string() }),
  json: v.any(),
  response: v.any(),
})

export const deleteRestApi3CommentCommentIdPropertiesPropertyKeyHandler = defineHandler({
  param: v.object({ commentId: v.string(), propertyKey: v.string() }),
})

export const postRestApi3ComponentHandler = defineHandler({
  json: ProjectComponentSchema,
  response: ProjectComponentSchema,
})

export const getRestApi3ComponentIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ProjectComponentSchema,
})

export const putRestApi3ComponentIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ProjectComponentSchema,
  response: ProjectComponentSchema,
})

export const deleteRestApi3ComponentIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ moveIssuesTo: v.string() })),
})

export const getRestApi3ComponentIdRelatedIssueCountsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ComponentIssuesCountSchema,
})

export const getRestApi3ConfigurationHandler = defineHandler({ response: ConfigurationSchema })

export const getRestApi3ConfigurationTimetrackingHandler = defineHandler({
  response: v.union([TimeTrackingProviderSchema, v.any()]),
})

export const putRestApi3ConfigurationTimetrackingHandler = defineHandler({
  json: TimeTrackingProviderSchema,
  response: v.any(),
})

export const getRestApi3ConfigurationTimetrackingListHandler = defineHandler({
  response: v.array(TimeTrackingProviderSchema),
})

export const getRestApi3ConfigurationTimetrackingOptionsHandler = defineHandler({
  response: TimeTrackingConfigurationSchema,
})

export const putRestApi3ConfigurationTimetrackingOptionsHandler = defineHandler({
  json: TimeTrackingConfigurationSchema,
  response: TimeTrackingConfigurationSchema,
})

export const getRestApi3CustomFieldOptionIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: CustomFieldOptionSchema,
})

export const getRestApi3DashboardHandler = defineHandler({
  query: v.object({
    filter: v.optional(v.picklist(['my', 'favourite'])),
    startAt: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
  }),
  response: PageOfDashboardsSchema,
})

export const postRestApi3DashboardHandler = defineHandler({
  json: DashboardDetailsSchema,
  response: DashboardSchema,
})

export const getRestApi3DashboardGadgetsHandler = defineHandler({
  response: AvailableDashboardGadgetsResponseSchema,
})

export const getRestApi3DashboardSearchHandler = defineHandler({
  query: v.object({
    dashboardName: v.optional(v.string()),
    accountId: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
    owner: v.optional(v.string()),
    groupname: v.optional(v.string()),
    groupId: v.optional(v.string()),
    projectId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    orderBy: v.optional(
      v.picklist([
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
      ]),
      'name',
    ),
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    status: v.optional(v.picklist(['active', 'archived', 'deleted']), 'active'),
    expand: v.optional(v.string()),
  }),
  response: PageBeanDashboardSchema,
})

export const getRestApi3DashboardDashboardIdGadgetHandler = defineHandler({
  param: v.object({
    dashboardId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      moduleKey: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      uri: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      gadgetId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
    }),
  ),
  response: DashboardGadgetResponseSchema,
})

export const postRestApi3DashboardDashboardIdGadgetHandler = defineHandler({
  param: v.object({
    dashboardId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: DashboardGadgetSettingsSchema,
  response: DashboardGadgetSchema,
})

export const putRestApi3DashboardDashboardIdGadgetGadgetIdHandler = defineHandler({
  param: v.object({
    dashboardId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    gadgetId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: DashboardGadgetUpdateRequestSchema,
  response: v.any(),
})

export const deleteRestApi3DashboardDashboardIdGadgetGadgetIdHandler = defineHandler({
  param: v.object({
    dashboardId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    gadgetId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.any(),
})

export const getRestApi3DashboardDashboardIdItemsItemIdPropertiesHandler = defineHandler({
  param: v.object({ dashboardId: v.string(), itemId: v.string() }),
  response: PropertyKeysSchema,
})

export const getRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKeyHandler = defineHandler(
  {
    param: v.object({ dashboardId: v.string(), itemId: v.string(), propertyKey: v.string() }),
    response: EntityPropertySchema,
  },
)

export const putRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKeyHandler = defineHandler(
  {
    param: v.object({ dashboardId: v.string(), itemId: v.string(), propertyKey: v.string() }),
    json: v.any(),
    response: v.any(),
  },
)

export const deleteRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKeyHandler =
  defineHandler({
    param: v.object({ dashboardId: v.string(), itemId: v.string(), propertyKey: v.string() }),
  })

export const getRestApi3DashboardIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: DashboardSchema,
})

export const putRestApi3DashboardIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: DashboardDetailsSchema,
  response: DashboardSchema,
})

export const deleteRestApi3DashboardIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const postRestApi3DashboardIdCopyHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: DashboardDetailsSchema,
  response: DashboardSchema,
})

export const getRestApi3EventsHandler = defineHandler({ response: v.array(IssueEventSchema) })

export const postRestApi3ExpressionAnalyseHandler = defineHandler({
  query: v.object({ check: v.optional(v.picklist(['syntax', 'type', 'complexity']), 'syntax') }),
  json: JiraExpressionForAnalysisSchema,
  response: JiraExpressionsAnalysisSchema,
})

export const postRestApi3ExpressionEvalHandler = defineHandler({
  query: v.partial(v.object({ expand: v.string() })),
  json: JiraExpressionEvalRequestBeanSchema,
  response: JiraExpressionResultSchema,
})

export const getRestApi3FieldHandler = defineHandler({ response: v.array(FieldDetailsSchema) })

export const postRestApi3FieldHandler = defineHandler({
  json: CustomFieldDefinitionJsonBeanSchema,
  response: FieldDetailsSchema,
})

export const getRestApi3FieldSearchHandler = defineHandler({
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['custom', 'system'])),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    query: v.optional(v.string()),
    orderBy: v.optional(
      v.picklist([
        'contextsCount',
        '-contextsCount',
        '+contextsCount',
        'lastUsed',
        '-lastUsed',
        '+lastUsed',
        'name',
        '-name',
        '+name',
        'screensCount',
        '-screensCount',
        '+screensCount',
        'projectsCount',
        '-projectsCount',
        '+projectsCount',
      ]),
    ),
    expand: v.optional(v.string()),
  }),
  response: PageBeanFieldSchema,
})

export const getRestApi3FieldSearchTrashedHandler = defineHandler({
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    query: v.optional(v.string()),
    expand: v.optional(
      v.picklist([
        'name',
        '-name',
        '+name',
        'trashDate',
        '-trashDate',
        '+trashDate',
        'plannedDeletionDate',
        '-plannedDeletionDate',
        '+plannedDeletionDate',
        'projectsCount',
        '-projectsCount',
        '+projectsCount',
      ]),
    ),
    orderBy: v.optional(v.string()),
  }),
  response: PageBeanFieldSchema,
})

export const putRestApi3FieldFieldIdHandler = defineHandler({
  param: v.object({ fieldId: v.string() }),
  json: UpdateCustomFieldDetailsSchema,
  response: v.any(),
})

export const getRestApi3FieldFieldIdContextHandler = defineHandler({
  param: v.object({ fieldId: v.string() }),
  query: v.object({
    isAnyIssueType: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isGlobalContext: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    contextId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: PageBeanCustomFieldContextSchema,
})

export const postRestApi3FieldFieldIdContextHandler = defineHandler({
  param: v.object({ fieldId: v.string() }),
  json: CreateCustomFieldContextSchema,
  response: CreateCustomFieldContextSchema,
})

export const getRestApi3FieldFieldIdContextDefaultValueHandler = defineHandler({
  param: v.object({ fieldId: v.string() }),
  query: v.object({
    contextId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: PageBeanCustomFieldContextDefaultValueSchema,
})

export const putRestApi3FieldFieldIdContextDefaultValueHandler = defineHandler({
  param: v.object({ fieldId: v.string() }),
  json: CustomFieldContextDefaultValueUpdateSchema,
  response: v.any(),
})

export const getRestApi3FieldFieldIdContextIssuetypemappingHandler = defineHandler({
  param: v.object({ fieldId: v.string() }),
  query: v.object({
    contextId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
    ),
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: PageBeanIssueTypeToContextMappingSchema,
})

export const postRestApi3FieldFieldIdContextMappingHandler = defineHandler({
  param: v.object({ fieldId: v.string() }),
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  json: ProjectIssueTypeMappingsSchema,
  response: PageBeanContextForProjectAndIssueTypeSchema,
})

export const getRestApi3FieldFieldIdContextProjectmappingHandler = defineHandler({
  param: v.object({ fieldId: v.string() }),
  query: v.object({
    contextId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: PageBeanCustomFieldContextProjectMappingSchema,
})

export const putRestApi3FieldFieldIdContextContextIdHandler = defineHandler({
  param: v.object({
    fieldId: v.string(),
    contextId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: CustomFieldContextUpdateDetailsSchema,
  response: v.any(),
})

export const deleteRestApi3FieldFieldIdContextContextIdHandler = defineHandler({
  param: v.object({
    fieldId: v.string(),
    contextId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.any(),
})

export const putRestApi3FieldFieldIdContextContextIdIssuetypeHandler = defineHandler({
  param: v.object({
    fieldId: v.string(),
    contextId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: IssueTypeIdsSchema,
  response: v.any(),
})

export const postRestApi3FieldFieldIdContextContextIdIssuetypeRemoveHandler = defineHandler({
  param: v.object({
    fieldId: v.string(),
    contextId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: IssueTypeIdsSchema,
  response: v.any(),
})

export const getRestApi3FieldFieldIdContextContextIdOptionHandler = defineHandler({
  param: v.object({
    fieldId: v.string(),
    contextId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    optionId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    onlyOptions: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: PageBeanCustomFieldContextOptionSchema,
})

export const putRestApi3FieldFieldIdContextContextIdOptionHandler = defineHandler({
  param: v.object({
    fieldId: v.string(),
    contextId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: BulkCustomFieldOptionUpdateRequestSchema,
  response: CustomFieldUpdatedContextOptionsListSchema,
})

export const postRestApi3FieldFieldIdContextContextIdOptionHandler = defineHandler({
  param: v.object({
    fieldId: v.string(),
    contextId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: BulkCustomFieldOptionCreateRequestSchema,
  response: CustomFieldCreatedContextOptionsListSchema,
})

export const putRestApi3FieldFieldIdContextContextIdOptionMoveHandler = defineHandler({
  param: v.object({
    fieldId: v.string(),
    contextId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: OrderOfCustomFieldOptionsSchema,
  response: v.any(),
})

export const deleteRestApi3FieldFieldIdContextContextIdOptionOptionIdHandler = defineHandler({
  param: v.object({
    fieldId: v.string(),
    contextId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    optionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const putRestApi3FieldFieldIdContextContextIdProjectHandler = defineHandler({
  param: v.object({
    fieldId: v.string(),
    contextId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: ProjectIdsSchema,
  response: v.any(),
})

export const postRestApi3FieldFieldIdContextContextIdProjectRemoveHandler = defineHandler({
  param: v.object({
    fieldId: v.string(),
    contextId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: ProjectIdsSchema,
  response: v.any(),
})

export const getRestApi3FieldFieldIdContextsHandler = defineHandler({
  param: v.object({ fieldId: v.string() }),
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
  }),
  response: PageBeanContextSchema,
})

export const getRestApi3FieldFieldIdScreensHandler = defineHandler({
  param: v.object({ fieldId: v.string() }),
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    expand: v.optional(v.string()),
  }),
  response: PageBeanScreenWithTabSchema,
})

export const getRestApi3FieldFieldKeyOptionHandler = defineHandler({
  param: v.object({ fieldKey: v.string() }),
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: PageBeanIssueFieldOptionSchema,
})

export const postRestApi3FieldFieldKeyOptionHandler = defineHandler({
  param: v.object({ fieldKey: v.string() }),
  json: IssueFieldOptionCreateBeanSchema,
  response: IssueFieldOptionSchema,
})

export const getRestApi3FieldFieldKeyOptionSuggestionsEditHandler = defineHandler({
  param: v.object({ fieldKey: v.string() }),
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    projectId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
  response: PageBeanIssueFieldOptionSchema,
})

export const getRestApi3FieldFieldKeyOptionSuggestionsSearchHandler = defineHandler({
  param: v.object({ fieldKey: v.string() }),
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    projectId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
  response: PageBeanIssueFieldOptionSchema,
})

export const getRestApi3FieldFieldKeyOptionOptionIdHandler = defineHandler({
  param: v.object({
    fieldKey: v.string(),
    optionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: IssueFieldOptionSchema,
})

export const putRestApi3FieldFieldKeyOptionOptionIdHandler = defineHandler({
  param: v.object({
    fieldKey: v.string(),
    optionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: IssueFieldOptionSchema,
  response: IssueFieldOptionSchema,
})

export const deleteRestApi3FieldFieldKeyOptionOptionIdHandler = defineHandler({
  param: v.object({
    fieldKey: v.string(),
    optionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.any(),
})

export const deleteRestApi3FieldFieldKeyOptionOptionIdIssueHandler = defineHandler({
  param: v.object({
    fieldKey: v.string(),
    optionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    replaceWith: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    jql: v.optional(v.string()),
    overrideScreenSecurity: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    overrideEditableFlag: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const deleteRestApi3FieldIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const postRestApi3FieldIdRestoreHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.any(),
})

export const postRestApi3FieldIdTrashHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.any(),
})

export const getRestApi3FieldconfigurationHandler = defineHandler({
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    isDefault: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    query: v.optional(v.string(), ''),
  }),
  response: PageBeanFieldConfigurationDetailsSchema,
})

export const postRestApi3FieldconfigurationHandler = defineHandler({
  json: FieldConfigurationDetailsSchema,
  response: FieldConfigurationSchema,
})

export const putRestApi3FieldconfigurationIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: FieldConfigurationDetailsSchema,
  response: v.any(),
})

export const deleteRestApi3FieldconfigurationIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.any(),
})

export const getRestApi3FieldconfigurationIdFieldsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: PageBeanFieldConfigurationItemSchema,
})

export const putRestApi3FieldconfigurationIdFieldsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: FieldConfigurationItemsDetailsSchema,
  response: v.any(),
})

export const getRestApi3FieldconfigurationschemeHandler = defineHandler({
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
  }),
  response: PageBeanFieldConfigurationSchemeSchema,
})

export const postRestApi3FieldconfigurationschemeHandler = defineHandler({
  json: UpdateFieldConfigurationSchemeDetailsSchema,
  response: FieldConfigurationSchemeSchema,
})

export const getRestApi3FieldconfigurationschemeMappingHandler = defineHandler({
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    fieldConfigurationSchemeId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [10020] }),
          ),
        ),
        v.minLength(1),
        v.maxLength(50),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
  }),
  response: PageBeanFieldConfigurationIssueTypeItemSchema,
})

export const getRestApi3FieldconfigurationschemeProjectHandler = defineHandler({
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    projectId: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
  response: PageBeanFieldConfigurationSchemeProjectsSchema,
})

export const putRestApi3FieldconfigurationschemeProjectHandler = defineHandler({
  json: FieldConfigurationSchemeProjectAssociationSchema,
  response: v.any(),
})

export const putRestApi3FieldconfigurationschemeIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: UpdateFieldConfigurationSchemeDetailsSchema,
  response: v.any(),
})

export const deleteRestApi3FieldconfigurationschemeIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.any(),
})

export const putRestApi3FieldconfigurationschemeIdMappingHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: AssociateFieldConfigurationsWithIssueTypesRequestSchema,
  response: v.any(),
})

export const postRestApi3FieldconfigurationschemeIdMappingDeleteHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: IssueTypeIdsToRemoveSchema,
  response: v.any(),
})

export const getRestApi3FilterHandler = defineHandler({
  query: v.partial(v.object({ expand: v.string() })),
  response: v.array(FilterSchema),
})

export const postRestApi3FilterHandler = defineHandler({
  query: v.object({
    expand: v.optional(v.string()),
    overrideSharePermissions: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: FilterSchema,
  response: FilterSchema,
})

export const getRestApi3FilterDefaultShareScopeHandler = defineHandler({
  response: DefaultShareScopeSchema,
})

export const putRestApi3FilterDefaultShareScopeHandler = defineHandler({
  json: DefaultShareScopeSchema,
  response: DefaultShareScopeSchema,
})

export const getRestApi3FilterFavouriteHandler = defineHandler({
  query: v.partial(v.object({ expand: v.string() })),
  response: v.array(FilterSchema),
})

export const getRestApi3FilterMyHandler = defineHandler({
  query: v.object({
    expand: v.optional(v.string()),
    includeFavourites: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(FilterSchema),
})

export const getRestApi3FilterSearchHandler = defineHandler({
  query: v.object({
    filterName: v.optional(v.string()),
    accountId: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
    owner: v.optional(v.string()),
    groupname: v.optional(v.string()),
    groupId: v.optional(v.string()),
    projectId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    orderBy: v.optional(
      v.picklist([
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
      ]),
      'name',
    ),
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    expand: v.optional(v.string()),
    overrideSharePermissions: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: PageBeanFilterDetailsSchema,
})

export const getRestApi3FilterIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    expand: v.optional(v.string()),
    overrideSharePermissions: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: FilterSchema,
})

export const putRestApi3FilterIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    expand: v.optional(v.string()),
    overrideSharePermissions: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: FilterSchema,
  response: FilterSchema,
})

export const deleteRestApi3FilterIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getRestApi3FilterIdColumnsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.array(ColumnItemSchema),
})

export const putRestApi3FilterIdColumnsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  response: v.any(),
})

export const deleteRestApi3FilterIdColumnsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const putRestApi3FilterIdFavouriteHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ expand: v.string() })),
  response: FilterSchema,
})

export const deleteRestApi3FilterIdFavouriteHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ expand: v.string() })),
  response: FilterSchema,
})

export const putRestApi3FilterIdOwnerHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: ChangeFilterOwnerSchema,
  response: v.any(),
})

export const getRestApi3FilterIdPermissionHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.array(SharePermissionSchema),
})

export const postRestApi3FilterIdPermissionHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: SharePermissionInputBeanSchema,
  response: v.array(SharePermissionSchema),
})

export const getRestApi3FilterIdPermissionPermissionIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    permissionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: SharePermissionSchema,
})

export const deleteRestApi3FilterIdPermissionPermissionIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    permissionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getRestApi3GroupHandler = defineHandler({
  query: v.partial(v.object({ groupname: v.string(), groupId: v.string(), expand: v.string() })),
  response: GroupSchema,
})

export const postRestApi3GroupHandler = defineHandler({
  json: AddGroupBeanSchema,
  response: GroupSchema,
})

export const deleteRestApi3GroupHandler = defineHandler({
  query: v.partial(
    v.object({
      groupname: v.string(),
      groupId: v.string(),
      swapGroup: v.string(),
      swapGroupId: v.string(),
    }),
  ),
})

export const getRestApi3GroupBulkHandler = defineHandler({
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    groupId: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(v.string(), v.metadata({ examples: ['3571b9a7-348f-414a-9087-8e1ea03a7df8'] })),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.metadata({ examples: ['3571b9a7-348f-414a-9087-8e1ea03a7df8'] }),
      ),
    ),
    groupName: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    accessType: v.optional(v.string()),
    applicationKey: v.optional(v.string()),
  }),
  response: PageBeanGroupDetailsSchema,
})

export const getRestApi3GroupMemberHandler = defineHandler({
  query: v.object({
    groupname: v.optional(v.string()),
    groupId: v.optional(v.string()),
    includeInactiveUsers: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: PageBeanUserDetailsSchema,
})

export const postRestApi3GroupUserHandler = defineHandler({
  query: v.partial(v.object({ groupname: v.string(), groupId: v.string() })),
  json: UpdateUserToGroupBeanSchema,
  response: GroupSchema,
})

export const deleteRestApi3GroupUserHandler = defineHandler({
  query: v.object({
    groupname: v.optional(v.string()),
    groupId: v.optional(v.string()),
    username: v.optional(v.string()),
    accountId: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(128)),
      v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
    ),
  }),
})

export const getRestApi3GroupsPickerHandler = defineHandler({
  query: v.object({
    accountId: v.optional(v.string()),
    query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
    exclude: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    excludeId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    caseInsensitive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    userName: v.optional(v.string()),
  }),
  response: FoundGroupsSchema,
})

export const getRestApi3GroupuserpickerHandler = defineHandler({
  query: v.object({
    query: v.string(),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    showAvatar: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fieldId: v.optional(v.string()),
    projectId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    issueTypeId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    avatarSize: v.optional(
      v.picklist([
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
      ]),
      'xsmall',
    ),
    caseInsensitive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    excludeConnectAddons: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: FoundUsersAndGroupsSchema,
})

export const getRestApi3InstanceLicenseHandler = defineHandler({ response: LicenseSchema })

export const postRestApi3IssueHandler = defineHandler({
  query: v.object({
    updateHistory: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: IssueUpdateDetailsSchema,
  response: CreatedIssueSchema,
})

export const postRestApi3IssueBulkHandler = defineHandler({
  json: IssuesUpdateBeanSchema,
  response: CreatedIssuesSchema,
})

export const getRestApi3IssueCreatemetaHandler = defineHandler({
  query: v.partial(
    v.object({
      projectIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      projectKeys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      issuetypeIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      issuetypeNames: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      expand: v.string(),
    }),
  ),
  response: IssueCreateMetadataSchema,
})

export const getRestApi3IssuePickerHandler = defineHandler({
  query: v.partial(
    v.object({
      query: v.pipe(v.string(), v.metadata({ examples: ['query'] })),
      currentJQL: v.string(),
      currentIssueKey: v.string(),
      currentProjectId: v.string(),
      showSubTasks: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      showSubTaskParent: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: IssuePickerSuggestionsSchema,
})

export const postRestApi3IssuePropertiesHandler = defineHandler({
  json: IssueEntityPropertiesSchema,
})

export const postRestApi3IssuePropertiesMultiHandler = defineHandler({
  json: MultiIssueEntityPropertiesSchema,
})

export const putRestApi3IssuePropertiesPropertyKeyHandler = defineHandler({
  param: v.object({ propertyKey: v.string() }),
  json: BulkIssuePropertyUpdateRequestSchema,
})

export const deleteRestApi3IssuePropertiesPropertyKeyHandler = defineHandler({
  param: v.object({ propertyKey: v.string() }),
  json: IssueFilterForBulkPropertyDeleteSchema,
})

export const postRestApi3IssueWatchingHandler = defineHandler({
  json: IssueListSchema,
  response: BulkIssueIsWatchingSchema,
})

export const getRestApi3IssueIssueIdOrKeyHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string() }),
  query: v.object({
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.optional(v.string(), '*all')),
      ),
    ),
    fieldsByKeys: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    expand: v.optional(v.string()),
    properties: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.optional(v.string(), 'null')),
      ),
    ),
    updateHistory: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: IssueBeanSchema,
})

export const putRestApi3IssueIssueIdOrKeyHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string() }),
  query: v.object({
    notifyUsers: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    overrideScreenSecurity: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    overrideEditableFlag: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: IssueUpdateDetailsSchema,
  response: v.any(),
})

export const deleteRestApi3IssueIssueIdOrKeyHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string() }),
  query: v.object({ deleteSubtasks: v.optional(v.picklist(['true', 'false']), 'false') }),
})

export const putRestApi3IssueIssueIdOrKeyAssigneeHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string() }),
  json: UserSchema,
  response: v.any(),
})

export const postRestApi3IssueIssueIdOrKeyAttachmentsHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string() }),
  form: v.file(),
  response: v.array(AttachmentSchema),
})

export const getRestApi3IssueIssueIdOrKeyChangelogHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string() }),
  query: v.object({
    startAt: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: PageBeanChangelogSchema,
})

export const postRestApi3IssueIssueIdOrKeyChangelogListHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string() }),
  json: IssueChangelogIdsSchema,
  response: PageOfChangelogsSchema,
})

export const getRestApi3IssueIssueIdOrKeyCommentHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string() }),
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '5000',
      ),
      v.metadata({ default: 5000 }),
    ),
    orderBy: v.optional(v.picklist(['created', '-created', '+created'])),
    expand: v.optional(v.string()),
  }),
  response: PageOfCommentsSchema,
})

export const postRestApi3IssueIssueIdOrKeyCommentHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string() }),
  query: v.partial(v.object({ expand: v.string() })),
  json: CommentSchema,
  response: CommentSchema,
})

export const getRestApi3IssueIssueIdOrKeyCommentIdHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string(), id: v.string() }),
  query: v.partial(v.object({ expand: v.string() })),
  response: CommentSchema,
})

export const putRestApi3IssueIssueIdOrKeyCommentIdHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string(), id: v.string() }),
  query: v.object({
    notifyUsers: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    overrideEditableFlag: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    expand: v.optional(v.string()),
  }),
  json: CommentSchema,
  response: CommentSchema,
})

export const deleteRestApi3IssueIssueIdOrKeyCommentIdHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string(), id: v.string() }),
})

export const getRestApi3IssueIssueIdOrKeyEditmetaHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string() }),
  query: v.object({
    overrideScreenSecurity: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    overrideEditableFlag: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: IssueUpdateMetadataSchema,
})

export const postRestApi3IssueIssueIdOrKeyNotifyHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string() }),
  json: NotificationSchema,
  response: v.any(),
})

export const getRestApi3IssueIssueIdOrKeyPropertiesHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string() }),
  response: PropertyKeysSchema,
})

export const getRestApi3IssueIssueIdOrKeyPropertiesPropertyKeyHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string(), propertyKey: v.string() }),
  response: EntityPropertySchema,
})

export const putRestApi3IssueIssueIdOrKeyPropertiesPropertyKeyHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string(), propertyKey: v.string() }),
  json: v.any(),
  response: v.any(),
})

export const deleteRestApi3IssueIssueIdOrKeyPropertiesPropertyKeyHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string(), propertyKey: v.string() }),
})

export const getRestApi3IssueIssueIdOrKeyRemotelinkHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.pipe(v.string(), v.metadata({ examples: ['10000'] })) }),
  query: v.partial(v.object({ globalId: v.string() })),
  response: RemoteIssueLinkSchema,
})

export const postRestApi3IssueIssueIdOrKeyRemotelinkHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string() }),
  json: RemoteIssueLinkRequestSchema,
  response: RemoteIssueLinkIdentifiesSchema,
})

export const deleteRestApi3IssueIssueIdOrKeyRemotelinkHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.pipe(v.string(), v.metadata({ examples: ['10000'] })) }),
  query: v.object({
    globalId: v.pipe(
      v.string(),
      v.metadata({ examples: ['system=http://www.mycompany.com/support&id=1'] }),
    ),
  }),
})

export const getRestApi3IssueIssueIdOrKeyRemotelinkLinkIdHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string(), linkId: v.string() }),
  response: RemoteIssueLinkSchema,
})

export const putRestApi3IssueIssueIdOrKeyRemotelinkLinkIdHandler = defineHandler({
  param: v.object({
    issueIdOrKey: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
    linkId: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
  }),
  json: RemoteIssueLinkRequestSchema,
  response: v.any(),
})

export const deleteRestApi3IssueIssueIdOrKeyRemotelinkLinkIdHandler = defineHandler({
  param: v.object({
    issueIdOrKey: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
    linkId: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
  }),
})

export const getRestApi3IssueIssueIdOrKeyTransitionsHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string() }),
  query: v.object({
    expand: v.optional(v.string()),
    transitionId: v.optional(v.string()),
    skipRemoteOnlyCondition: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    includeUnavailableTransitions: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sortByOpsBarAndStatus: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: TransitionsSchema,
})

export const postRestApi3IssueIssueIdOrKeyTransitionsHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string() }),
  json: IssueUpdateDetailsSchema,
  response: v.any(),
})

export const getRestApi3IssueIssueIdOrKeyVotesHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string() }),
  response: VotesSchema,
})

export const postRestApi3IssueIssueIdOrKeyVotesHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string() }),
  response: v.any(),
})

export const deleteRestApi3IssueIssueIdOrKeyVotesHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string() }),
})

export const getRestApi3IssueIssueIdOrKeyWatchersHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string() }),
  response: WatchersSchema,
})

export const postRestApi3IssueIssueIdOrKeyWatchersHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string() }),
  json: v.string(),
  response: v.any(),
})

export const deleteRestApi3IssueIssueIdOrKeyWatchersHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string() }),
  query: v.partial(
    v.object({
      username: v.string(),
      accountId: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
      ),
    }),
  ),
})

export const getRestApi3IssueIssueIdOrKeyWorklogHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string() }),
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '5000',
      ),
      v.metadata({ default: 5000 }),
    ),
    startedAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    startedBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    expand: v.optional(v.string(), ''),
  }),
  response: PageOfWorklogsSchema,
})

export const postRestApi3IssueIssueIdOrKeyWorklogHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string() }),
  query: v.object({
    notifyUsers: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    adjustEstimate: v.optional(v.picklist(['new', 'leave', 'manual', 'auto']), 'auto'),
    newEstimate: v.optional(v.string()),
    reduceBy: v.optional(v.string()),
    expand: v.optional(v.string(), ''),
    overrideEditableFlag: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: WorklogSchema,
  response: WorklogSchema,
})

export const getRestApi3IssueIssueIdOrKeyWorklogIdHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string(), id: v.string() }),
  query: v.object({ expand: v.optional(v.string(), '') }),
  response: WorklogSchema,
})

export const putRestApi3IssueIssueIdOrKeyWorklogIdHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string(), id: v.string() }),
  query: v.object({
    notifyUsers: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    adjustEstimate: v.optional(v.picklist(['new', 'leave', 'manual', 'auto']), 'auto'),
    newEstimate: v.optional(v.string()),
    expand: v.optional(v.string(), ''),
    overrideEditableFlag: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: WorklogSchema,
  response: WorklogSchema,
})

export const deleteRestApi3IssueIssueIdOrKeyWorklogIdHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string(), id: v.string() }),
  query: v.object({
    notifyUsers: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    adjustEstimate: v.optional(v.picklist(['new', 'leave', 'manual', 'auto']), 'auto'),
    newEstimate: v.optional(v.string()),
    increaseBy: v.optional(v.string()),
    overrideEditableFlag: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesHandler = defineHandler({
  param: v.object({ issueIdOrKey: v.string(), worklogId: v.string() }),
  response: PropertyKeysSchema,
})

export const getRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKeyHandler =
  defineHandler({
    param: v.object({ issueIdOrKey: v.string(), worklogId: v.string(), propertyKey: v.string() }),
    response: EntityPropertySchema,
  })

export const putRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKeyHandler =
  defineHandler({
    param: v.object({ issueIdOrKey: v.string(), worklogId: v.string(), propertyKey: v.string() }),
    json: v.any(),
    response: v.any(),
  })

export const deleteRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKeyHandler =
  defineHandler({
    param: v.object({ issueIdOrKey: v.string(), worklogId: v.string(), propertyKey: v.string() }),
  })

export const postRestApi3IssueLinkHandler = defineHandler({
  json: LinkIssueRequestJsonBeanSchema,
  response: v.any(),
})

export const getRestApi3IssueLinkLinkIdHandler = defineHandler({
  param: v.object({ linkId: v.string() }),
  response: IssueLinkSchema,
})

export const deleteRestApi3IssueLinkLinkIdHandler = defineHandler({
  param: v.object({ linkId: v.string() }),
})

export const getRestApi3IssueLinkTypeHandler = defineHandler({ response: IssueLinkTypesSchema })

export const postRestApi3IssueLinkTypeHandler = defineHandler({
  json: IssueLinkTypeSchema,
  response: IssueLinkTypeSchema,
})

export const getRestApi3IssueLinkTypeIssueLinkTypeIdHandler = defineHandler({
  param: v.object({ issueLinkTypeId: v.string() }),
  response: IssueLinkTypeSchema,
})

export const putRestApi3IssueLinkTypeIssueLinkTypeIdHandler = defineHandler({
  param: v.object({ issueLinkTypeId: v.string() }),
  json: IssueLinkTypeSchema,
  response: IssueLinkTypeSchema,
})

export const deleteRestApi3IssueLinkTypeIssueLinkTypeIdHandler = defineHandler({
  param: v.object({ issueLinkTypeId: v.string() }),
})

export const getRestApi3IssuesecurityschemesHandler = defineHandler({
  response: SecuritySchemesSchema,
})

export const getRestApi3IssuesecurityschemesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: SecuritySchemeSchema,
})

export const getRestApi3IssuesecurityschemesIssueSecuritySchemeIdMembersHandler = defineHandler({
  param: v.object({
    issueSecuritySchemeId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    issueSecurityLevelId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    expand: v.optional(v.string()),
  }),
  response: PageBeanIssueSecurityLevelMemberSchema,
})

export const getRestApi3IssuetypeHandler = defineHandler({
  response: v.array(IssueTypeDetailsSchema),
})

export const postRestApi3IssuetypeHandler = defineHandler({
  json: IssueTypeCreateBeanSchema,
  response: IssueTypeDetailsSchema,
})

export const getRestApi3IssuetypeProjectHandler = defineHandler({
  query: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    level: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: v.array(IssueTypeDetailsSchema),
})

export const getRestApi3IssuetypeIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: IssueTypeDetailsSchema,
})

export const putRestApi3IssuetypeIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: IssueTypeUpdateBeanSchema,
  response: IssueTypeDetailsSchema,
})

export const deleteRestApi3IssuetypeIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ alternativeIssueTypeId: v.string() })),
})

export const getRestApi3IssuetypeIdAlternativesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.array(IssueTypeDetailsSchema),
})

export const postRestApi3IssuetypeIdAvatar2Handler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    x: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    y: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    size: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: AvatarSchema,
})

export const getRestApi3IssuetypeIssueTypeIdPropertiesHandler = defineHandler({
  param: v.object({ issueTypeId: v.string() }),
  response: PropertyKeysSchema,
})

export const getRestApi3IssuetypeIssueTypeIdPropertiesPropertyKeyHandler = defineHandler({
  param: v.object({ issueTypeId: v.string(), propertyKey: v.string() }),
  response: EntityPropertySchema,
})

export const putRestApi3IssuetypeIssueTypeIdPropertiesPropertyKeyHandler = defineHandler({
  param: v.object({ issueTypeId: v.string(), propertyKey: v.string() }),
  json: v.any(),
  response: v.any(),
})

export const deleteRestApi3IssuetypeIssueTypeIdPropertiesPropertyKeyHandler = defineHandler({
  param: v.object({ issueTypeId: v.string(), propertyKey: v.string() }),
})

export const getRestApi3IssuetypeschemeHandler = defineHandler({
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    orderBy: v.optional(v.picklist(['name', '-name', '+name', 'id', '-id', '+id']), 'id'),
    expand: v.optional(v.string(), ''),
    queryString: v.optional(v.string(), ''),
  }),
  response: PageBeanIssueTypeSchemeSchema,
})

export const postRestApi3IssuetypeschemeHandler = defineHandler({
  json: IssueTypeSchemeDetailsSchema,
  response: IssueTypeSchemeIDSchema,
})

export const getRestApi3IssuetypeschemeMappingHandler = defineHandler({
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    issueTypeSchemeId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
  }),
  response: PageBeanIssueTypeSchemeMappingSchema,
})

export const getRestApi3IssuetypeschemeProjectHandler = defineHandler({
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    projectId: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
  response: PageBeanIssueTypeSchemeProjectsSchema,
})

export const putRestApi3IssuetypeschemeProjectHandler = defineHandler({
  json: IssueTypeSchemeProjectAssociationSchema,
  response: v.any(),
})

export const putRestApi3IssuetypeschemeIssueTypeSchemeIdHandler = defineHandler({
  param: v.object({
    issueTypeSchemeId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: IssueTypeSchemeUpdateDetailsSchema,
  response: v.any(),
})

export const deleteRestApi3IssuetypeschemeIssueTypeSchemeIdHandler = defineHandler({
  param: v.object({
    issueTypeSchemeId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.any(),
})

export const putRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetypeHandler = defineHandler({
  param: v.object({
    issueTypeSchemeId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: IssueTypeIdsSchema,
  response: v.any(),
})

export const putRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetypeMoveHandler = defineHandler({
  param: v.object({
    issueTypeSchemeId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: OrderOfIssueTypesSchema,
  response: v.any(),
})

export const deleteRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetypeIssueTypeIdHandler =
  defineHandler({
    param: v.object({
      issueTypeSchemeId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      issueTypeId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    response: v.any(),
  })

export const getRestApi3IssuetypescreenschemeHandler = defineHandler({
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    queryString: v.optional(v.string(), ''),
    orderBy: v.optional(v.picklist(['name', '-name', '+name', 'id', '-id', '+id']), 'id'),
    expand: v.optional(v.string(), ''),
  }),
  response: PageBeanIssueTypeScreenSchemeSchema,
})

export const postRestApi3IssuetypescreenschemeHandler = defineHandler({
  json: IssueTypeScreenSchemeDetailsSchema,
  response: IssueTypeScreenSchemeIdSchema,
})

export const getRestApi3IssuetypescreenschemeMappingHandler = defineHandler({
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    issueTypeScreenSchemeId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
  }),
  response: PageBeanIssueTypeScreenSchemeItemSchema,
})

export const getRestApi3IssuetypescreenschemeProjectHandler = defineHandler({
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    projectId: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
  response: PageBeanIssueTypeScreenSchemesProjectsSchema,
})

export const putRestApi3IssuetypescreenschemeProjectHandler = defineHandler({
  json: IssueTypeScreenSchemeProjectAssociationSchema,
  response: v.any(),
})

export const putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdHandler = defineHandler({
  param: v.object({ issueTypeScreenSchemeId: v.string() }),
  json: IssueTypeScreenSchemeUpdateDetailsSchema,
  response: v.any(),
})

export const deleteRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdHandler = defineHandler({
  param: v.object({ issueTypeScreenSchemeId: v.string() }),
  response: v.any(),
})

export const putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMappingHandler = defineHandler({
  param: v.object({ issueTypeScreenSchemeId: v.string() }),
  json: IssueTypeScreenSchemeMappingDetailsSchema,
  response: v.any(),
})

export const putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMappingDefaultHandler =
  defineHandler({
    param: v.object({ issueTypeScreenSchemeId: v.string() }),
    json: UpdateDefaultScreenSchemeSchema,
    response: v.any(),
  })

export const postRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMappingRemoveHandler =
  defineHandler({
    param: v.object({ issueTypeScreenSchemeId: v.string() }),
    json: IssueTypeIdsSchema,
    response: v.any(),
  })

export const getRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdProjectHandler = defineHandler({
  param: v.object({
    issueTypeScreenSchemeId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    query: v.optional(v.string(), ''),
  }),
  response: PageBeanProjectDetailsSchema,
})

export const getRestApi3JqlAutocompletedataHandler = defineHandler({
  response: JQLReferenceDataSchema,
})

export const postRestApi3JqlAutocompletedataHandler = defineHandler({
  json: SearchAutoCompleteFilterSchema,
  response: JQLReferenceDataSchema,
})

export const getRestApi3JqlAutocompletedataSuggestionsHandler = defineHandler({
  query: v.partial(
    v.object({
      fieldName: v.pipe(v.string(), v.metadata({ examples: ['reporter'] })),
      fieldValue: v.string(),
      predicateName: v.string(),
      predicateValue: v.string(),
    }),
  ),
  response: AutoCompleteSuggestionsSchema,
})

export const getRestApi3JqlFunctionComputationHandler = defineHandler({
  query: v.object({
    functionKey: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '5000',
      ),
      v.metadata({ default: 5000 }),
    ),
    orderBy: v.optional(v.string()),
    filter: v.optional(v.string()),
  }),
  response: PageBeanJqlFunctionPrecomputationBeanSchema,
})

export const postRestApi3JqlFunctionComputationHandler = defineHandler({
  json: JqlFunctionPrecomputationUpdateRequestBeanSchema,
  response: v.any(),
})

export const postRestApi3JqlMatchHandler = defineHandler({
  json: IssuesAndJQLQueriesSchema,
  response: IssueMatchesSchema,
})

export const postRestApi3JqlParseHandler = defineHandler({
  query: v.object({ validation: v.optional(v.picklist(['strict', 'warn', 'none']), 'strict') }),
  json: JqlQueriesToParseSchema,
  response: ParsedJqlQueriesSchema,
})

export const postRestApi3JqlPdcleanerHandler = defineHandler({
  json: JQLPersonalDataMigrationRequestSchema,
  response: ConvertedJQLQueriesSchema,
})

export const postRestApi3JqlSanitizeHandler = defineHandler({
  json: JqlQueriesToSanitizeSchema,
  response: SanitizedJqlQueriesSchema,
})

export const getRestApi3LabelHandler = defineHandler({
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1000',
      ),
      v.metadata({ default: 1000 }),
    ),
  }),
  response: PageBeanStringSchema,
})

export const getRestApi3LicenseApproximateLicenseCountHandler = defineHandler({
  response: LicenseMetricSchema,
})

export const getRestApi3LicenseApproximateLicenseCountProductApplicationKeyHandler = defineHandler({
  param: v.object({ applicationKey: v.string() }),
  response: LicenseMetricSchema,
})

export const getRestApi3MypermissionsHandler = defineHandler({
  query: v.partial(
    v.object({
      projectKey: v.string(),
      projectId: v.string(),
      issueKey: v.string(),
      issueId: v.string(),
      permissions: v.pipe(v.string(), v.metadata({ examples: ['BROWSE_PROJECTS,EDIT_ISSUES'] })),
      projectUuid: v.string(),
      projectConfigurationUuid: v.string(),
      commentId: v.string(),
    }),
  ),
  response: PermissionsSchema,
})

export const getRestApi3MypreferencesHandler = defineHandler({
  query: v.object({ key: v.string() }),
  response: v.string(),
})

export const putRestApi3MypreferencesHandler = defineHandler({
  query: v.object({ key: v.string() }),
  json: v.string(),
  response: v.any(),
})

export const deleteRestApi3MypreferencesHandler = defineHandler({
  query: v.object({ key: v.string() }),
})

export const getRestApi3MypreferencesLocaleHandler = defineHandler({ response: LocaleSchema })

export const putRestApi3MypreferencesLocaleHandler = defineHandler({
  json: LocaleSchema,
  response: v.any(),
})

export const deleteRestApi3MypreferencesLocaleHandler = defineHandler({ response: v.any() })

export const getRestApi3MyselfHandler = defineHandler({
  query: v.partial(v.object({ expand: v.string() })),
  response: UserSchema,
})

export const getRestApi3NotificationschemeHandler = defineHandler({
  query: v.object({
    startAt: v.optional(v.string(), '0'),
    maxResults: v.optional(v.string(), '50'),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    projectId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    onlyDefault: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    expand: v.optional(v.string()),
  }),
  response: PageBeanNotificationSchemeSchema,
})

export const postRestApi3NotificationschemeHandler = defineHandler({
  json: CreateNotificationSchemeDetailsSchema,
  response: NotificationSchemeIdSchema,
})

export const getRestApi3NotificationschemeProjectHandler = defineHandler({
  query: v.object({
    startAt: v.optional(v.string(), '0'),
    maxResults: v.optional(v.string(), '50'),
    notificationSchemeId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    projectId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
  }),
  response: PageBeanNotificationSchemeAndProjectMappingJsonBeanSchema,
})

export const getRestApi3NotificationschemeIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ expand: v.string() })),
  response: NotificationSchemeSchema,
})

export const putRestApi3NotificationschemeIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: UpdateNotificationSchemeDetailsSchema,
  response: v.any(),
})

export const putRestApi3NotificationschemeIdNotificationHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: AddNotificationsDetailsSchema,
  response: v.any(),
})

export const deleteRestApi3NotificationschemeNotificationSchemeIdHandler = defineHandler({
  param: v.object({ notificationSchemeId: v.string() }),
  response: v.any(),
})

export const deleteRestApi3NotificationschemeNotificationSchemeIdNotificationNotificationIdHandler =
  defineHandler({
    param: v.object({ notificationSchemeId: v.string(), notificationId: v.string() }),
    response: v.any(),
  })

export const getRestApi3PermissionsHandler = defineHandler({ response: PermissionsSchema })

export const postRestApi3PermissionsCheckHandler = defineHandler({
  json: BulkPermissionsRequestBeanSchema,
  response: BulkPermissionGrantsSchema,
})

export const postRestApi3PermissionsProjectHandler = defineHandler({
  json: PermissionsKeysBeanSchema,
  response: PermittedProjectsSchema,
})

export const getRestApi3PermissionschemeHandler = defineHandler({
  query: v.partial(v.object({ expand: v.string() })),
  response: PermissionSchemesSchema,
})

export const postRestApi3PermissionschemeHandler = defineHandler({
  query: v.partial(v.object({ expand: v.string() })),
  json: PermissionSchemeSchema,
  response: PermissionSchemeSchema,
})

export const getRestApi3PermissionschemeSchemeIdHandler = defineHandler({
  param: v.object({
    schemeId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ expand: v.string() })),
  response: PermissionSchemeSchema,
})

export const putRestApi3PermissionschemeSchemeIdHandler = defineHandler({
  param: v.object({
    schemeId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ expand: v.string() })),
  json: PermissionSchemeSchema,
  response: PermissionSchemeSchema,
})

export const deleteRestApi3PermissionschemeSchemeIdHandler = defineHandler({
  param: v.object({
    schemeId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getRestApi3PermissionschemeSchemeIdPermissionHandler = defineHandler({
  param: v.object({
    schemeId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ expand: v.string() })),
  response: PermissionGrantsSchema,
})

export const postRestApi3PermissionschemeSchemeIdPermissionHandler = defineHandler({
  param: v.object({
    schemeId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ expand: v.string() })),
  json: PermissionGrantSchema,
  response: PermissionGrantSchema,
})

export const getRestApi3PermissionschemeSchemeIdPermissionPermissionIdHandler = defineHandler({
  param: v.object({
    schemeId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    permissionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ expand: v.string() })),
  response: PermissionGrantSchema,
})

export const deleteRestApi3PermissionschemeSchemeIdPermissionPermissionIdHandler = defineHandler({
  param: v.object({
    schemeId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    permissionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getRestApi3PriorityHandler = defineHandler({ response: v.array(PrioritySchema) })

export const postRestApi3PriorityHandler = defineHandler({
  json: CreatePriorityDetailsSchema,
  response: PriorityIdSchema,
})

export const putRestApi3PriorityDefaultHandler = defineHandler({
  json: SetDefaultPriorityRequestSchema,
  response: v.any(),
})

export const putRestApi3PriorityMoveHandler = defineHandler({
  json: ReorderIssuePrioritiesSchema,
  response: v.any(),
})

export const getRestApi3PrioritySearchHandler = defineHandler({
  query: v.object({
    startAt: v.optional(v.string(), '0'),
    maxResults: v.optional(v.string(), '50'),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    onlyDefault: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: PageBeanPrioritySchema,
})

export const getRestApi3PriorityIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: PrioritySchema,
})

export const putRestApi3PriorityIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: UpdatePriorityDetailsSchema,
  response: v.any(),
})

export const deleteRestApi3PriorityIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ replaceWith: v.string() }),
})

export const getRestApi3ProjectHandler = defineHandler({
  query: v.partial(
    v.object({
      expand: v.string(),
      recent: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      properties: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.array(ProjectSchema),
})

export const postRestApi3ProjectHandler = defineHandler({
  json: CreateProjectDetailsSchema,
  response: ProjectIdentifiersSchema,
})

export const getRestApi3ProjectRecentHandler = defineHandler({
  query: v.partial(
    v.object({
      expand: v.string(),
      properties: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringListSchema),
      ),
    }),
  ),
  response: v.array(ProjectSchema),
})

export const getRestApi3ProjectSearchHandler = defineHandler({
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    orderBy: v.optional(
      v.picklist([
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
      ]),
      'key',
    ),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    keys: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    query: v.optional(v.string()),
    typeKey: v.optional(v.string()),
    categoryId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    action: v.optional(v.picklist(['view', 'browse', 'edit']), 'view'),
    expand: v.optional(v.string()),
    status: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.optional(v.picklist(['live', 'archived', 'deleted']), 'live')),
      ),
    ),
    properties: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringListSchema),
      ),
    ),
    propertyQuery: v.optional(v.string()),
  }),
  response: PageBeanProjectSchema,
})

export const getRestApi3ProjectTypeHandler = defineHandler({ response: v.array(ProjectTypeSchema) })

export const getRestApi3ProjectTypeAccessibleHandler = defineHandler({
  response: v.array(ProjectTypeSchema),
})

export const getRestApi3ProjectTypeProjectTypeKeyHandler = defineHandler({
  param: v.object({
    projectTypeKey: v.picklist(['software', 'service_desk', 'business', 'product_discovery']),
  }),
  response: ProjectTypeSchema,
})

export const getRestApi3ProjectTypeProjectTypeKeyAccessibleHandler = defineHandler({
  param: v.object({
    projectTypeKey: v.picklist(['software', 'service_desk', 'business', 'product_discovery']),
  }),
  response: ProjectTypeSchema,
})

export const getRestApi3ProjectProjectIdOrKeyHandler = defineHandler({
  param: v.object({ projectIdOrKey: v.string() }),
  query: v.partial(
    v.object({
      expand: v.string(),
      properties: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: ProjectSchema,
})

export const putRestApi3ProjectProjectIdOrKeyHandler = defineHandler({
  param: v.object({ projectIdOrKey: v.string() }),
  query: v.partial(v.object({ expand: v.string() })),
  json: UpdateProjectDetailsSchema,
  response: ProjectSchema,
})

export const deleteRestApi3ProjectProjectIdOrKeyHandler = defineHandler({
  param: v.object({ projectIdOrKey: v.string() }),
  query: v.object({
    enableUndo: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const postRestApi3ProjectProjectIdOrKeyArchiveHandler = defineHandler({
  param: v.object({ projectIdOrKey: v.string() }),
  response: v.any(),
})

export const putRestApi3ProjectProjectIdOrKeyAvatarHandler = defineHandler({
  param: v.object({ projectIdOrKey: v.string() }),
  json: AvatarSchema,
  response: v.any(),
})

export const deleteRestApi3ProjectProjectIdOrKeyAvatarIdHandler = defineHandler({
  param: v.object({
    projectIdOrKey: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const postRestApi3ProjectProjectIdOrKeyAvatar2Handler = defineHandler({
  param: v.object({ projectIdOrKey: v.string() }),
  query: v.object({
    x: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    y: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    size: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: AvatarSchema,
})

export const getRestApi3ProjectProjectIdOrKeyAvatarsHandler = defineHandler({
  param: v.object({ projectIdOrKey: v.string() }),
  response: ProjectAvatarsSchema,
})

export const getRestApi3ProjectProjectIdOrKeyComponentHandler = defineHandler({
  param: v.object({ projectIdOrKey: v.string() }),
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    orderBy: v.optional(
      v.picklist([
        'description',
        '-description',
        '+description',
        'issueCount',
        '-issueCount',
        '+issueCount',
        'lead',
        '-lead',
        '+lead',
        'name',
        '-name',
        '+name',
      ]),
    ),
    query: v.optional(v.string()),
  }),
  response: PageBeanComponentWithIssueCountSchema,
})

export const getRestApi3ProjectProjectIdOrKeyComponentsHandler = defineHandler({
  param: v.object({ projectIdOrKey: v.string() }),
  response: v.array(ProjectComponentSchema),
})

export const postRestApi3ProjectProjectIdOrKeyDeleteHandler = defineHandler({
  param: v.object({ projectIdOrKey: v.string() }),
})

export const getRestApi3ProjectProjectIdOrKeyFeaturesHandler = defineHandler({
  param: v.object({ projectIdOrKey: v.string() }),
  response: ContainerForProjectFeaturesSchema,
})

export const putRestApi3ProjectProjectIdOrKeyFeaturesFeatureKeyHandler = defineHandler({
  param: v.object({ projectIdOrKey: v.string(), featureKey: v.string() }),
  json: ProjectFeatureStateSchema,
  response: ContainerForProjectFeaturesSchema,
})

export const getRestApi3ProjectProjectIdOrKeyPropertiesHandler = defineHandler({
  param: v.object({ projectIdOrKey: v.string() }),
  response: PropertyKeysSchema,
})

export const getRestApi3ProjectProjectIdOrKeyPropertiesPropertyKeyHandler = defineHandler({
  param: v.object({ projectIdOrKey: v.string(), propertyKey: v.string() }),
  response: EntityPropertySchema,
})

export const putRestApi3ProjectProjectIdOrKeyPropertiesPropertyKeyHandler = defineHandler({
  param: v.object({ projectIdOrKey: v.string(), propertyKey: v.string() }),
  json: v.any(),
  response: v.any(),
})

export const deleteRestApi3ProjectProjectIdOrKeyPropertiesPropertyKeyHandler = defineHandler({
  param: v.object({ projectIdOrKey: v.string(), propertyKey: v.string() }),
})

export const postRestApi3ProjectProjectIdOrKeyRestoreHandler = defineHandler({
  param: v.object({ projectIdOrKey: v.string() }),
  response: ProjectSchema,
})

export const getRestApi3ProjectProjectIdOrKeyRoleHandler = defineHandler({
  param: v.object({ projectIdOrKey: v.string() }),
  response: v.record(v.string(), v.pipe(v.string(), v.url())),
})

export const getRestApi3ProjectProjectIdOrKeyRoleIdHandler = defineHandler({
  param: v.object({
    projectIdOrKey: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    excludeInactiveUsers: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: ProjectRoleSchema,
})

export const putRestApi3ProjectProjectIdOrKeyRoleIdHandler = defineHandler({
  param: v.object({
    projectIdOrKey: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: ProjectRoleActorsUpdateBeanSchema,
  response: ProjectRoleSchema,
})

export const postRestApi3ProjectProjectIdOrKeyRoleIdHandler = defineHandler({
  param: v.object({
    projectIdOrKey: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: ActorsMapSchema,
  response: ProjectRoleSchema,
})

export const deleteRestApi3ProjectProjectIdOrKeyRoleIdHandler = defineHandler({
  param: v.object({
    projectIdOrKey: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      user: v.pipe(v.string(), v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })),
      group: v.string(),
      groupId: v.string(),
    }),
  ),
})

export const getRestApi3ProjectProjectIdOrKeyRoledetailsHandler = defineHandler({
  param: v.object({ projectIdOrKey: v.string() }),
  query: v.object({
    currentMember: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    excludeConnectAddons: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(ProjectRoleDetailsSchema),
})

export const getRestApi3ProjectProjectIdOrKeyStatusesHandler = defineHandler({
  param: v.object({ projectIdOrKey: v.string() }),
  response: v.array(IssueTypeWithStatusSchema),
})

export const putRestApi3ProjectProjectIdOrKeyTypeNewProjectTypeKeyHandler = defineHandler({
  param: v.object({
    projectIdOrKey: v.string(),
    newProjectTypeKey: v.picklist(['software', 'service_desk', 'business']),
  }),
  response: ProjectSchema,
})

export const getRestApi3ProjectProjectIdOrKeyVersionHandler = defineHandler({
  param: v.object({ projectIdOrKey: v.string() }),
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    orderBy: v.optional(
      v.picklist([
        'description',
        '-description',
        '+description',
        'name',
        '-name',
        '+name',
        'releaseDate',
        '-releaseDate',
        '+releaseDate',
        'sequence',
        '-sequence',
        '+sequence',
        'startDate',
        '-startDate',
        '+startDate',
      ]),
    ),
    query: v.optional(v.string()),
    status: v.optional(v.string()),
    expand: v.optional(v.string()),
  }),
  response: PageBeanVersionSchema,
})

export const getRestApi3ProjectProjectIdOrKeyVersionsHandler = defineHandler({
  param: v.object({ projectIdOrKey: v.string() }),
  query: v.partial(v.object({ expand: v.string() })),
  response: v.array(VersionSchema),
})

export const getRestApi3ProjectProjectIdEmailHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ProjectEmailAddressSchema,
})

export const putRestApi3ProjectProjectIdEmailHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: ProjectEmailAddressSchema,
  response: v.any(),
})

export const getRestApi3ProjectProjectIdHierarchyHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ProjectIssueTypeHierarchySchema,
})

export const getRestApi3ProjectProjectKeyOrIdIssuesecuritylevelschemeHandler = defineHandler({
  param: v.object({ projectKeyOrId: v.string() }),
  response: SecuritySchemeSchema,
})

export const getRestApi3ProjectProjectKeyOrIdNotificationschemeHandler = defineHandler({
  param: v.object({ projectKeyOrId: v.string() }),
  query: v.partial(v.object({ expand: v.string() })),
  response: NotificationSchemeSchema,
})

export const getRestApi3ProjectProjectKeyOrIdPermissionschemeHandler = defineHandler({
  param: v.object({ projectKeyOrId: v.string() }),
  query: v.partial(v.object({ expand: v.string() })),
  response: PermissionSchemeSchema,
})

export const putRestApi3ProjectProjectKeyOrIdPermissionschemeHandler = defineHandler({
  param: v.object({ projectKeyOrId: v.string() }),
  query: v.partial(v.object({ expand: v.string() })),
  json: IdBeanSchema,
  response: PermissionSchemeSchema,
})

export const getRestApi3ProjectProjectKeyOrIdSecuritylevelHandler = defineHandler({
  param: v.object({ projectKeyOrId: v.string() }),
  response: ProjectIssueSecurityLevelsSchema,
})

export const getRestApi3ProjectCategoryHandler = defineHandler({
  response: v.array(ProjectCategorySchema),
})

export const postRestApi3ProjectCategoryHandler = defineHandler({
  json: ProjectCategorySchema,
  response: ProjectCategorySchema,
})

export const getRestApi3ProjectCategoryIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ProjectCategorySchema,
})

export const putRestApi3ProjectCategoryIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: ProjectCategorySchema,
  response: UpdatedProjectCategorySchema,
})

export const deleteRestApi3ProjectCategoryIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getRestApi3ProjectvalidateKeyHandler = defineHandler({
  query: v.partial(v.object({ key: v.pipe(v.string(), v.metadata({ examples: ['HSP'] })) })),
  response: ErrorCollectionSchema,
})

export const getRestApi3ProjectvalidateValidProjectKeyHandler = defineHandler({
  query: v.partial(v.object({ key: v.pipe(v.string(), v.metadata({ examples: ['HSP'] })) })),
  response: v.string(),
})

export const getRestApi3ProjectvalidateValidProjectNameHandler = defineHandler({
  query: v.object({ name: v.string() }),
  response: v.string(),
})

export const getRestApi3ResolutionHandler = defineHandler({ response: v.array(ResolutionSchema) })

export const postRestApi3ResolutionHandler = defineHandler({
  json: CreateResolutionDetailsSchema,
  response: ResolutionIdSchema,
})

export const putRestApi3ResolutionDefaultHandler = defineHandler({
  json: SetDefaultResolutionRequestSchema,
  response: v.any(),
})

export const putRestApi3ResolutionMoveHandler = defineHandler({
  json: ReorderIssueResolutionsRequestSchema,
  response: v.any(),
})

export const getRestApi3ResolutionSearchHandler = defineHandler({
  query: v.object({
    startAt: v.optional(v.string(), '0'),
    maxResults: v.optional(v.string(), '50'),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    onlyDefault: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: PageBeanResolutionJsonBeanSchema,
})

export const getRestApi3ResolutionIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResolutionSchema,
})

export const putRestApi3ResolutionIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: UpdateResolutionDetailsSchema,
  response: v.any(),
})

export const deleteRestApi3ResolutionIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ replaceWith: v.string() }),
})

export const getRestApi3RoleHandler = defineHandler({ response: v.array(ProjectRoleSchema) })

export const postRestApi3RoleHandler = defineHandler({
  json: CreateUpdateRoleRequestBeanSchema,
  response: ProjectRoleSchema,
})

export const getRestApi3RoleIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ProjectRoleSchema,
})

export const putRestApi3RoleIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: CreateUpdateRoleRequestBeanSchema,
  response: ProjectRoleSchema,
})

export const postRestApi3RoleIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: CreateUpdateRoleRequestBeanSchema,
  response: ProjectRoleSchema,
})

export const deleteRestApi3RoleIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      swap: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
})

export const getRestApi3RoleIdActorsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ProjectRoleSchema,
})

export const postRestApi3RoleIdActorsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: ActorInputBeanSchema,
  response: ProjectRoleSchema,
})

export const deleteRestApi3RoleIdActorsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      user: v.pipe(v.string(), v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })),
      groupId: v.string(),
      group: v.string(),
    }),
  ),
  response: ProjectRoleSchema,
})

export const getRestApi3ScreensHandler = defineHandler({
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    queryString: v.optional(v.string(), ''),
    scope: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['GLOBAL', 'TEMPLATE', 'PROJECT'])),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    orderBy: v.optional(v.picklist(['name', '-name', '+name', 'id', '-id', '+id'])),
  }),
  response: PageBeanScreenSchema,
})

export const postRestApi3ScreensHandler = defineHandler({
  json: ScreenDetailsSchema,
  response: ScreenSchema,
})

export const postRestApi3ScreensAddToDefaultFieldIdHandler = defineHandler({
  param: v.object({ fieldId: v.string() }),
  response: v.any(),
})

export const putRestApi3ScreensScreenIdHandler = defineHandler({
  param: v.object({
    screenId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: UpdateScreenDetailsSchema,
  response: ScreenSchema,
})

export const deleteRestApi3ScreensScreenIdHandler = defineHandler({
  param: v.object({
    screenId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getRestApi3ScreensScreenIdAvailableFieldsHandler = defineHandler({
  param: v.object({
    screenId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.array(ScreenableFieldSchema),
})

export const getRestApi3ScreensScreenIdTabsHandler = defineHandler({
  param: v.object({
    screenId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ projectKey: v.string() })),
  response: v.array(ScreenableTabSchema),
})

export const postRestApi3ScreensScreenIdTabsHandler = defineHandler({
  param: v.object({
    screenId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: ScreenableTabSchema,
  response: ScreenableTabSchema,
})

export const putRestApi3ScreensScreenIdTabsTabIdHandler = defineHandler({
  param: v.object({
    screenId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    tabId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: ScreenableTabSchema,
  response: ScreenableTabSchema,
})

export const deleteRestApi3ScreensScreenIdTabsTabIdHandler = defineHandler({
  param: v.object({
    screenId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    tabId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getRestApi3ScreensScreenIdTabsTabIdFieldsHandler = defineHandler({
  param: v.object({
    screenId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    tabId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ projectKey: v.string() })),
  response: v.array(ScreenableFieldSchema),
})

export const postRestApi3ScreensScreenIdTabsTabIdFieldsHandler = defineHandler({
  param: v.object({
    screenId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    tabId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: AddFieldBeanSchema,
  response: ScreenableFieldSchema,
})

export const deleteRestApi3ScreensScreenIdTabsTabIdFieldsIdHandler = defineHandler({
  param: v.object({
    screenId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    tabId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.string(),
  }),
})

export const postRestApi3ScreensScreenIdTabsTabIdFieldsIdMoveHandler = defineHandler({
  param: v.object({
    screenId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    tabId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.string(),
  }),
  json: MoveFieldBeanSchema,
  response: v.any(),
})

export const postRestApi3ScreensScreenIdTabsTabIdMovePosHandler = defineHandler({
  param: v.object({
    screenId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    tabId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    pos: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.any(),
})

export const getRestApi3ScreenschemeHandler = defineHandler({
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    expand: v.optional(v.string(), ''),
    queryString: v.optional(v.string(), ''),
    orderBy: v.optional(v.picklist(['name', '-name', '+name', 'id', '-id', '+id'])),
  }),
  response: PageBeanScreenSchemeSchema,
})

export const postRestApi3ScreenschemeHandler = defineHandler({
  json: ScreenSchemeDetailsSchema,
  response: ScreenSchemeIdSchema,
})

export const putRestApi3ScreenschemeScreenSchemeIdHandler = defineHandler({
  param: v.object({ screenSchemeId: v.string() }),
  json: UpdateScreenSchemeDetailsSchema,
  response: v.any(),
})

export const deleteRestApi3ScreenschemeScreenSchemeIdHandler = defineHandler({
  param: v.object({ screenSchemeId: v.string() }),
})

export const getRestApi3SearchHandler = defineHandler({
  query: v.object({
    jql: v.optional(v.pipe(v.string(), v.metadata({ examples: ['project = HSP'] }))),
    startAt: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    validateQuery: v.optional(v.picklist(['strict', 'warn', 'none', 'true', 'false']), 'strict'),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.optional(v.string(), '*navigable')),
      ),
    ),
    expand: v.optional(v.string()),
    properties: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    fieldsByKeys: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: SearchResultsSchema,
})

export const postRestApi3SearchHandler = defineHandler({
  json: SearchRequestBeanSchema,
  response: SearchResultsSchema,
})

export const getRestApi3SecuritylevelIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SecurityLevelSchema,
})

export const getRestApi3ServerInfoHandler = defineHandler({ response: ServerInformationSchema })

export const getRestApi3SettingsColumnsHandler = defineHandler({
  response: v.array(ColumnItemSchema),
})

export const putRestApi3SettingsColumnsHandler = defineHandler({
  form: v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  response: v.any(),
})

export const getRestApi3StatusHandler = defineHandler({ response: v.array(StatusDetailsSchema) })

export const getRestApi3StatusIdOrNameHandler = defineHandler({
  param: v.object({ idOrName: v.string() }),
  response: StatusDetailsSchema,
})

export const getRestApi3StatuscategoryHandler = defineHandler({
  response: v.array(StatusCategorySchema),
})

export const getRestApi3StatuscategoryIdOrKeyHandler = defineHandler({
  param: v.object({ idOrKey: v.string() }),
  response: StatusCategorySchema,
})

export const getRestApi3StatusesHandler = defineHandler({
  query: v.partial(
    v.object({
      expand: v.string(),
      id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.array(JiraStatusSchema),
})

export const putRestApi3StatusesHandler = defineHandler({
  json: StatusUpdateRequestSchema,
  response: v.any(),
})

export const postRestApi3StatusesHandler = defineHandler({
  json: StatusCreateRequestSchema,
  response: v.array(JiraStatusSchema),
})

export const deleteRestApi3StatusesHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.any(),
})

export const getRestApi3StatusesSearchHandler = defineHandler({
  query: v.object({
    expand: v.optional(v.string()),
    projectId: v.optional(v.string()),
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '200',
      ),
      v.metadata({ default: 200 }),
    ),
    searchString: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
    statusCategory: v.optional(v.string()),
  }),
  response: PageOfStatusesSchema,
})

export const getRestApi3TaskTaskIdHandler = defineHandler({
  param: v.object({ taskId: v.string() }),
  response: TaskProgressBeanObjectSchema,
})

export const postRestApi3TaskTaskIdCancelHandler = defineHandler({
  param: v.object({ taskId: v.string() }),
  response: v.any(),
})

export const getRestApi3UiModificationsHandler = defineHandler({
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    expand: v.optional(v.string()),
  }),
  response: PageBeanUiModificationDetailsSchema,
})

export const postRestApi3UiModificationsHandler = defineHandler({
  json: CreateUiModificationDetailsSchema,
  response: UiModificationIdentifiersSchema,
})

export const putRestApi3UiModificationsUiModificationIdHandler = defineHandler({
  param: v.object({ uiModificationId: v.string() }),
  json: UpdateUiModificationDetailsSchema,
  response: v.any(),
})

export const deleteRestApi3UiModificationsUiModificationIdHandler = defineHandler({
  param: v.object({ uiModificationId: v.string() }),
  response: v.any(),
})

export const getRestApi3UniversalAvatarTypeTypeOwnerEntityIdHandler = defineHandler({
  param: v.object({ type: v.picklist(['project', 'issuetype']), entityId: v.string() }),
  response: AvatarsSchema,
})

export const postRestApi3UniversalAvatarTypeTypeOwnerEntityIdHandler = defineHandler({
  param: v.object({ type: v.picklist(['project', 'issuetype']), entityId: v.string() }),
  query: v.object({
    x: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    y: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    size: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: AvatarSchema,
})

export const deleteRestApi3UniversalAvatarTypeTypeOwnerOwningObjectIdAvatarIdHandler =
  defineHandler({
    param: v.object({
      type: v.picklist(['project', 'issuetype']),
      owningObjectId: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  })

export const getRestApi3UniversalAvatarViewTypeTypeHandler = defineHandler({
  param: v.object({ type: v.picklist(['issuetype', 'project']) }),
  query: v.partial(
    v.object({
      size: v.picklist(['xsmall', 'small', 'medium', 'large', 'xlarge']),
      format: v.picklist(['png', 'svg']),
    }),
  ),
  response: v.object({}),
})

export const getRestApi3UniversalAvatarViewTypeTypeAvatarIdHandler = defineHandler({
  param: v.object({
    type: v.picklist(['issuetype', 'project']),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      size: v.picklist(['xsmall', 'small', 'medium', 'large', 'xlarge']),
      format: v.picklist(['png', 'svg']),
    }),
  ),
  response: v.object({}),
})

export const getRestApi3UniversalAvatarViewTypeTypeOwnerEntityIdHandler = defineHandler({
  param: v.object({ type: v.picklist(['issuetype', 'project']), entityId: v.string() }),
  query: v.partial(
    v.object({
      size: v.picklist(['xsmall', 'small', 'medium', 'large', 'xlarge']),
      format: v.picklist(['png', 'svg']),
    }),
  ),
  response: v.object({}),
})

export const getRestApi3UserHandler = defineHandler({
  query: v.partial(
    v.object({
      accountId: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
      ),
      username: v.string(),
      key: v.string(),
      expand: v.string(),
    }),
  ),
  response: UserSchema,
})

export const postRestApi3UserHandler = defineHandler({
  json: NewUserDetailsSchema,
  response: UserSchema,
})

export const deleteRestApi3UserHandler = defineHandler({
  query: v.object({
    accountId: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(128)),
      v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
    ),
    username: v.optional(v.string()),
    key: v.optional(v.string()),
  }),
})

export const getRestApi3UserAssignableMultiProjectSearchHandler = defineHandler({
  query: v.object({
    query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
    username: v.optional(v.string()),
    accountId: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
    projectKeys: v.string(),
    startAt: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: v.array(UserSchema),
})

export const getRestApi3UserAssignableSearchHandler = defineHandler({
  query: v.object({
    query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
    sessionId: v.optional(v.string()),
    username: v.optional(v.string()),
    accountId: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
    project: v.optional(v.string()),
    issueKey: v.optional(v.string()),
    startAt: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    actionDescriptorId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    recommend: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(UserSchema),
})

export const getRestApi3UserBulkHandler = defineHandler({
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    username: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    key: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    accountId: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
        ),
      ),
      v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
    ),
  }),
  response: PageBeanUserSchema,
})

export const getRestApi3UserBulkMigrationHandler = defineHandler({
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    username: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    key: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: v.array(UserMigrationBeanSchema),
})

export const getRestApi3UserColumnsHandler = defineHandler({
  query: v.partial(
    v.object({
      accountId: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
      ),
      username: v.string(),
    }),
  ),
  response: v.array(ColumnItemSchema),
})

export const putRestApi3UserColumnsHandler = defineHandler({
  query: v.partial(
    v.object({
      accountId: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
      ),
    }),
  ),
  form: v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  response: v.any(),
})

export const deleteRestApi3UserColumnsHandler = defineHandler({
  query: v.partial(
    v.object({
      accountId: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
      ),
      username: v.string(),
    }),
  ),
})

export const getRestApi3UserEmailHandler = defineHandler({
  query: v.object({ accountId: v.pipe(v.string(), v.maxCodePoints(128)) }),
  response: UnrestrictedUserEmailSchema,
})

export const getRestApi3UserEmailBulkHandler = defineHandler({
  query: v.object({
    accountId: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.pipe(v.string(), v.maxCodePoints(128))),
    ),
  }),
  response: UnrestrictedUserEmailSchema,
})

export const getRestApi3UserGroupsHandler = defineHandler({
  query: v.object({
    accountId: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(128)),
      v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
    ),
    username: v.optional(v.string()),
    key: v.optional(v.string()),
  }),
  response: v.array(GroupNameSchema),
})

export const getRestApi3UserPermissionSearchHandler = defineHandler({
  query: v.object({
    query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
    username: v.optional(v.string()),
    accountId: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
    permissions: v.string(),
    issueKey: v.optional(v.string()),
    projectKey: v.optional(v.string()),
    startAt: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: v.array(UserSchema),
})

export const getRestApi3UserPickerHandler = defineHandler({
  query: v.object({
    query: v.string(),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    showAvatar: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    exclude: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    excludeAccountIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    avatarSize: v.optional(v.string()),
    excludeConnectUsers: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: FoundUsersSchema,
})

export const getRestApi3UserPropertiesHandler = defineHandler({
  query: v.partial(
    v.object({
      accountId: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
      ),
      userKey: v.string(),
      username: v.string(),
    }),
  ),
  response: PropertyKeysSchema,
})

export const getRestApi3UserPropertiesPropertyKeyHandler = defineHandler({
  param: v.object({ propertyKey: v.string() }),
  query: v.partial(
    v.object({
      accountId: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
      ),
      userKey: v.string(),
      username: v.string(),
    }),
  ),
  response: EntityPropertySchema,
})

export const putRestApi3UserPropertiesPropertyKeyHandler = defineHandler({
  param: v.object({ propertyKey: v.string() }),
  query: v.partial(
    v.object({
      accountId: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
      ),
      userKey: v.string(),
      username: v.string(),
    }),
  ),
  json: v.any(),
  response: v.any(),
})

export const deleteRestApi3UserPropertiesPropertyKeyHandler = defineHandler({
  param: v.object({ propertyKey: v.string() }),
  query: v.partial(
    v.object({
      accountId: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
      ),
      userKey: v.string(),
      username: v.string(),
    }),
  ),
})

export const getRestApi3UserSearchHandler = defineHandler({
  query: v.object({
    query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
    username: v.optional(v.string()),
    accountId: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
    startAt: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    property: v.optional(v.string()),
  }),
  response: v.array(UserSchema),
})

export const getRestApi3UserSearchQueryHandler = defineHandler({
  query: v.object({
    query: v.string(),
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: PageBeanUserSchema,
})

export const getRestApi3UserSearchQueryKeyHandler = defineHandler({
  query: v.object({
    query: v.string(),
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: PageBeanUserKeySchema,
})

export const getRestApi3UserViewissueSearchHandler = defineHandler({
  query: v.object({
    query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
    username: v.optional(v.string()),
    accountId: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
    issueKey: v.optional(v.string()),
    projectKey: v.optional(v.string()),
    startAt: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: v.array(UserSchema),
})

export const getRestApi3UsersHandler = defineHandler({
  query: v.object({
    startAt: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: v.array(UserSchema),
})

export const getRestApi3UsersSearchHandler = defineHandler({
  query: v.object({
    startAt: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: v.array(UserSchema),
})

export const postRestApi3VersionHandler = defineHandler({
  json: VersionSchema,
  response: VersionSchema,
})

export const getRestApi3VersionIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ expand: v.string() })),
  response: VersionSchema,
})

export const putRestApi3VersionIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: VersionSchema,
  response: VersionSchema,
})

export const deleteRestApi3VersionIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ moveFixIssuesTo: v.string(), moveAffectedIssuesTo: v.string() })),
})

export const putRestApi3VersionIdMergetoMoveIssuesToHandler = defineHandler({
  param: v.object({ id: v.string(), moveIssuesTo: v.string() }),
  response: v.any(),
})

export const postRestApi3VersionIdMoveHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: VersionMoveBeanSchema,
  response: VersionSchema,
})

export const getRestApi3VersionIdRelatedIssueCountsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: VersionIssueCountsSchema,
})

export const postRestApi3VersionIdRemoveAndSwapHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: DeleteAndReplaceVersionBeanSchema,
  response: v.any(),
})

export const getRestApi3VersionIdUnresolvedIssueCountHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: VersionUnresolvedIssuesCountSchema,
})

export const getRestApi3WebhookHandler = defineHandler({
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: PageBeanWebhookSchema,
})

export const postRestApi3WebhookHandler = defineHandler({
  json: WebhookRegistrationDetailsSchema,
  response: ContainerForRegisteredWebhooksSchema,
})

export const deleteRestApi3WebhookHandler = defineHandler({ json: ContainerForWebhookIDsSchema })

export const getRestApi3WebhookFailedHandler = defineHandler({
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      after: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  response: FailedWebhooksSchema,
})

export const putRestApi3WebhookRefreshHandler = defineHandler({
  json: ContainerForWebhookIDsSchema,
  response: WebhooksExpirationDateSchema,
})

export const getRestApi3WorkflowHandler = defineHandler({
  query: v.partial(v.object({ workflowName: v.string() })),
  response: v.array(DeprecatedWorkflowSchema),
})

export const postRestApi3WorkflowHandler = defineHandler({
  json: CreateWorkflowDetailsSchema,
  response: WorkflowIDsSchema,
})

export const getRestApi3WorkflowRuleConfigHandler = defineHandler({
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.maxValue(50),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    types: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.picklist(['postfunction', 'condition', 'validator'])),
      v.check((input) => new Set(input).size === input.length),
    ),
    keys: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    workflowNames: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.maxCodePoints(50))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    withTags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.maxCodePoints(20))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    draft: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    expand: v.optional(v.string()),
  }),
  response: PageBeanWorkflowTransitionRulesSchema,
})

export const putRestApi3WorkflowRuleConfigHandler = defineHandler({
  json: WorkflowTransitionRulesUpdateSchema,
  response: WorkflowTransitionRulesUpdateErrorsSchema,
})

export const putRestApi3WorkflowRuleConfigDeleteHandler = defineHandler({
  json: WorkflowsWithTransitionRulesDetailsSchema,
  response: WorkflowTransitionRulesUpdateErrorsSchema,
})

export const getRestApi3WorkflowSearchHandler = defineHandler({
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    workflowName: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    expand: v.optional(v.string()),
    queryString: v.optional(v.string()),
    orderBy: v.optional(
      v.picklist([
        'name',
        '-name',
        '+name',
        'created',
        '-created',
        '+created',
        'updated',
        '+updated',
        '-updated',
      ]),
    ),
    isActive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: PageBeanWorkflowSchema,
})

export const getRestApi3WorkflowTransitionsTransitionIdPropertiesHandler = defineHandler({
  param: v.object({
    transitionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    includeReservedKeys: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    key: v.optional(v.string()),
    workflowName: v.string(),
    workflowMode: v.optional(v.picklist(['live', 'draft']), 'live'),
  }),
  response: WorkflowTransitionPropertySchema,
})

export const putRestApi3WorkflowTransitionsTransitionIdPropertiesHandler = defineHandler({
  param: v.object({
    transitionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    key: v.string(),
    workflowName: v.string(),
    workflowMode: v.optional(v.picklist(['live', 'draft'])),
  }),
  json: WorkflowTransitionPropertySchema,
  response: WorkflowTransitionPropertySchema,
})

export const postRestApi3WorkflowTransitionsTransitionIdPropertiesHandler = defineHandler({
  param: v.object({
    transitionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    key: v.string(),
    workflowName: v.string(),
    workflowMode: v.optional(v.picklist(['live', 'draft']), 'live'),
  }),
  json: WorkflowTransitionPropertySchema,
  response: WorkflowTransitionPropertySchema,
})

export const deleteRestApi3WorkflowTransitionsTransitionIdPropertiesHandler = defineHandler({
  param: v.object({
    transitionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    key: v.string(),
    workflowName: v.string(),
    workflowMode: v.optional(v.picklist(['live', 'draft'])),
  }),
})

export const deleteRestApi3WorkflowEntityIdHandler = defineHandler({
  param: v.object({ entityId: v.string() }),
})

export const getRestApi3WorkflowschemeHandler = defineHandler({
  query: v.object({
    startAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: PageBeanWorkflowSchemeSchema,
})

export const postRestApi3WorkflowschemeHandler = defineHandler({
  json: WorkflowSchemeSchema,
  response: WorkflowSchemeSchema,
})

export const getRestApi3WorkflowschemeProjectHandler = defineHandler({
  query: v.object({
    projectId: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [10010] }),
        ),
      ),
      v.minLength(1),
      v.maxLength(100),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
  response: ContainerOfWorkflowSchemeAssociationsSchema,
})

export const putRestApi3WorkflowschemeProjectHandler = defineHandler({
  json: WorkflowSchemeProjectAssociationSchema,
  response: v.any(),
})

export const getRestApi3WorkflowschemeIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    returnDraftIfExists: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: WorkflowSchemeSchema,
})

export const putRestApi3WorkflowschemeIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: WorkflowSchemeSchema,
  response: WorkflowSchemeSchema,
})

export const deleteRestApi3WorkflowschemeIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.any(),
})

export const postRestApi3WorkflowschemeIdCreatedraftHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: WorkflowSchemeSchema,
})

export const getRestApi3WorkflowschemeIdDefaultHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    returnDraftIfExists: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: DefaultWorkflowSchema,
})

export const putRestApi3WorkflowschemeIdDefaultHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: DefaultWorkflowSchema,
  response: WorkflowSchemeSchema,
})

export const deleteRestApi3WorkflowschemeIdDefaultHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      updateDraftIfNeeded: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: WorkflowSchemeSchema,
})

export const getRestApi3WorkflowschemeIdDraftHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: WorkflowSchemeSchema,
})

export const putRestApi3WorkflowschemeIdDraftHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: WorkflowSchemeSchema,
  response: WorkflowSchemeSchema,
})

export const deleteRestApi3WorkflowschemeIdDraftHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getRestApi3WorkflowschemeIdDraftDefaultHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: DefaultWorkflowSchema,
})

export const putRestApi3WorkflowschemeIdDraftDefaultHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: DefaultWorkflowSchema,
  response: WorkflowSchemeSchema,
})

export const deleteRestApi3WorkflowschemeIdDraftDefaultHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: WorkflowSchemeSchema,
})

export const getRestApi3WorkflowschemeIdDraftIssuetypeIssueTypeHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    issueType: v.string(),
  }),
  response: IssueTypeWorkflowMappingSchema,
})

export const putRestApi3WorkflowschemeIdDraftIssuetypeIssueTypeHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    issueType: v.string(),
  }),
  json: IssueTypeWorkflowMappingSchema,
  response: WorkflowSchemeSchema,
})

export const deleteRestApi3WorkflowschemeIdDraftIssuetypeIssueTypeHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    issueType: v.string(),
  }),
  response: WorkflowSchemeSchema,
})

export const postRestApi3WorkflowschemeIdDraftPublishHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    validateOnly: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: PublishDraftWorkflowSchemeSchema,
})

export const getRestApi3WorkflowschemeIdDraftWorkflowHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ workflowName: v.string() })),
  response: IssueTypesWorkflowMappingSchema,
})

export const putRestApi3WorkflowschemeIdDraftWorkflowHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({ workflowName: v.string() }),
  json: IssueTypesWorkflowMappingSchema,
  response: WorkflowSchemeSchema,
})

export const deleteRestApi3WorkflowschemeIdDraftWorkflowHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({ workflowName: v.string() }),
})

export const getRestApi3WorkflowschemeIdIssuetypeIssueTypeHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    issueType: v.string(),
  }),
  query: v.object({
    returnDraftIfExists: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: IssueTypeWorkflowMappingSchema,
})

export const putRestApi3WorkflowschemeIdIssuetypeIssueTypeHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    issueType: v.string(),
  }),
  json: IssueTypeWorkflowMappingSchema,
  response: WorkflowSchemeSchema,
})

export const deleteRestApi3WorkflowschemeIdIssuetypeIssueTypeHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    issueType: v.string(),
  }),
  query: v.partial(
    v.object({
      updateDraftIfNeeded: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: WorkflowSchemeSchema,
})

export const getRestApi3WorkflowschemeIdWorkflowHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    workflowName: v.optional(v.string()),
    returnDraftIfExists: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: IssueTypesWorkflowMappingSchema,
})

export const putRestApi3WorkflowschemeIdWorkflowHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({ workflowName: v.string() }),
  json: IssueTypesWorkflowMappingSchema,
  response: WorkflowSchemeSchema,
})

export const deleteRestApi3WorkflowschemeIdWorkflowHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    workflowName: v.string(),
    updateDraftIfNeeded: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const getRestApi3WorklogDeletedHandler = defineHandler({
  query: v.object({
    since: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
  }),
  response: ChangedWorklogsSchema,
})

export const postRestApi3WorklogListHandler = defineHandler({
  query: v.object({ expand: v.optional(v.string(), '') }),
  json: WorklogIdsRequestBeanSchema,
  response: v.array(WorklogSchema),
})

export const getRestApi3WorklogUpdatedHandler = defineHandler({
  query: v.object({
    since: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    expand: v.optional(v.string(), ''),
  }),
  response: ChangedWorklogsSchema,
})

export const getRestAtlassianConnect1AddonsAddonKeyPropertiesHandler = defineHandler({
  param: v.object({ addonKey: v.string() }),
  response: PropertyKeysSchema,
})

export const getRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKeyHandler = defineHandler({
  param: v.object({ addonKey: v.string(), propertyKey: v.string() }),
  response: EntityPropertySchema,
})

export const putRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKeyHandler = defineHandler({
  param: v.object({ addonKey: v.string(), propertyKey: v.string() }),
  json: v.any(),
  response: OperationMessageSchema,
})

export const deleteRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKeyHandler = defineHandler({
  param: v.object({ addonKey: v.string(), propertyKey: v.string() }),
})

export const getRestAtlassianConnect1AppModuleDynamicHandler = defineHandler({
  response: ConnectModulesSchema,
})

export const postRestAtlassianConnect1AppModuleDynamicHandler = defineHandler({
  json: ConnectModulesSchema,
})

export const deleteRestAtlassianConnect1AppModuleDynamicHandler = defineHandler({
  query: v.partial(
    v.object({
      moduleKey: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
})

export const putRestAtlassianConnect1MigrationFieldHandler = defineHandler({
  header: v.object({
    'atlassian-transfer-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: ConnectCustomFieldValuesSchema,
  response: v.any(),
})

export const putRestAtlassianConnect1MigrationPropertiesEntityTypeHandler = defineHandler({
  param: v.object({
    entityType: v.picklist([
      'IssueProperty',
      'CommentProperty',
      'DashboardItemProperty',
      'IssueTypeProperty',
      'ProjectProperty',
      'UserProperty',
      'WorklogProperty',
      'BoardProperty',
      'SprintProperty',
    ]),
  }),
  header: v.object({
    'atlassian-transfer-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.pipe(v.array(EntityPropertyDetailsSchema), v.minLength(1), v.maxLength(50)),
})

export const postRestAtlassianConnect1MigrationWorkflowRuleSearchHandler = defineHandler({
  header: v.object({
    'atlassian-transfer-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: WorkflowRulesSearchSchema,
  response: WorkflowRulesSearchDetailsSchema,
})
