import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActorInputBeanSchema = z.strictObject({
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

export type ActorInputBean = z.infer<typeof ActorInputBeanSchema>

export const ActorsMapSchema = z.strictObject({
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

export type ActorsMap = z.infer<typeof ActorsMapSchema>

export const AddFieldBeanSchema = z.strictObject({
  fieldId: z.string().meta({ description: 'The ID of the field to add.' }),
})

export type AddFieldBean = z.infer<typeof AddFieldBeanSchema>

export const AddGroupBeanSchema = z.looseObject({
  name: z.string().meta({ description: 'The name of the group.' }),
})

export type AddGroupBean = z.infer<typeof AddGroupBeanSchema>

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

export type AddNotificationsDetails = z.infer<typeof AddNotificationsDetailsSchema>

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
      .enum(['PUBLIC', 'PRIVATE'])
      .meta({ description: 'Visibility of the announcement banner.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Announcement banner configuration.' })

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

export type AnnouncementBannerConfigurationUpdate = z.infer<
  typeof AnnouncementBannerConfigurationUpdateSchema
>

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

export type ApplicationRole = z.infer<typeof ApplicationRoleSchema>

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

export type AssociateFieldConfigurationsWithIssueTypesRequest = z.infer<
  typeof AssociateFieldConfigurationsWithIssueTypesRequestSchema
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

export type AssociatedItemBean = z.infer<typeof AssociatedItemBeanSchema>

export const AvatarUrlsBeanSchema = z.strictObject({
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

export type Attachment = z.infer<typeof AttachmentSchema>

export const AttachmentArchiveEntrySchema = z.strictObject({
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

export type AttachmentArchiveEntry = z.infer<typeof AttachmentArchiveEntrySchema>

export const AttachmentArchiveSchema = z.strictObject({
  entries: z.array(AttachmentArchiveEntrySchema).exactOptional(),
  moreAvailable: z.boolean().exactOptional(),
  totalEntryCount: z.int32().exactOptional(),
  totalNumberOfEntriesAvailable: z.int32().exactOptional(),
})

export type AttachmentArchive = z.infer<typeof AttachmentArchiveSchema>

export const AttachmentArchiveImplSchema = z.strictObject({
  entries: z
    .array(AttachmentArchiveEntrySchema)
    .meta({ description: 'The list of the items included in the archive.' })
    .exactOptional(),
  totalEntryCount: z
    .int32()
    .meta({ description: 'The number of items in the archive.' })
    .exactOptional(),
})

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

export type AttachmentArchiveMetadataReadable = z.infer<
  typeof AttachmentArchiveMetadataReadableSchema
>

export const ListWrapperCallbackApplicationRoleSchema = z.strictObject({})

export type ListWrapperCallbackApplicationRole = z.infer<
  typeof ListWrapperCallbackApplicationRoleSchema
>

export const SimpleListWrapperApplicationRoleSchema = z.strictObject({
  callback: ListWrapperCallbackApplicationRoleSchema.exactOptional(),
  items: z.array(ApplicationRoleSchema).exactOptional(),
  'max-results': z.int32().exactOptional(),
  pagingCallback: ListWrapperCallbackApplicationRoleSchema.exactOptional(),
  size: z.int32().exactOptional(),
})

export type SimpleListWrapperApplicationRole = z.infer<
  typeof SimpleListWrapperApplicationRoleSchema
>

export const ListWrapperCallbackGroupNameSchema = z.strictObject({})

export type ListWrapperCallbackGroupName = z.infer<typeof ListWrapperCallbackGroupNameSchema>

export const SimpleListWrapperGroupNameSchema = z.strictObject({
  callback: ListWrapperCallbackGroupNameSchema.exactOptional(),
  items: z.array(GroupNameSchema).exactOptional(),
  'max-results': z.int32().exactOptional(),
  pagingCallback: ListWrapperCallbackGroupNameSchema.exactOptional(),
  size: z.int32().exactOptional(),
})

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
          "The time zone specified in the user's profile. Depending on the user’s privacy setting, this may be returned as null.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A user with details as permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
  })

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

export type AttachmentSettings = z.infer<typeof AttachmentSettingsSchema>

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

export type AutoCompleteSuggestion = z.infer<typeof AutoCompleteSuggestionSchema>

export const AutoCompleteSuggestionsSchema = z
  .strictObject({
    results: z
      .array(AutoCompleteSuggestionSchema)
      .meta({ description: 'The list of suggested item.' })
      .exactOptional(),
  })
  .meta({ description: 'The results from a JQL query.' })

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

export type AvailableDashboardGadget = z.infer<typeof AvailableDashboardGadgetSchema>

export const AvailableDashboardGadgetsResponseSchema = z
  .strictObject({
    gadgets: z
      .array(AvailableDashboardGadgetSchema)
      .meta({ description: 'The list of available gadgets.', readOnly: true }),
  })
  .meta({ description: 'The list of available gadgets.' })

export type AvailableDashboardGadgetsResponse = z.infer<
  typeof AvailableDashboardGadgetsResponseSchema
>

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

export type Avatars = z.infer<typeof AvatarsSchema>

export const CustomFieldOptionCreateSchema = z
  .strictObject({
    disabled: z.boolean().meta({ description: 'Whether the option is disabled.' }).exactOptional(),
    optionId: z
      .string()
      .meta({
        description:
          'For cascading options, the ID of the custom field object containing the cascading option.',
      })
      .exactOptional(),
    value: z.string().meta({ description: 'The value of the custom field option.' }),
  })
  .meta({ description: 'Details of a custom field option to create.' })

export type CustomFieldOptionCreate = z.infer<typeof CustomFieldOptionCreateSchema>

export const BulkCustomFieldOptionCreateRequestSchema = z
  .strictObject({
    options: z
      .array(CustomFieldOptionCreateSchema)
      .meta({ description: 'Details of options to create.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of the options to create for a custom field.', writeOnly: true })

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

export type CustomFieldOptionUpdate = z.infer<typeof CustomFieldOptionUpdateSchema>

export const BulkCustomFieldOptionUpdateRequestSchema = z
  .strictObject({
    options: z
      .array(CustomFieldOptionUpdateSchema)
      .meta({ description: 'Details of the options to update.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of the options to update for a custom field.', writeOnly: true })

export type BulkCustomFieldOptionUpdateRequest = z.infer<
  typeof BulkCustomFieldOptionUpdateRequestSchema
>

export const BulkIssueIsWatchingSchema = z
  .strictObject({
    issuesIsWatching: z
      .record(z.string(), z.boolean().meta({ readOnly: true }))
      .meta({ description: 'The map of issue ID to boolean watch status.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A container for the watch status of a list of issues.' })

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

export type BulkIssuePropertyUpdateRequest = z.infer<typeof BulkIssuePropertyUpdateRequestSchema>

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

export type ErrorCollection = z.infer<typeof ErrorCollectionSchema>

export const BulkOperationErrorResultSchema = z.strictObject({
  elementErrors: ErrorCollectionSchema.exactOptional(),
  failedElementNumber: z.int32().exactOptional(),
  status: z.int32().exactOptional(),
})

export type BulkOperationErrorResult = z.infer<typeof BulkOperationErrorResultSchema>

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

export type BulkPermissionsRequestBean = z.infer<typeof BulkPermissionsRequestBeanSchema>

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
  })
  .meta({ description: 'A change item.' })

export type ChangeDetails = z.infer<typeof ChangeDetailsSchema>

export const ChangeFilterOwnerSchema = z
  .strictObject({ accountId: z.string().meta({ description: 'The account ID of the new owner.' }) })
  .meta({ description: 'The account ID of the new owner.', writeOnly: true })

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

export type ChangedWorklogs = z.infer<typeof ChangedWorklogsSchema>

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

export type HistoryMetadata = z.infer<typeof HistoryMetadataSchema>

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
  .meta({ description: 'A changelog.' })

export type Changelog = z.infer<typeof ChangelogSchema>

export const ColumnItemSchema = z
  .strictObject({
    label: z.string().meta({ description: 'The issue navigator column label.' }).exactOptional(),
    value: z.string().meta({ description: 'The issue navigator column value.' }).exactOptional(),
  })
  .meta({ description: 'Details of an issue navigator column item.' })

export type ColumnItem = z.infer<typeof ColumnItemSchema>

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

export type ComponentIssuesCount = z.infer<typeof ComponentIssuesCountSchema>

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

export type FunctionOperand = z.infer<typeof FunctionOperandSchema>

export const KeywordOperandSchema = z
  .object({
    keyword: z.literal('empty').meta({ description: 'The keyword that is the operand value.' }),
  })
  .meta({
    description:
      'An operand that is a JQL keyword. See [Advanced searching - keywords reference](https://confluence.atlassian.com/jiracorecloud/advanced-searching-keywords-reference-765593717.html#Advancedsearching-keywordsreference-EMPTYEMPTY) for more information about operand keywords.',
  })

export type KeywordOperand = z.infer<typeof KeywordOperandSchema>

export const JqlQueryUnitaryOperandSchema = z
  .union([ValueOperandSchema, FunctionOperandSchema, KeywordOperandSchema])
  .meta({ description: 'An operand that can be part of a list operand.' })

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

export type ListOperand = z.infer<typeof ListOperandSchema>

export const JqlQueryClauseOperandSchema = z
  .union([ListOperandSchema, ValueOperandSchema, FunctionOperandSchema, KeywordOperandSchema])
  .meta({ description: 'Details of an operand in a JQL clause.' })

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

export type FieldValueClause = z.infer<typeof FieldValueClauseSchema>

export const JqlQueryClauseTimePredicateSchema = z
  .object({
    operand: JqlQueryClauseOperandSchema,
    operator: z
      .enum(['before', 'after', 'from', 'to', 'on', 'during', 'by'])
      .meta({ description: 'The operator between the field and the operand.' }),
  })
  .meta({ description: 'A time predicate for a temporal JQL clause.' })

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

export type JqlQueryClause = z.infer<typeof JqlQueryClauseSchema>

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

export type Configuration = z.infer<typeof ConfigurationSchema>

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

export type ConnectCustomFieldValue = z.infer<typeof ConnectCustomFieldValueSchema>

export const ConnectCustomFieldValuesSchema = z
  .strictObject({
    updateValueList: z
      .array(ConnectCustomFieldValueSchema)
      .meta({ description: 'The list of custom field update details.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of updates for a custom field.', writeOnly: true })

export type ConnectCustomFieldValues = z.infer<typeof ConnectCustomFieldValuesSchema>

export const ConnectModuleSchema = z
  .object({})
  .meta({
    description:
      'A [Connect module](https://developer.atlassian.com/cloud/jira/platform/about-jira-modules/) in the same format as in the\n[app descriptor](https://developer.atlassian.com/cloud/jira/platform/app-descriptor/).',
    examples: [
      {
        description: { value: 'field with team' },
        extractions: [{ name: 'categoryName', path: 'category', type: 'text' }],
        key: 'team-field',
        name: { value: 'Team' },
        type: 'single_select',
      },
    ],
  })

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
  })

export type ConnectModules = z.infer<typeof ConnectModulesSchema>

export const RuleConfigurationSchema = z
  .strictObject({
    disabled: z
      .boolean()
      .default(false)
      .meta({ description: 'EXPERIMENTAL: Whether the rule is disabled.' })
      .exactOptional(),
    tag: z
      .string()
      .max(255)
      .meta({
        description:
          'EXPERIMENTAL: A tag used to filter rules in [Get workflow transition rule configurations](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-workflow-transition-rules/#api-rest-api-3-workflow-rule-config-get).',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'Configuration of the rule, as it is stored by the Connect app on the rule configuration page.',
      }),
  })
  .meta({ description: 'A rule configuration.' })

export type RuleConfiguration = z.infer<typeof RuleConfigurationSchema>

export const WorkflowTransitionSchema = z
  .strictObject({
    id: z.int32().meta({ description: 'The transition ID.' }),
    name: z.string().meta({ description: 'The transition name.' }),
  })
  .meta({ description: 'A workflow transition.' })

export type WorkflowTransition = z.infer<typeof WorkflowTransitionSchema>

export const ConnectWorkflowTransitionRuleSchema = z
  .strictObject({
    configuration: RuleConfigurationSchema,
    id: z.string().meta({ description: 'The ID of the transition rule.' }),
    key: z
      .string()
      .meta({
        description: 'The key of the rule, as defined in the Connect app descriptor.',
        readOnly: true,
      }),
    transition: WorkflowTransitionSchema.meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'A workflow transition rule.' })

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

export type ProjectFeature = z.infer<typeof ProjectFeatureSchema>

export const ContainerForProjectFeaturesSchema = z
  .strictObject({
    features: z
      .array(ProjectFeatureSchema)
      .meta({ description: 'The project features.' })
      .exactOptional(),
  })
  .meta({ description: 'The list of features on a project.' })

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

export type ContainerForWebhookIDs = z.infer<typeof ContainerForWebhookIDsSchema>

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
      .enum(['software', 'service_desk', 'business'])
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

export type IssueTypeDetails = z.infer<typeof IssueTypeDetailsSchema>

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

export type WorkflowScheme = z.infer<typeof WorkflowSchemeSchema>

export const WorkflowSchemeAssociationsSchema = z
  .strictObject({
    projectIds: z
      .array(z.string())
      .meta({ description: 'The list of projects that use the workflow scheme.' }),
    workflowScheme: WorkflowSchemeSchema.meta({ description: 'The workflow scheme.' }),
  })
  .meta({ description: 'A workflow scheme along with a list of projects that use it.' })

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

export type Context = z.infer<typeof ContextSchema>

export const ContextForProjectAndIssueTypeSchema = z
  .strictObject({
    contextId: z.string().meta({ description: 'The ID of the custom field context.' }),
    issueTypeId: z.string().meta({ description: 'The ID of the issue type.' }),
    projectId: z.string().meta({ description: 'The ID of the project.' }),
  })
  .meta({ description: 'The project and issue type mapping with a matching custom field context.' })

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

export type ConvertedJQLQueries = z.infer<typeof ConvertedJQLQueriesSchema>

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

export type CreateCustomFieldContext = z.infer<typeof CreateCustomFieldContextSchema>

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

export type CreateNotificationSchemeDetails = z.infer<typeof CreateNotificationSchemeDetailsSchema>

export const CreatePriorityDetailsSchema = z
  .looseObject({
    description: z
      .string()
      .max(255)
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
      ])
      .meta({
        description:
          'The URL of an icon for the priority. Accepted protocols are HTTP and HTTPS. Built in icons can also be used.',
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

export type CreatePriorityDetails = z.infer<typeof CreatePriorityDetailsSchema>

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
          'The ID of the field configuration scheme for the project. Use the [Get all field configuration schemes](#api-rest-api-3-fieldconfigurationscheme-get) operation to get a list of field configuration scheme IDs. If you specify the field configuration scheme you cannot specify the project template key.',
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
      ])
      .meta({
        description:
          'A predefined configuration for a project. The type of the `projectTemplateKey` must match with the type of the `projectTypeKey`.',
      })
      .exactOptional(),
    projectTypeKey: z
      .enum(['software', 'service_desk', 'business'])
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
    issueTypeId: z.string().meta({ description: 'The issue type ID of the context.' }),
    projectId: z.string().meta({ description: 'The project ID of the context.' }),
    viewType: z
      .string()
      .meta({
        description: 'The view type of the context. Only `GIC` (Global Issue Create) is supported.',
      }),
  })
  .meta({
    description:
      "The details of a UI modification's context, which define where to activate the UI modification.",
    writeOnly: true,
  })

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

export type CreateUiModificationDetails = z.infer<typeof CreateUiModificationDetailsSchema>

export const CreateUpdateRoleRequestBeanSchema = z.strictObject({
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

export type CreateUpdateRoleRequestBean = z.infer<typeof CreateUpdateRoleRequestBeanSchema>

type CreateWorkflowConditionType = {
  conditions?: CreateWorkflowConditionType[]
  configuration?: { [key: string]: { [key: string]: unknown } }
  operator?: 'AND' | 'OR'
  type?: string
}

export const CreateWorkflowConditionSchema: z.ZodType<CreateWorkflowConditionType> = z
  .strictObject({
    conditions: z
      .array(z.lazy(() => CreateWorkflowConditionSchema))
      .meta({ description: 'The list of workflow conditions.' })
      .exactOptional(),
    configuration: z
      .record(
        z.string(),
        z.any().meta({ description: 'EXPERIMENTAL. The configuration of the transition rule.' }),
      )
      .meta({ description: 'EXPERIMENTAL. The configuration of the transition rule.' })
      .exactOptional(),
    operator: z
      .enum(['AND', 'OR'])
      .meta({ description: 'The compound condition operator.' })
      .exactOptional(),
    type: z.string().meta({ description: 'The type of the transition rule.' }).exactOptional(),
  })
  .meta({ description: 'A workflow transition condition.' })

export type CreateWorkflowCondition = z.infer<typeof CreateWorkflowConditionSchema>

export const CreateWorkflowStatusDetailsSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The ID of the status.' }),
    properties: z
      .record(z.string(), z.string())
      .meta({ description: 'The properties of the status.' })
      .exactOptional(),
  })
  .meta({ description: 'The details of a transition status.', writeOnly: true })

export type CreateWorkflowStatusDetails = z.infer<typeof CreateWorkflowStatusDetailsSchema>

export const CreateWorkflowTransitionRuleSchema = z
  .strictObject({
    configuration: z
      .record(
        z.string(),
        z.any().meta({ description: 'EXPERIMENTAL. The configuration of the transition rule.' }),
      )
      .meta({ description: 'EXPERIMENTAL. The configuration of the transition rule.' })
      .exactOptional(),
    type: z.string().meta({ description: 'The type of the transition rule.' }),
  })
  .meta({ description: 'A workflow transition rule.' })

export type CreateWorkflowTransitionRule = z.infer<typeof CreateWorkflowTransitionRuleSchema>

export const CreateWorkflowTransitionRulesDetailsSchema = z
  .strictObject({
    conditions: CreateWorkflowConditionSchema.meta({
      description: 'The workflow conditions.',
    }).exactOptional(),
    postFunctions: z
      .array(CreateWorkflowTransitionRuleSchema)
      .meta({
        description:
          'The workflow post functions.\n\n**Note:** The default post functions are always added to the *initial* transition, as in:\n\n    "postFunctions": [\n        {\n            "type": "IssueCreateFunction"\n        },\n        {\n            "type": "IssueReindexFunction"\n        },\n        {\n            "type": "FireIssueEventFunction",\n            "configuration": {\n                "event": {\n                    "id": "1",\n                    "name": "issue_created"\n                }\n            }\n        }\n    ]\n\n**Note:** The default post functions are always added to the *global* and *directed* transitions, as in:\n\n    "postFunctions": [\n        {\n            "type": "UpdateIssueStatusFunction"\n        },\n        {\n            "type": "CreateCommentFunction"\n        },\n        {\n            "type": "GenerateChangeHistoryFunction"\n        },\n        {\n            "type": "IssueReindexFunction"\n        },\n        {\n            "type": "FireIssueEventFunction",\n            "configuration": {\n                "event": {\n                    "id": "13",\n                    "name": "issue_generic"\n                }\n            }\n        }\n    ]',
      })
      .exactOptional(),
    validators: z
      .array(CreateWorkflowTransitionRuleSchema)
      .meta({
        description:
          'The workflow validators.\n\n**Note:** The default permission validator is always added to the *initial* transition, as in:\n\n    "validators": [\n        {\n            "type": "PermissionValidator",\n            "configuration": {\n                "permissionKey": "CREATE_ISSUES"\n            }\n        }\n    ]',
      })
      .exactOptional(),
  })
  .meta({ description: 'The details of a workflow transition rules.', writeOnly: true })

export type CreateWorkflowTransitionRulesDetails = z.infer<
  typeof CreateWorkflowTransitionRulesDetailsSchema
>

export const CreateWorkflowTransitionScreenDetailsSchema = z
  .strictObject({ id: z.string().meta({ description: 'The ID of the screen.' }) })
  .meta({ description: 'The details of a transition screen.', writeOnly: true })

export type CreateWorkflowTransitionScreenDetails = z.infer<
  typeof CreateWorkflowTransitionScreenDetailsSchema
>

export const CreateWorkflowTransitionDetailsSchema = z
  .strictObject({
    description: z
      .string()
      .meta({
        description: 'The description of the transition. The maximum length is 1000 characters.',
      })
      .exactOptional(),
    from: z
      .array(z.string())
      .meta({ description: 'The statuses the transition can start from.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the transition. The maximum length is 60 characters.' }),
    properties: z
      .record(z.string(), z.string())
      .meta({ description: 'The properties of the transition.' })
      .exactOptional(),
    rules: CreateWorkflowTransitionRulesDetailsSchema.meta({
      description: 'The rules of the transition.',
    }).exactOptional(),
    screen: CreateWorkflowTransitionScreenDetailsSchema.meta({
      description: 'The screen of the transition.',
    }).exactOptional(),
    to: z.string().meta({ description: 'The status the transition goes to.' }),
    type: z
      .enum(['global', 'initial', 'directed'])
      .meta({ description: 'The type of the transition.' }),
  })
  .meta({ description: 'The details of a workflow transition.', writeOnly: true })

export type CreateWorkflowTransitionDetails = z.infer<typeof CreateWorkflowTransitionDetailsSchema>

export const CreateWorkflowDetailsSchema = z
  .strictObject({
    description: z
      .string()
      .meta({
        description: 'The description of the workflow. The maximum length is 1000 characters.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the workflow. The name must be unique. The maximum length is 255 characters. Characters can be separated by a whitespace but the name cannot start or end with a whitespace.',
      }),
    statuses: z
      .array(CreateWorkflowStatusDetailsSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'The statuses of the workflow. Any status that does not include a transition is added to the workflow without a transition.',
      }),
    transitions: z
      .array(CreateWorkflowTransitionDetailsSchema)
      .meta({
        description:
          "The transitions of the workflow. For the request to be valid, these transitions must:\n\n *  include one *initial* transition.\n *  not use the same name for a *global* and *directed* transition.\n *  have a unique name for each *global* transition.\n *  have a unique 'to' status for each *global* transition.\n *  have unique names for each transition from a status.\n *  not have a 'from' status on *initial* and *global* transitions.\n *  have a 'from' status on *directed* transitions.\n\nAll the transition statuses must be included in `statuses`.",
      }),
  })
  .meta({ description: 'The details of a workflow.', writeOnly: true })

export type CreateWorkflowDetails = z.infer<typeof CreateWorkflowDetailsSchema>

export const WarningCollectionSchema = z.strictObject({
  warnings: z.array(z.string()).exactOptional(),
})

export type WarningCollection = z.infer<typeof WarningCollectionSchema>

export const NestedResponseSchema = z.strictObject({
  errorCollection: ErrorCollectionSchema.exactOptional(),
  status: z.int32().exactOptional(),
  warningCollection: WarningCollectionSchema.exactOptional(),
})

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

export type JsonContextVariable = z.infer<typeof JsonContextVariableSchema>

export const CustomContextVariableSchema = z.xor([
  z.intersection(UserContextVariableSchema, z.object({ type: z.literal('user') })),
  z.intersection(IssueContextVariableSchema, z.object({ type: z.literal('issue') })),
  z.intersection(JsonContextVariableSchema, z.object({ type: z.literal('json') })),
])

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

export type CustomFieldContext = z.infer<typeof CustomFieldContextSchema>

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

export type UserFilter = z.infer<typeof UserFilterSchema>

export const CustomFieldContextSingleUserPickerDefaultsSchema = z
  .object({
    accountId: z.string().meta({ description: 'The ID of the default user.' }),
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    type: z.string(),
    userFilter: UserFilterSchema,
  })
  .meta({ description: 'Defaults for a User Picker (single) custom field.' })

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

export type CustomFieldContextDefaultValueMultipleGroupPicker = z.infer<
  typeof CustomFieldContextDefaultValueMultipleGroupPickerSchema
>

export const CustomFieldContextDefaultValueDateSchema = z
  .object({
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

export type CustomFieldContextDefaultValueDate = z.infer<
  typeof CustomFieldContextDefaultValueDateSchema
>

export const CustomFieldContextDefaultValueDateTimeSchema = z
  .object({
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

export type CustomFieldContextDefaultValueProject = z.infer<
  typeof CustomFieldContextDefaultValueProjectSchema
>

export const CustomFieldContextDefaultValueFloatSchema = z
  .object({
    number: z.number().meta({ description: 'The default floating-point number.' }),
    type: z.string(),
  })
  .meta({ description: 'Default value for a float (number) custom field.' })

export type CustomFieldContextDefaultValueFloat = z.infer<
  typeof CustomFieldContextDefaultValueFloatSchema
>

export const CustomFieldContextDefaultValueLabelsSchema = z
  .object({
    labels: z
      .array(z.string().meta({ description: 'The default labels value.' }))
      .meta({ description: 'The default labels value.' }),
    type: z.string(),
  })
  .meta({ description: 'Default value for a labels custom field.' })

export type CustomFieldContextDefaultValueLabels = z.infer<
  typeof CustomFieldContextDefaultValueLabelsSchema
>

export const CustomFieldContextDefaultValueTextFieldSchema = z
  .object({
    text: z
      .string()
      .meta({ description: 'The default text. The maximum length is 254 characters.' })
      .exactOptional(),
    type: z.string(),
  })
  .meta({ description: 'The default text for a text custom field.' })

export type CustomFieldContextDefaultValueTextField = z.infer<
  typeof CustomFieldContextDefaultValueTextFieldSchema
>

export const CustomFieldContextDefaultValueTextAreaSchema = z
  .object({
    text: z
      .string()
      .meta({ description: 'The default text. The maximum length is 32767 characters.' })
      .exactOptional(),
    type: z.string(),
  })
  .meta({ description: 'The default text for a text area custom field.' })

export type CustomFieldContextDefaultValueTextArea = z.infer<
  typeof CustomFieldContextDefaultValueTextAreaSchema
>

export const CustomFieldContextDefaultValueReadOnlySchema = z
  .object({
    text: z
      .string()
      .meta({ description: 'The default text. The maximum length is 255 characters.' })
      .exactOptional(),
    type: z.string(),
  })
  .meta({ description: 'The default text for a read only custom field.' })

export type CustomFieldContextDefaultValueReadOnly = z.infer<
  typeof CustomFieldContextDefaultValueReadOnlySchema
>

export const CustomFieldContextDefaultValueSingleVersionPickerSchema = z
  .object({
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

export type CustomFieldContextDefaultValueSingleVersionPicker = z.infer<
  typeof CustomFieldContextDefaultValueSingleVersionPickerSchema
>

export const CustomFieldContextDefaultValueMultipleVersionPickerSchema = z
  .object({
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

export type CustomFieldContextDefaultValueForgeStringField = z.infer<
  typeof CustomFieldContextDefaultValueForgeStringFieldSchema
>

export const CustomFieldContextDefaultValueForgeMultiStringFieldSchema = z
  .object({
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

export type CustomFieldContextDefaultValueForgeMultiStringField = z.infer<
  typeof CustomFieldContextDefaultValueForgeMultiStringFieldSchema
>

export const CustomFieldContextDefaultValueForgeObjectFieldSchema = z
  .object({
    object: z.object({}).meta({ description: 'The default JSON object.' }).exactOptional(),
    type: z.string(),
  })
  .meta({ description: 'The default value for a Forge object custom field.' })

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

export type CustomFieldContextDefaultValueForgeMultiUserField = z.infer<
  typeof CustomFieldContextDefaultValueForgeMultiUserFieldSchema
>

export const CustomFieldContextDefaultValueSchema = z.xor([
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
  z.intersection(CustomFieldContextDefaultValueFloatSchema, z.object({ type: z.literal('float') })),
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

export type CustomFieldContextDefaultValue = z.infer<typeof CustomFieldContextDefaultValueSchema>

export const CustomFieldContextDefaultValueUpdateSchema = z
  .strictObject({ defaultValues: z.array(CustomFieldContextDefaultValueSchema).exactOptional() })
  .meta({ description: 'Default values to update.' })

export type CustomFieldContextDefaultValueUpdate = z.infer<
  typeof CustomFieldContextDefaultValueUpdateSchema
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

export type CustomFieldContextUpdateDetails = z.infer<typeof CustomFieldContextUpdateDetailsSchema>

export const CustomFieldCreatedContextOptionsListSchema = z
  .strictObject({
    options: z
      .array(CustomFieldContextOptionSchema)
      .meta({ description: 'The created custom field options.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of custom field options for a context.' })

export type CustomFieldCreatedContextOptionsList = z.infer<
  typeof CustomFieldCreatedContextOptionsListSchema
>

export const CustomFieldDefinitionJsonBeanSchema = z.strictObject({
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

export type CustomFieldOption = z.infer<typeof CustomFieldOptionSchema>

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

export type CustomFieldReplacement = z.infer<typeof CustomFieldReplacementSchema>

export const CustomFieldUpdatedContextOptionsListSchema = z
  .strictObject({
    options: z
      .array(CustomFieldOptionUpdateSchema)
      .meta({ description: 'The updated custom field options.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of custom field options for a context.' })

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

export type CustomFieldValueUpdate = z.infer<typeof CustomFieldValueUpdateSchema>

export const CustomFieldValueUpdateDetailsSchema = z
  .strictObject({
    updates: z
      .array(CustomFieldValueUpdateSchema)
      .meta({ description: 'The list of custom field update details.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of updates for a custom field.', writeOnly: true })

export type CustomFieldValueUpdateDetails = z.infer<typeof CustomFieldValueUpdateDetailsSchema>

export const ProjectComponentSchema = z
  .strictObject({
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

export type ProjectInsight = z.infer<typeof ProjectInsightSchema>

export const SimplifiedHierarchyLevelSchema = z.strictObject({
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

export type Hierarchy = z.infer<typeof HierarchySchema>

export const ProjectLandingPageInfoSchema = z.strictObject({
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

export type ProjectLandingPageInfo = z.infer<typeof ProjectLandingPageInfoSchema>

export const ProjectPermissionsSchema = z
  .strictObject({
    canEdit: z
      .boolean()
      .meta({ description: 'Whether the logged user can edit the project.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Permissions which a user has on a project.' })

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

export type ProjectCategory = z.infer<typeof ProjectCategorySchema>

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

export type SimpleLink = z.infer<typeof SimpleLinkSchema>

export const VersionSchema = z
  .strictObject({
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
          'The description of the version. Optional when creating or updating a version.',
      })
      .exactOptional(),
    expand: z
      .string()
      .meta({
        description:
          'Use [expand](em>#expansion) to include additional information about version in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `operations` Returns the list of operations available for this version.\n *  `issuesstatus` Returns the count of issues in this version for each of the status categories *to do*, *in progress*, *done*, and *unmapped*. The *unmapped* property contains a count of issues with a status other than *to do*, *in progress*, and *done*.\n\nOptional for create and update.',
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
      .meta({ description: 'Whether the project is private.', readOnly: true })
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
      .enum(['software', 'service_desk', 'business'])
      .meta({
        description:
          'The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes) of the project.',
        readOnly: true,
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.any().meta({ readOnly: true }))
      .meta({ description: 'Map of project properties', readOnly: true })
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

export type ProjectRole = z.infer<typeof ProjectRoleSchema>

export const UserBeanAvatarUrlsSchema = z.strictObject({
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

export type UserBeanAvatarUrls = z.infer<typeof UserBeanAvatarUrlsSchema>

export const UserBeanSchema = z.strictObject({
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

export type SharePermission = z.infer<typeof SharePermissionSchema>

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

export type DashboardDetails = z.infer<typeof DashboardDetailsSchema>

export const DashboardGadgetPositionSchema = z
  .strictObject({
    'The column position of the gadget.': z.int32(),
    'The row position of the gadget.': z.int32(),
  })
  .meta({ description: 'Details of a gadget position.', writeOnly: true })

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

export type DashboardGadget = z.infer<typeof DashboardGadgetSchema>

export const DashboardGadgetResponseSchema = z
  .strictObject({
    gadgets: z
      .array(DashboardGadgetSchema)
      .meta({ description: 'The list of gadgets.', readOnly: true }),
  })
  .meta({ description: 'The list of gadgets on the dashboard.' })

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

export type DashboardGadgetUpdateRequest = z.infer<typeof DashboardGadgetUpdateRequestSchema>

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

export type DefaultWorkflow = z.infer<typeof DefaultWorkflowSchema>

export const DeleteAndReplaceVersionBeanSchema = z.strictObject({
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

export type DeleteAndReplaceVersionBean = z.infer<typeof DeleteAndReplaceVersionBeanSchema>

export const DeprecatedWorkflowSchema = z
  .strictObject({
    default: z.boolean().exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the workflow.', readOnly: true })
      .exactOptional(),
    lastModifiedDate: z
      .string()
      .meta({ description: 'The datetime the workflow was last modified.', readOnly: true })
      .exactOptional(),
    lastModifiedUser: z
      .string()
      .meta({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        readOnly: true,
      })
      .exactOptional(),
    lastModifiedUserAccountId: z
      .string()
      .meta({
        description: 'The account ID of the user that last modified the workflow.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the workflow.', readOnly: true })
      .exactOptional(),
    scope: ScopeSchema.meta({
      description: 'The scope where this workflow applies',
      readOnly: true,
    }).exactOptional(),
    steps: z
      .int32()
      .meta({ description: 'The number of steps included in the workflow.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details about a workflow.' })

export type DeprecatedWorkflow = z.infer<typeof DeprecatedWorkflowSchema>

export const EntityPropertyDetailsSchema = z.object({
  entityId: z.number().meta({ description: 'The entity property ID.', examples: [123] }),
  key: z.string().meta({ description: 'The entity property key.', examples: ['mykey'] }),
  value: z
    .string()
    .meta({ description: 'The new value of the entity property.', examples: ['newValue'] }),
})

export type EntityPropertyDetails = z.infer<typeof EntityPropertyDetailsSchema>

export const ErrorMessageSchema = z
  .strictObject({ message: z.string().meta({ description: 'The error message.' }) })
  .meta({ examples: [{ message: 'The request is not from a Connect app.' }] })

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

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

export type JsonTypeBean = z.infer<typeof JsonTypeBeanSchema>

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

export type EventNotification = z.infer<typeof EventNotificationSchema>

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
  })
  .meta({ description: 'Details of a field.' })

export type Field = z.infer<typeof FieldSchema>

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

export type FieldConfigurationItem = z.infer<typeof FieldConfigurationItemSchema>

export const FieldConfigurationItemsDetailsSchema = z
  .strictObject({
    fieldConfigurationItems: z
      .array(FieldConfigurationItemSchema)
      .meta({ description: 'Details of fields in a field configuration.', writeOnly: true }),
  })
  .meta({ description: 'Details of field configuration items.' })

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

export type FieldConfigurationSchemeProjects = z.infer<
  typeof FieldConfigurationSchemeProjectsSchema
>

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

export type FieldMetadata = z.infer<typeof FieldMetadataSchema>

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

export type FieldReferenceData = z.infer<typeof FieldReferenceDataSchema>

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

export type FieldUpdateOperation = z.infer<typeof FieldUpdateOperationSchema>

export const PrioritySchema = z
  .looseObject({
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
    statusColor: z
      .string()
      .meta({ description: 'The color used to indicate the issue priority.' })
      .exactOptional(),
  })
  .meta({ description: 'An issue priority.' })

export type Priority = z.infer<typeof PrioritySchema>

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

export type StatusDetails = z.infer<typeof StatusDetailsSchema>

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

export type Fields = z.infer<typeof FieldsSchema>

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

export type FilterSubscriptionsList = z.infer<typeof FilterSubscriptionsListSchema>

export const FilterSchema = z
  .strictObject({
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

export type Filter = z.infer<typeof FilterSchema>

export const FilterDetailsSchema = z
  .strictObject({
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

export type FilterDetails = z.infer<typeof FilterDetailsSchema>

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

export type GroupLabel = z.infer<typeof GroupLabelSchema>

export const FoundGroupSchema = z
  .strictObject({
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
    name: z
      .string()
      .meta({
        description:
          'The name of the group. The name of a group is mutable, to reliably identify a group use ``groupId`.`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A group found in a search.' })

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

export type FoundUsers = z.infer<typeof FoundUsersSchema>

export const FoundUsersAndGroupsSchema = z
  .strictObject({
    groups: FoundGroupsSchema.exactOptional(),
    users: FoundUsersSchema.exactOptional(),
  })
  .meta({ description: 'List of users and groups found in a search.' })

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
    types: z
      .array(z.string())
      .meta({ description: 'The data types returned by the function.' })
      .exactOptional(),
    value: z.string().meta({ description: 'The function identifier.' }).exactOptional(),
  })
  .meta({ description: 'Details of functions that can be used in advanced searches.' })

export type FunctionReferenceData = z.infer<typeof FunctionReferenceDataSchema>

export const GlobalScopeBeanSchema = z.strictObject({
  attributes: z
    .array(z.enum(['notSelectable', 'defaultValue']))
    .refine((val) => new Set(val).size === val.length)
    .meta({
      description:
        "Defines the behavior of the option in the global context.If notSelectable is set, the option cannot be set as the field's value. This is useful for archiving an option that has previously been selected but shouldn't be used anymore.If defaultValue is set, the option is selected by default.",
    })
    .exactOptional(),
})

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

export type PagedListUserDetailsApplicationUser = z.infer<
  typeof PagedListUserDetailsApplicationUserSchema
>

export const GroupSchema = z.strictObject({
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

export type IconBean = z.infer<typeof IconBeanSchema>

export const IdBeanSchema = z.strictObject({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The ID of the permission scheme to associate with the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to get a list of permission scheme IDs.',
    }),
})

export type IdBean = z.infer<typeof IdBeanSchema>

export const IdOrKeyBeanSchema = z.strictObject({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the referenced item.' })
    .exactOptional(),
  key: z.string().meta({ description: 'The key of the referenced item.' }).exactOptional(),
})

export type IdOrKeyBean = z.infer<typeof IdOrKeyBeanSchema>

export const IncludedFieldsSchema = z.strictObject({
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

export type IncludedFields = z.infer<typeof IncludedFieldsSchema>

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

export type PageOfChangelogs = z.infer<typeof PageOfChangelogsSchema>

export const IssueUpdateMetadataSchema = z
  .object({
    fields: z.record(z.string(), FieldMetadataSchema).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'A list of editable field details.' })

export type IssueUpdateMetadata = z.infer<typeof IssueUpdateMetadataSchema>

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

export type Operations = z.infer<typeof OperationsSchema>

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

export type IssueBean = z.infer<typeof IssueBeanSchema>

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

export type IssueChangelogIds = z.infer<typeof IssueChangelogIdsSchema>

export const IssueCommentListRequestBeanSchema = z.strictObject({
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

export type IssueEvent = z.infer<typeof IssueEventSchema>

export const ProjectScopeBeanSchema = z.strictObject({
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

export type ProjectScopeBean = z.infer<typeof ProjectScopeBeanSchema>

export const IssueFieldOptionScopeBeanSchema = z.strictObject({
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

export type IssueFieldOption = z.infer<typeof IssueFieldOptionSchema>

export const IssueFieldOptionCreateBeanSchema = z.looseObject({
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

export type IssueFilterForBulkPropertyDelete = z.infer<
  typeof IssueFilterForBulkPropertyDeleteSchema
>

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

export type IssueLink = z.infer<typeof IssueLinkSchema>

export const IssueLinkTypesSchema = z
  .strictObject({
    issueLinkTypes: z
      .array(IssueLinkTypeSchema)
      .meta({ description: 'The issue link type bean.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A list of issue link type beans.' })

export type IssueLinkTypes = z.infer<typeof IssueLinkTypesSchema>

export const IssueListSchema = z
  .strictObject({ issueIds: z.array(z.string()).meta({ description: 'The list of issue IDs.' }) })
  .meta({ description: 'A list of issue IDs.' })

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

export type IssueMatchesForJQL = z.infer<typeof IssueMatchesForJQLSchema>

export const IssueMatchesSchema = z
  .strictObject({ matches: z.array(IssueMatchesForJQLSchema) })
  .meta({
    description:
      'A list of matched issues or errors for each JQL query, in the order the JQL queries were passed.',
  })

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

export type IssueSecurityLevelMember = z.infer<typeof IssueSecurityLevelMemberSchema>

export const IssueTypeCreateBeanSchema = z.strictObject({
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

export type IssueTypeCreateBean = z.infer<typeof IssueTypeCreateBeanSchema>

export const IssueTypeIdsSchema = z
  .strictObject({
    issueTypeIds: z
      .array(z.string().meta({ writeOnly: true }))
      .meta({ description: 'The list of issue type IDs.', writeOnly: true }),
  })
  .meta({ description: 'The list of issue type IDs.' })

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

export type IssueTypeSchemeDetails = z.infer<typeof IssueTypeSchemeDetailsSchema>

export const IssueTypeSchemeIDSchema = z
  .strictObject({
    issueTypeSchemeId: z
      .string()
      .meta({ description: 'The ID of the issue type scheme.', readOnly: true }),
  })
  .meta({ description: 'The ID of an issue type scheme.' })

export type IssueTypeSchemeID = z.infer<typeof IssueTypeSchemeIDSchema>

export const IssueTypeSchemeMappingSchema = z
  .strictObject({
    issueTypeId: z.string().meta({ description: 'The ID of the issue type.' }),
    issueTypeSchemeId: z.string().meta({ description: 'The ID of the issue type scheme.' }),
  })
  .meta({ description: 'Issue type scheme item.' })

export type IssueTypeSchemeMapping = z.infer<typeof IssueTypeSchemeMappingSchema>

export const IssueTypeSchemeProjectAssociationSchema = z
  .strictObject({
    issueTypeSchemeId: z
      .string()
      .meta({ description: 'The ID of the issue type scheme.', writeOnly: true }),
    projectId: z.string().meta({ description: 'The ID of the project.', writeOnly: true }),
  })
  .meta({ description: 'Details of the association between an issue type scheme and project.' })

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

export type IssueTypeScreenSchemeDetails = z.infer<typeof IssueTypeScreenSchemeDetailsSchema>

export const IssueTypeScreenSchemeIdSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The ID of the issue type screen scheme.', readOnly: true }),
  })
  .meta({ description: 'The ID of an issue type screen scheme.' })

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

export type IssueTypeToContextMapping = z.infer<typeof IssueTypeToContextMappingSchema>

export const IssueTypeUpdateBeanSchema = z.strictObject({
  avatarId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of an issue type avatar.' })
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

export type IssueUpdateDetails = z.infer<typeof IssueUpdateDetailsSchema>

export const IssuesAndJQLQueriesSchema = z
  .strictObject({
    issueIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'A list of issue IDs.' }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'A list of issue IDs.' }),
    jqls: z
      .array(z.string().meta({ description: 'A list of JQL queries.' }))
      .meta({ description: 'A list of JQL queries.' }),
  })
  .meta({ description: 'List of issues and JQL queries.' })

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

export type IssuesJqlMetaDataBean = z.infer<typeof IssuesJqlMetaDataBeanSchema>

export const IssuesMetaBeanSchema = z
  .strictObject({ jql: IssuesJqlMetaDataBeanSchema.exactOptional() })
  .meta({ description: 'Meta data describing the `issues` context variable.' })

export type IssuesMetaBean = z.infer<typeof IssuesMetaBeanSchema>

export const IssuesUpdateBeanSchema = z.looseObject({
  issueUpdates: z.array(IssueUpdateDetailsSchema).exactOptional(),
})

export type IssuesUpdateBean = z.infer<typeof IssuesUpdateBeanSchema>

export const JQLPersonalDataMigrationRequestSchema = z
  .strictObject({
    queryStrings: z
      .array(z.string())
      .meta({ description: 'A list of queries with user identifiers. Maximum of 100 queries.' })
      .exactOptional(),
  })
  .meta({ description: 'The JQL queries to be converted.' })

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

export type JQLReferenceData = z.infer<typeof JQLReferenceDataSchema>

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

export type JiraExpressionAnalysis = z.infer<typeof JiraExpressionAnalysisSchema>

export const JiraExpressionEvalContextBeanSchema = z.strictObject({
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

export type JiraExpressionEvalContextBean = z.infer<typeof JiraExpressionEvalContextBeanSchema>

export const JiraExpressionEvalRequestBeanSchema = z.strictObject({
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

export type JiraExpressionEvalRequestBean = z.infer<typeof JiraExpressionEvalRequestBeanSchema>

export const JiraExpressionsComplexityValueBeanSchema = z.strictObject({
  limit: z
    .int32()
    .meta({
      description:
        'The maximum allowed complexity. The evaluation will fail if this value is exceeded.',
    }),
  value: z.int32().meta({ description: 'The complexity value of the current expression.' }),
})

export type JiraExpressionsComplexityValueBean = z.infer<
  typeof JiraExpressionsComplexityValueBeanSchema
>

export const JiraExpressionsComplexityBeanSchema = z.strictObject({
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

export type JiraExpressionsComplexityBean = z.infer<typeof JiraExpressionsComplexityBeanSchema>

export const JiraExpressionEvaluationMetaDataBeanSchema = z.strictObject({
  complexity: JiraExpressionsComplexityBeanSchema.meta({
    description:
      'Contains information about the expression complexity. For example, the number of steps it took to evaluate the expression.',
  }).exactOptional(),
  issues: IssuesMetaBeanSchema.meta({
    description:
      'Contains information about the `issues` variable in the context. For example, is the issues were loaded with JQL, information about the page will be included here.',
  }).exactOptional(),
})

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

export type JiraExpressionResult = z.infer<typeof JiraExpressionResultSchema>

export const JiraExpressionsAnalysisSchema = z
  .strictObject({
    results: z
      .array(JiraExpressionAnalysisSchema)
      .meta({ description: 'The results of Jira expressions analysis.' }),
  })
  .meta({ description: 'Details about the analysed Jira expression.' })

export type JiraExpressionsAnalysis = z.infer<typeof JiraExpressionsAnalysisSchema>

export const ProjectIdSchema = z
  .strictObject({ id: z.string().meta({ description: 'The ID of the project.' }) })
  .meta({ description: 'Project ID details.' })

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

export type StatusScope = z.infer<typeof StatusScopeSchema>

export const ProjectIssueTypesSchema = z
  .strictObject({
    issueTypes: z
      .array(z.string().meta({ description: 'IDs of the issue types' }))
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'IDs of the issue types' })
      .exactOptional(),
    project: ProjectIdSchema.exactOptional(),
  })
  .meta({
    description:
      'Projects and issue types where the status is used. Only available if the `usages` expand is requested.',
  })

export type ProjectIssueTypes = z.infer<typeof ProjectIssueTypesSchema>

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
    usages: z
      .array(ProjectIssueTypesSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'Projects and issue types where the status is used. Only available if the `usages` expand is requested.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of a status.' })

export type JiraStatus = z.infer<typeof JiraStatusSchema>

export const JqlFunctionPrecomputationBeanSchema = z
  .strictObject({
    arguments: z
      .array(z.string().meta({ readOnly: true }))
      .meta({ readOnly: true })
      .exactOptional(),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    field: z.string().meta({ readOnly: true }).exactOptional(),
    functionKey: z.string().meta({ readOnly: true }).exactOptional(),
    functionName: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.string().meta({ readOnly: true }).exactOptional(),
    operator: z.string().meta({ readOnly: true }).exactOptional(),
    updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    used: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    value: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'Jql function precomputation.' })

export type JqlFunctionPrecomputationBean = z.infer<typeof JqlFunctionPrecomputationBeanSchema>

export const JqlFunctionPrecomputationUpdateBeanSchema = z
  .strictObject({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ writeOnly: true }),
    value: z.string().meta({ writeOnly: true }),
  })
  .meta({ description: 'Precomputation id and its new value.', writeOnly: true })

export type JqlFunctionPrecomputationUpdateBean = z.infer<
  typeof JqlFunctionPrecomputationUpdateBeanSchema
>

export const JqlFunctionPrecomputationUpdateRequestBeanSchema = z
  .strictObject({ values: z.array(JqlFunctionPrecomputationUpdateBeanSchema).exactOptional() })
  .meta({
    description: 'List of pairs (id and value) for precomputation updates.',
    writeOnly: true,
  })

export type JqlFunctionPrecomputationUpdateRequestBean = z.infer<
  typeof JqlFunctionPrecomputationUpdateRequestBeanSchema
>

export const JqlQueriesToParseSchema = z
  .strictObject({
    queries: z.array(z.string().min(1)).meta({ description: 'A list of queries to parse.' }),
  })
  .meta({ description: 'A list of JQL queries to parse.', writeOnly: true })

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

export type JqlQueryOrderByClauseElement = z.infer<typeof JqlQueryOrderByClauseElementSchema>

export const JqlQueryOrderByClauseSchema = z
  .strictObject({
    fields: z
      .array(JqlQueryOrderByClauseElementSchema)
      .meta({ description: 'The list of order-by clause fields and their ordering directives.' }),
  })
  .meta({ description: 'Details of the order-by JQL clause.' })

export type JqlQueryOrderByClause = z.infer<typeof JqlQueryOrderByClauseSchema>

export const JqlQuerySchema = z
  .strictObject({
    orderBy: JqlQueryOrderByClauseSchema.exactOptional(),
    where: JqlQueryClauseSchema.exactOptional(),
  })
  .meta({ description: 'A parsed JQL query.' })

export type JqlQuery = z.infer<typeof JqlQuerySchema>

export const LicensedApplicationSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The ID of the application.', readOnly: true }),
    plan: z
      .enum(['UNLICENSED', 'FREE', 'PAID'])
      .meta({ description: 'The licensing plan.', readOnly: true }),
  })
  .meta({ description: 'Details about a licensed Jira application.' })

export type LicensedApplication = z.infer<typeof LicensedApplicationSchema>

export const LicenseSchema = z
  .strictObject({
    applications: z
      .array(LicensedApplicationSchema)
      .meta({ description: 'The applications under this license.', readOnly: true }),
  })
  .meta({ description: 'Details about a license for the Jira instance.' })

export type License = z.infer<typeof LicenseSchema>

export const LicenseMetricSchema = z
  .strictObject({
    key: z.string().meta({ description: 'The key of the license metric.' }).exactOptional(),
    value: z.string().meta({ description: 'The value for the license metric.' }).exactOptional(),
  })
  .meta({ description: 'A license metric' })

export type LicenseMetric = z.infer<typeof LicenseMetricSchema>

export const LinkIssueRequestJsonBeanSchema = z.strictObject({
  comment: CommentSchema.exactOptional(),
  inwardIssue: LinkedIssueSchema,
  outwardIssue: LinkedIssueSchema,
  type: IssueLinkTypeSchema,
})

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

export type Locale = z.infer<typeof LocaleSchema>

export const MoveFieldBeanSchema = z.strictObject({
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

export type MultiIssueEntityProperties = z.infer<typeof MultiIssueEntityPropertiesSchema>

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

export type MultipleCustomFieldValuesUpdate = z.infer<typeof MultipleCustomFieldValuesUpdateSchema>

export const MultipleCustomFieldValuesUpdateDetailsSchema = z
  .strictObject({ updates: z.array(MultipleCustomFieldValuesUpdateSchema).exactOptional() })
  .meta({ description: 'List of updates for a custom fields.', writeOnly: true })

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
    self: z.string().meta({ description: 'The URL of the user.', readOnly: true }).exactOptional(),
  })
  .meta({ description: 'The user details.' })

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

export type NotificationEvent = z.infer<typeof NotificationEventSchema>

export const NotificationSchemeEventSchema = z
  .strictObject({
    event: NotificationEventSchema.exactOptional(),
    notifications: z.array(EventNotificationSchema).exactOptional(),
  })
  .meta({ description: 'Details about a notification scheme event.' })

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

export type NotificationScheme = z.infer<typeof NotificationSchemeSchema>

export const NotificationSchemeAndProjectMappingJsonBeanSchema = z.strictObject({
  notificationSchemeId: z.string().exactOptional(),
  projectId: z.string().exactOptional(),
})

export type NotificationSchemeAndProjectMappingJsonBean = z.infer<
  typeof NotificationSchemeAndProjectMappingJsonBeanSchema
>

export const NotificationSchemeIdSchema = z
  .looseObject({
    id: z.string().meta({ description: 'The ID of a notification scheme.', readOnly: true }),
  })
  .meta({ description: 'The ID of a notification scheme.' })

export type NotificationSchemeId = z.infer<typeof NotificationSchemeIdSchema>

export const OperationMessageSchema = z
  .strictObject({
    message: z
      .string()
      .meta({ description: 'The human-readable message that describes the result.' }),
    statusCode: z.int().meta({ description: 'The status code of the response.' }),
  })
  .meta({ examples: [{ message: 'An example message.', statusCode: 200 }] })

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

export type OrderOfIssueTypes = z.infer<typeof OrderOfIssueTypesSchema>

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

export type PageBeanContext = z.infer<typeof PageBeanContextSchema>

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

export type PageBeanFieldConfigurationSchemeProjects = z.infer<
  typeof PageBeanFieldConfigurationSchemeProjectsSchema
>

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

export type PageBeanIssueSecurityLevelMember = z.infer<
  typeof PageBeanIssueSecurityLevelMemberSchema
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

export type PageBeanIssueTypeToContextMapping = z.infer<
  typeof PageBeanIssueTypeToContextMappingSchema
>

export const PageBeanJqlFunctionPrecomputationBeanSchema = z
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

export type PageBeanJqlFunctionPrecomputationBean = z.infer<
  typeof PageBeanJqlFunctionPrecomputationBeanSchema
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

export type PageBeanPriority = z.infer<typeof PageBeanPrioritySchema>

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

export type PageBeanProject = z.infer<typeof PageBeanProjectSchema>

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

export type PageBeanProjectDetails = z.infer<typeof PageBeanProjectDetailsSchema>

export const ResolutionJsonBeanSchema = z.strictObject({
  default: z.boolean().exactOptional(),
  description: z.string().exactOptional(),
  iconUrl: z.string().exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  self: z.string().exactOptional(),
})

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
      })
      .exactOptional(),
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
  .refine((val) => ['defaultScreen'].every((key) => key in val))
  .meta({
    description: 'The IDs of the screens for the screen types of the screen scheme.',
    writeOnly: true,
  })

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

export type PageBeanScreenWithTab = z.infer<typeof PageBeanScreenWithTabSchema>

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
  })
  .meta({ description: 'A webhook.' })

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

export type PageBeanWebhook = z.infer<typeof PageBeanWebhookSchema>

export const PublishedWorkflowIdSchema = z
  .strictObject({
    entityId: z.string().meta({ description: 'The entity ID of the workflow.' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the workflow.' }),
  })
  .meta({ description: 'Properties that identify a published workflow.' })

export type PublishedWorkflowId = z.infer<typeof PublishedWorkflowIdSchema>

export const WorkflowOperationsSchema = z
  .strictObject({
    canDelete: z.boolean().meta({ description: 'Whether the workflow can be deleted.' }),
    canEdit: z.boolean().meta({ description: 'Whether the workflow can be updated.' }),
  })
  .meta({ description: 'Operations allowed on a workflow' })

export type WorkflowOperations = z.infer<typeof WorkflowOperationsSchema>

export const WorkflowSchemeIdNameSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The ID of the workflow scheme.' }),
    name: z.string().meta({ description: 'The name of the workflow scheme.' }),
  })
  .meta({ description: 'The ID and the name of the workflow scheme.' })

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

export type WorkflowRules = z.infer<typeof WorkflowRulesSchema>

export const TransitionScreenDetailsSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The ID of the screen.' }),
    name: z.string().meta({ description: 'The name of the screen.' }).exactOptional(),
  })
  .meta({ description: 'The details of a transition screen.' })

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

export type PageBeanWorkflowScheme = z.infer<typeof PageBeanWorkflowSchemeSchema>

export const WorkflowIdSchema = z
  .strictObject({
    draft: z.boolean().meta({ description: 'Whether the workflow is in the draft state.' }),
    name: z.string().meta({ description: 'The name of the workflow.' }),
  })
  .meta({ description: 'Properties that identify a workflow.' })

export type WorkflowId = z.infer<typeof WorkflowIdSchema>

export const WorkflowTransitionRulesSchema = z
  .strictObject({
    conditions: z
      .array(ConnectWorkflowTransitionRuleSchema)
      .meta({ description: 'The list of conditions within the workflow.' })
      .exactOptional(),
    postFunctions: z
      .array(ConnectWorkflowTransitionRuleSchema)
      .meta({ description: 'The list of post functions within the workflow.' })
      .exactOptional(),
    validators: z
      .array(ConnectWorkflowTransitionRuleSchema)
      .meta({ description: 'The list of validators within the workflow.' })
      .exactOptional(),
    workflowId: WorkflowIdSchema,
  })
  .meta({ description: 'A workflow with transition rules.' })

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

export type PageOfComments = z.infer<typeof PageOfCommentsSchema>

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

export type PageOfDashboards = z.infer<typeof PageOfDashboardsSchema>

export const PageOfStatusesSchema = z.strictObject({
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

export type PageOfStatuses = z.infer<typeof PageOfStatusesSchema>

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

export type Worklog = z.infer<typeof WorklogSchema>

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

export type PageOfWorklogs = z.infer<typeof PageOfWorklogsSchema>

export const PaginatedResponseCommentSchema = z.strictObject({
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

export type PaginatedResponseComment = z.infer<typeof PaginatedResponseCommentSchema>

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
  })
  .meta({ description: 'Details of a parsed JQL query.' })

export type ParsedJqlQuery = z.infer<typeof ParsedJqlQuerySchema>

export const ParsedJqlQueriesSchema = z
  .strictObject({
    queries: z.array(ParsedJqlQuerySchema).meta({ description: 'A list of parsed JQL queries.' }),
  })
  .meta({ description: 'A list of parsed JQL queries.' })

export type ParsedJqlQueries = z.infer<typeof ParsedJqlQueriesSchema>

export const PermissionGrantSchema = z
  .strictObject({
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

export type PermissionScheme = z.infer<typeof PermissionSchemeSchema>

export const PermissionSchemesSchema = z
  .strictObject({
    permissionSchemes: z
      .array(PermissionSchemeSchema)
      .meta({ description: 'Permission schemes list.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'List of all permission schemes.' })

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

export type UserPermission = z.infer<typeof UserPermissionSchema>

export const PermissionsSchema = z
  .strictObject({
    permissions: z
      .record(z.string(), UserPermissionSchema)
      .meta({ description: 'List of permissions.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details about permissions.' })

export type Permissions = z.infer<typeof PermissionsSchema>

export const PermissionsKeysBeanSchema = z.strictObject({
  permissions: z.array(z.string()).meta({ description: 'A list of permission keys.' }),
})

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

export type ProjectIdentifierBean = z.infer<typeof ProjectIdentifierBeanSchema>

export const PermittedProjectsSchema = z
  .strictObject({
    projects: z
      .array(ProjectIdentifierBeanSchema)
      .meta({ description: 'A list of projects.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A list of projects in which a user is granted permissions.' })

export type PermittedProjects = z.infer<typeof PermittedProjectsSchema>

export const PriorityIdSchema = z
  .looseObject({
    id: z.string().meta({ description: 'The ID of the issue priority.', readOnly: true }),
  })
  .meta({ description: 'The ID of an issue priority.' })

export type PriorityId = z.infer<typeof PriorityIdSchema>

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

export type ProjectAvatars = z.infer<typeof ProjectAvatarsSchema>

export const ProjectEmailAddressSchema = z
  .strictObject({
    emailAddress: z.string().meta({ description: 'The email address.' }).exactOptional(),
    emailAddressStatus: z
      .array(z.string())
      .meta({ description: 'When using a custom domain, the status of the email address.' })
      .exactOptional(),
  })
  .meta({ description: "A project's sender email address." })

export type ProjectEmailAddress = z.infer<typeof ProjectEmailAddressSchema>

export const ProjectFeatureStateSchema = z
  .strictObject({
    state: z
      .enum(['ENABLED', 'DISABLED', 'COMING_SOON'])
      .meta({ description: 'The feature state.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of the feature state.' })

export type ProjectFeatureState = z.infer<typeof ProjectFeatureStateSchema>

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

export type ProjectIdentifiers = z.infer<typeof ProjectIdentifiersSchema>

export const ProjectIdsSchema = z
  .strictObject({
    projectIds: z
      .array(z.string().meta({ writeOnly: true }))
      .meta({ description: 'The IDs of projects.', writeOnly: true }),
  })
  .meta({ description: 'A list of project IDs.' })

export type ProjectIds = z.infer<typeof ProjectIdsSchema>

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

export type SecurityLevel = z.infer<typeof SecurityLevelSchema>

export const ProjectIssueSecurityLevelsSchema = z
  .strictObject({
    levels: z
      .array(SecurityLevelSchema)
      .meta({ description: 'Issue level security items list.', readOnly: true }),
  })
  .meta({ description: 'List of issue level security items in a project.' })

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

export type ProjectIssueTypeHierarchy = z.infer<typeof ProjectIssueTypeHierarchySchema>

export const ProjectIssueTypeMappingSchema = z
  .strictObject({
    issueTypeId: z.string().meta({ description: 'The ID of the issue type.', writeOnly: true }),
    projectId: z.string().meta({ description: 'The ID of the project.', writeOnly: true }),
  })
  .meta({ description: 'The project and issue type mapping.', writeOnly: true })

export type ProjectIssueTypeMapping = z.infer<typeof ProjectIssueTypeMappingSchema>

export const ProjectIssueTypeMappingsSchema = z
  .strictObject({
    mappings: z
      .array(ProjectIssueTypeMappingSchema)
      .meta({ description: 'The project and issue type mappings.', writeOnly: true }),
  })
  .meta({ description: 'The project and issue type mappings.' })

export type ProjectIssueTypeMappings = z.infer<typeof ProjectIssueTypeMappingsSchema>

export const ProjectRoleActorsUpdateBeanSchema = z.strictObject({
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

export type ProjectRoleActorsUpdateBean = z.infer<typeof ProjectRoleActorsUpdateBeanSchema>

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
  })
  .meta({ description: 'Details about a project role.' })

export type ProjectRoleDetails = z.infer<typeof ProjectRoleDetailsSchema>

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

export type ProjectType = z.infer<typeof ProjectTypeSchema>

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

export type PropertyKey = z.infer<typeof PropertyKeySchema>

export const PropertyKeysSchema = z
  .strictObject({
    keys: z
      .array(PropertyKeySchema)
      .meta({ description: 'Property key details.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'List of property keys.' })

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

export type PublishDraftWorkflowScheme = z.infer<typeof PublishDraftWorkflowSchemeSchema>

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

export type RemoteIssueLinkRequest = z.infer<typeof RemoteIssueLinkRequestSchema>

export const SimpleErrorCollectionSchema = z.strictObject({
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

export type SimpleErrorCollection = z.infer<typeof SimpleErrorCollectionSchema>

export const RemoveOptionFromIssuesResultSchema = z.strictObject({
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

export type ReorderIssueResolutionsRequest = z.infer<typeof ReorderIssueResolutionsRequestSchema>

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

export type Resolution = z.infer<typeof ResolutionSchema>

export const ResolutionIdSchema = z
  .looseObject({
    id: z.string().meta({ description: 'The ID of the issue resolution.', readOnly: true }),
  })
  .meta({ description: 'The ID of an issue resolution.' })

export type ResolutionId = z.infer<typeof ResolutionIdSchema>

export const RichTextSchema = z.object({
  empty: z.boolean().exactOptional(),
  emptyAdf: z.boolean().exactOptional(),
  finalised: z.boolean().exactOptional(),
  valueSet: z.boolean().exactOptional(),
})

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

export type SanitizedJqlQuery = z.infer<typeof SanitizedJqlQuerySchema>

export const SanitizedJqlQueriesSchema = z
  .strictObject({
    queries: z
      .array(SanitizedJqlQuerySchema)
      .meta({ description: 'The list of sanitized JQL queries.' })
      .exactOptional(),
  })
  .meta({ description: 'The sanitized JQL queries for the given account IDs.' })

export type SanitizedJqlQueries = z.infer<typeof SanitizedJqlQueriesSchema>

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

export type ScreenableField = z.infer<typeof ScreenableFieldSchema>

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

export type SearchAutoCompleteFilter = z.infer<typeof SearchAutoCompleteFilterSchema>

export const SearchRequestBeanSchema = z.strictObject({
  expand: z
    .array(z.string())
    .meta({
      description:
        "Use [expand](em>#expansion) to include additional information about issues in the response. Note that, unlike the majority of instances where `expand` is specified, `expand` is defined as a list of values. The expand options are:\n\n *  `renderedFields` Returns field values rendered in HTML format.\n *  `names` Returns the display name of each field.\n *  `schema` Returns the schema describing a field type.\n *  `transitions` Returns all possible transitions for the issue.\n *  `operations` Returns all possible operations for the issue.\n *  `editmeta` Returns information about how each field can be edited.\n *  `changelog` Returns a list of recent updates to an issue, sorted by date, starting from the most recent.\n *  `versionedRepresentations` Instead of `fields`, returns `versionedRepresentations` a JSON array containing each version of a field's value, with the highest numbered item representing the most recent version.",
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

export type SecurityScheme = z.infer<typeof SecuritySchemeSchema>

export const SecuritySchemesSchema = z
  .strictObject({
    issueSecuritySchemes: z
      .array(SecuritySchemeSchema)
      .meta({ description: 'List of security schemes.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'List of security schemes.' })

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
    serverTitle: z.string().meta({ description: 'The name of the Jira instance.' }).exactOptional(),
    version: z.string().meta({ description: 'The version of Jira.' }).exactOptional(),
    versionNumbers: z
      .array(z.int32())
      .meta({ description: 'The major, minor, and revision version numbers of the Jira version.' })
      .exactOptional(),
  })
  .meta({ description: 'Details about the Jira instance.' })

export type ServerInformation = z.infer<typeof ServerInformationSchema>

export const ServiceManagementNavigationInfoSchema = z.object({
  queueCategory: z.string().exactOptional(),
  queueId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  queueName: z.string().exactOptional(),
})

export type ServiceManagementNavigationInfo = z.infer<typeof ServiceManagementNavigationInfoSchema>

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

export type SetDefaultResolutionRequest = z.infer<typeof SetDefaultResolutionRequestSchema>

export const SharePermissionInputBeanSchema = z.strictObject({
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

export type SharePermissionInputBean = z.infer<typeof SharePermissionInputBeanSchema>

export const SimpleApplicationPropertyBeanSchema = z.strictObject({
  id: z.string().meta({ description: 'The ID of the application property.' }).exactOptional(),
  value: z.string().meta({ description: 'The new value.' }).exactOptional(),
})

export type SimpleApplicationPropertyBean = z.infer<typeof SimpleApplicationPropertyBeanSchema>

export const SoftwareNavigationInfoSchema = z.object({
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

export type SoftwareNavigationInfo = z.infer<typeof SoftwareNavigationInfoSchema>

export const StatusCreateSchema = z
  .strictObject({
    description: z.string().meta({ description: 'The description of the status.' }).exactOptional(),
    name: z.string().max(255).meta({ description: 'The name of the status.' }),
    statusCategory: z
      .enum(['TODO', 'IN_PROGRESS', 'DONE'])
      .meta({ description: 'The category of the status.' }),
  })
  .meta({ description: 'Details of the status being created.' })

export type StatusCreate = z.infer<typeof StatusCreateSchema>

export const StatusCreateRequestSchema = z
  .strictObject({
    scope: StatusScopeSchema,
    statuses: z
      .array(StatusCreateSchema)
      .meta({ description: 'Details of the statuses being created.' }),
  })
  .meta({ description: 'Details of the statuses being created and their scope.' })

export type StatusCreateRequest = z.infer<typeof StatusCreateRequestSchema>

export const StatusUpdateSchema = z
  .strictObject({
    description: z.string().meta({ description: 'The description of the status.' }).exactOptional(),
    id: z.string().meta({ description: 'The ID of the status.' }),
    name: z.string().meta({ description: 'The name of the status.' }),
    statusCategory: z
      .enum(['TODO', 'IN_PROGRESS', 'DONE'])
      .meta({ description: 'The category of the status.' }),
  })
  .meta({ description: 'Details of the status being updated.' })

export type StatusUpdate = z.infer<typeof StatusUpdateSchema>

export const StatusUpdateRequestSchema = z
  .strictObject({
    statuses: z
      .array(StatusUpdateSchema)
      .meta({ description: 'The list of statuses that will be updated.' })
      .exactOptional(),
  })
  .meta({ description: 'The list of statuses that will be updated.' })

export type StatusUpdateRequest = z.infer<typeof StatusUpdateRequestSchema>

export const StringListSchema = z.strictObject({})

export type StringList = z.infer<typeof StringListSchema>

export const SystemAvatarsSchema = z
  .strictObject({
    system: z
      .array(AvatarSchema)
      .meta({ description: 'A list of avatar details.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'List of system avatars.' })

export type SystemAvatars = z.infer<typeof SystemAvatarsSchema>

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

export type TimeTrackingProvider = z.infer<typeof TimeTrackingProviderSchema>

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

export type Transitions = z.infer<typeof TransitionsSchema>

export const UiModificationIdentifiersSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The ID of the UI modification.', readOnly: true }),
    self: z.string().meta({ description: 'The URL of the UI modification.', readOnly: true }),
  })
  .meta({ description: 'Identifiers for a UI modification.' })

export type UiModificationIdentifiers = z.infer<typeof UiModificationIdentifiersSchema>

export const UnrestrictedUserEmailSchema = z.looseObject({
  accountId: z.string().meta({ description: 'The accountId of the user' }).exactOptional(),
  email: z.string().meta({ description: 'The email of the user' }).exactOptional(),
})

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

export type UpdateCustomFieldDetails = z.infer<typeof UpdateCustomFieldDetailsSchema>

export const UpdateDefaultScreenSchemeSchema = z
  .strictObject({
    screenSchemeId: z
      .string()
      .meta({ description: 'The ID of the screen scheme.', writeOnly: true }),
  })
  .meta({ description: 'The ID of a screen scheme.' })

export type UpdateDefaultScreenScheme = z.infer<typeof UpdateDefaultScreenSchemeSchema>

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

export type UpdateFieldConfigurationSchemeDetails = z.infer<
  typeof UpdateFieldConfigurationSchemeDetailsSchema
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

export type UpdateNotificationSchemeDetails = z.infer<typeof UpdateNotificationSchemeDetailsSchema>

export const UpdatePriorityDetailsSchema = z
  .looseObject({
    description: z
      .string()
      .max(255)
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
      ])
      .meta({
        description:
          'The URL of an icon for the priority. Accepted protocols are HTTP and HTTPS. Built in icons can also be used.',
        writeOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .max(60)
      .meta({ description: 'The name of the priority. Must be unique.', writeOnly: true })
      .exactOptional(),
    statusColor: z
      .string()
      .meta({
        description: 'The status color of the priority in 3-digit or 6-digit hexadecimal format.',
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of an issue priority.' })

export type UpdatePriorityDetails = z.infer<typeof UpdatePriorityDetailsSchema>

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
    url: z
      .string()
      .meta({
        description: 'A link to information about this project, such as project documentation',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details about the project.' })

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

export type UpdateUiModificationDetails = z.infer<typeof UpdateUiModificationDetailsSchema>

export const UpdateUserToGroupBeanSchema = z.looseObject({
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

export type UpdateUserToGroupBean = z.infer<typeof UpdateUserToGroupBeanSchema>

export const UserMigrationBeanSchema = z.strictObject({
  accountId: z.string().exactOptional(),
  key: z.string().exactOptional(),
  username: z.string().exactOptional(),
})

export type UserMigrationBean = z.infer<typeof UserMigrationBeanSchema>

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

export type VersionIssueCounts = z.infer<typeof VersionIssueCountsSchema>

export const VersionMoveBeanSchema = z.strictObject({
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

export type VersionMoveBean = z.infer<typeof VersionMoveBeanSchema>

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

export type WebhooksExpirationDate = z.infer<typeof WebhooksExpirationDateSchema>

export const WorkManagementNavigationInfoSchema = z.object({
  boardName: z.string().exactOptional(),
})

export type WorkManagementNavigationInfo = z.infer<typeof WorkManagementNavigationInfoSchema>

export const WorkflowIDsSchema = z
  .strictObject({
    entityId: z.string().meta({ description: 'The entity ID of the workflow.' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the workflow.' }),
  })
  .meta({ description: 'The classic workflow identifiers.' })

export type WorkflowIDs = z.infer<typeof WorkflowIDsSchema>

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

export type WorkflowRulesSearchDetails = z.infer<typeof WorkflowRulesSearchDetailsSchema>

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

export type WorkflowSchemeProjectAssociation = z.infer<
  typeof WorkflowSchemeProjectAssociationSchema
>

export const WorkflowTransitionPropertySchema = z
  .looseObject({
    id: z
      .string()
      .meta({ description: 'The ID of the transition property.', readOnly: true })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'The key of the transition property. Also known as the name of the transition property.',
        readOnly: true,
      })
      .exactOptional(),
    value: z.string().meta({ description: 'The value of the transition property.' }),
  })
  .meta({ description: 'Details about the server Jira is running on.' })

export type WorkflowTransitionProperty = z.infer<typeof WorkflowTransitionPropertySchema>

export const WorkflowTransitionRulesDetailsSchema = z
  .strictObject({
    workflowId: WorkflowIdSchema,
    workflowRuleIds: z
      .array(z.string().meta({ description: 'The list of connect workflow rule IDs.' }))
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The list of connect workflow rule IDs.' }),
  })
  .meta({ description: 'Details about a workflow configuration update request.' })

export type WorkflowTransitionRulesDetails = z.infer<typeof WorkflowTransitionRulesDetailsSchema>

export const WorkflowTransitionRulesUpdateSchema = z
  .strictObject({
    workflows: z
      .array(WorkflowTransitionRulesSchema)
      .meta({ description: 'The list of workflows with transition rules to update.' }),
  })
  .meta({ description: 'Details about a workflow configuration update request.' })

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

export type WorkflowTransitionRulesUpdateErrors = z.infer<
  typeof WorkflowTransitionRulesUpdateErrorsSchema
>

export const WorkflowsWithTransitionRulesDetailsSchema = z
  .strictObject({
    workflows: z
      .array(WorkflowTransitionRulesDetailsSchema)
      .meta({ description: 'The list of workflows with transition rules to delete.' }),
  })
  .meta({ description: 'Details of workflows and their transition rules to delete.' })

export type WorkflowsWithTransitionRulesDetails = z.infer<
  typeof WorkflowsWithTransitionRulesDetailsSchema
>

export const WorklogIdsRequestBeanSchema = z.strictObject({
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

export type WorklogIdsRequestBean = z.infer<typeof WorklogIdsRequestBeanSchema>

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
  response: z.any(),
})

export const postRestApi3AppFieldValueHandler = defineHandler({
  query: z.object({ generateChangelog: z.stringbool().default(true).exactOptional() }),
  json: MultipleCustomFieldValuesUpdateDetailsSchema,
  response: z.any(),
})

export const getRestApi3AppFieldFieldIdOrKeyContextConfigurationHandler = defineHandler({
  param: z.object({ fieldIdOrKey: z.string() }),
  query: z.object({
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.coerce.bigint().pipe(z.int64()))
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    fieldContextId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.coerce.bigint().pipe(z.int64()))
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    issueId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    projectKeyOrId: z.string().exactOptional(),
    issueTypeId: z.string().exactOptional(),
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
  }),
  response: PageBeanContextualConfigurationSchema,
})

export const putRestApi3AppFieldFieldIdOrKeyContextConfigurationHandler = defineHandler({
  param: z.object({ fieldIdOrKey: z.string() }),
  json: CustomFieldConfigurationsSchema,
  response: z.any(),
})

export const putRestApi3AppFieldFieldIdOrKeyValueHandler = defineHandler({
  param: z.object({ fieldIdOrKey: z.string() }),
  query: z.object({ generateChangelog: z.stringbool().default(true).exactOptional() }),
  json: CustomFieldValueUpdateDetailsSchema,
  response: z.any(),
})

export const getRestApi3ApplicationPropertiesHandler = defineHandler({
  query: z.object({
    key: z.string().exactOptional(),
    permissionLevel: z.string().exactOptional(),
    keyFilter: z.string().exactOptional(),
  }),
  response: z.array(ApplicationPropertySchema),
})

export const getRestApi3ApplicationPropertiesAdvancedSettingsHandler = defineHandler({
  response: z.array(ApplicationPropertySchema),
})

export const putRestApi3ApplicationPropertiesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: SimpleApplicationPropertyBeanSchema,
  response: ApplicationPropertySchema,
})

export const getRestApi3ApplicationroleHandler = defineHandler({
  response: z.array(ApplicationRoleSchema),
})

export const getRestApi3ApplicationroleKeyHandler = defineHandler({
  param: z.object({ key: z.string().meta({ examples: ['jira-software'] }) }),
  response: ApplicationRoleSchema,
})

export const getRestApi3AttachmentContentIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ redirect: z.stringbool().default(true).exactOptional() }),
  response: z.object({}),
})

export const getRestApi3AttachmentMetaHandler = defineHandler({
  response: AttachmentSettingsSchema,
})

export const getRestApi3AttachmentThumbnailIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    redirect: z.stringbool().default(true).exactOptional(),
    fallbackToDefault: z.stringbool().default(true).exactOptional(),
    width: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.object({}),
})

export const getRestApi3AttachmentIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: AttachmentMetadataSchema,
})

export const deleteRestApi3AttachmentIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getRestApi3AttachmentIdExpandHumanHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: AttachmentArchiveMetadataReadableSchema,
})

export const getRestApi3AttachmentIdExpandRawHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: AttachmentArchiveImplSchema,
})

export const getRestApi3AuditingRecordHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1000)
      .exactOptional(),
    filter: z.string().exactOptional(),
    from: z.iso.datetime({ offset: true }).exactOptional(),
    to: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: AuditRecordsSchema,
})

export const getRestApi3AvatarTypeSystemHandler = defineHandler({
  param: z.object({
    type: z.enum(['issuetype', 'project', 'user']).meta({ examples: ['project'] }),
  }),
  response: SystemAvatarsSchema,
})

export const postRestApi3CommentListHandler = defineHandler({
  query: z.object({ expand: z.string().exactOptional() }),
  json: IssueCommentListRequestBeanSchema,
  response: PageBeanCommentSchema,
})

export const getRestApi3CommentCommentIdPropertiesHandler = defineHandler({
  param: z.object({ commentId: z.string() }),
  response: PropertyKeysSchema,
})

export const getRestApi3CommentCommentIdPropertiesPropertyKeyHandler = defineHandler({
  param: z.object({ commentId: z.string(), propertyKey: z.string() }),
  response: EntityPropertySchema,
})

export const putRestApi3CommentCommentIdPropertiesPropertyKeyHandler = defineHandler({
  param: z.object({ commentId: z.string(), propertyKey: z.string() }),
  json: z.any(),
  response: z.any(),
})

export const deleteRestApi3CommentCommentIdPropertiesPropertyKeyHandler = defineHandler({
  param: z.object({ commentId: z.string(), propertyKey: z.string() }),
})

export const postRestApi3ComponentHandler = defineHandler({
  json: ProjectComponentSchema,
  response: ProjectComponentSchema,
})

export const getRestApi3ComponentIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ProjectComponentSchema,
})

export const putRestApi3ComponentIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ProjectComponentSchema,
  response: ProjectComponentSchema,
})

export const deleteRestApi3ComponentIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ moveIssuesTo: z.string().exactOptional() }),
})

export const getRestApi3ComponentIdRelatedIssueCountsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ComponentIssuesCountSchema,
})

export const getRestApi3ConfigurationHandler = defineHandler({ response: ConfigurationSchema })

export const getRestApi3ConfigurationTimetrackingHandler = defineHandler({
  response: z.union([TimeTrackingProviderSchema, z.any()]),
})

export const putRestApi3ConfigurationTimetrackingHandler = defineHandler({
  json: TimeTrackingProviderSchema,
  response: z.any(),
})

export const getRestApi3ConfigurationTimetrackingListHandler = defineHandler({
  response: z.array(TimeTrackingProviderSchema),
})

export const getRestApi3ConfigurationTimetrackingOptionsHandler = defineHandler({
  response: TimeTrackingConfigurationSchema,
})

export const putRestApi3ConfigurationTimetrackingOptionsHandler = defineHandler({
  json: TimeTrackingConfigurationSchema,
  response: TimeTrackingConfigurationSchema,
})

export const getRestApi3CustomFieldOptionIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: CustomFieldOptionSchema,
})

export const getRestApi3DashboardHandler = defineHandler({
  query: z.object({
    filter: z.enum(['my', 'favourite']).exactOptional(),
    startAt: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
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
  query: z.object({
    dashboardName: z.string().exactOptional(),
    accountId: z.string().max(128).exactOptional(),
    owner: z.string().exactOptional(),
    groupname: z.string().exactOptional(),
    groupId: z.string().exactOptional(),
    projectId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    orderBy: z
      .enum([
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
      ])
      .default('name')
      .exactOptional(),
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    status: z.enum(['active', 'archived', 'deleted']).default('active').exactOptional(),
    expand: z.string().exactOptional(),
  }),
  response: PageBeanDashboardSchema,
})

export const getRestApi3DashboardDashboardIdGadgetHandler = defineHandler({
  param: z.object({ dashboardId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    moduleKey: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    uri: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    gadgetId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.coerce.bigint().pipe(z.int64())),
      )
      .exactOptional(),
  }),
  response: DashboardGadgetResponseSchema,
})

export const postRestApi3DashboardDashboardIdGadgetHandler = defineHandler({
  param: z.object({ dashboardId: z.coerce.bigint().pipe(z.int64()) }),
  json: DashboardGadgetSettingsSchema,
  response: DashboardGadgetSchema,
})

export const putRestApi3DashboardDashboardIdGadgetGadgetIdHandler = defineHandler({
  param: z.object({
    dashboardId: z.coerce.bigint().pipe(z.int64()),
    gadgetId: z.coerce.bigint().pipe(z.int64()),
  }),
  json: DashboardGadgetUpdateRequestSchema,
  response: z.any(),
})

export const deleteRestApi3DashboardDashboardIdGadgetGadgetIdHandler = defineHandler({
  param: z.object({
    dashboardId: z.coerce.bigint().pipe(z.int64()),
    gadgetId: z.coerce.bigint().pipe(z.int64()),
  }),
  response: z.any(),
})

export const getRestApi3DashboardDashboardIdItemsItemIdPropertiesHandler = defineHandler({
  param: z.object({ dashboardId: z.string(), itemId: z.string() }),
  response: PropertyKeysSchema,
})

export const getRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKeyHandler = defineHandler(
  {
    param: z.object({ dashboardId: z.string(), itemId: z.string(), propertyKey: z.string() }),
    response: EntityPropertySchema,
  },
)

export const putRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKeyHandler = defineHandler(
  {
    param: z.object({ dashboardId: z.string(), itemId: z.string(), propertyKey: z.string() }),
    json: z.any(),
    response: z.any(),
  },
)

export const deleteRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKeyHandler =
  defineHandler({
    param: z.object({ dashboardId: z.string(), itemId: z.string(), propertyKey: z.string() }),
  })

export const getRestApi3DashboardIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: DashboardSchema,
})

export const putRestApi3DashboardIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: DashboardDetailsSchema,
  response: DashboardSchema,
})

export const deleteRestApi3DashboardIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postRestApi3DashboardIdCopyHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: DashboardDetailsSchema,
  response: DashboardSchema,
})

export const getRestApi3EventsHandler = defineHandler({ response: z.array(IssueEventSchema) })

export const postRestApi3ExpressionAnalyseHandler = defineHandler({
  query: z.object({
    check: z.enum(['syntax', 'type', 'complexity']).default('syntax').exactOptional(),
  }),
  json: JiraExpressionForAnalysisSchema,
  response: JiraExpressionsAnalysisSchema,
})

export const postRestApi3ExpressionEvalHandler = defineHandler({
  query: z.object({ expand: z.string().exactOptional() }),
  json: JiraExpressionEvalRequestBeanSchema,
  response: JiraExpressionResultSchema,
})

export const getRestApi3FieldHandler = defineHandler({ response: z.array(FieldDetailsSchema) })

export const postRestApi3FieldHandler = defineHandler({
  json: CustomFieldDefinitionJsonBeanSchema,
  response: FieldDetailsSchema,
})

export const getRestApi3FieldSearchHandler = defineHandler({
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['custom', 'system'])),
      )
      .exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    query: z.string().exactOptional(),
    orderBy: z
      .enum([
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
      ])
      .exactOptional(),
    expand: z.string().exactOptional(),
  }),
  response: PageBeanFieldSchema,
})

export const getRestApi3FieldSearchTrashedHandler = defineHandler({
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    query: z.string().exactOptional(),
    expand: z
      .enum([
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
      ])
      .exactOptional(),
    orderBy: z.string().exactOptional(),
  }),
  response: PageBeanFieldSchema,
})

export const putRestApi3FieldFieldIdHandler = defineHandler({
  param: z.object({ fieldId: z.string() }),
  json: UpdateCustomFieldDetailsSchema,
  response: z.any(),
})

export const getRestApi3FieldFieldIdContextHandler = defineHandler({
  param: z.object({ fieldId: z.string() }),
  query: z.object({
    isAnyIssueType: z.stringbool().exactOptional(),
    isGlobalContext: z.stringbool().exactOptional(),
    contextId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.coerce.bigint().pipe(z.int64()))
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: PageBeanCustomFieldContextSchema,
})

export const postRestApi3FieldFieldIdContextHandler = defineHandler({
  param: z.object({ fieldId: z.string() }),
  json: CreateCustomFieldContextSchema,
  response: CreateCustomFieldContextSchema,
})

export const getRestApi3FieldFieldIdContextDefaultValueHandler = defineHandler({
  param: z.object({ fieldId: z.string() }),
  query: z.object({
    contextId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.coerce.bigint().pipe(z.int64()))
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: PageBeanCustomFieldContextDefaultValueSchema,
})

export const putRestApi3FieldFieldIdContextDefaultValueHandler = defineHandler({
  param: z.object({ fieldId: z.string() }),
  json: CustomFieldContextDefaultValueUpdateSchema,
  response: z.any(),
})

export const getRestApi3FieldFieldIdContextIssuetypemappingHandler = defineHandler({
  param: z.object({ fieldId: z.string() }),
  query: z.object({
    contextId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.coerce.bigint().pipe(z.int64())),
      )
      .exactOptional(),
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: PageBeanIssueTypeToContextMappingSchema,
})

export const postRestApi3FieldFieldIdContextMappingHandler = defineHandler({
  param: z.object({ fieldId: z.string() }),
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  json: ProjectIssueTypeMappingsSchema,
  response: PageBeanContextForProjectAndIssueTypeSchema,
})

export const getRestApi3FieldFieldIdContextProjectmappingHandler = defineHandler({
  param: z.object({ fieldId: z.string() }),
  query: z.object({
    contextId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.coerce.bigint().pipe(z.int64()))
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: PageBeanCustomFieldContextProjectMappingSchema,
})

export const putRestApi3FieldFieldIdContextContextIdHandler = defineHandler({
  param: z.object({ fieldId: z.string(), contextId: z.coerce.bigint().pipe(z.int64()) }),
  json: CustomFieldContextUpdateDetailsSchema,
  response: z.any(),
})

export const deleteRestApi3FieldFieldIdContextContextIdHandler = defineHandler({
  param: z.object({ fieldId: z.string(), contextId: z.coerce.bigint().pipe(z.int64()) }),
  response: z.any(),
})

export const putRestApi3FieldFieldIdContextContextIdIssuetypeHandler = defineHandler({
  param: z.object({ fieldId: z.string(), contextId: z.coerce.bigint().pipe(z.int64()) }),
  json: IssueTypeIdsSchema,
  response: z.any(),
})

export const postRestApi3FieldFieldIdContextContextIdIssuetypeRemoveHandler = defineHandler({
  param: z.object({ fieldId: z.string(), contextId: z.coerce.bigint().pipe(z.int64()) }),
  json: IssueTypeIdsSchema,
  response: z.any(),
})

export const getRestApi3FieldFieldIdContextContextIdOptionHandler = defineHandler({
  param: z.object({ fieldId: z.string(), contextId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    optionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    onlyOptions: z.stringbool().default(false).exactOptional(),
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
  }),
  response: PageBeanCustomFieldContextOptionSchema,
})

export const putRestApi3FieldFieldIdContextContextIdOptionHandler = defineHandler({
  param: z.object({ fieldId: z.string(), contextId: z.coerce.bigint().pipe(z.int64()) }),
  json: BulkCustomFieldOptionUpdateRequestSchema,
  response: CustomFieldUpdatedContextOptionsListSchema,
})

export const postRestApi3FieldFieldIdContextContextIdOptionHandler = defineHandler({
  param: z.object({ fieldId: z.string(), contextId: z.coerce.bigint().pipe(z.int64()) }),
  json: BulkCustomFieldOptionCreateRequestSchema,
  response: CustomFieldCreatedContextOptionsListSchema,
})

export const putRestApi3FieldFieldIdContextContextIdOptionMoveHandler = defineHandler({
  param: z.object({ fieldId: z.string(), contextId: z.coerce.bigint().pipe(z.int64()) }),
  json: OrderOfCustomFieldOptionsSchema,
  response: z.any(),
})

export const deleteRestApi3FieldFieldIdContextContextIdOptionOptionIdHandler = defineHandler({
  param: z.object({
    fieldId: z.string(),
    contextId: z.coerce.bigint().pipe(z.int64()),
    optionId: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const putRestApi3FieldFieldIdContextContextIdProjectHandler = defineHandler({
  param: z.object({ fieldId: z.string(), contextId: z.coerce.bigint().pipe(z.int64()) }),
  json: ProjectIdsSchema,
  response: z.any(),
})

export const postRestApi3FieldFieldIdContextContextIdProjectRemoveHandler = defineHandler({
  param: z.object({ fieldId: z.string(), contextId: z.coerce.bigint().pipe(z.int64()) }),
  json: ProjectIdsSchema,
  response: z.any(),
})

export const getRestApi3FieldFieldIdContextsHandler = defineHandler({
  param: z.object({ fieldId: z.string() }),
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
  }),
  response: PageBeanContextSchema,
})

export const getRestApi3FieldFieldIdScreensHandler = defineHandler({
  param: z.object({ fieldId: z.string() }),
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
    expand: z.string().exactOptional(),
  }),
  response: PageBeanScreenWithTabSchema,
})

export const getRestApi3FieldFieldKeyOptionHandler = defineHandler({
  param: z.object({ fieldKey: z.string() }),
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: PageBeanIssueFieldOptionSchema,
})

export const postRestApi3FieldFieldKeyOptionHandler = defineHandler({
  param: z.object({ fieldKey: z.string() }),
  json: IssueFieldOptionCreateBeanSchema,
  response: IssueFieldOptionSchema,
})

export const getRestApi3FieldFieldKeyOptionSuggestionsEditHandler = defineHandler({
  param: z.object({ fieldKey: z.string() }),
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    projectId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: PageBeanIssueFieldOptionSchema,
})

export const getRestApi3FieldFieldKeyOptionSuggestionsSearchHandler = defineHandler({
  param: z.object({ fieldKey: z.string() }),
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    projectId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: PageBeanIssueFieldOptionSchema,
})

export const getRestApi3FieldFieldKeyOptionOptionIdHandler = defineHandler({
  param: z.object({ fieldKey: z.string(), optionId: z.coerce.bigint().pipe(z.int64()) }),
  response: IssueFieldOptionSchema,
})

export const putRestApi3FieldFieldKeyOptionOptionIdHandler = defineHandler({
  param: z.object({ fieldKey: z.string(), optionId: z.coerce.bigint().pipe(z.int64()) }),
  json: IssueFieldOptionSchema,
  response: IssueFieldOptionSchema,
})

export const deleteRestApi3FieldFieldKeyOptionOptionIdHandler = defineHandler({
  param: z.object({ fieldKey: z.string(), optionId: z.coerce.bigint().pipe(z.int64()) }),
  response: z.any(),
})

export const deleteRestApi3FieldFieldKeyOptionOptionIdIssueHandler = defineHandler({
  param: z.object({ fieldKey: z.string(), optionId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    replaceWith: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    jql: z.string().exactOptional(),
    overrideScreenSecurity: z.stringbool().default(false).exactOptional(),
    overrideEditableFlag: z.stringbool().default(false).exactOptional(),
  }),
})

export const deleteRestApi3FieldIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const postRestApi3FieldIdRestoreHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.any(),
})

export const postRestApi3FieldIdTrashHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.any(),
})

export const getRestApi3FieldconfigurationHandler = defineHandler({
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.coerce.bigint().pipe(z.int64()))
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    isDefault: z.stringbool().default(false).exactOptional(),
    query: z.string().default('').exactOptional(),
  }),
  response: PageBeanFieldConfigurationDetailsSchema,
})

export const postRestApi3FieldconfigurationHandler = defineHandler({
  json: FieldConfigurationDetailsSchema,
  response: FieldConfigurationSchema,
})

export const putRestApi3FieldconfigurationIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: FieldConfigurationDetailsSchema,
  response: z.any(),
})

export const deleteRestApi3FieldconfigurationIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: z.any(),
})

export const getRestApi3FieldconfigurationIdFieldsHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: PageBeanFieldConfigurationItemSchema,
})

export const putRestApi3FieldconfigurationIdFieldsHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: FieldConfigurationItemsDetailsSchema,
  response: z.any(),
})

export const getRestApi3FieldconfigurationschemeHandler = defineHandler({
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.coerce.bigint().pipe(z.int64()))
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
  }),
  response: PageBeanFieldConfigurationSchemeSchema,
})

export const postRestApi3FieldconfigurationschemeHandler = defineHandler({
  json: UpdateFieldConfigurationSchemeDetailsSchema,
  response: FieldConfigurationSchemeSchema,
})

export const getRestApi3FieldconfigurationschemeMappingHandler = defineHandler({
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    fieldConfigurationSchemeId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.coerce
              .bigint()
              .pipe(z.int64())
              .meta({ examples: [10020] }),
          )
          .min(1)
          .max(50)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
  }),
  response: PageBeanFieldConfigurationIssueTypeItemSchema,
})

export const getRestApi3FieldconfigurationschemeProjectHandler = defineHandler({
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    projectId: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.coerce.bigint().pipe(z.int64())).refine((val) => new Set(val).size === val.length),
    ),
  }),
  response: PageBeanFieldConfigurationSchemeProjectsSchema,
})

export const putRestApi3FieldconfigurationschemeProjectHandler = defineHandler({
  json: FieldConfigurationSchemeProjectAssociationSchema,
  response: z.any(),
})

export const putRestApi3FieldconfigurationschemeIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: UpdateFieldConfigurationSchemeDetailsSchema,
  response: z.any(),
})

export const deleteRestApi3FieldconfigurationschemeIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: z.any(),
})

export const putRestApi3FieldconfigurationschemeIdMappingHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: AssociateFieldConfigurationsWithIssueTypesRequestSchema,
  response: z.any(),
})

export const postRestApi3FieldconfigurationschemeIdMappingDeleteHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: IssueTypeIdsToRemoveSchema,
  response: z.any(),
})

export const getRestApi3FilterHandler = defineHandler({
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.array(FilterSchema),
})

export const postRestApi3FilterHandler = defineHandler({
  query: z.object({
    expand: z.string().exactOptional(),
    overrideSharePermissions: z.stringbool().default(false).exactOptional(),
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
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.array(FilterSchema),
})

export const getRestApi3FilterMyHandler = defineHandler({
  query: z.object({
    expand: z.string().exactOptional(),
    includeFavourites: z.stringbool().default(false).exactOptional(),
  }),
  response: z.array(FilterSchema),
})

export const getRestApi3FilterSearchHandler = defineHandler({
  query: z.object({
    filterName: z.string().exactOptional(),
    accountId: z.string().max(128).exactOptional(),
    owner: z.string().exactOptional(),
    groupname: z.string().exactOptional(),
    groupId: z.string().exactOptional(),
    projectId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.coerce.bigint().pipe(z.int64()))
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    orderBy: z
      .enum([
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
      ])
      .default('name')
      .exactOptional(),
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    expand: z.string().exactOptional(),
    overrideSharePermissions: z.stringbool().default(false).exactOptional(),
  }),
  response: PageBeanFilterDetailsSchema,
})

export const getRestApi3FilterIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    expand: z.string().exactOptional(),
    overrideSharePermissions: z.stringbool().default(false).exactOptional(),
  }),
  response: FilterSchema,
})

export const putRestApi3FilterIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    expand: z.string().exactOptional(),
    overrideSharePermissions: z.stringbool().default(false).exactOptional(),
  }),
  json: FilterSchema,
  response: FilterSchema,
})

export const deleteRestApi3FilterIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
})

export const getRestApi3FilterIdColumnsHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: z.array(ColumnItemSchema),
})

export const putRestApi3FilterIdColumnsHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  form: z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
  response: z.any(),
})

export const deleteRestApi3FilterIdColumnsHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
})

export const putRestApi3FilterIdFavouriteHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: FilterSchema,
})

export const deleteRestApi3FilterIdFavouriteHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: FilterSchema,
})

export const putRestApi3FilterIdOwnerHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: ChangeFilterOwnerSchema,
  response: z.any(),
})

export const getRestApi3FilterIdPermissionHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: z.array(SharePermissionSchema),
})

export const postRestApi3FilterIdPermissionHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: SharePermissionInputBeanSchema,
  response: z.array(SharePermissionSchema),
})

export const getRestApi3FilterIdPermissionPermissionIdHandler = defineHandler({
  param: z.object({
    id: z.coerce.bigint().pipe(z.int64()),
    permissionId: z.coerce.bigint().pipe(z.int64()),
  }),
  response: SharePermissionSchema,
})

export const deleteRestApi3FilterIdPermissionPermissionIdHandler = defineHandler({
  param: z.object({
    id: z.coerce.bigint().pipe(z.int64()),
    permissionId: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const getRestApi3GroupHandler = defineHandler({
  query: z.object({
    groupname: z.string().exactOptional(),
    groupId: z.string().exactOptional(),
    expand: z.string().exactOptional(),
  }),
  response: GroupSchema,
})

export const postRestApi3GroupHandler = defineHandler({
  json: AddGroupBeanSchema,
  response: GroupSchema,
})

export const deleteRestApi3GroupHandler = defineHandler({
  query: z.object({
    groupname: z.string().exactOptional(),
    groupId: z.string().exactOptional(),
    swapGroup: z.string().exactOptional(),
    swapGroupId: z.string().exactOptional(),
  }),
})

export const getRestApi3GroupBulkHandler = defineHandler({
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    groupId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.string().meta({ examples: ['3571b9a7-348f-414a-9087-8e1ea03a7df8'] }))
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ examples: ['3571b9a7-348f-414a-9087-8e1ea03a7df8'] })
      .exactOptional(),
    groupName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    accessType: z.string().exactOptional(),
    applicationKey: z.string().exactOptional(),
  }),
  response: PageBeanGroupDetailsSchema,
})

export const getRestApi3GroupMemberHandler = defineHandler({
  query: z.object({
    groupname: z.string().exactOptional(),
    groupId: z.string().exactOptional(),
    includeInactiveUsers: z.stringbool().default(false).exactOptional(),
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: PageBeanUserDetailsSchema,
})

export const postRestApi3GroupUserHandler = defineHandler({
  query: z.object({ groupname: z.string().exactOptional(), groupId: z.string().exactOptional() }),
  json: UpdateUserToGroupBeanSchema,
  response: GroupSchema,
})

export const deleteRestApi3GroupUserHandler = defineHandler({
  query: z.object({
    groupname: z.string().exactOptional(),
    groupId: z.string().exactOptional(),
    username: z.string().exactOptional(),
    accountId: z
      .string()
      .max(128)
      .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
  }),
})

export const getRestApi3GroupsPickerHandler = defineHandler({
  query: z.object({
    accountId: z.string().exactOptional(),
    query: z
      .string()
      .meta({ examples: ['query'] })
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    excludeId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    caseInsensitive: z.stringbool().default(false).exactOptional(),
    userName: z.string().exactOptional(),
  }),
  response: FoundGroupsSchema,
})

export const getRestApi3GroupuserpickerHandler = defineHandler({
  query: z.object({
    query: z.string(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    showAvatar: z.stringbool().default(false).exactOptional(),
    fieldId: z.string().exactOptional(),
    projectId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    issueTypeId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    avatarSize: z
      .enum([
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
      ])
      .default('xsmall')
      .exactOptional(),
    caseInsensitive: z.stringbool().default(false).exactOptional(),
    excludeConnectAddons: z.stringbool().default(false).exactOptional(),
  }),
  response: FoundUsersAndGroupsSchema,
})

export const getRestApi3InstanceLicenseHandler = defineHandler({ response: LicenseSchema })

export const postRestApi3IssueHandler = defineHandler({
  query: z.object({ updateHistory: z.stringbool().default(false).exactOptional() }),
  json: IssueUpdateDetailsSchema,
  response: CreatedIssueSchema,
})

export const postRestApi3IssueBulkHandler = defineHandler({
  json: IssuesUpdateBeanSchema,
  response: CreatedIssuesSchema,
})

export const getRestApi3IssueCreatemetaHandler = defineHandler({
  query: z.object({
    projectIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    projectKeys: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    issuetypeIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    issuetypeNames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    expand: z.string().exactOptional(),
  }),
  response: IssueCreateMetadataSchema,
})

export const getRestApi3IssuePickerHandler = defineHandler({
  query: z.object({
    query: z
      .string()
      .meta({ examples: ['query'] })
      .exactOptional(),
    currentJQL: z.string().exactOptional(),
    currentIssueKey: z.string().exactOptional(),
    currentProjectId: z.string().exactOptional(),
    showSubTasks: z.stringbool().exactOptional(),
    showSubTaskParent: z.stringbool().exactOptional(),
  }),
  response: IssuePickerSuggestionsSchema,
})

export const postRestApi3IssuePropertiesHandler = defineHandler({
  json: IssueEntityPropertiesSchema,
})

export const postRestApi3IssuePropertiesMultiHandler = defineHandler({
  json: MultiIssueEntityPropertiesSchema,
})

export const putRestApi3IssuePropertiesPropertyKeyHandler = defineHandler({
  param: z.object({ propertyKey: z.string() }),
  json: BulkIssuePropertyUpdateRequestSchema,
})

export const deleteRestApi3IssuePropertiesPropertyKeyHandler = defineHandler({
  param: z.object({ propertyKey: z.string() }),
  json: IssueFilterForBulkPropertyDeleteSchema,
})

export const postRestApi3IssueWatchingHandler = defineHandler({
  json: IssueListSchema,
  response: BulkIssueIsWatchingSchema,
})

export const getRestApi3IssueIssueIdOrKeyHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().default('*all')),
      )
      .exactOptional(),
    fieldsByKeys: z.stringbool().default(false).exactOptional(),
    expand: z.string().exactOptional(),
    properties: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().default('null')),
      )
      .exactOptional(),
    updateHistory: z.stringbool().default(false).exactOptional(),
  }),
  response: IssueBeanSchema,
})

export const putRestApi3IssueIssueIdOrKeyHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  query: z.object({
    notifyUsers: z.stringbool().default(true).exactOptional(),
    overrideScreenSecurity: z.stringbool().default(false).exactOptional(),
    overrideEditableFlag: z.stringbool().default(false).exactOptional(),
  }),
  json: IssueUpdateDetailsSchema,
  response: z.any(),
})

export const deleteRestApi3IssueIssueIdOrKeyHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  query: z.object({ deleteSubtasks: z.enum(['true', 'false']).default('false').exactOptional() }),
})

export const putRestApi3IssueIssueIdOrKeyAssigneeHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  json: UserSchema,
  response: z.any(),
})

export const postRestApi3IssueIssueIdOrKeyAttachmentsHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  form: z.file(),
  response: z.array(AttachmentSchema),
})

export const getRestApi3IssueIssueIdOrKeyChangelogHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  query: z.object({
    startAt: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
  }),
  response: PageBeanChangelogSchema,
})

export const postRestApi3IssueIssueIdOrKeyChangelogListHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  json: IssueChangelogIdsSchema,
  response: PageOfChangelogsSchema,
})

export const getRestApi3IssueIssueIdOrKeyCommentHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(5000)
      .exactOptional(),
    orderBy: z.enum(['created', '-created', '+created']).exactOptional(),
    expand: z.string().exactOptional(),
  }),
  response: PageOfCommentsSchema,
})

export const postRestApi3IssueIssueIdOrKeyCommentHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  query: z.object({ expand: z.string().exactOptional() }),
  json: CommentSchema,
  response: CommentSchema,
})

export const getRestApi3IssueIssueIdOrKeyCommentIdHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string(), id: z.string() }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: CommentSchema,
})

export const putRestApi3IssueIssueIdOrKeyCommentIdHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string(), id: z.string() }),
  query: z.object({
    notifyUsers: z.stringbool().default(true).exactOptional(),
    overrideEditableFlag: z.stringbool().default(false).exactOptional(),
    expand: z.string().exactOptional(),
  }),
  json: CommentSchema,
  response: CommentSchema,
})

export const deleteRestApi3IssueIssueIdOrKeyCommentIdHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string(), id: z.string() }),
})

export const getRestApi3IssueIssueIdOrKeyEditmetaHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  query: z.object({
    overrideScreenSecurity: z.stringbool().default(false).exactOptional(),
    overrideEditableFlag: z.stringbool().default(false).exactOptional(),
  }),
  response: IssueUpdateMetadataSchema,
})

export const postRestApi3IssueIssueIdOrKeyNotifyHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  json: NotificationSchema,
  response: z.any(),
})

export const getRestApi3IssueIssueIdOrKeyPropertiesHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  response: PropertyKeysSchema,
})

export const getRestApi3IssueIssueIdOrKeyPropertiesPropertyKeyHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string(), propertyKey: z.string() }),
  response: EntityPropertySchema,
})

export const putRestApi3IssueIssueIdOrKeyPropertiesPropertyKeyHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string(), propertyKey: z.string() }),
  json: z.any(),
  response: z.any(),
})

export const deleteRestApi3IssueIssueIdOrKeyPropertiesPropertyKeyHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string(), propertyKey: z.string() }),
})

export const getRestApi3IssueIssueIdOrKeyRemotelinkHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string().meta({ examples: ['10000'] }) }),
  query: z.object({ globalId: z.string().exactOptional() }),
  response: RemoteIssueLinkSchema,
})

export const postRestApi3IssueIssueIdOrKeyRemotelinkHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  json: RemoteIssueLinkRequestSchema,
  response: RemoteIssueLinkIdentifiesSchema,
})

export const deleteRestApi3IssueIssueIdOrKeyRemotelinkHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string().meta({ examples: ['10000'] }) }),
  query: z.object({
    globalId: z.string().meta({ examples: ['system=http://www.mycompany.com/support&id=1'] }),
  }),
})

export const getRestApi3IssueIssueIdOrKeyRemotelinkLinkIdHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string(), linkId: z.string() }),
  response: RemoteIssueLinkSchema,
})

export const putRestApi3IssueIssueIdOrKeyRemotelinkLinkIdHandler = defineHandler({
  param: z.object({
    issueIdOrKey: z.string().meta({ examples: ['10000'] }),
    linkId: z.string().meta({ examples: ['10000'] }),
  }),
  json: RemoteIssueLinkRequestSchema,
  response: z.any(),
})

export const deleteRestApi3IssueIssueIdOrKeyRemotelinkLinkIdHandler = defineHandler({
  param: z.object({
    issueIdOrKey: z.string().meta({ examples: ['10000'] }),
    linkId: z.string().meta({ examples: ['10000'] }),
  }),
})

export const getRestApi3IssueIssueIdOrKeyTransitionsHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  query: z.object({
    expand: z.string().exactOptional(),
    transitionId: z.string().exactOptional(),
    skipRemoteOnlyCondition: z.stringbool().default(false).exactOptional(),
    includeUnavailableTransitions: z.stringbool().default(false).exactOptional(),
    sortByOpsBarAndStatus: z.stringbool().default(false).exactOptional(),
  }),
  response: TransitionsSchema,
})

export const postRestApi3IssueIssueIdOrKeyTransitionsHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  json: IssueUpdateDetailsSchema,
  response: z.any(),
})

export const getRestApi3IssueIssueIdOrKeyVotesHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  response: VotesSchema,
})

export const postRestApi3IssueIssueIdOrKeyVotesHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  response: z.any(),
})

export const deleteRestApi3IssueIssueIdOrKeyVotesHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
})

export const getRestApi3IssueIssueIdOrKeyWatchersHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  response: WatchersSchema,
})

export const postRestApi3IssueIssueIdOrKeyWatchersHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  json: z.string(),
  response: z.any(),
})

export const deleteRestApi3IssueIssueIdOrKeyWatchersHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  query: z.object({
    username: z.string().exactOptional(),
    accountId: z
      .string()
      .max(128)
      .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
      .exactOptional(),
  }),
})

export const getRestApi3IssueIssueIdOrKeyWorklogHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(5000)
      .exactOptional(),
    startedAfter: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    startedBefore: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    expand: z.string().default('').exactOptional(),
  }),
  response: PageOfWorklogsSchema,
})

export const postRestApi3IssueIssueIdOrKeyWorklogHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  query: z.object({
    notifyUsers: z.stringbool().default(true).exactOptional(),
    adjustEstimate: z.enum(['new', 'leave', 'manual', 'auto']).default('auto').exactOptional(),
    newEstimate: z.string().exactOptional(),
    reduceBy: z.string().exactOptional(),
    expand: z.string().default('').exactOptional(),
    overrideEditableFlag: z.stringbool().default(false).exactOptional(),
  }),
  json: WorklogSchema,
  response: WorklogSchema,
})

export const getRestApi3IssueIssueIdOrKeyWorklogIdHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string(), id: z.string() }),
  query: z.object({ expand: z.string().default('').exactOptional() }),
  response: WorklogSchema,
})

export const putRestApi3IssueIssueIdOrKeyWorklogIdHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string(), id: z.string() }),
  query: z.object({
    notifyUsers: z.stringbool().default(true).exactOptional(),
    adjustEstimate: z.enum(['new', 'leave', 'manual', 'auto']).default('auto').exactOptional(),
    newEstimate: z.string().exactOptional(),
    expand: z.string().default('').exactOptional(),
    overrideEditableFlag: z.stringbool().default(false).exactOptional(),
  }),
  json: WorklogSchema,
  response: WorklogSchema,
})

export const deleteRestApi3IssueIssueIdOrKeyWorklogIdHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string(), id: z.string() }),
  query: z.object({
    notifyUsers: z.stringbool().default(true).exactOptional(),
    adjustEstimate: z.enum(['new', 'leave', 'manual', 'auto']).default('auto').exactOptional(),
    newEstimate: z.string().exactOptional(),
    increaseBy: z.string().exactOptional(),
    overrideEditableFlag: z.stringbool().default(false).exactOptional(),
  }),
})

export const getRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string(), worklogId: z.string() }),
  response: PropertyKeysSchema,
})

export const getRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKeyHandler =
  defineHandler({
    param: z.object({ issueIdOrKey: z.string(), worklogId: z.string(), propertyKey: z.string() }),
    response: EntityPropertySchema,
  })

export const putRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKeyHandler =
  defineHandler({
    param: z.object({ issueIdOrKey: z.string(), worklogId: z.string(), propertyKey: z.string() }),
    json: z.any(),
    response: z.any(),
  })

export const deleteRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKeyHandler =
  defineHandler({
    param: z.object({ issueIdOrKey: z.string(), worklogId: z.string(), propertyKey: z.string() }),
  })

export const postRestApi3IssueLinkHandler = defineHandler({
  json: LinkIssueRequestJsonBeanSchema,
  response: z.any(),
})

export const getRestApi3IssueLinkLinkIdHandler = defineHandler({
  param: z.object({ linkId: z.string() }),
  response: IssueLinkSchema,
})

export const deleteRestApi3IssueLinkLinkIdHandler = defineHandler({
  param: z.object({ linkId: z.string() }),
})

export const getRestApi3IssueLinkTypeHandler = defineHandler({ response: IssueLinkTypesSchema })

export const postRestApi3IssueLinkTypeHandler = defineHandler({
  json: IssueLinkTypeSchema,
  response: IssueLinkTypeSchema,
})

export const getRestApi3IssueLinkTypeIssueLinkTypeIdHandler = defineHandler({
  param: z.object({ issueLinkTypeId: z.string() }),
  response: IssueLinkTypeSchema,
})

export const putRestApi3IssueLinkTypeIssueLinkTypeIdHandler = defineHandler({
  param: z.object({ issueLinkTypeId: z.string() }),
  json: IssueLinkTypeSchema,
  response: IssueLinkTypeSchema,
})

export const deleteRestApi3IssueLinkTypeIssueLinkTypeIdHandler = defineHandler({
  param: z.object({ issueLinkTypeId: z.string() }),
})

export const getRestApi3IssuesecurityschemesHandler = defineHandler({
  response: SecuritySchemesSchema,
})

export const getRestApi3IssuesecurityschemesIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: SecuritySchemeSchema,
})

export const getRestApi3IssuesecurityschemesIssueSecuritySchemeIdMembersHandler = defineHandler({
  param: z.object({ issueSecuritySchemeId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    issueSecurityLevelId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.coerce.bigint().pipe(z.int64()))
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    expand: z.string().exactOptional(),
  }),
  response: PageBeanIssueSecurityLevelMemberSchema,
})

export const getRestApi3IssuetypeHandler = defineHandler({
  response: z.array(IssueTypeDetailsSchema),
})

export const postRestApi3IssuetypeHandler = defineHandler({
  json: IssueTypeCreateBeanSchema,
  response: IssueTypeDetailsSchema,
})

export const getRestApi3IssuetypeProjectHandler = defineHandler({
  query: z.object({
    projectId: z.coerce.bigint().pipe(z.int64()),
    level: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(IssueTypeDetailsSchema),
})

export const getRestApi3IssuetypeIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: IssueTypeDetailsSchema,
})

export const putRestApi3IssuetypeIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: IssueTypeUpdateBeanSchema,
  response: IssueTypeDetailsSchema,
})

export const deleteRestApi3IssuetypeIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ alternativeIssueTypeId: z.string().exactOptional() }),
})

export const getRestApi3IssuetypeIdAlternativesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.array(IssueTypeDetailsSchema),
})

export const postRestApi3IssuetypeIdAvatar2Handler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    x: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    y: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    size: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: AvatarSchema,
})

export const getRestApi3IssuetypeIssueTypeIdPropertiesHandler = defineHandler({
  param: z.object({ issueTypeId: z.string() }),
  response: PropertyKeysSchema,
})

export const getRestApi3IssuetypeIssueTypeIdPropertiesPropertyKeyHandler = defineHandler({
  param: z.object({ issueTypeId: z.string(), propertyKey: z.string() }),
  response: EntityPropertySchema,
})

export const putRestApi3IssuetypeIssueTypeIdPropertiesPropertyKeyHandler = defineHandler({
  param: z.object({ issueTypeId: z.string(), propertyKey: z.string() }),
  json: z.any(),
  response: z.any(),
})

export const deleteRestApi3IssuetypeIssueTypeIdPropertiesPropertyKeyHandler = defineHandler({
  param: z.object({ issueTypeId: z.string(), propertyKey: z.string() }),
})

export const getRestApi3IssuetypeschemeHandler = defineHandler({
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.coerce.bigint().pipe(z.int64()))
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    orderBy: z.enum(['name', '-name', '+name', 'id', '-id', '+id']).default('id').exactOptional(),
    expand: z.string().default('').exactOptional(),
    queryString: z.string().default('').exactOptional(),
  }),
  response: PageBeanIssueTypeSchemeSchema,
})

export const postRestApi3IssuetypeschemeHandler = defineHandler({
  json: IssueTypeSchemeDetailsSchema,
  response: IssueTypeSchemeIDSchema,
})

export const getRestApi3IssuetypeschemeMappingHandler = defineHandler({
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    issueTypeSchemeId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.coerce.bigint().pipe(z.int64()))
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
  }),
  response: PageBeanIssueTypeSchemeMappingSchema,
})

export const getRestApi3IssuetypeschemeProjectHandler = defineHandler({
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    projectId: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.coerce.bigint().pipe(z.int64())).refine((val) => new Set(val).size === val.length),
    ),
  }),
  response: PageBeanIssueTypeSchemeProjectsSchema,
})

export const putRestApi3IssuetypeschemeProjectHandler = defineHandler({
  json: IssueTypeSchemeProjectAssociationSchema,
  response: z.any(),
})

export const putRestApi3IssuetypeschemeIssueTypeSchemeIdHandler = defineHandler({
  param: z.object({ issueTypeSchemeId: z.coerce.bigint().pipe(z.int64()) }),
  json: IssueTypeSchemeUpdateDetailsSchema,
  response: z.any(),
})

export const deleteRestApi3IssuetypeschemeIssueTypeSchemeIdHandler = defineHandler({
  param: z.object({ issueTypeSchemeId: z.coerce.bigint().pipe(z.int64()) }),
  response: z.any(),
})

export const putRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetypeHandler = defineHandler({
  param: z.object({ issueTypeSchemeId: z.coerce.bigint().pipe(z.int64()) }),
  json: IssueTypeIdsSchema,
  response: z.any(),
})

export const putRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetypeMoveHandler = defineHandler({
  param: z.object({ issueTypeSchemeId: z.coerce.bigint().pipe(z.int64()) }),
  json: OrderOfIssueTypesSchema,
  response: z.any(),
})

export const deleteRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetypeIssueTypeIdHandler =
  defineHandler({
    param: z.object({
      issueTypeSchemeId: z.coerce.bigint().pipe(z.int64()),
      issueTypeId: z.coerce.bigint().pipe(z.int64()),
    }),
    response: z.any(),
  })

export const getRestApi3IssuetypescreenschemeHandler = defineHandler({
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.coerce.bigint().pipe(z.int64()))
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    queryString: z.string().default('').exactOptional(),
    orderBy: z.enum(['name', '-name', '+name', 'id', '-id', '+id']).default('id').exactOptional(),
    expand: z.string().default('').exactOptional(),
  }),
  response: PageBeanIssueTypeScreenSchemeSchema,
})

export const postRestApi3IssuetypescreenschemeHandler = defineHandler({
  json: IssueTypeScreenSchemeDetailsSchema,
  response: IssueTypeScreenSchemeIdSchema,
})

export const getRestApi3IssuetypescreenschemeMappingHandler = defineHandler({
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    issueTypeScreenSchemeId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.coerce.bigint().pipe(z.int64()))
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
  }),
  response: PageBeanIssueTypeScreenSchemeItemSchema,
})

export const getRestApi3IssuetypescreenschemeProjectHandler = defineHandler({
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    projectId: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.coerce.bigint().pipe(z.int64())).refine((val) => new Set(val).size === val.length),
    ),
  }),
  response: PageBeanIssueTypeScreenSchemesProjectsSchema,
})

export const putRestApi3IssuetypescreenschemeProjectHandler = defineHandler({
  json: IssueTypeScreenSchemeProjectAssociationSchema,
  response: z.any(),
})

export const putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdHandler = defineHandler({
  param: z.object({ issueTypeScreenSchemeId: z.string() }),
  json: IssueTypeScreenSchemeUpdateDetailsSchema,
  response: z.any(),
})

export const deleteRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdHandler = defineHandler({
  param: z.object({ issueTypeScreenSchemeId: z.string() }),
  response: z.any(),
})

export const putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMappingHandler = defineHandler({
  param: z.object({ issueTypeScreenSchemeId: z.string() }),
  json: IssueTypeScreenSchemeMappingDetailsSchema,
  response: z.any(),
})

export const putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMappingDefaultHandler =
  defineHandler({
    param: z.object({ issueTypeScreenSchemeId: z.string() }),
    json: UpdateDefaultScreenSchemeSchema,
    response: z.any(),
  })

export const postRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMappingRemoveHandler =
  defineHandler({
    param: z.object({ issueTypeScreenSchemeId: z.string() }),
    json: IssueTypeIdsSchema,
    response: z.any(),
  })

export const getRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdProjectHandler = defineHandler({
  param: z.object({ issueTypeScreenSchemeId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    query: z.string().default('').exactOptional(),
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
  query: z.object({
    fieldName: z
      .string()
      .meta({ examples: ['reporter'] })
      .exactOptional(),
    fieldValue: z.string().exactOptional(),
    predicateName: z.string().exactOptional(),
    predicateValue: z.string().exactOptional(),
  }),
  response: AutoCompleteSuggestionsSchema,
})

export const getRestApi3JqlFunctionComputationHandler = defineHandler({
  query: z.object({
    functionKey: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(5000)
      .exactOptional(),
    orderBy: z.string().exactOptional(),
    filter: z.string().exactOptional(),
  }),
  response: PageBeanJqlFunctionPrecomputationBeanSchema,
})

export const postRestApi3JqlFunctionComputationHandler = defineHandler({
  json: JqlFunctionPrecomputationUpdateRequestBeanSchema,
  response: z.any(),
})

export const postRestApi3JqlMatchHandler = defineHandler({
  json: IssuesAndJQLQueriesSchema,
  response: IssueMatchesSchema,
})

export const postRestApi3JqlParseHandler = defineHandler({
  query: z.object({
    validation: z.enum(['strict', 'warn', 'none']).default('strict').exactOptional(),
  }),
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
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1000)
      .exactOptional(),
  }),
  response: PageBeanStringSchema,
})

export const getRestApi3LicenseApproximateLicenseCountHandler = defineHandler({
  response: LicenseMetricSchema,
})

export const getRestApi3LicenseApproximateLicenseCountProductApplicationKeyHandler = defineHandler({
  param: z.object({ applicationKey: z.string() }),
  response: LicenseMetricSchema,
})

export const getRestApi3MypermissionsHandler = defineHandler({
  query: z.object({
    projectKey: z.string().exactOptional(),
    projectId: z.string().exactOptional(),
    issueKey: z.string().exactOptional(),
    issueId: z.string().exactOptional(),
    permissions: z
      .string()
      .meta({ examples: ['BROWSE_PROJECTS,EDIT_ISSUES'] })
      .exactOptional(),
    projectUuid: z.string().exactOptional(),
    projectConfigurationUuid: z.string().exactOptional(),
    commentId: z.string().exactOptional(),
  }),
  response: PermissionsSchema,
})

export const getRestApi3MypreferencesHandler = defineHandler({
  query: z.object({ key: z.string() }),
  response: z.string(),
})

export const putRestApi3MypreferencesHandler = defineHandler({
  query: z.object({ key: z.string() }),
  json: z.string(),
  response: z.any(),
})

export const deleteRestApi3MypreferencesHandler = defineHandler({
  query: z.object({ key: z.string() }),
})

export const getRestApi3MypreferencesLocaleHandler = defineHandler({ response: LocaleSchema })

export const putRestApi3MypreferencesLocaleHandler = defineHandler({
  json: LocaleSchema,
  response: z.any(),
})

export const deleteRestApi3MypreferencesLocaleHandler = defineHandler({ response: z.any() })

export const getRestApi3MyselfHandler = defineHandler({
  query: z.object({ expand: z.string().exactOptional() }),
  response: UserSchema,
})

export const getRestApi3NotificationschemeHandler = defineHandler({
  query: z.object({
    startAt: z.string().default('0').exactOptional(),
    maxResults: z.string().default('50').exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    projectId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    onlyDefault: z.stringbool().default(false).exactOptional(),
    expand: z.string().exactOptional(),
  }),
  response: PageBeanNotificationSchemeSchema,
})

export const postRestApi3NotificationschemeHandler = defineHandler({
  json: CreateNotificationSchemeDetailsSchema,
  response: NotificationSchemeIdSchema,
})

export const getRestApi3NotificationschemeProjectHandler = defineHandler({
  query: z.object({
    startAt: z.string().default('0').exactOptional(),
    maxResults: z.string().default('50').exactOptional(),
    notificationSchemeId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    projectId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
  }),
  response: PageBeanNotificationSchemeAndProjectMappingJsonBeanSchema,
})

export const getRestApi3NotificationschemeIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: NotificationSchemeSchema,
})

export const putRestApi3NotificationschemeIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UpdateNotificationSchemeDetailsSchema,
  response: z.any(),
})

export const putRestApi3NotificationschemeIdNotificationHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: AddNotificationsDetailsSchema,
  response: z.any(),
})

export const deleteRestApi3NotificationschemeNotificationSchemeIdHandler = defineHandler({
  param: z.object({ notificationSchemeId: z.string() }),
  response: z.any(),
})

export const deleteRestApi3NotificationschemeNotificationSchemeIdNotificationNotificationIdHandler =
  defineHandler({
    param: z.object({ notificationSchemeId: z.string(), notificationId: z.string() }),
    response: z.any(),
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
  query: z.object({ expand: z.string().exactOptional() }),
  response: PermissionSchemesSchema,
})

export const postRestApi3PermissionschemeHandler = defineHandler({
  query: z.object({ expand: z.string().exactOptional() }),
  json: PermissionSchemeSchema,
  response: PermissionSchemeSchema,
})

export const getRestApi3PermissionschemeSchemeIdHandler = defineHandler({
  param: z.object({ schemeId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: PermissionSchemeSchema,
})

export const putRestApi3PermissionschemeSchemeIdHandler = defineHandler({
  param: z.object({ schemeId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ expand: z.string().exactOptional() }),
  json: PermissionSchemeSchema,
  response: PermissionSchemeSchema,
})

export const deleteRestApi3PermissionschemeSchemeIdHandler = defineHandler({
  param: z.object({ schemeId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getRestApi3PermissionschemeSchemeIdPermissionHandler = defineHandler({
  param: z.object({ schemeId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: PermissionGrantsSchema,
})

export const postRestApi3PermissionschemeSchemeIdPermissionHandler = defineHandler({
  param: z.object({ schemeId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ expand: z.string().exactOptional() }),
  json: PermissionGrantSchema,
  response: PermissionGrantSchema,
})

export const getRestApi3PermissionschemeSchemeIdPermissionPermissionIdHandler = defineHandler({
  param: z.object({
    schemeId: z.coerce.bigint().pipe(z.int64()),
    permissionId: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: PermissionGrantSchema,
})

export const deleteRestApi3PermissionschemeSchemeIdPermissionPermissionIdHandler = defineHandler({
  param: z.object({
    schemeId: z.coerce.bigint().pipe(z.int64()),
    permissionId: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const getRestApi3PriorityHandler = defineHandler({ response: z.array(PrioritySchema) })

export const postRestApi3PriorityHandler = defineHandler({
  json: CreatePriorityDetailsSchema,
  response: PriorityIdSchema,
})

export const putRestApi3PriorityDefaultHandler = defineHandler({
  json: SetDefaultPriorityRequestSchema,
  response: z.any(),
})

export const putRestApi3PriorityMoveHandler = defineHandler({
  json: ReorderIssuePrioritiesSchema,
  response: z.any(),
})

export const getRestApi3PrioritySearchHandler = defineHandler({
  query: z.object({
    startAt: z.string().default('0').exactOptional(),
    maxResults: z.string().default('50').exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    onlyDefault: z.stringbool().default(false).exactOptional(),
  }),
  response: PageBeanPrioritySchema,
})

export const getRestApi3PriorityIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: PrioritySchema,
})

export const putRestApi3PriorityIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UpdatePriorityDetailsSchema,
  response: z.any(),
})

export const deleteRestApi3PriorityIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ replaceWith: z.string() }),
})

export const getRestApi3ProjectHandler = defineHandler({
  query: z.object({
    expand: z.string().exactOptional(),
    recent: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    properties: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.array(ProjectSchema),
})

export const postRestApi3ProjectHandler = defineHandler({
  json: CreateProjectDetailsSchema,
  response: ProjectIdentifiersSchema,
})

export const getRestApi3ProjectRecentHandler = defineHandler({
  query: z.object({
    expand: z.string().exactOptional(),
    properties: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringListSchema),
      )
      .exactOptional(),
  }),
  response: z.array(ProjectSchema),
})

export const getRestApi3ProjectSearchHandler = defineHandler({
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    orderBy: z
      .enum([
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
      ])
      .default('key')
      .exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.coerce.bigint().pipe(z.int64()))
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    keys: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    query: z.string().exactOptional(),
    typeKey: z.string().exactOptional(),
    categoryId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    action: z.enum(['view', 'browse', 'edit']).default('view').exactOptional(),
    expand: z.string().exactOptional(),
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['live', 'archived', 'deleted']).default('live')),
      )
      .exactOptional(),
    properties: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringListSchema),
      )
      .exactOptional(),
    propertyQuery: z.string().exactOptional(),
  }),
  response: PageBeanProjectSchema,
})

export const getRestApi3ProjectTypeHandler = defineHandler({ response: z.array(ProjectTypeSchema) })

export const getRestApi3ProjectTypeAccessibleHandler = defineHandler({
  response: z.array(ProjectTypeSchema),
})

export const getRestApi3ProjectTypeProjectTypeKeyHandler = defineHandler({
  param: z.object({
    projectTypeKey: z.enum(['software', 'service_desk', 'business', 'product_discovery']),
  }),
  response: ProjectTypeSchema,
})

export const getRestApi3ProjectTypeProjectTypeKeyAccessibleHandler = defineHandler({
  param: z.object({
    projectTypeKey: z.enum(['software', 'service_desk', 'business', 'product_discovery']),
  }),
  response: ProjectTypeSchema,
})

export const getRestApi3ProjectProjectIdOrKeyHandler = defineHandler({
  param: z.object({ projectIdOrKey: z.string() }),
  query: z.object({
    expand: z.string().exactOptional(),
    properties: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: ProjectSchema,
})

export const putRestApi3ProjectProjectIdOrKeyHandler = defineHandler({
  param: z.object({ projectIdOrKey: z.string() }),
  query: z.object({ expand: z.string().exactOptional() }),
  json: UpdateProjectDetailsSchema,
  response: ProjectSchema,
})

export const deleteRestApi3ProjectProjectIdOrKeyHandler = defineHandler({
  param: z.object({ projectIdOrKey: z.string() }),
  query: z.object({ enableUndo: z.stringbool().default(false).exactOptional() }),
})

export const postRestApi3ProjectProjectIdOrKeyArchiveHandler = defineHandler({
  param: z.object({ projectIdOrKey: z.string() }),
  response: z.any(),
})

export const putRestApi3ProjectProjectIdOrKeyAvatarHandler = defineHandler({
  param: z.object({ projectIdOrKey: z.string() }),
  json: AvatarSchema,
  response: z.any(),
})

export const deleteRestApi3ProjectProjectIdOrKeyAvatarIdHandler = defineHandler({
  param: z.object({ projectIdOrKey: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
})

export const postRestApi3ProjectProjectIdOrKeyAvatar2Handler = defineHandler({
  param: z.object({ projectIdOrKey: z.string() }),
  query: z.object({
    x: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    y: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: AvatarSchema,
})

export const getRestApi3ProjectProjectIdOrKeyAvatarsHandler = defineHandler({
  param: z.object({ projectIdOrKey: z.string() }),
  response: ProjectAvatarsSchema,
})

export const getRestApi3ProjectProjectIdOrKeyComponentHandler = defineHandler({
  param: z.object({ projectIdOrKey: z.string() }),
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    orderBy: z
      .enum([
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
      ])
      .exactOptional(),
    query: z.string().exactOptional(),
  }),
  response: PageBeanComponentWithIssueCountSchema,
})

export const getRestApi3ProjectProjectIdOrKeyComponentsHandler = defineHandler({
  param: z.object({ projectIdOrKey: z.string() }),
  response: z.array(ProjectComponentSchema),
})

export const postRestApi3ProjectProjectIdOrKeyDeleteHandler = defineHandler({
  param: z.object({ projectIdOrKey: z.string() }),
})

export const getRestApi3ProjectProjectIdOrKeyFeaturesHandler = defineHandler({
  param: z.object({ projectIdOrKey: z.string() }),
  response: ContainerForProjectFeaturesSchema,
})

export const putRestApi3ProjectProjectIdOrKeyFeaturesFeatureKeyHandler = defineHandler({
  param: z.object({ projectIdOrKey: z.string(), featureKey: z.string() }),
  json: ProjectFeatureStateSchema,
  response: ContainerForProjectFeaturesSchema,
})

export const getRestApi3ProjectProjectIdOrKeyPropertiesHandler = defineHandler({
  param: z.object({ projectIdOrKey: z.string() }),
  response: PropertyKeysSchema,
})

export const getRestApi3ProjectProjectIdOrKeyPropertiesPropertyKeyHandler = defineHandler({
  param: z.object({ projectIdOrKey: z.string(), propertyKey: z.string() }),
  response: EntityPropertySchema,
})

export const putRestApi3ProjectProjectIdOrKeyPropertiesPropertyKeyHandler = defineHandler({
  param: z.object({ projectIdOrKey: z.string(), propertyKey: z.string() }),
  json: z.any(),
  response: z.any(),
})

export const deleteRestApi3ProjectProjectIdOrKeyPropertiesPropertyKeyHandler = defineHandler({
  param: z.object({ projectIdOrKey: z.string(), propertyKey: z.string() }),
})

export const postRestApi3ProjectProjectIdOrKeyRestoreHandler = defineHandler({
  param: z.object({ projectIdOrKey: z.string() }),
  response: ProjectSchema,
})

export const getRestApi3ProjectProjectIdOrKeyRoleHandler = defineHandler({
  param: z.object({ projectIdOrKey: z.string() }),
  response: z.record(z.string(), z.url()),
})

export const getRestApi3ProjectProjectIdOrKeyRoleIdHandler = defineHandler({
  param: z.object({ projectIdOrKey: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ excludeInactiveUsers: z.stringbool().default(false).exactOptional() }),
  response: ProjectRoleSchema,
})

export const putRestApi3ProjectProjectIdOrKeyRoleIdHandler = defineHandler({
  param: z.object({ projectIdOrKey: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  json: ProjectRoleActorsUpdateBeanSchema,
  response: ProjectRoleSchema,
})

export const postRestApi3ProjectProjectIdOrKeyRoleIdHandler = defineHandler({
  param: z.object({ projectIdOrKey: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  json: ActorsMapSchema,
  response: ProjectRoleSchema,
})

export const deleteRestApi3ProjectProjectIdOrKeyRoleIdHandler = defineHandler({
  param: z.object({ projectIdOrKey: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    user: z
      .string()
      .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
      .exactOptional(),
    group: z.string().exactOptional(),
    groupId: z.string().exactOptional(),
  }),
})

export const getRestApi3ProjectProjectIdOrKeyRoledetailsHandler = defineHandler({
  param: z.object({ projectIdOrKey: z.string() }),
  query: z.object({
    currentMember: z.stringbool().default(false).exactOptional(),
    excludeConnectAddons: z.stringbool().default(false).exactOptional(),
  }),
  response: z.array(ProjectRoleDetailsSchema),
})

export const getRestApi3ProjectProjectIdOrKeyStatusesHandler = defineHandler({
  param: z.object({ projectIdOrKey: z.string() }),
  response: z.array(IssueTypeWithStatusSchema),
})

export const putRestApi3ProjectProjectIdOrKeyTypeNewProjectTypeKeyHandler = defineHandler({
  param: z.object({
    projectIdOrKey: z.string(),
    newProjectTypeKey: z.enum(['software', 'service_desk', 'business']),
  }),
  response: ProjectSchema,
})

export const getRestApi3ProjectProjectIdOrKeyVersionHandler = defineHandler({
  param: z.object({ projectIdOrKey: z.string() }),
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    orderBy: z
      .enum([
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
      ])
      .exactOptional(),
    query: z.string().exactOptional(),
    status: z.string().exactOptional(),
    expand: z.string().exactOptional(),
  }),
  response: PageBeanVersionSchema,
})

export const getRestApi3ProjectProjectIdOrKeyVersionsHandler = defineHandler({
  param: z.object({ projectIdOrKey: z.string() }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.array(VersionSchema),
})

export const getRestApi3ProjectProjectIdEmailHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  response: ProjectEmailAddressSchema,
})

export const putRestApi3ProjectProjectIdEmailHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  json: ProjectEmailAddressSchema,
  response: z.any(),
})

export const getRestApi3ProjectProjectIdHierarchyHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  response: ProjectIssueTypeHierarchySchema,
})

export const getRestApi3ProjectProjectKeyOrIdIssuesecuritylevelschemeHandler = defineHandler({
  param: z.object({ projectKeyOrId: z.string() }),
  response: SecuritySchemeSchema,
})

export const getRestApi3ProjectProjectKeyOrIdNotificationschemeHandler = defineHandler({
  param: z.object({ projectKeyOrId: z.string() }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: NotificationSchemeSchema,
})

export const getRestApi3ProjectProjectKeyOrIdPermissionschemeHandler = defineHandler({
  param: z.object({ projectKeyOrId: z.string() }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: PermissionSchemeSchema,
})

export const putRestApi3ProjectProjectKeyOrIdPermissionschemeHandler = defineHandler({
  param: z.object({ projectKeyOrId: z.string() }),
  query: z.object({ expand: z.string().exactOptional() }),
  json: IdBeanSchema,
  response: PermissionSchemeSchema,
})

export const getRestApi3ProjectProjectKeyOrIdSecuritylevelHandler = defineHandler({
  param: z.object({ projectKeyOrId: z.string() }),
  response: ProjectIssueSecurityLevelsSchema,
})

export const getRestApi3ProjectCategoryHandler = defineHandler({
  response: z.array(ProjectCategorySchema),
})

export const postRestApi3ProjectCategoryHandler = defineHandler({
  json: ProjectCategorySchema,
  response: ProjectCategorySchema,
})

export const getRestApi3ProjectCategoryIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: ProjectCategorySchema,
})

export const putRestApi3ProjectCategoryIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: ProjectCategorySchema,
  response: UpdatedProjectCategorySchema,
})

export const deleteRestApi3ProjectCategoryIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
})

export const getRestApi3ProjectvalidateKeyHandler = defineHandler({
  query: z.object({
    key: z
      .string()
      .meta({ examples: ['HSP'] })
      .exactOptional(),
  }),
  response: ErrorCollectionSchema,
})

export const getRestApi3ProjectvalidateValidProjectKeyHandler = defineHandler({
  query: z.object({
    key: z
      .string()
      .meta({ examples: ['HSP'] })
      .exactOptional(),
  }),
  response: z.string(),
})

export const getRestApi3ProjectvalidateValidProjectNameHandler = defineHandler({
  query: z.object({ name: z.string() }),
  response: z.string(),
})

export const getRestApi3ResolutionHandler = defineHandler({ response: z.array(ResolutionSchema) })

export const postRestApi3ResolutionHandler = defineHandler({
  json: CreateResolutionDetailsSchema,
  response: ResolutionIdSchema,
})

export const putRestApi3ResolutionDefaultHandler = defineHandler({
  json: SetDefaultResolutionRequestSchema,
  response: z.any(),
})

export const putRestApi3ResolutionMoveHandler = defineHandler({
  json: ReorderIssueResolutionsRequestSchema,
  response: z.any(),
})

export const getRestApi3ResolutionSearchHandler = defineHandler({
  query: z.object({
    startAt: z.string().default('0').exactOptional(),
    maxResults: z.string().default('50').exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    onlyDefault: z.stringbool().default(false).exactOptional(),
  }),
  response: PageBeanResolutionJsonBeanSchema,
})

export const getRestApi3ResolutionIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResolutionSchema,
})

export const putRestApi3ResolutionIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UpdateResolutionDetailsSchema,
  response: z.any(),
})

export const deleteRestApi3ResolutionIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ replaceWith: z.string() }),
})

export const getRestApi3RoleHandler = defineHandler({ response: z.array(ProjectRoleSchema) })

export const postRestApi3RoleHandler = defineHandler({
  json: CreateUpdateRoleRequestBeanSchema,
  response: ProjectRoleSchema,
})

export const getRestApi3RoleIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: ProjectRoleSchema,
})

export const putRestApi3RoleIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: CreateUpdateRoleRequestBeanSchema,
  response: ProjectRoleSchema,
})

export const postRestApi3RoleIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: CreateUpdateRoleRequestBeanSchema,
  response: ProjectRoleSchema,
})

export const deleteRestApi3RoleIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ swap: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
})

export const getRestApi3RoleIdActorsHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: ProjectRoleSchema,
})

export const postRestApi3RoleIdActorsHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: ActorInputBeanSchema,
  response: ProjectRoleSchema,
})

export const deleteRestApi3RoleIdActorsHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    user: z
      .string()
      .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
      .exactOptional(),
    groupId: z.string().exactOptional(),
    group: z.string().exactOptional(),
  }),
  response: ProjectRoleSchema,
})

export const getRestApi3ScreensHandler = defineHandler({
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.coerce.bigint().pipe(z.int64()))
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    queryString: z.string().default('').exactOptional(),
    scope: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['GLOBAL', 'TEMPLATE', 'PROJECT']))
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    orderBy: z.enum(['name', '-name', '+name', 'id', '-id', '+id']).exactOptional(),
  }),
  response: PageBeanScreenSchema,
})

export const postRestApi3ScreensHandler = defineHandler({
  json: ScreenDetailsSchema,
  response: ScreenSchema,
})

export const postRestApi3ScreensAddToDefaultFieldIdHandler = defineHandler({
  param: z.object({ fieldId: z.string() }),
  response: z.any(),
})

export const putRestApi3ScreensScreenIdHandler = defineHandler({
  param: z.object({ screenId: z.coerce.bigint().pipe(z.int64()) }),
  json: UpdateScreenDetailsSchema,
  response: ScreenSchema,
})

export const deleteRestApi3ScreensScreenIdHandler = defineHandler({
  param: z.object({ screenId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getRestApi3ScreensScreenIdAvailableFieldsHandler = defineHandler({
  param: z.object({ screenId: z.coerce.bigint().pipe(z.int64()) }),
  response: z.array(ScreenableFieldSchema),
})

export const getRestApi3ScreensScreenIdTabsHandler = defineHandler({
  param: z.object({ screenId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ projectKey: z.string().exactOptional() }),
  response: z.array(ScreenableTabSchema),
})

export const postRestApi3ScreensScreenIdTabsHandler = defineHandler({
  param: z.object({ screenId: z.coerce.bigint().pipe(z.int64()) }),
  json: ScreenableTabSchema,
  response: ScreenableTabSchema,
})

export const putRestApi3ScreensScreenIdTabsTabIdHandler = defineHandler({
  param: z.object({
    screenId: z.coerce.bigint().pipe(z.int64()),
    tabId: z.coerce.bigint().pipe(z.int64()),
  }),
  json: ScreenableTabSchema,
  response: ScreenableTabSchema,
})

export const deleteRestApi3ScreensScreenIdTabsTabIdHandler = defineHandler({
  param: z.object({
    screenId: z.coerce.bigint().pipe(z.int64()),
    tabId: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const getRestApi3ScreensScreenIdTabsTabIdFieldsHandler = defineHandler({
  param: z.object({
    screenId: z.coerce.bigint().pipe(z.int64()),
    tabId: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ projectKey: z.string().exactOptional() }),
  response: z.array(ScreenableFieldSchema),
})

export const postRestApi3ScreensScreenIdTabsTabIdFieldsHandler = defineHandler({
  param: z.object({
    screenId: z.coerce.bigint().pipe(z.int64()),
    tabId: z.coerce.bigint().pipe(z.int64()),
  }),
  json: AddFieldBeanSchema,
  response: ScreenableFieldSchema,
})

export const deleteRestApi3ScreensScreenIdTabsTabIdFieldsIdHandler = defineHandler({
  param: z.object({
    screenId: z.coerce.bigint().pipe(z.int64()),
    tabId: z.coerce.bigint().pipe(z.int64()),
    id: z.string(),
  }),
})

export const postRestApi3ScreensScreenIdTabsTabIdFieldsIdMoveHandler = defineHandler({
  param: z.object({
    screenId: z.coerce.bigint().pipe(z.int64()),
    tabId: z.coerce.bigint().pipe(z.int64()),
    id: z.string(),
  }),
  json: MoveFieldBeanSchema,
  response: z.any(),
})

export const postRestApi3ScreensScreenIdTabsTabIdMovePosHandler = defineHandler({
  param: z.object({
    screenId: z.coerce.bigint().pipe(z.int64()),
    tabId: z.coerce.bigint().pipe(z.int64()),
    pos: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.any(),
})

export const getRestApi3ScreenschemeHandler = defineHandler({
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(25)
      .exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.coerce.bigint().pipe(z.int64()))
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    expand: z.string().default('').exactOptional(),
    queryString: z.string().default('').exactOptional(),
    orderBy: z.enum(['name', '-name', '+name', 'id', '-id', '+id']).exactOptional(),
  }),
  response: PageBeanScreenSchemeSchema,
})

export const postRestApi3ScreenschemeHandler = defineHandler({
  json: ScreenSchemeDetailsSchema,
  response: ScreenSchemeIdSchema,
})

export const putRestApi3ScreenschemeScreenSchemeIdHandler = defineHandler({
  param: z.object({ screenSchemeId: z.string() }),
  json: UpdateScreenSchemeDetailsSchema,
  response: z.any(),
})

export const deleteRestApi3ScreenschemeScreenSchemeIdHandler = defineHandler({
  param: z.object({ screenSchemeId: z.string() }),
})

export const getRestApi3SearchHandler = defineHandler({
  query: z.object({
    jql: z
      .string()
      .meta({ examples: ['project = HSP'] })
      .exactOptional(),
    startAt: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    validateQuery: z
      .enum(['strict', 'warn', 'none', 'true', 'false'])
      .default('strict')
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().default('*navigable')),
      )
      .exactOptional(),
    expand: z.string().exactOptional(),
    properties: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    fieldsByKeys: z.stringbool().default(false).exactOptional(),
  }),
  response: SearchResultsSchema,
})

export const postRestApi3SearchHandler = defineHandler({
  json: SearchRequestBeanSchema,
  response: SearchResultsSchema,
})

export const getRestApi3SecuritylevelIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SecurityLevelSchema,
})

export const getRestApi3ServerInfoHandler = defineHandler({ response: ServerInformationSchema })

export const getRestApi3SettingsColumnsHandler = defineHandler({
  response: z.array(ColumnItemSchema),
})

export const putRestApi3SettingsColumnsHandler = defineHandler({
  form: z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
  response: z.any(),
})

export const getRestApi3StatusHandler = defineHandler({ response: z.array(StatusDetailsSchema) })

export const getRestApi3StatusIdOrNameHandler = defineHandler({
  param: z.object({ idOrName: z.string() }),
  response: StatusDetailsSchema,
})

export const getRestApi3StatuscategoryHandler = defineHandler({
  response: z.array(StatusCategorySchema),
})

export const getRestApi3StatuscategoryIdOrKeyHandler = defineHandler({
  param: z.object({ idOrKey: z.string() }),
  response: StatusCategorySchema,
})

export const getRestApi3StatusesHandler = defineHandler({
  query: z.object({
    expand: z.string().exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.array(JiraStatusSchema),
})

export const putRestApi3StatusesHandler = defineHandler({
  json: StatusUpdateRequestSchema,
  response: z.any(),
})

export const postRestApi3StatusesHandler = defineHandler({
  json: StatusCreateRequestSchema,
  response: z.array(JiraStatusSchema),
})

export const deleteRestApi3StatusesHandler = defineHandler({
  query: z.object({
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.any(),
})

export const getRestApi3StatusesSearchHandler = defineHandler({
  query: z.object({
    expand: z.string().exactOptional(),
    projectId: z.string().exactOptional(),
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(200)
      .exactOptional(),
    searchString: z.string().max(255).exactOptional(),
    statusCategory: z.string().exactOptional(),
  }),
  response: PageOfStatusesSchema,
})

export const getRestApi3TaskTaskIdHandler = defineHandler({
  param: z.object({ taskId: z.string() }),
  response: TaskProgressBeanObjectSchema,
})

export const postRestApi3TaskTaskIdCancelHandler = defineHandler({
  param: z.object({ taskId: z.string() }),
  response: z.any(),
})

export const getRestApi3UiModificationsHandler = defineHandler({
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    expand: z.string().exactOptional(),
  }),
  response: PageBeanUiModificationDetailsSchema,
})

export const postRestApi3UiModificationsHandler = defineHandler({
  json: CreateUiModificationDetailsSchema,
  response: UiModificationIdentifiersSchema,
})

export const putRestApi3UiModificationsUiModificationIdHandler = defineHandler({
  param: z.object({ uiModificationId: z.string() }),
  json: UpdateUiModificationDetailsSchema,
  response: z.any(),
})

export const deleteRestApi3UiModificationsUiModificationIdHandler = defineHandler({
  param: z.object({ uiModificationId: z.string() }),
  response: z.any(),
})

export const getRestApi3UniversalAvatarTypeTypeOwnerEntityIdHandler = defineHandler({
  param: z.object({ type: z.enum(['project', 'issuetype']), entityId: z.string() }),
  response: AvatarsSchema,
})

export const postRestApi3UniversalAvatarTypeTypeOwnerEntityIdHandler = defineHandler({
  param: z.object({ type: z.enum(['project', 'issuetype']), entityId: z.string() }),
  query: z.object({
    x: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    y: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    size: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: AvatarSchema,
})

export const deleteRestApi3UniversalAvatarTypeTypeOwnerOwningObjectIdAvatarIdHandler =
  defineHandler({
    param: z.object({
      type: z.enum(['project', 'issuetype']),
      owningObjectId: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
    }),
  })

export const getRestApi3UniversalAvatarViewTypeTypeHandler = defineHandler({
  param: z.object({ type: z.enum(['issuetype', 'project']) }),
  query: z.object({
    size: z.enum(['xsmall', 'small', 'medium', 'large', 'xlarge']).exactOptional(),
    format: z.enum(['png', 'svg']).exactOptional(),
  }),
  response: z.object({}),
})

export const getRestApi3UniversalAvatarViewTypeTypeAvatarIdHandler = defineHandler({
  param: z.object({
    type: z.enum(['issuetype', 'project']),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({
    size: z.enum(['xsmall', 'small', 'medium', 'large', 'xlarge']).exactOptional(),
    format: z.enum(['png', 'svg']).exactOptional(),
  }),
  response: z.object({}),
})

export const getRestApi3UniversalAvatarViewTypeTypeOwnerEntityIdHandler = defineHandler({
  param: z.object({ type: z.enum(['issuetype', 'project']), entityId: z.string() }),
  query: z.object({
    size: z.enum(['xsmall', 'small', 'medium', 'large', 'xlarge']).exactOptional(),
    format: z.enum(['png', 'svg']).exactOptional(),
  }),
  response: z.object({}),
})

export const getRestApi3UserHandler = defineHandler({
  query: z.object({
    accountId: z
      .string()
      .max(128)
      .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
      .exactOptional(),
    username: z.string().exactOptional(),
    key: z.string().exactOptional(),
    expand: z.string().exactOptional(),
  }),
  response: UserSchema,
})

export const postRestApi3UserHandler = defineHandler({
  json: NewUserDetailsSchema,
  response: UserSchema,
})

export const deleteRestApi3UserHandler = defineHandler({
  query: z.object({
    accountId: z
      .string()
      .max(128)
      .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
    username: z.string().exactOptional(),
    key: z.string().exactOptional(),
  }),
})

export const getRestApi3UserAssignableMultiProjectSearchHandler = defineHandler({
  query: z.object({
    query: z
      .string()
      .meta({ examples: ['query'] })
      .exactOptional(),
    username: z.string().exactOptional(),
    accountId: z.string().max(128).exactOptional(),
    projectKeys: z.string(),
    startAt: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: z.array(UserSchema),
})

export const getRestApi3UserAssignableSearchHandler = defineHandler({
  query: z.object({
    query: z
      .string()
      .meta({ examples: ['query'] })
      .exactOptional(),
    sessionId: z.string().exactOptional(),
    username: z.string().exactOptional(),
    accountId: z.string().max(128).exactOptional(),
    project: z.string().exactOptional(),
    issueKey: z.string().exactOptional(),
    startAt: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    actionDescriptorId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    recommend: z.stringbool().default(false).exactOptional(),
  }),
  response: z.array(UserSchema),
})

export const getRestApi3UserBulkHandler = defineHandler({
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    username: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    key: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    accountId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .max(128)
            .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        ),
      )
      .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
  }),
  response: PageBeanUserSchema,
})

export const getRestApi3UserBulkMigrationHandler = defineHandler({
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    username: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    key: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.array(UserMigrationBeanSchema),
})

export const getRestApi3UserColumnsHandler = defineHandler({
  query: z.object({
    accountId: z
      .string()
      .max(128)
      .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
      .exactOptional(),
    username: z.string().exactOptional(),
  }),
  response: z.array(ColumnItemSchema),
})

export const putRestApi3UserColumnsHandler = defineHandler({
  query: z.object({
    accountId: z
      .string()
      .max(128)
      .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
      .exactOptional(),
  }),
  form: z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
  response: z.any(),
})

export const deleteRestApi3UserColumnsHandler = defineHandler({
  query: z.object({
    accountId: z
      .string()
      .max(128)
      .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
      .exactOptional(),
    username: z.string().exactOptional(),
  }),
})

export const getRestApi3UserEmailHandler = defineHandler({
  query: z.object({ accountId: z.string().max(128) }),
  response: UnrestrictedUserEmailSchema,
})

export const getRestApi3UserEmailBulkHandler = defineHandler({
  query: z.object({
    accountId: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string().max(128)),
    ),
  }),
  response: UnrestrictedUserEmailSchema,
})

export const getRestApi3UserGroupsHandler = defineHandler({
  query: z.object({
    accountId: z
      .string()
      .max(128)
      .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
    username: z.string().exactOptional(),
    key: z.string().exactOptional(),
  }),
  response: z.array(GroupNameSchema),
})

export const getRestApi3UserPermissionSearchHandler = defineHandler({
  query: z.object({
    query: z
      .string()
      .meta({ examples: ['query'] })
      .exactOptional(),
    username: z.string().exactOptional(),
    accountId: z.string().max(128).exactOptional(),
    permissions: z.string(),
    issueKey: z.string().exactOptional(),
    projectKey: z.string().exactOptional(),
    startAt: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: z.array(UserSchema),
})

export const getRestApi3UserPickerHandler = defineHandler({
  query: z.object({
    query: z.string(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    showAvatar: z.stringbool().default(false).exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    excludeAccountIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    avatarSize: z.string().exactOptional(),
    excludeConnectUsers: z.stringbool().default(false).exactOptional(),
  }),
  response: FoundUsersSchema,
})

export const getRestApi3UserPropertiesHandler = defineHandler({
  query: z.object({
    accountId: z
      .string()
      .max(128)
      .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
      .exactOptional(),
    userKey: z.string().exactOptional(),
    username: z.string().exactOptional(),
  }),
  response: PropertyKeysSchema,
})

export const getRestApi3UserPropertiesPropertyKeyHandler = defineHandler({
  param: z.object({ propertyKey: z.string() }),
  query: z.object({
    accountId: z
      .string()
      .max(128)
      .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
      .exactOptional(),
    userKey: z.string().exactOptional(),
    username: z.string().exactOptional(),
  }),
  response: EntityPropertySchema,
})

export const putRestApi3UserPropertiesPropertyKeyHandler = defineHandler({
  param: z.object({ propertyKey: z.string() }),
  query: z.object({
    accountId: z
      .string()
      .max(128)
      .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
      .exactOptional(),
    userKey: z.string().exactOptional(),
    username: z.string().exactOptional(),
  }),
  json: z.any(),
  response: z.any(),
})

export const deleteRestApi3UserPropertiesPropertyKeyHandler = defineHandler({
  param: z.object({ propertyKey: z.string() }),
  query: z.object({
    accountId: z
      .string()
      .max(128)
      .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
      .exactOptional(),
    userKey: z.string().exactOptional(),
    username: z.string().exactOptional(),
  }),
})

export const getRestApi3UserSearchHandler = defineHandler({
  query: z.object({
    query: z
      .string()
      .meta({ examples: ['query'] })
      .exactOptional(),
    username: z.string().exactOptional(),
    accountId: z.string().max(128).exactOptional(),
    startAt: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    property: z.string().exactOptional(),
  }),
  response: z.array(UserSchema),
})

export const getRestApi3UserSearchQueryHandler = defineHandler({
  query: z.object({
    query: z.string(),
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
  }),
  response: PageBeanUserSchema,
})

export const getRestApi3UserSearchQueryKeyHandler = defineHandler({
  query: z.object({
    query: z.string(),
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
  }),
  response: PageBeanUserKeySchema,
})

export const getRestApi3UserViewissueSearchHandler = defineHandler({
  query: z.object({
    query: z
      .string()
      .meta({ examples: ['query'] })
      .exactOptional(),
    username: z.string().exactOptional(),
    accountId: z.string().max(128).exactOptional(),
    issueKey: z.string().exactOptional(),
    projectKey: z.string().exactOptional(),
    startAt: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: z.array(UserSchema),
})

export const getRestApi3UsersHandler = defineHandler({
  query: z.object({
    startAt: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: z.array(UserSchema),
})

export const getRestApi3UsersSearchHandler = defineHandler({
  query: z.object({
    startAt: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: z.array(UserSchema),
})

export const postRestApi3VersionHandler = defineHandler({
  json: VersionSchema,
  response: VersionSchema,
})

export const getRestApi3VersionIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: VersionSchema,
})

export const putRestApi3VersionIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: VersionSchema,
  response: VersionSchema,
})

export const deleteRestApi3VersionIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    moveFixIssuesTo: z.string().exactOptional(),
    moveAffectedIssuesTo: z.string().exactOptional(),
  }),
})

export const putRestApi3VersionIdMergetoMoveIssuesToHandler = defineHandler({
  param: z.object({ id: z.string(), moveIssuesTo: z.string() }),
  response: z.any(),
})

export const postRestApi3VersionIdMoveHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: VersionMoveBeanSchema,
  response: VersionSchema,
})

export const getRestApi3VersionIdRelatedIssueCountsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: VersionIssueCountsSchema,
})

export const postRestApi3VersionIdRemoveAndSwapHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: DeleteAndReplaceVersionBeanSchema,
  response: z.any(),
})

export const getRestApi3VersionIdUnresolvedIssueCountHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: VersionUnresolvedIssuesCountSchema,
})

export const getRestApi3WebhookHandler = defineHandler({
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
  }),
  response: PageBeanWebhookSchema,
})

export const postRestApi3WebhookHandler = defineHandler({
  json: WebhookRegistrationDetailsSchema,
  response: ContainerForRegisteredWebhooksSchema,
})

export const deleteRestApi3WebhookHandler = defineHandler({ json: ContainerForWebhookIDsSchema })

export const getRestApi3WebhookFailedHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    after: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: FailedWebhooksSchema,
})

export const putRestApi3WebhookRefreshHandler = defineHandler({
  json: ContainerForWebhookIDsSchema,
  response: WebhooksExpirationDateSchema,
})

export const getRestApi3WorkflowHandler = defineHandler({
  query: z.object({ workflowName: z.string().exactOptional() }),
  response: z.array(DeprecatedWorkflowSchema),
})

export const postRestApi3WorkflowHandler = defineHandler({
  json: CreateWorkflowDetailsSchema,
  response: WorkflowIDsSchema,
})

export const getRestApi3WorkflowRuleConfigHandler = defineHandler({
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().max(50),
      )
      .default(10)
      .exactOptional(),
    types: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(z.enum(['postfunction', 'condition', 'validator']))
        .refine((val) => new Set(val).size === val.length),
    ),
    keys: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    workflowNames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(50)).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    withTags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(20)).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    draft: z.stringbool().exactOptional(),
    expand: z.string().exactOptional(),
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
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    workflowName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    expand: z.string().exactOptional(),
    queryString: z.string().exactOptional(),
    orderBy: z
      .enum([
        'name',
        '-name',
        '+name',
        'created',
        '-created',
        '+created',
        'updated',
        '+updated',
        '-updated',
      ])
      .exactOptional(),
    isActive: z.stringbool().exactOptional(),
  }),
  response: PageBeanWorkflowSchema,
})

export const getRestApi3WorkflowTransitionsTransitionIdPropertiesHandler = defineHandler({
  param: z.object({ transitionId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    includeReservedKeys: z.stringbool().default(false).exactOptional(),
    key: z.string().exactOptional(),
    workflowName: z.string(),
    workflowMode: z.enum(['live', 'draft']).default('live').exactOptional(),
  }),
  response: WorkflowTransitionPropertySchema,
})

export const putRestApi3WorkflowTransitionsTransitionIdPropertiesHandler = defineHandler({
  param: z.object({ transitionId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    key: z.string(),
    workflowName: z.string(),
    workflowMode: z.enum(['live', 'draft']).exactOptional(),
  }),
  json: WorkflowTransitionPropertySchema,
  response: WorkflowTransitionPropertySchema,
})

export const postRestApi3WorkflowTransitionsTransitionIdPropertiesHandler = defineHandler({
  param: z.object({ transitionId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    key: z.string(),
    workflowName: z.string(),
    workflowMode: z.enum(['live', 'draft']).default('live').exactOptional(),
  }),
  json: WorkflowTransitionPropertySchema,
  response: WorkflowTransitionPropertySchema,
})

export const deleteRestApi3WorkflowTransitionsTransitionIdPropertiesHandler = defineHandler({
  param: z.object({ transitionId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    key: z.string(),
    workflowName: z.string(),
    workflowMode: z.enum(['live', 'draft']).exactOptional(),
  }),
})

export const deleteRestApi3WorkflowEntityIdHandler = defineHandler({
  param: z.object({ entityId: z.string() }),
})

export const getRestApi3WorkflowschemeHandler = defineHandler({
  query: z.object({
    startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: PageBeanWorkflowSchemeSchema,
})

export const postRestApi3WorkflowschemeHandler = defineHandler({
  json: WorkflowSchemeSchema,
  response: WorkflowSchemeSchema,
})

export const getRestApi3WorkflowschemeProjectHandler = defineHandler({
  query: z.object({
    projectId: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ examples: [10010] }),
        )
        .min(1)
        .max(100)
        .refine((val) => new Set(val).size === val.length),
    ),
  }),
  response: ContainerOfWorkflowSchemeAssociationsSchema,
})

export const putRestApi3WorkflowschemeProjectHandler = defineHandler({
  json: WorkflowSchemeProjectAssociationSchema,
  response: z.any(),
})

export const getRestApi3WorkflowschemeIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ returnDraftIfExists: z.stringbool().default(false).exactOptional() }),
  response: WorkflowSchemeSchema,
})

export const putRestApi3WorkflowschemeIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: WorkflowSchemeSchema,
  response: WorkflowSchemeSchema,
})

export const deleteRestApi3WorkflowschemeIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: z.any(),
})

export const postRestApi3WorkflowschemeIdCreatedraftHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: WorkflowSchemeSchema,
})

export const getRestApi3WorkflowschemeIdDefaultHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ returnDraftIfExists: z.stringbool().default(false).exactOptional() }),
  response: DefaultWorkflowSchema,
})

export const putRestApi3WorkflowschemeIdDefaultHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: DefaultWorkflowSchema,
  response: WorkflowSchemeSchema,
})

export const deleteRestApi3WorkflowschemeIdDefaultHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ updateDraftIfNeeded: z.stringbool().exactOptional() }),
  response: WorkflowSchemeSchema,
})

export const getRestApi3WorkflowschemeIdDraftHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: WorkflowSchemeSchema,
})

export const putRestApi3WorkflowschemeIdDraftHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: WorkflowSchemeSchema,
  response: WorkflowSchemeSchema,
})

export const deleteRestApi3WorkflowschemeIdDraftHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
})

export const getRestApi3WorkflowschemeIdDraftDefaultHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: DefaultWorkflowSchema,
})

export const putRestApi3WorkflowschemeIdDraftDefaultHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: DefaultWorkflowSchema,
  response: WorkflowSchemeSchema,
})

export const deleteRestApi3WorkflowschemeIdDraftDefaultHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: WorkflowSchemeSchema,
})

export const getRestApi3WorkflowschemeIdDraftIssuetypeIssueTypeHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()), issueType: z.string() }),
  response: IssueTypeWorkflowMappingSchema,
})

export const putRestApi3WorkflowschemeIdDraftIssuetypeIssueTypeHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()), issueType: z.string() }),
  json: IssueTypeWorkflowMappingSchema,
  response: WorkflowSchemeSchema,
})

export const deleteRestApi3WorkflowschemeIdDraftIssuetypeIssueTypeHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()), issueType: z.string() }),
  response: WorkflowSchemeSchema,
})

export const postRestApi3WorkflowschemeIdDraftPublishHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ validateOnly: z.stringbool().default(false).exactOptional() }),
  json: PublishDraftWorkflowSchemeSchema,
})

export const getRestApi3WorkflowschemeIdDraftWorkflowHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ workflowName: z.string().exactOptional() }),
  response: IssueTypesWorkflowMappingSchema,
})

export const putRestApi3WorkflowschemeIdDraftWorkflowHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ workflowName: z.string() }),
  json: IssueTypesWorkflowMappingSchema,
  response: WorkflowSchemeSchema,
})

export const deleteRestApi3WorkflowschemeIdDraftWorkflowHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ workflowName: z.string() }),
})

export const getRestApi3WorkflowschemeIdIssuetypeIssueTypeHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()), issueType: z.string() }),
  query: z.object({ returnDraftIfExists: z.stringbool().default(false).exactOptional() }),
  response: IssueTypeWorkflowMappingSchema,
})

export const putRestApi3WorkflowschemeIdIssuetypeIssueTypeHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()), issueType: z.string() }),
  json: IssueTypeWorkflowMappingSchema,
  response: WorkflowSchemeSchema,
})

export const deleteRestApi3WorkflowschemeIdIssuetypeIssueTypeHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()), issueType: z.string() }),
  query: z.object({ updateDraftIfNeeded: z.stringbool().exactOptional() }),
  response: WorkflowSchemeSchema,
})

export const getRestApi3WorkflowschemeIdWorkflowHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    workflowName: z.string().exactOptional(),
    returnDraftIfExists: z.stringbool().default(false).exactOptional(),
  }),
  response: IssueTypesWorkflowMappingSchema,
})

export const putRestApi3WorkflowschemeIdWorkflowHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ workflowName: z.string() }),
  json: IssueTypesWorkflowMappingSchema,
  response: WorkflowSchemeSchema,
})

export const deleteRestApi3WorkflowschemeIdWorkflowHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    workflowName: z.string(),
    updateDraftIfNeeded: z.stringbool().exactOptional(),
  }),
})

export const getRestApi3WorklogDeletedHandler = defineHandler({
  query: z.object({ since: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional() }),
  response: ChangedWorklogsSchema,
})

export const postRestApi3WorklogListHandler = defineHandler({
  query: z.object({ expand: z.string().default('').exactOptional() }),
  json: WorklogIdsRequestBeanSchema,
  response: z.array(WorklogSchema),
})

export const getRestApi3WorklogUpdatedHandler = defineHandler({
  query: z.object({
    since: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    expand: z.string().default('').exactOptional(),
  }),
  response: ChangedWorklogsSchema,
})

export const getRestAtlassianConnect1AddonsAddonKeyPropertiesHandler = defineHandler({
  param: z.object({ addonKey: z.string() }),
  response: PropertyKeysSchema,
})

export const getRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKeyHandler = defineHandler({
  param: z.object({ addonKey: z.string(), propertyKey: z.string() }),
  response: EntityPropertySchema,
})

export const putRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKeyHandler = defineHandler({
  param: z.object({ addonKey: z.string(), propertyKey: z.string() }),
  json: z.any(),
  response: OperationMessageSchema,
})

export const deleteRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKeyHandler = defineHandler({
  param: z.object({ addonKey: z.string(), propertyKey: z.string() }),
})

export const getRestAtlassianConnect1AppModuleDynamicHandler = defineHandler({
  response: ConnectModulesSchema,
})

export const postRestAtlassianConnect1AppModuleDynamicHandler = defineHandler({
  json: ConnectModulesSchema,
})

export const deleteRestAtlassianConnect1AppModuleDynamicHandler = defineHandler({
  query: z.object({
    moduleKey: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const putRestAtlassianConnect1MigrationFieldHandler = defineHandler({
  header: z.object({ 'atlassian-transfer-id': z.uuid() }),
  json: ConnectCustomFieldValuesSchema,
  response: z.any(),
})

export const putRestAtlassianConnect1MigrationPropertiesEntityTypeHandler = defineHandler({
  param: z.object({
    entityType: z.enum([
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
  header: z.object({ 'atlassian-transfer-id': z.uuid() }),
  json: z.array(EntityPropertyDetailsSchema).min(1).max(50),
})

export const postRestAtlassianConnect1MigrationWorkflowRuleSearchHandler = defineHandler({
  header: z.object({ 'atlassian-transfer-id': z.uuid() }),
  json: WorkflowRulesSearchSchema,
  response: WorkflowRulesSearchDetailsSchema,
})
