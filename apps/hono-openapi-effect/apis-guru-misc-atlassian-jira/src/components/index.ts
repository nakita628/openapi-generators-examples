import { Effect, Schema, SchemaTransformation } from 'effect'

export const ActorInputBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    group: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The name of the group to add as a default actor. This parameter cannot be used with the `groupId` parameter. As a group\'s name can change,use of `groupId` is recommended. This parameter accepts a comma-separated list. For example, `"group":["project-admin", "jira-developers"]`.',
      }),
    ),
    groupId: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The ID of the group to add as a default actor. This parameter cannot be used with the `group` parameter This parameter accepts a comma-separated list. For example, `"groupId":["77f6ab39-e755-4570-a6ae-2d7a8df0bcb8", "0c011f85-69ed-49c4-a801-3b18d0f771bc"]`.',
      }),
    ),
    user: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The account IDs of the users to add as default actors. This parameter accepts a comma-separated list. For example, `"user":["5b10a2844c20165700ede21g", "5b109f2e9729b51b54dc274d"]`.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['group', 'groupId', 'user'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ActorInputBean' })

export type ActorInputBean = Schema.Schema.Type<typeof ActorInputBeanSchema>

export const ActorsMapSchema = Schema.StructWithRest(
  Schema.Struct({
    group: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "The name of the group to add. This parameter cannot be used with the `groupId` parameter. As a group's name can change, use of `groupId` is recommended.",
      }),
    ),
    groupId: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The ID of the group to add. This parameter cannot be used with the `group` parameter.',
      }),
    ),
    user: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The user account ID of the user to add.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['group', 'groupId', 'user'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ActorsMap' })

export type ActorsMap = Schema.Schema.Type<typeof ActorsMapSchema>

export const AddFieldBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    fieldId: Schema.String.annotate({ description: 'The ID of the field to add.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['fieldId'].includes(key))))
  .annotate({ identifier: 'AddFieldBean' })

export type AddFieldBean = Schema.Schema.Type<typeof AddFieldBeanSchema>

export const AddGroupBeanSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the group.' }),
}).annotate({ identifier: 'AddGroupBean' })

export type AddGroupBean = Schema.Schema.Type<typeof AddGroupBeanSchema>

export const NotificationSchemeEventTypeIdSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the notification scheme event.',
    writeOnly: true,
  }),
})
  .annotate({
    description: 'The ID of an event that is being mapped to notifications.',
    writeOnly: true,
  })
  .annotate({ identifier: 'NotificationSchemeEventTypeId' })

export type NotificationSchemeEventTypeId = Schema.Schema.Type<
  typeof NotificationSchemeEventTypeIdSchema
>

export const NotificationSchemeNotificationDetailsSchema = Schema.Struct({
  notificationType: Schema.String.annotate({
    description: 'The notification type, e.g `CurrentAssignee`, `Group`, `EmailAddress`.',
    writeOnly: true,
  }),
  parameter: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value corresponding to the specified notification type.',
      writeOnly: true,
    }),
  ),
})
  .annotate({
    description: 'Details of a notification within a notification scheme.',
    writeOnly: true,
  })
  .annotate({ identifier: 'NotificationSchemeNotificationDetails' })

export type NotificationSchemeNotificationDetails = Schema.Schema.Type<
  typeof NotificationSchemeNotificationDetailsSchema
>

export const NotificationSchemeEventDetailsSchema = Schema.Struct({
  event: NotificationSchemeEventTypeIdSchema.annotate({ description: 'The ID of the event.' }),
  notifications: Schema.Array(NotificationSchemeNotificationDetailsSchema).annotate({
    description: 'The list of notifications mapped to a specified event.',
    writeOnly: true,
  }),
})
  .annotate({ description: 'Details of a notification scheme event.', writeOnly: true })
  .annotate({ identifier: 'NotificationSchemeEventDetails' })

export type NotificationSchemeEventDetails = Schema.Schema.Type<
  typeof NotificationSchemeEventDetailsSchema
>

export const AddNotificationsDetailsSchema = Schema.Struct({
  notificationSchemeEvents: Schema.Array(NotificationSchemeEventDetailsSchema).annotate({
    description: 'The list of notifications which should be added to the notification scheme.',
    writeOnly: true,
  }),
})
  .annotate({
    description: 'Details of notifications which should be added to the notification scheme.',
  })
  .annotate({ identifier: 'AddNotificationsDetails' })

export type AddNotificationsDetails = Schema.Schema.Type<typeof AddNotificationsDetailsSchema>

export const AnnouncementBannerConfigurationSchema = Schema.StructWithRest(
  Schema.Struct({
    hashId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Hash of the banner data. The client detects updates by comparing hash IDs.',
        readOnly: true,
      }),
    ),
    isDismissible: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Flag indicating if the announcement banner can be dismissed by the user.',
        readOnly: true,
      }),
    ),
    isEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Flag indicating if the announcement banner is enabled or not.',
        readOnly: true,
      }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The text on the announcement banner.',
        readOnly: true,
      }),
    ),
    visibility: Schema.optionalKey(
      Schema.Literals(['PUBLIC', 'PRIVATE']).annotate({
        description: 'Visibility of the announcement banner.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['hashId', 'isDismissible', 'isEnabled', 'message', 'visibility'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Announcement banner configuration.' })
  .annotate({ identifier: 'AnnouncementBannerConfiguration' })

export type AnnouncementBannerConfiguration = Schema.Schema.Type<
  typeof AnnouncementBannerConfigurationSchema
>

export const AnnouncementBannerConfigurationUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    isDismissible: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Flag indicating if the announcement banner can be dismissed by the user.',
      }),
    ),
    isEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Flag indicating if the announcement banner is enabled or not.',
      }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({ description: 'The text on the announcement banner.' }),
    ),
    visibility: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Visibility of the announcement banner. Can be public or private.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isDismissible', 'isEnabled', 'message', 'visibility'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Configuration of the announcement banner.', writeOnly: true })
  .annotate({ identifier: 'AnnouncementBannerConfigurationUpdate' })

export type AnnouncementBannerConfigurationUpdate = Schema.Schema.Type<
  typeof AnnouncementBannerConfigurationUpdateSchema
>

export const ApplicationSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the application. Used in conjunction with the (remote) object icon title to display a tooltip for the link\'s icon. The tooltip takes the format "\\[application name\\] icon title". Blank items are excluded from the tooltip title. If both items are blank, the icon tooltop displays as "Web Link". Grouping and sorting of links may place links without an application name last.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name-spaced type of the application, used by registered rendering apps.',
    }),
  ),
})
  .annotate({ description: 'The application the linked item is in.' })
  .annotate({ identifier: 'Application' })

export type Application = Schema.Schema.Type<typeof ApplicationSchema>

export const ApplicationPropertySchema = Schema.StructWithRest(
  Schema.Struct({
    allowedValues: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'The allowed values, if applicable.' }),
    ),
    defaultValue: Schema.optionalKey(
      Schema.String.annotate({ description: 'The default value of the application property.' }),
    ),
    desc: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the application property.' }),
    ),
    example: Schema.optionalKey(Schema.String),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ID of the application property. The ID and key are the same.',
      }),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The key of the application property. The ID and key are the same.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the application property.' }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({ description: 'The data type of the application property.' }),
    ),
    value: Schema.optionalKey(Schema.String.annotate({ description: 'The new value.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'allowedValues',
          'defaultValue',
          'desc',
          'example',
          'id',
          'key',
          'name',
          'type',
          'value',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details of an application property.' })
  .annotate({ identifier: 'ApplicationProperty' })

export type ApplicationProperty = Schema.Schema.Type<typeof ApplicationPropertySchema>

export const GroupNameSchema = Schema.StructWithRest(
  Schema.Struct({
    groupId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The ID of the group, which uniquely identifies the group across all Atlassian products. For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*.',
      }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of group.' })),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL for these group details.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['groupId', 'name', 'self'].includes(key)),
    ),
  )
  .annotate({ description: 'Details about a group.' })
  .annotate({ identifier: 'GroupName' })

export type GroupName = Schema.Schema.Type<typeof GroupNameSchema>

export const ApplicationRoleSchema = Schema.StructWithRest(
  Schema.Struct({
    defaultGroups: Schema.optionalKey(
      Schema.Array(Schema.String)
        .check(Schema.isUnique())
        .annotate({
          description:
            "The groups that are granted default access for this application role. As a group's name can change, use of `defaultGroupsDetails` is recommended to identify a groups.",
        }),
    ),
    defaultGroupsDetails: Schema.optionalKey(
      Schema.Array(GroupNameSchema).annotate({
        description: 'The groups that are granted default access for this application role.',
      }),
    ),
    defined: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Deprecated.' })),
    groupDetails: Schema.optionalKey(
      Schema.Array(GroupNameSchema).annotate({
        description: 'The groups associated with the application role.',
      }),
    ),
    groups: Schema.optionalKey(
      Schema.Array(Schema.String)
        .check(Schema.isUnique())
        .annotate({
          description:
            "The groups associated with the application role. As a group's name can change, use of `groupDetails` is recommended to identify a groups.",
        }),
    ),
    hasUnlimitedSeats: Schema.optionalKey(Schema.Boolean),
    key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The key of the application role.' }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The display name of the application role.' }),
    ),
    numberOfSeats: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum count of users on your license.',
      }),
    ),
    platform: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if the application role belongs to Jira platform (`jira-core`).',
      }),
    ),
    remainingSeats: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The count of users remaining on your license.',
      }),
    ),
    selectedByDefault: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Determines whether this application role should be selected by default on user creation.',
      }),
    ),
    userCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of users counting against your license.',
      }),
    ),
    userCountDescription: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [type of users](https://confluence.atlassian.com/x/lRW3Ng) being counted against your license.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'defaultGroups',
          'defaultGroupsDetails',
          'defined',
          'groupDetails',
          'groups',
          'hasUnlimitedSeats',
          'key',
          'name',
          'numberOfSeats',
          'platform',
          'remainingSeats',
          'selectedByDefault',
          'userCount',
          'userCountDescription',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details of an application role.' })
  .annotate({ identifier: 'ApplicationRole' })

export type ApplicationRole = Schema.Schema.Type<typeof ApplicationRoleSchema>

export const FieldConfigurationToIssueTypeMappingSchema = Schema.StructWithRest(
  Schema.Struct({
    fieldConfigurationId: Schema.String.annotate({
      description: 'The ID of the field configuration.',
      writeOnly: true,
    }),
    issueTypeId: Schema.String.annotate({
      description:
        'The ID of the issue type or *default*. When set to *default* this field configuration issue type item applies to all issue types without a field configuration. An issue type can be included only once in a request.',
      writeOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['fieldConfigurationId', 'issueTypeId'].includes(key)),
    ),
  )
  .annotate({ description: 'The field configuration to issue type mapping.', writeOnly: true })
  .annotate({ identifier: 'FieldConfigurationToIssueTypeMapping' })

export type FieldConfigurationToIssueTypeMapping = Schema.Schema.Type<
  typeof FieldConfigurationToIssueTypeMappingSchema
>

export const AssociateFieldConfigurationsWithIssueTypesRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    mappings: Schema.Array(FieldConfigurationToIssueTypeMappingSchema)
      .check(Schema.isUnique())
      .annotate({ description: 'Field configuration to issue type mappings.', writeOnly: true }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['mappings'].includes(key))),
  )
  .annotate({ description: 'Details of a field configuration to issue type mappings.' })
  .annotate({ identifier: 'AssociateFieldConfigurationsWithIssueTypesRequest' })

export type AssociateFieldConfigurationsWithIssueTypesRequest = Schema.Schema.Type<
  typeof AssociateFieldConfigurationsWithIssueTypesRequestSchema
>

export const AssociatedItemBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ID of the associated record.', readOnly: true }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the associated record.', readOnly: true }),
    ),
    parentId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ID of the associated parent record.',
        readOnly: true,
      }),
    ),
    parentName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the associated parent record.',
        readOnly: true,
      }),
    ),
    typeName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The type of the associated record.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'parentId', 'parentName', 'typeName'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details of an item associated with the changed record.' })
  .annotate({ identifier: 'AssociatedItemBean' })

export type AssociatedItemBean = Schema.Schema.Type<typeof AssociatedItemBeanSchema>

export const AvatarUrlsBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    '16x16': Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: "The URL of the item's 16x16 pixel avatar.",
      }),
    ),
    '24x24': Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: "The URL of the item's 24x24 pixel avatar.",
      }),
    ),
    '32x32': Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: "The URL of the item's 32x32 pixel avatar.",
      }),
    ),
    '48x48': Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: "The URL of the item's 48x48 pixel avatar.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['16x16', '24x24', '32x32', '48x48'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AvatarUrlsBean' })

export type AvatarUrlsBean = Schema.Schema.Type<typeof AvatarUrlsBeanSchema>

export const UserDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    accountId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
      }),
    ),
    accountType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The type of account represented by this user. This will be one of 'atlassian' (normal users), 'app' (application user) or 'customer' (Jira Service Desk customer user)",
        readOnly: true,
      }),
    ),
    active: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the user is active.', readOnly: true }),
    ),
    avatarUrls: Schema.optionalKey(
      AvatarUrlsBeanSchema.annotate({ description: 'The avatars of the user.', readOnly: true }),
    ),
    displayName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The display name of the user. Depending on the user’s privacy settings, this may return an alternative value.',
        readOnly: true,
      }),
    ),
    emailAddress: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The email address of the user. Depending on the user’s privacy settings, this may be returned as null.',
        readOnly: true,
      }),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        readOnly: true,
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.annotate({ description: 'The URL of the user.', readOnly: true }),
    ),
    timeZone: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The time zone specified in the user's profile. Depending on the user’s privacy settings, this may be returned as null.",
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountId',
          'accountType',
          'active',
          'avatarUrls',
          'displayName',
          'emailAddress',
          'key',
          'name',
          'self',
          'timeZone',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      "User details permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
  })
  .annotate({ identifier: 'UserDetails' })

export type UserDetails = Schema.Schema.Type<typeof UserDetailsSchema>

export const AttachmentSchema = Schema.Struct({
  author: Schema.optionalKey(
    UserDetailsSchema.annotate({
      description: 'Details of the user who added the attachment.',
      readOnly: true,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'The content of the attachment.', readOnly: true }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The datetime the attachment was created.', readOnly: true }),
  ),
  filename: Schema.optionalKey(
    Schema.String.annotate({ description: 'The file name of the attachment.', readOnly: true }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the attachment.', readOnly: true }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The MIME type of the attachment.', readOnly: true }),
  ),
  self: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL of the attachment details response.',
      readOnly: true,
    }),
  ),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The size of the attachment.', readOnly: true }),
  ),
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL of a thumbnail representing the attachment.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Details about an attachment.' })
  .annotate({ identifier: 'Attachment' })

export type Attachment = Schema.Schema.Type<typeof AttachmentSchema>

export const AttachmentArchiveEntrySchema = Schema.StructWithRest(
  Schema.Struct({
    abbreviatedName: Schema.optionalKey(Schema.String),
    entryIndex: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    mediaType: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    size: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['abbreviatedName', 'entryIndex', 'mediaType', 'name', 'size'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AttachmentArchiveEntry' })

export type AttachmentArchiveEntry = Schema.Schema.Type<typeof AttachmentArchiveEntrySchema>

export const AttachmentArchiveSchema = Schema.StructWithRest(
  Schema.Struct({
    entries: Schema.optionalKey(Schema.Array(AttachmentArchiveEntrySchema)),
    moreAvailable: Schema.optionalKey(Schema.Boolean),
    totalEntryCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalNumberOfEntriesAvailable: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['entries', 'moreAvailable', 'totalEntryCount', 'totalNumberOfEntriesAvailable'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'AttachmentArchive' })

export type AttachmentArchive = Schema.Schema.Type<typeof AttachmentArchiveSchema>

export const AttachmentArchiveImplSchema = Schema.StructWithRest(
  Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(AttachmentArchiveEntrySchema).annotate({
        description: 'The list of the items included in the archive.',
      }),
    ),
    totalEntryCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of items in the archive.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['entries', 'totalEntryCount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AttachmentArchiveImpl' })

export type AttachmentArchiveImpl = Schema.Schema.Type<typeof AttachmentArchiveImplSchema>

export const AttachmentArchiveItemReadableSchema = Schema.StructWithRest(
  Schema.Struct({
    index: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The position of the item within the archive.', readOnly: true }),
    ),
    label: Schema.optionalKey(
      Schema.String.annotate({ description: 'The label for the archive item.', readOnly: true }),
    ),
    mediaType: Schema.optionalKey(
      Schema.String.annotate({ description: 'The MIME type of the archive item.', readOnly: true }),
    ),
    path: Schema.optionalKey(
      Schema.String.annotate({ description: 'The path of the archive item.', readOnly: true }),
    ),
    size: Schema.optionalKey(
      Schema.String.annotate({ description: 'The size of the archive item.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['index', 'label', 'mediaType', 'path', 'size'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Metadata for an item in an attachment archive.' })
  .annotate({ identifier: 'AttachmentArchiveItemReadable' })

export type AttachmentArchiveItemReadable = Schema.Schema.Type<
  typeof AttachmentArchiveItemReadableSchema
>

export const AttachmentArchiveMetadataReadableSchema = Schema.StructWithRest(
  Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(AttachmentArchiveItemReadableSchema).annotate({
        description: 'The list of the items included in the archive.',
        readOnly: true,
      }),
    ),
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the attachment.', readOnly: true }),
    ),
    mediaType: Schema.optionalKey(
      Schema.String.annotate({ description: 'The MIME type of the attachment.', readOnly: true }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the archive file.', readOnly: true }),
    ),
    totalEntryCount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items included in the archive.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['entries', 'id', 'mediaType', 'name', 'totalEntryCount'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Metadata for an archive (for example a zip) and its contents.' })
  .annotate({ identifier: 'AttachmentArchiveMetadataReadable' })

export type AttachmentArchiveMetadataReadable = Schema.Schema.Type<
  typeof AttachmentArchiveMetadataReadableSchema
>

export const ListWrapperCallbackApplicationRoleSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(Schema.makeFilter((input) => Object.keys(input).length === 0))
  .annotate({ identifier: 'ListWrapperCallbackApplicationRole' })

export type ListWrapperCallbackApplicationRole = Schema.Schema.Type<
  typeof ListWrapperCallbackApplicationRoleSchema
>

export const SimpleListWrapperApplicationRoleSchema = Schema.StructWithRest(
  Schema.Struct({
    callback: Schema.optionalKey(ListWrapperCallbackApplicationRoleSchema),
    items: Schema.optionalKey(Schema.Array(ApplicationRoleSchema)),
    'max-results': Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    pagingCallback: Schema.optionalKey(ListWrapperCallbackApplicationRoleSchema),
    size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['callback', 'items', 'max-results', 'pagingCallback', 'size'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SimpleListWrapperApplicationRole' })

export type SimpleListWrapperApplicationRole = Schema.Schema.Type<
  typeof SimpleListWrapperApplicationRoleSchema
>

export const ListWrapperCallbackGroupNameSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(Schema.makeFilter((input) => Object.keys(input).length === 0))
  .annotate({ identifier: 'ListWrapperCallbackGroupName' })

export type ListWrapperCallbackGroupName = Schema.Schema.Type<
  typeof ListWrapperCallbackGroupNameSchema
>

export const SimpleListWrapperGroupNameSchema = Schema.StructWithRest(
  Schema.Struct({
    callback: Schema.optionalKey(ListWrapperCallbackGroupNameSchema),
    items: Schema.optionalKey(Schema.Array(GroupNameSchema)),
    'max-results': Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    pagingCallback: Schema.optionalKey(ListWrapperCallbackGroupNameSchema),
    size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['callback', 'items', 'max-results', 'pagingCallback', 'size'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SimpleListWrapperGroupName' })

export type SimpleListWrapperGroupName = Schema.Schema.Type<typeof SimpleListWrapperGroupNameSchema>

export const UserSchema = Schema.StructWithRest(
  Schema.Struct({
    accountId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*. Required in requests.',
      }),
    ),
    accountType: Schema.optionalKey(
      Schema.Literals(['atlassian', 'app', 'customer', 'unknown']).annotate({
        description:
          'The user account type. Can take the following values:\n\n *  `atlassian` regular Atlassian user account\n *  `app` system account used for Connect applications and OAuth to represent external systems\n *  `customer` Jira Service Desk account representing an external service desk',
        readOnly: true,
      }),
    ),
    active: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the user is active.', readOnly: true }),
    ),
    applicationRoles: Schema.optionalKey(
      SimpleListWrapperApplicationRoleSchema.annotate({
        description: 'The application roles the user is assigned to.',
        readOnly: true,
      }),
    ),
    avatarUrls: Schema.optionalKey(
      AvatarUrlsBeanSchema.annotate({ description: 'The avatars of the user.', readOnly: true }),
    ),
    displayName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The display name of the user. Depending on the user’s privacy setting, this may return an alternative value.',
        readOnly: true,
      }),
    ),
    emailAddress: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The email address of the user. Depending on the user’s privacy setting, this may be returned as null.',
        readOnly: true,
      }),
    ),
    expand: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Expand options that include additional user details in the response.',
        readOnly: true,
      }),
    ),
    groups: Schema.optionalKey(
      SimpleListWrapperGroupNameSchema.annotate({
        description: 'The groups that the user belongs to.',
        readOnly: true,
      }),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
    locale: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The locale of the user. Depending on the user’s privacy setting, this may be returned as null.',
        readOnly: true,
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the user.',
        readOnly: true,
      }),
    ),
    timeZone: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The time zone specified in the user's profile. Depending on the user’s privacy setting, this may be returned as null.",
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountId',
          'accountType',
          'active',
          'applicationRoles',
          'avatarUrls',
          'displayName',
          'emailAddress',
          'expand',
          'groups',
          'key',
          'locale',
          'name',
          'self',
          'timeZone',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      "A user with details as permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
  })
  .annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const AttachmentMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    author: Schema.optionalKey(
      UserSchema.annotate({
        description: 'Details of the user who attached the file.',
        readOnly: true,
      }),
    ),
    content: Schema.optionalKey(
      Schema.String.annotate({ description: 'The URL of the attachment.', readOnly: true }),
    ),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The datetime the attachment was created.', readOnly: true }),
    ),
    filename: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the attachment file.', readOnly: true }),
    ),
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the attachment.', readOnly: true }),
    ),
    mimeType: Schema.optionalKey(
      Schema.String.annotate({ description: 'The MIME type of the attachment.', readOnly: true }),
    ),
    properties: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Unknown.annotate({ readOnly: true })).annotate({
        description: 'Additional properties of the attachment.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the attachment metadata details.',
        readOnly: true,
      }),
    ),
    size: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The size of the attachment.', readOnly: true }),
    ),
    thumbnail: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL of a thumbnail representing the attachment.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'author',
          'content',
          'created',
          'filename',
          'id',
          'mimeType',
          'properties',
          'self',
          'size',
          'thumbnail',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Metadata for an issue attachment.' })
  .annotate({ identifier: 'AttachmentMetadata' })

export type AttachmentMetadata = Schema.Schema.Type<typeof AttachmentMetadataSchema>

export const AttachmentSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the ability to add attachments is enabled.',
        readOnly: true,
      }),
    ),
    uploadLimit: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The maximum size of attachments permitted, in bytes.',
          readOnly: true,
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['enabled', 'uploadLimit'].includes(key)),
    ),
  )
  .annotate({ description: "Details of the instance's attachment settings." })
  .annotate({ identifier: 'AttachmentSettings' })

export type AttachmentSettings = Schema.Schema.Type<typeof AttachmentSettingsSchema>

export const ChangedValueBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    changedFrom: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The value of the field before the change.',
        readOnly: true,
      }),
    ),
    changedTo: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The value of the field after the change.',
        readOnly: true,
      }),
    ),
    fieldName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the field changed.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['changedFrom', 'changedTo', 'fieldName'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of names changed in the record event.' })
  .annotate({ identifier: 'ChangedValueBean' })

export type ChangedValueBean = Schema.Schema.Type<typeof ChangedValueBeanSchema>

export const AuditRecordBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    associatedItems: Schema.optionalKey(
      Schema.Array(AssociatedItemBeanSchema).annotate({
        description: 'The list of items associated with the changed record.',
        readOnly: true,
      }),
    ),
    authorKey: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Deprecated, use `authorAccountId` instead. The key of the user who created the audit record.',
        readOnly: true,
      }),
    ),
    category: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The category of the audit record. For a list of these categories, see the help article [Auditing in Jira applications](https://confluence.atlassian.com/x/noXKM).',
        readOnly: true,
      }),
    ),
    changedValues: Schema.optionalKey(
      Schema.Array(ChangedValueBeanSchema).annotate({
        description: 'The list of values changed in the record event.',
        readOnly: true,
      }),
    ),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The date and time on which the audit record was created.',
        readOnly: true,
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the audit record.',
        readOnly: true,
      }),
    ),
    eventSource: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The event the audit record originated from.',
        readOnly: true,
      }),
    ),
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the audit record.', readOnly: true }),
    ),
    objectItem: Schema.optionalKey(AssociatedItemBeanSchema),
    remoteAddress: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The URL of the computer where the creation of the audit record was initiated.',
        readOnly: true,
      }),
    ),
    summary: Schema.optionalKey(
      Schema.String.annotate({ description: 'The summary of the audit record.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'associatedItems',
          'authorKey',
          'category',
          'changedValues',
          'created',
          'description',
          'eventSource',
          'id',
          'objectItem',
          'remoteAddress',
          'summary',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An audit record.' })
  .annotate({ identifier: 'AuditRecordBean' })

export type AuditRecordBean = Schema.Schema.Type<typeof AuditRecordBeanSchema>

export const AuditRecordsSchema = Schema.StructWithRest(
  Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The requested or default limit on the number of audit items to be returned.',
        readOnly: true,
      }),
    ),
    offset: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of audit items skipped before the first item in this list.',
        readOnly: true,
      }),
    ),
    records: Schema.optionalKey(
      Schema.Array(AuditRecordBeanSchema).annotate({
        description: 'The list of audit items.',
        readOnly: true,
      }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The total number of audit items returned.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['limit', 'offset', 'records', 'total'].includes(key)),
    ),
  )
  .annotate({ description: 'Container for a list of audit records.' })
  .annotate({ identifier: 'AuditRecords' })

export type AuditRecords = Schema.Schema.Type<typeof AuditRecordsSchema>

export const AutoCompleteSuggestionSchema = Schema.StructWithRest(
  Schema.Struct({
    displayName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The display name of a suggested item. If `fieldValue` or `predicateValue` are provided, the matching text is highlighted with the HTML bold tag.',
      }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({ description: 'The value of a suggested item.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['displayName', 'value'].includes(key)),
    ),
  )
  .annotate({ description: 'A field auto-complete suggestion.' })
  .annotate({ identifier: 'AutoCompleteSuggestion' })

export type AutoCompleteSuggestion = Schema.Schema.Type<typeof AutoCompleteSuggestionSchema>

export const AutoCompleteSuggestionsSchema = Schema.StructWithRest(
  Schema.Struct({
    results: Schema.optionalKey(
      Schema.Array(AutoCompleteSuggestionSchema).annotate({
        description: 'The list of suggested item.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['results'].includes(key))))
  .annotate({ description: 'The results from a JQL query.' })
  .annotate({ identifier: 'AutoCompleteSuggestions' })

export type AutoCompleteSuggestions = Schema.Schema.Type<typeof AutoCompleteSuggestionsSchema>

export const AvailableDashboardGadgetSchema = Schema.StructWithRest(
  Schema.Struct({
    moduleKey: Schema.optionalKey(
      Schema.String.annotate({ description: 'The module key of the gadget type.', readOnly: true }),
    ),
    title: Schema.String.annotate({ description: 'The title of the gadget.', readOnly: true }),
    uri: Schema.optionalKey(
      Schema.String.annotate({ description: 'The URI of the gadget type.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['moduleKey', 'title', 'uri'].includes(key)),
    ),
  )
  .annotate({ description: 'The details of the available dashboard gadget.' })
  .annotate({ identifier: 'AvailableDashboardGadget' })

export type AvailableDashboardGadget = Schema.Schema.Type<typeof AvailableDashboardGadgetSchema>

export const AvailableDashboardGadgetsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    gadgets: Schema.Array(AvailableDashboardGadgetSchema).annotate({
      description: 'The list of available gadgets.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['gadgets'].includes(key))))
  .annotate({ description: 'The list of available gadgets.' })
  .annotate({ identifier: 'AvailableDashboardGadgetsResponse' })

export type AvailableDashboardGadgetsResponse = Schema.Schema.Type<
  typeof AvailableDashboardGadgetsResponseSchema
>

export const AvatarSchema = Schema.Struct({
  fileName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The file name of the avatar icon. Returned for system avatars.',
      readOnly: true,
    }),
  ),
  id: Schema.String.annotate({ description: 'The ID of the avatar.' }),
  isDeletable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the avatar can be deleted.', readOnly: true }),
  ),
  isSelected: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether the avatar is used in Jira. For example, shown as a project's avatar.",
      readOnly: true,
    }),
  ),
  isSystemAvatar: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the avatar is a system avatar.',
      readOnly: true,
    }),
  ),
  owner: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The owner of the avatar. For a system avatar the owner is null (and nothing is returned). For non-system avatars this is the appropriate identifier, such as the ID for a project or the account ID for a user.',
      readOnly: true,
    }),
  ),
  urls: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        readOnly: true,
      }),
    ).annotate({ description: 'The list of avatar icon URLs.', readOnly: true }),
  ),
})
  .annotate({ description: 'Details of an avatar.' })
  .annotate({ identifier: 'Avatar' })

export type Avatar = Schema.Schema.Type<typeof AvatarSchema>

export const AvatarsSchema = Schema.StructWithRest(
  Schema.Struct({
    custom: Schema.optionalKey(
      Schema.Array(AvatarSchema).annotate({ description: 'Custom avatars list.', readOnly: true }),
    ),
    system: Schema.optionalKey(
      Schema.Array(AvatarSchema).annotate({ description: 'System avatars list.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['custom', 'system'].includes(key)),
    ),
  )
  .annotate({ description: 'Details about system and custom avatars.' })
  .annotate({ identifier: 'Avatars' })

export type Avatars = Schema.Schema.Type<typeof AvatarsSchema>

export const CustomFieldOptionCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    disabled: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the option is disabled.' }),
    ),
    optionId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'For cascading options, the ID of the custom field object containing the cascading option.',
      }),
    ),
    value: Schema.String.annotate({ description: 'The value of the custom field option.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['disabled', 'optionId', 'value'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of a custom field option to create.' })
  .annotate({ identifier: 'CustomFieldOptionCreate' })

export type CustomFieldOptionCreate = Schema.Schema.Type<typeof CustomFieldOptionCreateSchema>

export const BulkCustomFieldOptionCreateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    options: Schema.optionalKey(
      Schema.Array(CustomFieldOptionCreateSchema).annotate({
        description: 'Details of options to create.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['options'].includes(key))))
  .annotate({
    description: 'Details of the options to create for a custom field.',
    writeOnly: true,
  })
  .annotate({ identifier: 'BulkCustomFieldOptionCreateRequest' })

export type BulkCustomFieldOptionCreateRequest = Schema.Schema.Type<
  typeof BulkCustomFieldOptionCreateRequestSchema
>

export const CustomFieldOptionUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    disabled: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the option is disabled.' }),
    ),
    id: Schema.String.annotate({ description: 'The ID of the custom field option.' }),
    value: Schema.optionalKey(
      Schema.String.annotate({ description: 'The value of the custom field option.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['disabled', 'id', 'value'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of a custom field option for a context.' })
  .annotate({ identifier: 'CustomFieldOptionUpdate' })

export type CustomFieldOptionUpdate = Schema.Schema.Type<typeof CustomFieldOptionUpdateSchema>

export const BulkCustomFieldOptionUpdateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    options: Schema.optionalKey(
      Schema.Array(CustomFieldOptionUpdateSchema).annotate({
        description: 'Details of the options to update.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['options'].includes(key))))
  .annotate({
    description: 'Details of the options to update for a custom field.',
    writeOnly: true,
  })
  .annotate({ identifier: 'BulkCustomFieldOptionUpdateRequest' })

export type BulkCustomFieldOptionUpdateRequest = Schema.Schema.Type<
  typeof BulkCustomFieldOptionUpdateRequestSchema
>

export const BulkIssueIsWatchingSchema = Schema.StructWithRest(
  Schema.Struct({
    issuesIsWatching: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Boolean.annotate({ readOnly: true })).annotate({
        description: 'The map of issue ID to boolean watch status.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['issuesIsWatching'].includes(key)),
    ),
  )
  .annotate({ description: 'A container for the watch status of a list of issues.' })
  .annotate({ identifier: 'BulkIssueIsWatching' })

export type BulkIssueIsWatching = Schema.Schema.Type<typeof BulkIssueIsWatchingSchema>

export const IssueFilterForBulkPropertySetSchema = Schema.StructWithRest(
  Schema.Struct({
    currentValue: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'The value of properties to perform the bulk operation on.',
      }),
    ),
    entityIds: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      )
        .check(Schema.isUnique())
        .annotate({ description: 'List of issues to perform the bulk operation on.' }),
    ),
    hasProperty: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the bulk operation occurs only when the property is present on or absent from an issue.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['currentValue', 'entityIds', 'hasProperty'].includes(key)),
    ),
  )
  .annotate({ description: 'Bulk operation filter details.' })
  .annotate({ identifier: 'IssueFilterForBulkPropertySet' })

export type IssueFilterForBulkPropertySet = Schema.Schema.Type<
  typeof IssueFilterForBulkPropertySetSchema
>

export const BulkIssuePropertyUpdateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    expression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'EXPERIMENTAL. The Jira expression to calculate the value of the property. The value of the expression must be an object that can be converted to JSON, such as a number, boolean, string, list, or map. The context variables available to the expression are `issue` and `user`. Issues for which the expression returns a value whose JSON representation is longer than 32768 characters are ignored.',
      }),
    ),
    filter: Schema.optionalKey(
      IssueFilterForBulkPropertySetSchema.annotate({ description: 'The bulk operation filter.' }),
    ),
    value: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          'The value of the property. The value must be a [valid](https://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['expression', 'filter', 'value'].includes(key)),
    ),
  )
  .annotate({ description: 'Bulk issue property update request details.' })
  .annotate({ identifier: 'BulkIssuePropertyUpdateRequest' })

export type BulkIssuePropertyUpdateRequest = Schema.Schema.Type<
  typeof BulkIssuePropertyUpdateRequestSchema
>

export const ErrorCollectionSchema = Schema.StructWithRest(
  Schema.Struct({
    errorMessages: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of error messages produced by this operation. For example, "input parameter \'key\' must be provided"',
      }),
    ),
    errors: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'The list of errors by parameter returned by the operation. For example,"projectKey": "Project keys must start with an uppercase letter, followed by one or more uppercase alphanumeric characters."',
      }),
    ),
    status: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['errorMessages', 'errors', 'status'].includes(key)),
    ),
  )
  .annotate({ description: 'Error messages from an operation.' })
  .annotate({ identifier: 'ErrorCollection' })

export type ErrorCollection = Schema.Schema.Type<typeof ErrorCollectionSchema>

export const BulkOperationErrorResultSchema = Schema.StructWithRest(
  Schema.Struct({
    elementErrors: Schema.optionalKey(ErrorCollectionSchema),
    failedElementNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    status: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['elementErrors', 'failedElementNumber', 'status'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BulkOperationErrorResult' })

export type BulkOperationErrorResult = Schema.Schema.Type<typeof BulkOperationErrorResultSchema>

export const BulkProjectPermissionGrantsSchema = Schema.StructWithRest(
  Schema.Struct({
    issues: Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    )
      .check(Schema.isUnique())
      .annotate({ description: 'IDs of the issues the user has the permission for.' }),
    permission: Schema.String.annotate({ description: 'A project permission,' }),
    projects: Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    )
      .check(Schema.isUnique())
      .annotate({ description: 'IDs of the projects the user has the permission for.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['issues', 'permission', 'projects'].includes(key)),
    ),
  )
  .annotate({
    description:
      'List of project permissions and the projects and issues those permissions grant access to.',
  })
  .annotate({ identifier: 'BulkProjectPermissionGrants' })

export type BulkProjectPermissionGrants = Schema.Schema.Type<
  typeof BulkProjectPermissionGrantsSchema
>

export const BulkPermissionGrantsSchema = Schema.StructWithRest(
  Schema.Struct({
    globalPermissions: Schema.Array(Schema.String)
      .check(Schema.isUnique())
      .annotate({ description: 'List of permissions granted to the user.' }),
    projectPermissions: Schema.Array(BulkProjectPermissionGrantsSchema)
      .check(Schema.isUnique())
      .annotate({
        description:
          'List of project permissions and the projects and issues those permissions provide access to.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['globalPermissions', 'projectPermissions'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of global and project permissions granted to the user.' })
  .annotate({ identifier: 'BulkPermissionGrants' })

export type BulkPermissionGrants = Schema.Schema.Type<typeof BulkPermissionGrantsSchema>

export const BulkProjectPermissionsSchema = Schema.StructWithRest(
  Schema.Struct({
    issues: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      )
        .check(Schema.isUnique())
        .annotate({ description: 'List of issue IDs.' }),
    ),
    permissions: Schema.Array(Schema.String)
      .check(Schema.isUnique())
      .annotate({ description: 'List of project permissions.' }),
    projects: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      )
        .check(Schema.isUnique())
        .annotate({ description: 'List of project IDs.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['issues', 'permissions', 'projects'].includes(key)),
    ),
  )
  .annotate({
    description: 'Details of project permissions and associated issues and projects to look up.',
  })
  .annotate({ identifier: 'BulkProjectPermissions' })

export type BulkProjectPermissions = Schema.Schema.Type<typeof BulkProjectPermissionsSchema>

export const BulkPermissionsRequestBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    accountId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The account ID of a user.' }),
    ),
    globalPermissions: Schema.optionalKey(
      Schema.Array(Schema.String)
        .check(Schema.isUnique())
        .annotate({ description: 'Global permissions to look up.' }),
    ),
    projectPermissions: Schema.optionalKey(
      Schema.Array(BulkProjectPermissionsSchema)
        .check(Schema.isUnique())
        .annotate({
          description: 'Project permissions with associated projects and issues to look up.',
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['accountId', 'globalPermissions', 'projectPermissions'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Details of global permissions to look up and project permissions with associated projects and issues to look up.',
  })
  .annotate({ identifier: 'BulkPermissionsRequestBean' })

export type BulkPermissionsRequestBean = Schema.Schema.Type<typeof BulkPermissionsRequestBeanSchema>

export const ChangeDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the field changed.', readOnly: true }),
    ),
    fieldId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ID of the field changed.', readOnly: true }),
    ),
    fieldtype: Schema.optionalKey(
      Schema.String.annotate({ description: 'The type of the field changed.', readOnly: true }),
    ),
    from: Schema.optionalKey(
      Schema.String.annotate({ description: 'The details of the original value.', readOnly: true }),
    ),
    fromString: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The details of the original value as a string.',
        readOnly: true,
      }),
    ),
    to: Schema.optionalKey(
      Schema.String.annotate({ description: 'The details of the new value.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['field', 'fieldId', 'fieldtype', 'from', 'fromString', 'to'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A change item.' })
  .annotate({ identifier: 'ChangeDetails' })

export type ChangeDetails = Schema.Schema.Type<typeof ChangeDetailsSchema>

export const ChangeFilterOwnerSchema = Schema.StructWithRest(
  Schema.Struct({
    accountId: Schema.String.annotate({ description: 'The account ID of the new owner.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['accountId'].includes(key))),
  )
  .annotate({ description: 'The account ID of the new owner.', writeOnly: true })
  .annotate({ identifier: 'ChangeFilterOwner' })

export type ChangeFilterOwner = Schema.Schema.Type<typeof ChangeFilterOwnerSchema>

export const EntityPropertySchema = Schema.StructWithRest(
  Schema.Struct({
    key: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The key of the property. Required on create and update.',
      }),
    ),
    value: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'The value of the property. Required on create and update.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['key', 'value'].includes(key))),
  )
  .annotate({
    description:
      'An entity property, for more information see [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/).',
  })
  .annotate({ identifier: 'EntityProperty' })

export type EntityProperty = Schema.Schema.Type<typeof EntityPropertySchema>

export const ChangedWorklogSchema = Schema.StructWithRest(
  Schema.Struct({
    properties: Schema.optionalKey(
      Schema.Array(EntityPropertySchema).annotate({
        description: 'Details of properties associated with the change.',
        readOnly: true,
      }),
    ),
    updatedTime: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The datetime of the change.', readOnly: true }),
    ),
    worklogId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the worklog.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['properties', 'updatedTime', 'worklogId'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of a changed worklog.' })
  .annotate({ identifier: 'ChangedWorklog' })

export type ChangedWorklog = Schema.Schema.Type<typeof ChangedWorklogSchema>

export const ChangedWorklogsSchema = Schema.StructWithRest(
  Schema.Struct({
    lastPage: Schema.optionalKey(Schema.Boolean),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the next list of changed worklogs.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of this changed worklogs list.',
        readOnly: true,
      }),
    ),
    since: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The datetime of the first worklog item in the list.',
          readOnly: true,
        }),
    ),
    until: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The datetime of the last worklog item in the list.',
          readOnly: true,
        }),
    ),
    values: Schema.optionalKey(
      Schema.Array(ChangedWorklogSchema).annotate({
        description: 'Changed worklog list.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['lastPage', 'nextPage', 'self', 'since', 'until', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'List of changed worklogs.' })
  .annotate({ identifier: 'ChangedWorklogs' })

export type ChangedWorklogs = Schema.Schema.Type<typeof ChangedWorklogsSchema>

export const HistoryMetadataParticipantSchema = Schema.Struct({
  avatarUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL to an avatar for the user or system associated with a history record.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name of the user or system associated with a history record.',
    }),
  ),
  displayNameKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The key of the display name of the user or system associated with a history record.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the user or system associated with a history record.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the user or system associated with a history record.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL of the user or system associated with a history record.',
    }),
  ),
})
  .annotate({
    description: 'Details of user or system associated with a issue history metadata item.',
  })
  .annotate({ identifier: 'HistoryMetadataParticipant' })

export type HistoryMetadataParticipant = Schema.Schema.Type<typeof HistoryMetadataParticipantSchema>

export const HistoryMetadataSchema = Schema.Struct({
  activityDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'The activity described in the history record.' }),
  ),
  activityDescriptionKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The key of the activity described in the history record.',
    }),
  ),
  actor: Schema.optionalKey(
    HistoryMetadataParticipantSchema.annotate({
      description: 'Details of the user whose action created the history record.',
    }),
  ),
  cause: Schema.optionalKey(
    HistoryMetadataParticipantSchema.annotate({
      description: 'Details of the cause that triggered the creation the history record.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the history record.' }),
  ),
  descriptionKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description key of the history record.' }),
  ),
  emailDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the email address associated the history record.',
    }),
  ),
  emailDescriptionKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description key of the email address associated the history record.',
    }),
  ),
  extraData: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Additional arbitrary information about the history record.',
    }),
  ),
  generator: Schema.optionalKey(
    HistoryMetadataParticipantSchema.annotate({
      description: 'Details of the system that generated the history record.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the history record.' }),
  ),
})
  .annotate({ description: 'Details of issue history metadata.' })
  .annotate({ identifier: 'HistoryMetadata' })

export type HistoryMetadata = Schema.Schema.Type<typeof HistoryMetadataSchema>

export const ChangelogSchema = Schema.StructWithRest(
  Schema.Struct({
    author: Schema.optionalKey(
      UserDetailsSchema.annotate({ description: 'The user who made the change.', readOnly: true }),
    ),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date on which the change took place.', readOnly: true }),
    ),
    historyMetadata: Schema.optionalKey(
      HistoryMetadataSchema.annotate({
        description: 'The history metadata associated with the changed.',
        readOnly: true,
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ID of the changelog.', readOnly: true }),
    ),
    items: Schema.optionalKey(
      Schema.Array(ChangeDetailsSchema).annotate({
        description: 'The list of items changed.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['author', 'created', 'historyMetadata', 'id', 'items'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A changelog.' })
  .annotate({ identifier: 'Changelog' })

export type Changelog = Schema.Schema.Type<typeof ChangelogSchema>

export const ColumnItemSchema = Schema.StructWithRest(
  Schema.Struct({
    label: Schema.optionalKey(
      Schema.String.annotate({ description: 'The issue navigator column label.' }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({ description: 'The issue navigator column value.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['label', 'value'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of an issue navigator column item.' })
  .annotate({ identifier: 'ColumnItem' })

export type ColumnItem = Schema.Schema.Type<typeof ColumnItemSchema>

export const VisibilitySchema = Schema.Struct({
  identifier: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The ID of the group or the name of the role that visibility of this item is restricted to.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['group', 'role']).annotate({
      description: 'Whether visibility of this item is restricted to a group or role.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the group or role that visibility of this item is restricted to. Please note that the name of a group is mutable, to reliably identify a group use `identifier`.',
    }),
  ),
})
  .annotate({ description: 'The group or role to which this item is visible.' })
  .annotate({ identifier: 'Visibility' })

export type Visibility = Schema.Schema.Type<typeof VisibilitySchema>

export const CommentSchema = Schema.Struct({
  author: Schema.optionalKey(
    UserDetailsSchema.annotate({
      description: 'The ID of the user who created the comment.',
      readOnly: true,
    }),
  ),
  body: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The comment text in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/).',
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time at which the comment was created.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the comment.', readOnly: true }),
  ),
  jsdAuthorCanSeeRequest: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the comment was added from an email sent by a person who is not part of the issue. See [Allow external emails to be added as comments on issues](https://support.atlassian.com/jira-service-management-cloud/docs/allow-external-emails-to-be-added-as-comments-on-issues/)for information on setting up this feature.',
      readOnly: true,
    }),
  ),
  jsdPublic: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the comment is visible in Jira Service Desk. Defaults to true when comments are created in the Jira Cloud Platform. This includes when the site doesn't use Jira Service Desk or the project isn't a Jira Service Desk project and, therefore, there is no Jira Service Desk for the issue to be visible on. To create a comment with its visibility in Jira Service Desk set to false, use the Jira Service Desk REST API [Create request comment](https://developer.atlassian.com/cloud/jira/service-desk/rest/#api-rest-servicedeskapi-request-issueIdOrKey-comment-post) operation.",
      readOnly: true,
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Array(EntityPropertySchema).annotate({
      description: 'A list of comment properties. Optional on create and update.',
    }),
  ),
  renderedBody: Schema.optionalKey(
    Schema.String.annotate({ description: 'The rendered version of the comment.', readOnly: true }),
  ),
  self: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of the comment.', readOnly: true }),
  ),
  updateAuthor: Schema.optionalKey(
    UserDetailsSchema.annotate({
      description: 'The ID of the user who updated the comment last.',
      readOnly: true,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time at which the comment was updated last.',
      readOnly: true,
    }),
  ),
  visibility: Schema.optionalKey(
    VisibilitySchema.annotate({
      description:
        'The group or role to which this comment is visible. Optional on create and update.',
    }),
  ),
})
  .annotate({ description: 'A comment.' })
  .annotate({ identifier: 'Comment' })

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const ComponentIssuesCountSchema = Schema.StructWithRest(
  Schema.Struct({
    issueCount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The count of issues assigned to a component.', readOnly: true }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL for this count of issues for a component.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['issueCount', 'self'].includes(key)),
    ),
  )
  .annotate({ description: 'Count of issues assigned to a component.' })
  .annotate({ identifier: 'ComponentIssuesCount' })

export type ComponentIssuesCount = Schema.Schema.Type<typeof ComponentIssuesCountSchema>

export const ComponentWithIssueCountSchema = Schema.StructWithRest(
  Schema.Struct({
    assignee: Schema.optionalKey(
      UserSchema.annotate({
        description:
          'The details of the user associated with `assigneeType`, if any. See `realAssignee` for details of the user assigned to issues created with this component.',
      }),
    ),
    assigneeType: Schema.optionalKey(
      Schema.Literals(['PROJECT_DEFAULT', 'COMPONENT_LEAD', 'PROJECT_LEAD', 'UNASSIGNED']).annotate(
        {
          description:
            'The nominal user type used to determine the assignee for issues created with this component. See `realAssigneeType` for details on how the type of the user, and hence the user, assigned to issues is determined. Takes the following values:\n\n *  `PROJECT_LEAD` the assignee to any issues created with this component is nominally the lead for the project the component is in.\n *  `COMPONENT_LEAD` the assignee to any issues created with this component is nominally the lead for the component.\n *  `UNASSIGNED` an assignee is not set for issues created with this component.\n *  `PROJECT_DEFAULT` the assignee to any issues created with this component is nominally the default assignee for the project that the component is in.',
          readOnly: true,
        },
      ),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description for the component.', readOnly: true }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier for the component.',
        readOnly: true,
      }),
    ),
    isAssigneeTypeValid: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether a user is associated with `assigneeType`. For example, if the `assigneeType` is set to `COMPONENT_LEAD` but the component lead is not set, then `false` is returned.',
        readOnly: true,
      }),
    ),
    issueCount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Count of issues for the component.', readOnly: true }),
    ),
    lead: Schema.optionalKey(
      UserSchema.annotate({ description: "The user details for the component's lead user." }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name for the component.', readOnly: true }),
    ),
    project: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The key of the project to which the component is assigned.',
        readOnly: true,
      }),
    ),
    projectId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Not used.', readOnly: true }),
    ),
    realAssignee: Schema.optionalKey(
      UserSchema.annotate({
        description:
          'The user assigned to issues created with this component, when `assigneeType` does not identify a valid assignee.',
      }),
    ),
    realAssigneeType: Schema.optionalKey(
      Schema.Literals(['PROJECT_DEFAULT', 'COMPONENT_LEAD', 'PROJECT_LEAD', 'UNASSIGNED']).annotate(
        {
          description:
            'The type of the assignee that is assigned to issues created with this component, when an assignee cannot be set from the `assigneeType`. For example, `assigneeType` is set to `COMPONENT_LEAD` but no component lead is set. This property is set to one of the following values:\n\n *  `PROJECT_LEAD` when `assigneeType` is `PROJECT_LEAD` and the project lead has permission to be assigned issues in the project that the component is in.\n *  `COMPONENT_LEAD` when `assignee`Type is `COMPONENT_LEAD` and the component lead has permission to be assigned issues in the project that the component is in.\n *  `UNASSIGNED` when `assigneeType` is `UNASSIGNED` and Jira is configured to allow unassigned issues.\n *  `PROJECT_DEFAULT` when none of the preceding cases are true.',
          readOnly: true,
        },
      ),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL for this count of the issues contained in the component.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'assignee',
          'assigneeType',
          'description',
          'id',
          'isAssigneeTypeValid',
          'issueCount',
          'lead',
          'name',
          'project',
          'projectId',
          'realAssignee',
          'realAssigneeType',
          'self',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about a component with a count of the issues it contains.' })
  .annotate({ identifier: 'ComponentWithIssueCount' })

export type ComponentWithIssueCount = Schema.Schema.Type<typeof ComponentWithIssueCountSchema>

export const JqlQueryFieldEntityPropertySchema = Schema.Struct({
  entity: Schema.String.annotate({
    description: 'The object on which the property is set.',
    jsonSchemaExamples: ['issue'],
  }),
  key: Schema.String.annotate({
    description: 'The key of the property.',
    jsonSchemaExamples: ['stats'],
  }),
  path: Schema.String.annotate({
    description: 'The path in the property value to query.',
    jsonSchemaExamples: ['comments.count'],
  }),
  type: Schema.optionalKey(
    Schema.Literals(['number', 'string', 'text', 'date', 'user']).annotate({
      description:
        'The type of the property value extraction. Not available if the extraction for the property is not registered on the instance with the [Entity property](https://developer.atlassian.com/cloud/jira/platform/modules/entity-property/) module.',
      jsonSchemaExamples: ['number'],
    }),
  ),
})
  .annotate({ description: 'Details of an entity property.' })
  .annotate({ identifier: 'JqlQueryFieldEntityProperty' })

export type JqlQueryFieldEntityProperty = Schema.Schema.Type<
  typeof JqlQueryFieldEntityPropertySchema
>

export const JqlQueryFieldSchema = Schema.StructWithRest(
  Schema.Struct({
    encodedName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The encoded name of the field, which can be used directly in a JQL query.',
      }),
    ),
    name: Schema.String.annotate({ description: 'The name of the field.' }),
    property: Schema.optionalKey(
      Schema.Array(JqlQueryFieldEntityPropertySchema).annotate({
        description:
          'When the field refers to a value in an entity property, details of the entity property value.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['encodedName', 'name', 'property'].includes(key)),
    ),
  )
  .annotate({
    description:
      'A field used in a JQL query. See [Advanced searching - fields reference](https://confluence.atlassian.com/x/dAiiLQ) for more information about fields in JQL queries.',
  })
  .annotate({ identifier: 'JqlQueryField' })

export type JqlQueryField = Schema.Schema.Type<typeof JqlQueryFieldSchema>

export const ValueOperandSchema = Schema.Struct({
  encodedValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Encoded value, which can be used directly in a JQL query.',
    }),
  ),
  value: Schema.String.annotate({ description: 'The operand value.' }),
})
  .annotate({ description: 'An operand that is a user-provided value.' })
  .annotate({ identifier: 'ValueOperand' })

export type ValueOperand = Schema.Schema.Type<typeof ValueOperandSchema>

export const FunctionOperandSchema = Schema.Struct({
  arguments: Schema.Array(Schema.String).annotate({
    description: 'The list of function arguments.',
  }),
  encodedOperand: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Encoded operand, which can be used directly in a JQL query.',
    }),
  ),
  function: Schema.String.annotate({ description: 'The name of the function.' }),
})
  .annotate({
    description:
      'An operand that is a function. See [Advanced searching - functions reference](https://confluence.atlassian.com/x/dwiiLQ) for more information about JQL functions.',
  })
  .annotate({ identifier: 'FunctionOperand' })

export type FunctionOperand = Schema.Schema.Type<typeof FunctionOperandSchema>

export const KeywordOperandSchema = Schema.Struct({
  keyword: Schema.Literal('empty').annotate({
    description: 'The keyword that is the operand value.',
  }),
})
  .annotate({
    description:
      'An operand that is a JQL keyword. See [Advanced searching - keywords reference](https://confluence.atlassian.com/jiracorecloud/advanced-searching-keywords-reference-765593717.html#Advancedsearching-keywordsreference-EMPTYEMPTY) for more information about operand keywords.',
  })
  .annotate({ identifier: 'KeywordOperand' })

export type KeywordOperand = Schema.Schema.Type<typeof KeywordOperandSchema>

export const JqlQueryUnitaryOperandSchema = Schema.Union([
  ValueOperandSchema,
  FunctionOperandSchema,
  KeywordOperandSchema,
])
  .annotate({ description: 'An operand that can be part of a list operand.' })
  .annotate({ identifier: 'JqlQueryUnitaryOperand' })

export type JqlQueryUnitaryOperand = Schema.Schema.Type<typeof JqlQueryUnitaryOperandSchema>

export const ListOperandSchema = Schema.Struct({
  encodedOperand: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Encoded operand, which can be used directly in a JQL query.',
    }),
  ),
  values: Schema.Array(JqlQueryUnitaryOperandSchema).annotate({
    description: 'The list of operand values.',
  }),
})
  .annotate({ description: 'An operand that is a list of values.' })
  .annotate({ identifier: 'ListOperand' })

export type ListOperand = Schema.Schema.Type<typeof ListOperandSchema>

export const JqlQueryClauseOperandSchema = Schema.Union([
  ListOperandSchema,
  ValueOperandSchema,
  FunctionOperandSchema,
  KeywordOperandSchema,
])
  .annotate({ description: 'Details of an operand in a JQL clause.' })
  .annotate({ identifier: 'JqlQueryClauseOperand' })

export type JqlQueryClauseOperand = Schema.Schema.Type<typeof JqlQueryClauseOperandSchema>

export const FieldValueClauseSchema = Schema.Struct({
  field: JqlQueryFieldSchema,
  operand: JqlQueryClauseOperandSchema,
  operator: Schema.Literals([
    '=',
    '!=',
    '>',
    '<',
    '>=',
    '<=',
    'in',
    'not in',
    '~',
    '~=',
    'is',
    'is not',
  ]).annotate({ description: 'The operator between the field and operand.' }),
})
  .annotate({
    description:
      'A clause that asserts the current value of a field. For example, `summary ~ test`.',
  })
  .annotate({ identifier: 'FieldValueClause' })

export type FieldValueClause = Schema.Schema.Type<typeof FieldValueClauseSchema>

export const JqlQueryClauseTimePredicateSchema = Schema.Struct({
  operand: JqlQueryClauseOperandSchema,
  operator: Schema.Literals(['before', 'after', 'from', 'to', 'on', 'during', 'by']).annotate({
    description: 'The operator between the field and the operand.',
  }),
})
  .annotate({ description: 'A time predicate for a temporal JQL clause.' })
  .annotate({ identifier: 'JqlQueryClauseTimePredicate' })

export type JqlQueryClauseTimePredicate = Schema.Schema.Type<
  typeof JqlQueryClauseTimePredicateSchema
>

export const FieldWasClauseSchema = Schema.Struct({
  field: JqlQueryFieldSchema,
  operand: JqlQueryClauseOperandSchema,
  operator: Schema.Literals(['was', 'was in', 'was not in', 'was not']).annotate({
    description: 'The operator between the field and operand.',
  }),
  predicates: Schema.Array(JqlQueryClauseTimePredicateSchema).annotate({
    description: 'The list of time predicates.',
  }),
})
  .annotate({
    description:
      'A clause that asserts a previous value of a field. For example, `status WAS "Resolved" BY currentUser() BEFORE "2019/02/02"`. See [WAS](https://confluence.atlassian.com/x/dgiiLQ#Advancedsearching-operatorsreference-WASWAS) for more information about the WAS operator.',
  })
  .annotate({ identifier: 'FieldWasClause' })

export type FieldWasClause = Schema.Schema.Type<typeof FieldWasClauseSchema>

export const FieldChangedClauseSchema = Schema.Struct({
  field: JqlQueryFieldSchema,
  operator: Schema.Literal('changed').annotate({
    description: 'The operator applied to the field.',
  }),
  predicates: Schema.Array(JqlQueryClauseTimePredicateSchema).annotate({
    description: 'The list of time predicates.',
  }),
})
  .annotate({
    description:
      'A clause that asserts whether a field was changed. For example, `status CHANGED AFTER startOfMonth(-1M)`.See [CHANGED](https://confluence.atlassian.com/x/dgiiLQ#Advancedsearching-operatorsreference-CHANGEDCHANGED) for more information about the CHANGED operator.',
  })
  .annotate({ identifier: 'FieldChangedClause' })

export type FieldChangedClause = Schema.Schema.Type<typeof FieldChangedClauseSchema>

type CompoundClauseType = {
  clauses: readonly Schema.Schema.Type<typeof JqlQueryClauseSchema>[]
  operator: 'and' | 'or' | 'not'
}

export const CompoundClauseSchema: Schema.Codec<CompoundClauseType, unknown> = Schema.Struct({
  clauses: Schema.Array(Schema.suspend(() => JqlQueryClauseSchema)).annotate({
    description: 'The list of nested clauses.',
  }),
  operator: Schema.Literals(['and', 'or', 'not']).annotate({
    description: 'The operator between the clauses.',
  }),
})
  .annotate({
    description:
      'A JQL query clause that consists of nested clauses. For example, `(labels in (urgent, blocker) OR lastCommentedBy = currentUser()). Note that, where nesting is not defined, the parser nests JQL clauses based on the operator precedence. For example, "A OR B AND C" is parsed as "(A OR B) AND C". See Setting the precedence of operators for more information about precedence in JQL queries.`',
  })
  .annotate({ identifier: 'CompoundClause' })

export type CompoundClause = Schema.Schema.Type<typeof CompoundClauseSchema>

type JqlQueryClauseType =
  | Schema.Schema.Type<typeof CompoundClauseSchema>
  | Schema.Schema.Type<typeof FieldValueClauseSchema>
  | Schema.Schema.Type<typeof FieldWasClauseSchema>
  | Schema.Schema.Type<typeof FieldChangedClauseSchema>

export const JqlQueryClauseSchema: Schema.Codec<JqlQueryClauseType, unknown> = Schema.Union([
  Schema.suspend(() => CompoundClauseSchema),
  FieldValueClauseSchema,
  FieldWasClauseSchema,
  FieldChangedClauseSchema,
])
  .annotate({ description: 'A JQL query clause.' })
  .annotate({ identifier: 'JqlQueryClause' })

export type JqlQueryClause = Schema.Schema.Type<typeof JqlQueryClauseSchema>

export const TimeTrackingConfigurationSchema = Schema.StructWithRest(
  Schema.Struct({
    defaultUnit: Schema.Literals(['minute', 'hour', 'day', 'week']).annotate({
      description: 'The default unit of time applied to logged time.',
    }),
    timeFormat: Schema.Literals(['pretty', 'days', 'hours']).annotate({
      description: "The format that will appear on an issue's *Time Spent* field.",
    }),
    workingDaysPerWeek: Schema.Number.annotate({
      description: 'The number of days in a working week.',
    }),
    workingHoursPerDay: Schema.Number.annotate({
      description: 'The number of hours in a working day.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['defaultUnit', 'timeFormat', 'workingDaysPerWeek', 'workingHoursPerDay'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details of the time tracking configuration.' })
  .annotate({ identifier: 'TimeTrackingConfiguration' })

export type TimeTrackingConfiguration = Schema.Schema.Type<typeof TimeTrackingConfigurationSchema>

export const ConfigurationSchema = Schema.StructWithRest(
  Schema.Struct({
    attachmentsEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the ability to add attachments to issues is enabled.',
        readOnly: true,
      }),
    ),
    issueLinkingEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the ability to link issues is enabled.',
        readOnly: true,
      }),
    ),
    subTasksEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the ability to create subtasks for issues is enabled.',
        readOnly: true,
      }),
    ),
    timeTrackingConfiguration: Schema.optionalKey(
      TimeTrackingConfigurationSchema.annotate({
        description: 'The configuration of time tracking.',
        readOnly: true,
      }),
    ),
    timeTrackingEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the ability to track time is enabled. This property is deprecated.',
        readOnly: true,
      }),
    ),
    unassignedIssuesAllowed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the ability to create unassigned issues is enabled. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.',
        readOnly: true,
      }),
    ),
    votingEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the ability for users to vote on issues is enabled. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.',
        readOnly: true,
      }),
    ),
    watchingEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the ability for users to watch issues is enabled. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'attachmentsEnabled',
          'issueLinkingEnabled',
          'subTasksEnabled',
          'timeTrackingConfiguration',
          'timeTrackingEnabled',
          'unassignedIssuesAllowed',
          'votingEnabled',
          'watchingEnabled',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about the configuration of Jira.' })
  .annotate({ identifier: 'Configuration' })

export type Configuration = Schema.Schema.Type<typeof ConfigurationSchema>

export const ConnectCustomFieldValueSchema = Schema.Struct({
  _type: Schema.Literals([
    'StringIssueField',
    'NumberIssueField',
    'RichTextIssueField',
    'SingleSelectIssueField',
    'MultiSelectIssueField',
    'TextIssueField',
  ]).annotate({ description: 'The type of custom field.', writeOnly: true }),
  fieldID: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The custom field ID.',
    writeOnly: true,
  }),
  issueID: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The issue ID.',
    writeOnly: true,
  }),
  number: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The value of number type custom field when `_type` is `NumberIssueField`.',
    }),
  ),
  optionID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of single select and multiselect custom field type when `_type` is `SingleSelectIssueField` or `MultiSelectIssueField`.',
    }),
  ),
  richText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value of richText type custom field when `_type` is `RichTextIssueField`.',
    }),
  ),
  string: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value of string type custom field when `_type` is `StringIssueField`.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value of of text custom field type when `_type` is `TextIssueField`.',
    }),
  ),
})
  .annotate({ description: 'A list of custom field details.', writeOnly: true })
  .annotate({ identifier: 'ConnectCustomFieldValue' })

export type ConnectCustomFieldValue = Schema.Schema.Type<typeof ConnectCustomFieldValueSchema>

export const ConnectCustomFieldValuesSchema = Schema.StructWithRest(
  Schema.Struct({
    updateValueList: Schema.optionalKey(
      Schema.Array(ConnectCustomFieldValueSchema).annotate({
        description: 'The list of custom field update details.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['updateValueList'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of updates for a custom field.', writeOnly: true })
  .annotate({ identifier: 'ConnectCustomFieldValues' })

export type ConnectCustomFieldValues = Schema.Schema.Type<typeof ConnectCustomFieldValuesSchema>

export const ConnectModuleSchema = Schema.Struct({})
  .annotate({
    description:
      'A [Connect module](https://developer.atlassian.com/cloud/jira/platform/about-jira-modules/) in the same format as in the\n[app descriptor](https://developer.atlassian.com/cloud/jira/platform/app-descriptor/).',
    jsonSchemaExamples: [
      {
        description: { value: 'field with team' },
        extractions: [{ name: 'categoryName', path: 'category', type: 'text' }],
        key: 'team-field',
        name: { value: 'Team' },
        type: 'single_select',
      },
    ],
  })
  .annotate({ identifier: 'ConnectModule' })

export type ConnectModule = Schema.Schema.Type<typeof ConnectModuleSchema>

export const ConnectModulesSchema = Schema.Struct({
  modules: Schema.Array(ConnectModuleSchema).annotate({
    description:
      'A list of app modules in the same format as the `modules` property in the\n[app descriptor](https://developer.atlassian.com/cloud/jira/platform/app-descriptor/).',
  }),
})
  .annotate({
    jsonSchemaExamples: [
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
  .annotate({ identifier: 'ConnectModules' })

export type ConnectModules = Schema.Schema.Type<typeof ConnectModulesSchema>

export const RuleConfigurationSchema = Schema.StructWithRest(
  Schema.Struct({
    disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'EXPERIMENTAL: Whether the rule is disabled.',
    }),
    tag: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description:
          'EXPERIMENTAL: A tag used to filter rules in [Get workflow transition rule configurations](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-workflow-transition-rules/#api-rest-api-3-workflow-rule-config-get).',
      }),
    ),
    value: Schema.String.annotate({
      description:
        'Configuration of the rule, as it is stored by the Connect app on the rule configuration page.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['disabled', 'tag', 'value'].includes(key)),
    ),
  )
  .annotate({ description: 'A rule configuration.' })
  .annotate({ identifier: 'RuleConfiguration' })

export type RuleConfiguration = Schema.Schema.Type<typeof RuleConfigurationSchema>

export const WorkflowTransitionSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt32()).annotate({ description: 'The transition ID.' }),
    name: Schema.String.annotate({ description: 'The transition name.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  )
  .annotate({ description: 'A workflow transition.' })
  .annotate({ identifier: 'WorkflowTransition' })

export type WorkflowTransition = Schema.Schema.Type<typeof WorkflowTransitionSchema>

export const ConnectWorkflowTransitionRuleSchema = Schema.StructWithRest(
  Schema.Struct({
    configuration: RuleConfigurationSchema,
    id: Schema.String.annotate({ description: 'The ID of the transition rule.' }),
    key: Schema.String.annotate({
      description: 'The key of the rule, as defined in the Connect app descriptor.',
      readOnly: true,
    }),
    transition: Schema.optionalKey(WorkflowTransitionSchema.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['configuration', 'id', 'key', 'transition'].includes(key)),
    ),
  )
  .annotate({ description: 'A workflow transition rule.' })
  .annotate({ identifier: 'ConnectWorkflowTransitionRule' })

export type ConnectWorkflowTransitionRule = Schema.Schema.Type<
  typeof ConnectWorkflowTransitionRuleSchema
>

export const ProjectFeatureSchema = Schema.StructWithRest(
  Schema.Struct({
    feature: Schema.optionalKey(Schema.String.annotate({ description: 'The key of the feature.' })),
    imageUri: Schema.optionalKey(
      Schema.String.annotate({ description: 'URI for the image representing the feature.' }),
    ),
    localisedDescription: Schema.optionalKey(
      Schema.String.annotate({ description: 'Localized display description for the feature.' }),
    ),
    localisedName: Schema.optionalKey(
      Schema.String.annotate({ description: 'Localized display name for the feature.' }),
    ),
    prerequisites: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'List of keys of the features required to enable the feature.',
      }),
    ),
    projectId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the project.' }),
    ),
    state: Schema.optionalKey(
      Schema.Literals(['ENABLED', 'DISABLED', 'COMING_SOON']).annotate({
        description:
          'The state of the feature. When updating the state of a feature, only ENABLED and DISABLED are supported. Responses can contain all values',
      }),
    ),
    toggleLocked: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the state of the feature can be updated.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'feature',
          'imageUri',
          'localisedDescription',
          'localisedName',
          'prerequisites',
          'projectId',
          'state',
          'toggleLocked',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details of a project feature.' })
  .annotate({ identifier: 'ProjectFeature' })

export type ProjectFeature = Schema.Schema.Type<typeof ProjectFeatureSchema>

export const ContainerForProjectFeaturesSchema = Schema.StructWithRest(
  Schema.Struct({
    features: Schema.optionalKey(
      Schema.Array(ProjectFeatureSchema).annotate({ description: 'The project features.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['features'].includes(key))),
  )
  .annotate({ description: 'The list of features on a project.' })
  .annotate({ identifier: 'ContainerForProjectFeatures' })

export type ContainerForProjectFeatures = Schema.Schema.Type<
  typeof ContainerForProjectFeaturesSchema
>

export const RegisteredWebhookSchema = Schema.StructWithRest(
  Schema.Struct({
    createdWebhookId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the webhook. Returned if the webhook is created.' }),
    ),
    errors: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description: 'Error messages specifying why the webhook creation failed.',
        }),
      ).annotate({ description: 'Error messages specifying why the webhook creation failed.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['createdWebhookId', 'errors'].includes(key)),
    ),
  )
  .annotate({
    description:
      "ID of a registered webhook or error messages explaining why a webhook wasn't registered.",
  })
  .annotate({ identifier: 'RegisteredWebhook' })

export type RegisteredWebhook = Schema.Schema.Type<typeof RegisteredWebhookSchema>

export const ContainerForRegisteredWebhooksSchema = Schema.StructWithRest(
  Schema.Struct({
    webhookRegistrationResult: Schema.optionalKey(
      Schema.Array(RegisteredWebhookSchema).annotate({
        description: 'A list of registered webhooks.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhookRegistrationResult'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Container for a list of registered webhooks. Webhook details are returned in the same order as the request.',
  })
  .annotate({ identifier: 'ContainerForRegisteredWebhooks' })

export type ContainerForRegisteredWebhooks = Schema.Schema.Type<
  typeof ContainerForRegisteredWebhooksSchema
>

export const ContainerForWebhookIDsSchema = Schema.StructWithRest(
  Schema.Struct({
    webhookIds: Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'A list of webhook IDs.' }),
    ).annotate({ description: 'A list of webhook IDs.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['webhookIds'].includes(key))),
  )
  .annotate({ description: 'Container for a list of webhook IDs.' })
  .annotate({ identifier: 'ContainerForWebhookIDs' })

export type ContainerForWebhookIDs = Schema.Schema.Type<typeof ContainerForWebhookIDsSchema>

export const UpdatedProjectCategorySchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the project category.', readOnly: true }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ID of the project category.', readOnly: true }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the project category.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.annotate({ description: 'The URL of the project category.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'id', 'name', 'self'].includes(key)),
    ),
  )
  .annotate({ description: 'A project category.' })
  .annotate({ identifier: 'UpdatedProjectCategory' })

export type UpdatedProjectCategory = Schema.Schema.Type<typeof UpdatedProjectCategorySchema>

export const ProjectDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    avatarUrls: Schema.optionalKey(
      AvatarUrlsBeanSchema.annotate({
        description: "The URLs of the project's avatars.",
        readOnly: true,
      }),
    ),
    id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the project.' })),
    key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The key of the project.', readOnly: true }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the project.', readOnly: true }),
    ),
    projectCategory: Schema.optionalKey(
      UpdatedProjectCategorySchema.annotate({
        description: 'The category the project belongs to.',
        readOnly: true,
      }),
    ),
    projectTypeKey: Schema.optionalKey(
      Schema.Literals(['software', 'service_desk', 'business']).annotate({
        description:
          'The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes) of the project.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.annotate({ description: 'The URL of the project details.', readOnly: true }),
    ),
    simplified: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether or not the project is simplified.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'avatarUrls',
          'id',
          'key',
          'name',
          'projectCategory',
          'projectTypeKey',
          'self',
          'simplified',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about a project.' })
  .annotate({ identifier: 'ProjectDetails' })

export type ProjectDetails = Schema.Schema.Type<typeof ProjectDetailsSchema>

export const ScopeSchema = Schema.Struct({
  project: Schema.optionalKey(
    ProjectDetailsSchema.annotate({
      description: 'The project the item has scope in.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['PROJECT', 'TEMPLATE']).annotate({
      description: 'The type of scope.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'The projects the item is associated with. Indicated for items associated with [next-gen projects](https://confluence.atlassian.com/x/loMyO).',
  })
  .annotate({ identifier: 'Scope' })

export type Scope = Schema.Schema.Type<typeof ScopeSchema>

export const IssueTypeDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    avatarId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: "The ID of the issue type's avatar.", readOnly: true }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the issue type.', readOnly: true }),
    ),
    entityId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique ID for next-gen projects.',
        readOnly: true,
      }),
    ),
    hierarchyLevel: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Hierarchy level of the issue type.',
        readOnly: true,
      }),
    ),
    iconUrl: Schema.optionalKey(
      Schema.String.annotate({
        description: "The URL of the issue type's avatar.",
        readOnly: true,
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ID of the issue type.', readOnly: true }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the issue type.', readOnly: true }),
    ),
    scope: Schema.optionalKey(
      ScopeSchema.annotate({
        description: 'Details of the next-gen projects the issue type is available in.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL of these issue type details.',
        readOnly: true,
      }),
    ),
    subtask: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether this issue type is used to create subtasks.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'avatarId',
          'description',
          'entityId',
          'hierarchyLevel',
          'iconUrl',
          'id',
          'name',
          'scope',
          'self',
          'subtask',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about an issue type.' })
  .annotate({ identifier: 'IssueTypeDetails' })

export type IssueTypeDetails = Schema.Schema.Type<typeof IssueTypeDetailsSchema>

export const WorkflowSchemeSchema = Schema.StructWithRest(
  Schema.Struct({
    defaultWorkflow: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the default workflow for the workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira. If `defaultWorkflow` is not specified when creating a workflow scheme, it is set to *Jira Workflow (jira)*.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the workflow scheme.' }),
    ),
    draft: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the workflow scheme is a draft or not.',
        readOnly: true,
      }),
    ),
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the workflow scheme.', readOnly: true }),
    ),
    issueTypeMappings: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'The issue type to workflow mappings, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
      }),
    ),
    issueTypes: Schema.optionalKey(
      Schema.Record(Schema.String, IssueTypeDetailsSchema).annotate({
        description: 'The issue types available in Jira.',
        readOnly: true,
      }),
    ),
    lastModified: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The date-time that the draft workflow scheme was last modified. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.',
        readOnly: true,
      }),
    ),
    lastModifiedUser: Schema.optionalKey(
      UserSchema.annotate({
        description:
          'The user that last modified the draft workflow scheme. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.',
        readOnly: true,
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the workflow scheme. The name must be unique. The maximum length is 255 characters. Required when creating a workflow scheme.',
      }),
    ),
    originalDefaultWorkflow: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'For draft workflow schemes, this property is the name of the default workflow for the original workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira.',
        readOnly: true,
      }),
    ),
    originalIssueTypeMappings: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String.annotate({ readOnly: true })).annotate({
        description:
          'For draft workflow schemes, this property is the issue type to workflow mappings for the original workflow scheme, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        readOnly: true,
      }),
    ),
    updateDraftIfNeeded: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether to create or update a draft workflow scheme when updating an active workflow scheme. An active workflow scheme is a workflow scheme that is used by at least one project. The following examples show how this property works:\n\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `true`: If a draft workflow scheme exists, it is updated. Otherwise, a draft workflow scheme is created.\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `false`: An error is returned, as active workflow schemes cannot be updated.\n *  Update an inactive workflow scheme with `updateDraftIfNeeded` set to `true`: The workflow scheme is updated, as inactive workflow schemes do not require drafts to update.\n\nDefaults to `false`.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'defaultWorkflow',
          'description',
          'draft',
          'id',
          'issueTypeMappings',
          'issueTypes',
          'lastModified',
          'lastModifiedUser',
          'name',
          'originalDefaultWorkflow',
          'originalIssueTypeMappings',
          'self',
          'updateDraftIfNeeded',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about a workflow scheme.' })
  .annotate({ identifier: 'WorkflowScheme' })

export type WorkflowScheme = Schema.Schema.Type<typeof WorkflowSchemeSchema>

export const WorkflowSchemeAssociationsSchema = Schema.StructWithRest(
  Schema.Struct({
    projectIds: Schema.Array(Schema.String).annotate({
      description: 'The list of projects that use the workflow scheme.',
    }),
    workflowScheme: WorkflowSchemeSchema.annotate({ description: 'The workflow scheme.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['projectIds', 'workflowScheme'].includes(key)),
    ),
  )
  .annotate({ description: 'A workflow scheme along with a list of projects that use it.' })
  .annotate({ identifier: 'WorkflowSchemeAssociations' })

export type WorkflowSchemeAssociations = Schema.Schema.Type<typeof WorkflowSchemeAssociationsSchema>

export const ContainerOfWorkflowSchemeAssociationsSchema = Schema.StructWithRest(
  Schema.Struct({
    values: Schema.Array(WorkflowSchemeAssociationsSchema).annotate({
      description: 'A list of workflow schemes together with projects they are associated with.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['values'].includes(key))))
  .annotate({
    description:
      'A container for a list of workflow schemes together with the projects they are associated with.',
  })
  .annotate({ identifier: 'ContainerOfWorkflowSchemeAssociations' })

export type ContainerOfWorkflowSchemeAssociations = Schema.Schema.Type<
  typeof ContainerOfWorkflowSchemeAssociationsSchema
>

export const ContextSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the context.', readOnly: true }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the context.', readOnly: true }),
    ),
    scope: Schema.optionalKey(ScopeSchema.annotate({ description: 'The scope of the context.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'name', 'scope'].includes(key)),
    ),
  )
  .annotate({ description: 'A context.' })
  .annotate({ identifier: 'Context' })

export type Context = Schema.Schema.Type<typeof ContextSchema>

export const ContextForProjectAndIssueTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    contextId: Schema.String.annotate({ description: 'The ID of the custom field context.' }),
    issueTypeId: Schema.String.annotate({ description: 'The ID of the issue type.' }),
    projectId: Schema.String.annotate({ description: 'The ID of the project.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['contextId', 'issueTypeId', 'projectId'].includes(key)),
    ),
  )
  .annotate({
    description: 'The project and issue type mapping with a matching custom field context.',
  })
  .annotate({ identifier: 'ContextForProjectAndIssueType' })

export type ContextForProjectAndIssueType = Schema.Schema.Type<
  typeof ContextForProjectAndIssueTypeSchema
>

export const ContextualConfigurationSchema = Schema.StructWithRest(
  Schema.Struct({
    configuration: Schema.optionalKey(
      Schema.Unknown.annotate({ description: 'The field configuration.' }),
    ),
    fieldContextId: Schema.String.annotate({
      description: 'The ID of the field context the configuration is associated with.',
      readOnly: true,
    }),
    id: Schema.String.annotate({ description: 'The ID of the configuration.' }),
    schema: Schema.optionalKey(Schema.Unknown.annotate({ description: 'The field value schema.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['configuration', 'fieldContextId', 'id', 'schema'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details of the contextual configuration for a custom field.' })
  .annotate({ identifier: 'ContextualConfiguration' })

export type ContextualConfiguration = Schema.Schema.Type<typeof ContextualConfigurationSchema>

export const JQLQueryWithUnknownUsersSchema = Schema.StructWithRest(
  Schema.Struct({
    convertedQuery: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The converted query, with accountIDs instead of user identifiers, or 'unknown' for users that could not be found",
      }),
    ),
    originalQuery: Schema.optionalKey(
      Schema.String.annotate({ description: 'The original query, for reference' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['convertedQuery', 'originalQuery'].includes(key)),
    ),
  )
  .annotate({ description: 'JQL queries that contained users that could not be found' })
  .annotate({ identifier: 'JQLQueryWithUnknownUsers' })

export type JQLQueryWithUnknownUsers = Schema.Schema.Type<typeof JQLQueryWithUnknownUsersSchema>

export const ConvertedJQLQueriesSchema = Schema.StructWithRest(
  Schema.Struct({
    queriesWithUnknownUsers: Schema.optionalKey(
      Schema.Array(JQLQueryWithUnknownUsersSchema).annotate({
        description:
          'List of queries containing user information that could not be mapped to an existing user',
      }),
    ),
    queryStrings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of converted query strings with account IDs in place of user identifiers.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['queriesWithUnknownUsers', 'queryStrings'].includes(key)),
    ),
  )
  .annotate({ description: 'The converted JQL queries.' })
  .annotate({ identifier: 'ConvertedJQLQueries' })

export type ConvertedJQLQueries = Schema.Schema.Type<typeof ConvertedJQLQueriesSchema>

export const CreateCustomFieldContextSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the context.' }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ID of the context.', readOnly: true }),
    ),
    issueTypeIds: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of issue types IDs for the context. If the list is empty, the context refers to all issue types.',
      }),
    ),
    name: Schema.String.annotate({ description: 'The name of the context.' }),
    projectIds: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of project IDs associated with the context. If the list is empty, the context is global.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['description', 'id', 'issueTypeIds', 'name', 'projectIds'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The details of a created custom field context.' })
  .annotate({ identifier: 'CreateCustomFieldContext' })

export type CreateCustomFieldContext = Schema.Schema.Type<typeof CreateCustomFieldContextSchema>

export const CreateNotificationSchemeDetailsSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({ description: 'The description of the notification scheme.', writeOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description: 'The name of the notification scheme. Must be unique (case-insensitive).',
    writeOnly: true,
  }),
  notificationSchemeEvents: Schema.optionalKey(
    Schema.Array(NotificationSchemeEventDetailsSchema).annotate({
      description: 'The list of notifications which should be added to the notification scheme.',
      writeOnly: true,
    }),
  ),
})
  .annotate({ description: 'Details of an notification scheme.' })
  .annotate({ identifier: 'CreateNotificationSchemeDetails' })

export type CreateNotificationSchemeDetails = Schema.Schema.Type<
  typeof CreateNotificationSchemeDetailsSchema
>

export const CreatePriorityDetailsSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The description of the priority.', writeOnly: true }),
  ),
  iconUrl: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The URL of an icon for the priority. Accepted protocols are HTTP and HTTPS. Built in icons can also be used.',
      writeOnly: true,
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 60, {
      expected: 'a string of at most 60 characters',
    }),
  ).annotate({ description: 'The name of the priority. Must be unique.', writeOnly: true }),
  statusColor: Schema.String.annotate({
    description: 'The status color of the priority in 3-digit or 6-digit hexadecimal format.',
    writeOnly: true,
  }),
})
  .annotate({ description: 'Details of an issue priority.' })
  .annotate({ identifier: 'CreatePriorityDetails' })

export type CreatePriorityDetails = Schema.Schema.Type<typeof CreatePriorityDetailsSchema>

export const CreateProjectDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    assigneeType: Schema.optionalKey(
      Schema.Literals(['PROJECT_LEAD', 'UNASSIGNED']).annotate({
        description: 'The default assignee when creating issues for this project.',
      }),
    ),
    avatarId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: "An integer value for the project's avatar." }),
    ),
    categoryId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            "The ID of the project's category. A complete list of category IDs is found using the [Get all project categories](#api-rest-api-3-projectCategory-get) operation.",
        }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'A brief description of the project.' }),
    ),
    fieldConfigurationScheme: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The ID of the field configuration scheme for the project. Use the [Get all field configuration schemes](#api-rest-api-3-fieldconfigurationscheme-get) operation to get a list of field configuration scheme IDs. If you specify the field configuration scheme you cannot specify the project template key.',
        }),
    ),
    issueSecurityScheme: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The ID of the issue security scheme for the project, which enables you to control who can and cannot view issues. Use the [Get issue security schemes](#api-rest-api-3-issuesecurityschemes-get) resource to get all issue security scheme IDs.',
        }),
    ),
    issueTypeScheme: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The ID of the issue type scheme for the project. Use the [Get all issue type schemes](#api-rest-api-3-issuetypescheme-get) operation to get a list of issue type scheme IDs. If you specify the issue type scheme you cannot specify the project template key.',
        }),
    ),
    issueTypeScreenScheme: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The ID of the issue type screen scheme for the project. Use the [Get all issue type screen schemes](#api-rest-api-3-issuetypescreenscheme-get) operation to get a list of issue type screen scheme IDs. If you specify the issue type screen scheme you cannot specify the project template key.',
        }),
    ),
    key: Schema.String.annotate({
      description:
        'Project keys must be unique and start with an uppercase letter followed by one or more uppercase alphanumeric characters. The maximum length is 10 characters.',
    }),
    lead: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This parameter is deprecated because of privacy changes. Use `leadAccountId` instead. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. The user name of the project lead. Either `lead` or `leadAccountId` must be set when creating a project. Cannot be provided with `leadAccountId`.',
      }),
    ),
    leadAccountId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          'The account ID of the project lead. Either `lead` or `leadAccountId` must be set when creating a project. Cannot be provided with `lead`.',
      }),
    ),
    name: Schema.String.annotate({ description: 'The name of the project.' }),
    notificationScheme: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The ID of the notification scheme for the project. Use the [Get notification schemes](#api-rest-api-3-notificationscheme-get) resource to get a list of notification scheme IDs.',
        }),
    ),
    permissionScheme: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The ID of the permission scheme for the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to see a list of all permission scheme IDs.',
        }),
    ),
    projectTemplateKey: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({
        description:
          'A predefined configuration for a project. The type of the `projectTemplateKey` must match with the type of the `projectTypeKey`.',
      }),
    ),
    projectTypeKey: Schema.optionalKey(
      Schema.Literals(['software', 'service_desk', 'business']).annotate({
        description:
          "The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes), which defines the application-specific feature set. If you don't specify the project template you have to specify the project type.",
      }),
    ),
    url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A link to information about this project, such as project documentation',
      }),
    ),
    workflowScheme: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The ID of the workflow scheme for the project. Use the [Get all workflow schemes](#api-rest-api-3-workflowscheme-get) operation to get a list of workflow scheme IDs. If you specify the workflow scheme you cannot specify the project template key.',
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'assigneeType',
          'avatarId',
          'categoryId',
          'description',
          'fieldConfigurationScheme',
          'issueSecurityScheme',
          'issueTypeScheme',
          'issueTypeScreenScheme',
          'key',
          'lead',
          'leadAccountId',
          'name',
          'notificationScheme',
          'permissionScheme',
          'projectTemplateKey',
          'projectTypeKey',
          'url',
          'workflowScheme',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about the project.' })
  .annotate({ identifier: 'CreateProjectDetails' })

export type CreateProjectDetails = Schema.Schema.Type<typeof CreateProjectDetailsSchema>

export const CreateResolutionDetailsSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The description of the resolution.', writeOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 60, {
      expected: 'a string of at most 60 characters',
    }),
  ).annotate({
    description: 'The name of the resolution. Must be unique (case-insensitive).',
    writeOnly: true,
  }),
})
  .annotate({ description: 'Details of an issue resolution.' })
  .annotate({ identifier: 'CreateResolutionDetails' })

export type CreateResolutionDetails = Schema.Schema.Type<typeof CreateResolutionDetailsSchema>

export const UiModificationContextDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ID of the UI modification context.',
        readOnly: true,
      }),
    ),
    isAvailable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether a context is available. For example, when a project is deleted the context becomes unavailable.',
        readOnly: true,
      }),
    ),
    issueTypeId: Schema.String.annotate({ description: 'The issue type ID of the context.' }),
    projectId: Schema.String.annotate({ description: 'The project ID of the context.' }),
    viewType: Schema.String.annotate({
      description: 'The view type of the context. Only `GIC` (Global Issue Create) is supported.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'isAvailable', 'issueTypeId', 'projectId', 'viewType'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      "The details of a UI modification's context, which define where to activate the UI modification.",
    writeOnly: true,
  })
  .annotate({ identifier: 'UiModificationContextDetails' })

export type UiModificationContextDetails = Schema.Schema.Type<
  typeof UiModificationContextDetailsSchema
>

export const CreateUiModificationDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    contexts: Schema.optionalKey(
      Schema.Array(UiModificationContextDetailsSchema).annotate({
        description:
          'List of contexts of the UI modification. The maximum number of contexts is 1000.',
        writeOnly: true,
      }),
    ),
    data: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The data of the UI modification. The maximum size of the data is 50000 characters.',
        writeOnly: true,
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The description of the UI modification. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    name: Schema.String.annotate({
      description: 'The name of the UI modification. The maximum length is 255 characters.',
      writeOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['contexts', 'data', 'description', 'name'].includes(key)),
    ),
  )
  .annotate({ description: 'The details of a UI modification.' })
  .annotate({ identifier: 'CreateUiModificationDetails' })

export type CreateUiModificationDetails = Schema.Schema.Type<
  typeof CreateUiModificationDetailsSchema
>

export const CreateUpdateRoleRequestBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A description of the project role. Required when fully updating a project role. Optional when creating or partially updating a project role.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the project role. Must be unique. Cannot begin or end with whitespace. The maximum length is 255 characters. Required when creating a project role. Optional when partially updating a project role.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CreateUpdateRoleRequestBean' })

export type CreateUpdateRoleRequestBean = Schema.Schema.Type<
  typeof CreateUpdateRoleRequestBeanSchema
>

type CreateWorkflowConditionType = {
  conditions?: readonly CreateWorkflowConditionType[]
  configuration?: { [key: string]: { [key: string]: unknown } }
  operator?: 'AND' | 'OR'
  type?: string
}

export const CreateWorkflowConditionSchema: Schema.Codec<CreateWorkflowConditionType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      conditions: Schema.optionalKey(
        Schema.Array(Schema.suspend(() => CreateWorkflowConditionSchema)).annotate({
          description: 'The list of workflow conditions.',
        }),
      ),
      configuration: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Unknown.annotate({
            description: 'EXPERIMENTAL. The configuration of the transition rule.',
          }),
        ).annotate({ description: 'EXPERIMENTAL. The configuration of the transition rule.' }),
      ),
      operator: Schema.optionalKey(
        Schema.Literals(['AND', 'OR']).annotate({
          description: 'The compound condition operator.',
        }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({ description: 'The type of the transition rule.' }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['conditions', 'configuration', 'operator', 'type'].includes(key),
        ),
      ),
    )
    .annotate({ description: 'A workflow transition condition.' })
    .annotate({ identifier: 'CreateWorkflowCondition' })

export type CreateWorkflowCondition = Schema.Schema.Type<typeof CreateWorkflowConditionSchema>

export const CreateWorkflowStatusDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The ID of the status.' }),
    properties: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'The properties of the status.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'properties'].includes(key)),
    ),
  )
  .annotate({ description: 'The details of a transition status.', writeOnly: true })
  .annotate({ identifier: 'CreateWorkflowStatusDetails' })

export type CreateWorkflowStatusDetails = Schema.Schema.Type<
  typeof CreateWorkflowStatusDetailsSchema
>

export const CreateWorkflowTransitionRuleSchema = Schema.StructWithRest(
  Schema.Struct({
    configuration: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'EXPERIMENTAL. The configuration of the transition rule.',
        }),
      ).annotate({ description: 'EXPERIMENTAL. The configuration of the transition rule.' }),
    ),
    type: Schema.String.annotate({ description: 'The type of the transition rule.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['configuration', 'type'].includes(key)),
    ),
  )
  .annotate({ description: 'A workflow transition rule.' })
  .annotate({ identifier: 'CreateWorkflowTransitionRule' })

export type CreateWorkflowTransitionRule = Schema.Schema.Type<
  typeof CreateWorkflowTransitionRuleSchema
>

export const CreateWorkflowTransitionRulesDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    conditions: Schema.optionalKey(
      CreateWorkflowConditionSchema.annotate({ description: 'The workflow conditions.' }),
    ),
    postFunctions: Schema.optionalKey(
      Schema.Array(CreateWorkflowTransitionRuleSchema).annotate({
        description:
          'The workflow post functions.\n\n**Note:** The default post functions are always added to the *initial* transition, as in:\n\n    "postFunctions": [\n        {\n            "type": "IssueCreateFunction"\n        },\n        {\n            "type": "IssueReindexFunction"\n        },\n        {\n            "type": "FireIssueEventFunction",\n            "configuration": {\n                "event": {\n                    "id": "1",\n                    "name": "issue_created"\n                }\n            }\n        }\n    ]\n\n**Note:** The default post functions are always added to the *global* and *directed* transitions, as in:\n\n    "postFunctions": [\n        {\n            "type": "UpdateIssueStatusFunction"\n        },\n        {\n            "type": "CreateCommentFunction"\n        },\n        {\n            "type": "GenerateChangeHistoryFunction"\n        },\n        {\n            "type": "IssueReindexFunction"\n        },\n        {\n            "type": "FireIssueEventFunction",\n            "configuration": {\n                "event": {\n                    "id": "13",\n                    "name": "issue_generic"\n                }\n            }\n        }\n    ]',
      }),
    ),
    validators: Schema.optionalKey(
      Schema.Array(CreateWorkflowTransitionRuleSchema).annotate({
        description:
          'The workflow validators.\n\n**Note:** The default permission validator is always added to the *initial* transition, as in:\n\n    "validators": [\n        {\n            "type": "PermissionValidator",\n            "configuration": {\n                "permissionKey": "CREATE_ISSUES"\n            }\n        }\n    ]',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['conditions', 'postFunctions', 'validators'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The details of a workflow transition rules.', writeOnly: true })
  .annotate({ identifier: 'CreateWorkflowTransitionRulesDetails' })

export type CreateWorkflowTransitionRulesDetails = Schema.Schema.Type<
  typeof CreateWorkflowTransitionRulesDetailsSchema
>

export const CreateWorkflowTransitionScreenDetailsSchema = Schema.StructWithRest(
  Schema.Struct({ id: Schema.String.annotate({ description: 'The ID of the screen.' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))
  .annotate({ description: 'The details of a transition screen.', writeOnly: true })
  .annotate({ identifier: 'CreateWorkflowTransitionScreenDetails' })

export type CreateWorkflowTransitionScreenDetails = Schema.Schema.Type<
  typeof CreateWorkflowTransitionScreenDetailsSchema
>

export const CreateWorkflowTransitionDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the transition. The maximum length is 1000 characters.',
      }),
    ),
    from: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The statuses the transition can start from.',
      }),
    ),
    name: Schema.String.annotate({
      description: 'The name of the transition. The maximum length is 60 characters.',
    }),
    properties: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'The properties of the transition.',
      }),
    ),
    rules: Schema.optionalKey(
      CreateWorkflowTransitionRulesDetailsSchema.annotate({
        description: 'The rules of the transition.',
      }),
    ),
    screen: Schema.optionalKey(
      CreateWorkflowTransitionScreenDetailsSchema.annotate({
        description: 'The screen of the transition.',
      }),
    ),
    to: Schema.String.annotate({ description: 'The status the transition goes to.' }),
    type: Schema.Literals(['global', 'initial', 'directed']).annotate({
      description: 'The type of the transition.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['description', 'from', 'name', 'properties', 'rules', 'screen', 'to', 'type'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ description: 'The details of a workflow transition.', writeOnly: true })
  .annotate({ identifier: 'CreateWorkflowTransitionDetails' })

export type CreateWorkflowTransitionDetails = Schema.Schema.Type<
  typeof CreateWorkflowTransitionDetailsSchema
>

export const CreateWorkflowDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the workflow. The maximum length is 1000 characters.',
      }),
    ),
    name: Schema.String.annotate({
      description:
        'The name of the workflow. The name must be unique. The maximum length is 255 characters. Characters can be separated by a whitespace but the name cannot start or end with a whitespace.',
    }),
    statuses: Schema.Array(CreateWorkflowStatusDetailsSchema)
      .check(Schema.isUnique())
      .annotate({
        description:
          'The statuses of the workflow. Any status that does not include a transition is added to the workflow without a transition.',
      }),
    transitions: Schema.Array(CreateWorkflowTransitionDetailsSchema).annotate({
      description:
        "The transitions of the workflow. For the request to be valid, these transitions must:\n\n *  include one *initial* transition.\n *  not use the same name for a *global* and *directed* transition.\n *  have a unique name for each *global* transition.\n *  have a unique 'to' status for each *global* transition.\n *  have unique names for each transition from a status.\n *  not have a 'from' status on *initial* and *global* transitions.\n *  have a 'from' status on *directed* transitions.\n\nAll the transition statuses must be included in `statuses`.",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['description', 'name', 'statuses', 'transitions'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The details of a workflow.', writeOnly: true })
  .annotate({ identifier: 'CreateWorkflowDetails' })

export type CreateWorkflowDetails = Schema.Schema.Type<typeof CreateWorkflowDetailsSchema>

export const WarningCollectionSchema = Schema.StructWithRest(
  Schema.Struct({ warnings: Schema.optionalKey(Schema.Array(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['warnings'].includes(key))),
  )
  .annotate({ identifier: 'WarningCollection' })

export type WarningCollection = Schema.Schema.Type<typeof WarningCollectionSchema>

export const NestedResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    errorCollection: Schema.optionalKey(ErrorCollectionSchema),
    status: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    warningCollection: Schema.optionalKey(WarningCollectionSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['errorCollection', 'status', 'warningCollection'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'NestedResponse' })

export type NestedResponse = Schema.Schema.Type<typeof NestedResponseSchema>

export const CreatedIssueSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ID of the created issue or subtask.',
        readOnly: true,
      }),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The key of the created issue or subtask.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL of the created issue or subtask.',
        readOnly: true,
      }),
    ),
    transition: Schema.optionalKey(
      NestedResponseSchema.annotate({
        description: 'The response code and messages related to any requested transition.',
        readOnly: true,
      }),
    ),
    watchers: Schema.optionalKey(
      NestedResponseSchema.annotate({
        description: 'The response code and messages related to any requested watchers.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'key', 'self', 'transition', 'watchers'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about a created issue or subtask.' })
  .annotate({ identifier: 'CreatedIssue' })

export type CreatedIssue = Schema.Schema.Type<typeof CreatedIssueSchema>

export const CreatedIssuesSchema = Schema.StructWithRest(
  Schema.Struct({
    errors: Schema.optionalKey(
      Schema.Array(BulkOperationErrorResultSchema).annotate({
        description: 'Error details for failed issue creation requests.',
        readOnly: true,
      }),
    ),
    issues: Schema.optionalKey(
      Schema.Array(CreatedIssueSchema).annotate({
        description: 'Details of the issues created.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['errors', 'issues'].includes(key)),
    ),
  )
  .annotate({
    description: 'Details about the issues created and the errors for requests that failed.',
  })
  .annotate({ identifier: 'CreatedIssues' })

export type CreatedIssues = Schema.Schema.Type<typeof CreatedIssuesSchema>

export const UserContextVariableSchema = Schema.Struct({
  accountId: Schema.String.annotate({ description: 'The account ID of the user.' }),
  type: Schema.String.annotate({ description: 'Type of custom context variable.' }),
})
  .annotate({
    description:
      'A [user](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#user) specified as an Atlassian account ID.',
  })
  .annotate({ identifier: 'UserContextVariable' })

export type UserContextVariable = Schema.Schema.Type<typeof UserContextVariableSchema>

export const IssueContextVariableSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The issue ID.' }),
  ),
  key: Schema.optionalKey(Schema.String.annotate({ description: 'The issue key.' })),
  type: Schema.String.annotate({ description: 'Type of custom context variable.' }),
})
  .annotate({
    description:
      'An [issue](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue) specified by ID or key. All the fields of the issue object are available in the Jira expression.',
  })
  .annotate({ identifier: 'IssueContextVariable' })

export type IssueContextVariable = Schema.Schema.Type<typeof IssueContextVariableSchema>

export const JsonContextVariableSchema = Schema.Struct({
  type: Schema.String.annotate({ description: 'Type of custom context variable.' }),
  value: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'A JSON object containing custom content.' }),
  ),
})
  .annotate({ description: 'A JSON object with custom content.' })
  .annotate({ identifier: 'JsonContextVariable' })

export type JsonContextVariable = Schema.Schema.Type<typeof JsonContextVariableSchema>

export const CustomContextVariableSchema = Schema.Union([
  (() => {
    const M0 = UserContextVariableSchema
    const M1 = Schema.Struct({ type: Schema.Literal('user') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = IssueContextVariableSchema
    const M1 = Schema.Struct({ type: Schema.Literal('issue') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = JsonContextVariableSchema
    const M1 = Schema.Struct({ type: Schema.Literal('json') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({ identifier: 'CustomContextVariable' })

export type CustomContextVariable = Schema.Schema.Type<typeof CustomContextVariableSchema>

export const CustomFieldConfigurationsSchema = Schema.StructWithRest(
  Schema.Struct({
    configurations: Schema.Array(ContextualConfigurationSchema)
      .check(Schema.isMinLength(1), Schema.isMaxLength(1000), Schema.isUnique())
      .annotate({ description: 'The list of custom field configuration details.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['configurations'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of configurations for a custom field.', writeOnly: true })
  .annotate({ identifier: 'CustomFieldConfigurations' })

export type CustomFieldConfigurations = Schema.Schema.Type<typeof CustomFieldConfigurationsSchema>

export const CustomFieldContextSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.String.annotate({ description: 'The description of the context.' }),
    id: Schema.String.annotate({ description: 'The ID of the context.' }),
    isAnyIssueType: Schema.Boolean.annotate({
      description: 'Whether the context apply to all issue types.',
    }),
    isGlobalContext: Schema.Boolean.annotate({ description: 'Whether the context is global.' }),
    name: Schema.String.annotate({ description: 'The name of the context.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['description', 'id', 'isAnyIssueType', 'isGlobalContext', 'name'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The details of a custom field context.' })
  .annotate({ identifier: 'CustomFieldContext' })

export type CustomFieldContext = Schema.Schema.Type<typeof CustomFieldContextSchema>

export const CustomFieldContextDefaultValueCascadingOptionSchema = Schema.Struct({
  cascadingOptionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the default cascading option.' }),
  ),
  contextId: Schema.String.annotate({ description: 'The ID of the context.' }),
  optionId: Schema.String.annotate({ description: 'The ID of the default option.' }),
  type: Schema.String,
})
  .annotate({ description: 'The default value for a cascading select custom field.' })
  .annotate({ identifier: 'CustomFieldContextDefaultValueCascadingOption' })

export type CustomFieldContextDefaultValueCascadingOption = Schema.Schema.Type<
  typeof CustomFieldContextDefaultValueCascadingOptionSchema
>

export const CustomFieldContextDefaultValueMultipleOptionSchema = Schema.Struct({
  contextId: Schema.String.annotate({ description: 'The ID of the context.' }),
  optionIds: Schema.Array(
    Schema.String.annotate({ description: 'The list of IDs of the default options.' }),
  ).annotate({ description: 'The list of IDs of the default options.' }),
  type: Schema.String,
})
  .annotate({ description: 'The default value for a multi-select custom field.' })
  .annotate({ identifier: 'CustomFieldContextDefaultValueMultipleOption' })

export type CustomFieldContextDefaultValueMultipleOption = Schema.Schema.Type<
  typeof CustomFieldContextDefaultValueMultipleOptionSchema
>

export const CustomFieldContextDefaultValueSingleOptionSchema = Schema.Struct({
  contextId: Schema.String.annotate({ description: 'The ID of the context.' }),
  optionId: Schema.String.annotate({ description: 'The ID of the default option.' }),
  type: Schema.String,
})
  .annotate({ description: 'The default value for a single select custom field.' })
  .annotate({ identifier: 'CustomFieldContextDefaultValueSingleOption' })

export type CustomFieldContextDefaultValueSingleOption = Schema.Schema.Type<
  typeof CustomFieldContextDefaultValueSingleOptionSchema
>

export const UserFilterSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Whether the filter is enabled.' }),
  groups: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description:
          'User groups autocomplete suggestion users must belong to. If not provided, the default values are used. A maximum of 10 groups can be provided.',
      }),
    )
      .check(Schema.isUnique())
      .annotate({
        description:
          'User groups autocomplete suggestion users must belong to. If not provided, the default values are used. A maximum of 10 groups can be provided.',
      }),
  ),
  roleIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Roles that autocomplete suggestion users must belong to. If not provided, the default values are used. A maximum of 10 roles can be provided.',
        }),
    )
      .check(Schema.isUnique())
      .annotate({
        description:
          'Roles that autocomplete suggestion users must belong to. If not provided, the default values are used. A maximum of 10 roles can be provided.',
      }),
  ),
})
  .annotate({ description: 'Filter for a User Picker (single) custom field.' })
  .annotate({ identifier: 'UserFilter' })

export type UserFilter = Schema.Schema.Type<typeof UserFilterSchema>

export const CustomFieldContextSingleUserPickerDefaultsSchema = Schema.Struct({
  accountId: Schema.String.annotate({ description: 'The ID of the default user.' }),
  contextId: Schema.String.annotate({ description: 'The ID of the context.' }),
  type: Schema.String,
  userFilter: UserFilterSchema,
})
  .annotate({ description: 'Defaults for a User Picker (single) custom field.' })
  .annotate({ identifier: 'CustomFieldContextSingleUserPickerDefaults' })

export type CustomFieldContextSingleUserPickerDefaults = Schema.Schema.Type<
  typeof CustomFieldContextSingleUserPickerDefaultsSchema
>

export const CustomFieldContextDefaultValueMultiUserPickerSchema = Schema.Struct({
  accountIds: Schema.Array(
    Schema.String.annotate({ description: 'The IDs of the default users.' }),
  ).annotate({ description: 'The IDs of the default users.' }),
  contextId: Schema.String.annotate({ description: 'The ID of the context.' }),
  type: Schema.String,
})
  .annotate({ description: 'The default value for a User Picker (multiple) custom field.' })
  .annotate({ identifier: 'CustomFieldContextDefaultValueMultiUserPicker' })

export type CustomFieldContextDefaultValueMultiUserPicker = Schema.Schema.Type<
  typeof CustomFieldContextDefaultValueMultiUserPickerSchema
>

export const CustomFieldContextDefaultValueSingleGroupPickerSchema = Schema.Struct({
  contextId: Schema.String.annotate({ description: 'The ID of the context.' }),
  groupId: Schema.String.annotate({ description: 'The ID of the the default group.' }),
  type: Schema.String,
})
  .annotate({ description: 'The default value for a group picker custom field.' })
  .annotate({ identifier: 'CustomFieldContextDefaultValueSingleGroupPicker' })

export type CustomFieldContextDefaultValueSingleGroupPicker = Schema.Schema.Type<
  typeof CustomFieldContextDefaultValueSingleGroupPickerSchema
>

export const CustomFieldContextDefaultValueMultipleGroupPickerSchema = Schema.Struct({
  contextId: Schema.String.annotate({ description: 'The ID of the context.' }),
  groupIds: Schema.Array(Schema.String.annotate({ description: 'The IDs of the default groups.' }))
    .check(Schema.isUnique())
    .annotate({ description: 'The IDs of the default groups.' }),
  type: Schema.String,
})
  .annotate({ description: 'The default value for a multiple group picker custom field.' })
  .annotate({ identifier: 'CustomFieldContextDefaultValueMultipleGroupPicker' })

export type CustomFieldContextDefaultValueMultipleGroupPicker = Schema.Schema.Type<
  typeof CustomFieldContextDefaultValueMultipleGroupPickerSchema
>

export const CustomFieldContextDefaultValueDateSchema = Schema.Struct({
  date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default date in ISO format. Ignored if `useCurrent` is true.',
    }),
  ),
  type: Schema.String,
  useCurrent: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether to use the current date.',
  }),
})
  .annotate({ description: 'The default value for a Date custom field.' })
  .annotate({ identifier: 'CustomFieldContextDefaultValueDate' })

export type CustomFieldContextDefaultValueDate = Schema.Schema.Type<
  typeof CustomFieldContextDefaultValueDateSchema
>

export const CustomFieldContextDefaultValueDateTimeSchema = Schema.Struct({
  dateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default date-time in ISO format. Ignored if `useCurrent` is true.',
    }),
  ),
  type: Schema.String,
  useCurrent: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether to use the current date.',
  }),
})
  .annotate({ description: 'The default value for a date time custom field.' })
  .annotate({ identifier: 'CustomFieldContextDefaultValueDateTime' })

export type CustomFieldContextDefaultValueDateTime = Schema.Schema.Type<
  typeof CustomFieldContextDefaultValueDateTimeSchema
>

export const CustomFieldContextDefaultValueURLSchema = Schema.Struct({
  contextId: Schema.String.annotate({ description: 'The ID of the context.' }),
  type: Schema.String,
  url: Schema.String.annotate({ description: 'The default URL.' }),
})
  .annotate({ description: 'The default value for a URL custom field.' })
  .annotate({ identifier: 'CustomFieldContextDefaultValueURL' })

export type CustomFieldContextDefaultValueURL = Schema.Schema.Type<
  typeof CustomFieldContextDefaultValueURLSchema
>

export const CustomFieldContextDefaultValueProjectSchema = Schema.Struct({
  contextId: Schema.String.annotate({ description: 'The ID of the context.' }),
  projectId: Schema.String.annotate({ description: 'The ID of the default project.' }),
  type: Schema.String,
})
  .annotate({ description: 'The default value for a project custom field.' })
  .annotate({ identifier: 'CustomFieldContextDefaultValueProject' })

export type CustomFieldContextDefaultValueProject = Schema.Schema.Type<
  typeof CustomFieldContextDefaultValueProjectSchema
>

export const CustomFieldContextDefaultValueFloatSchema = Schema.Struct({
  number: Schema.Number.annotate({ description: 'The default floating-point number.' }),
  type: Schema.String,
})
  .annotate({ description: 'Default value for a float (number) custom field.' })
  .annotate({ identifier: 'CustomFieldContextDefaultValueFloat' })

export type CustomFieldContextDefaultValueFloat = Schema.Schema.Type<
  typeof CustomFieldContextDefaultValueFloatSchema
>

export const CustomFieldContextDefaultValueLabelsSchema = Schema.Struct({
  labels: Schema.Array(
    Schema.String.annotate({ description: 'The default labels value.' }),
  ).annotate({ description: 'The default labels value.' }),
  type: Schema.String,
})
  .annotate({ description: 'Default value for a labels custom field.' })
  .annotate({ identifier: 'CustomFieldContextDefaultValueLabels' })

export type CustomFieldContextDefaultValueLabels = Schema.Schema.Type<
  typeof CustomFieldContextDefaultValueLabelsSchema
>

export const CustomFieldContextDefaultValueTextFieldSchema = Schema.Struct({
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default text. The maximum length is 254 characters.',
    }),
  ),
  type: Schema.String,
})
  .annotate({ description: 'The default text for a text custom field.' })
  .annotate({ identifier: 'CustomFieldContextDefaultValueTextField' })

export type CustomFieldContextDefaultValueTextField = Schema.Schema.Type<
  typeof CustomFieldContextDefaultValueTextFieldSchema
>

export const CustomFieldContextDefaultValueTextAreaSchema = Schema.Struct({
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default text. The maximum length is 32767 characters.',
    }),
  ),
  type: Schema.String,
})
  .annotate({ description: 'The default text for a text area custom field.' })
  .annotate({ identifier: 'CustomFieldContextDefaultValueTextArea' })

export type CustomFieldContextDefaultValueTextArea = Schema.Schema.Type<
  typeof CustomFieldContextDefaultValueTextAreaSchema
>

export const CustomFieldContextDefaultValueReadOnlySchema = Schema.Struct({
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default text. The maximum length is 255 characters.',
    }),
  ),
  type: Schema.String,
})
  .annotate({ description: 'The default text for a read only custom field.' })
  .annotate({ identifier: 'CustomFieldContextDefaultValueReadOnly' })

export type CustomFieldContextDefaultValueReadOnly = Schema.Schema.Type<
  typeof CustomFieldContextDefaultValueReadOnlySchema
>

export const CustomFieldContextDefaultValueSingleVersionPickerSchema = Schema.Struct({
  type: Schema.String,
  versionId: Schema.String.annotate({ description: 'The ID of the default version.' }),
  versionOrder: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The order the pickable versions are displayed in. If not provided, the released-first order is used. Available version orders are `"releasedFirst"` and `"unreleasedFirst"`.',
    }),
  ),
})
  .annotate({ description: 'The default value for a version picker custom field.' })
  .annotate({ identifier: 'CustomFieldContextDefaultValueSingleVersionPicker' })

export type CustomFieldContextDefaultValueSingleVersionPicker = Schema.Schema.Type<
  typeof CustomFieldContextDefaultValueSingleVersionPickerSchema
>

export const CustomFieldContextDefaultValueMultipleVersionPickerSchema = Schema.Struct({
  type: Schema.String,
  versionIds: Schema.Array(
    Schema.String.annotate({ description: 'The IDs of the default versions.' }),
  )
    .check(Schema.isUnique())
    .annotate({ description: 'The IDs of the default versions.' }),
  versionOrder: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The order the pickable versions are displayed in. If not provided, the released-first order is used. Available version orders are `"releasedFirst"` and `"unreleasedFirst"`.',
    }),
  ),
})
  .annotate({ description: 'The default value for a multiple version picker custom field.' })
  .annotate({ identifier: 'CustomFieldContextDefaultValueMultipleVersionPicker' })

export type CustomFieldContextDefaultValueMultipleVersionPicker = Schema.Schema.Type<
  typeof CustomFieldContextDefaultValueMultipleVersionPickerSchema
>

export const CustomFieldContextDefaultValueForgeStringFieldSchema = Schema.Struct({
  contextId: Schema.String.annotate({ description: 'The ID of the context.' }),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default text. The maximum length is 254 characters.',
    }),
  ),
  type: Schema.String,
})
  .annotate({ description: 'The default text for a Forge string custom field.' })
  .annotate({ identifier: 'CustomFieldContextDefaultValueForgeStringField' })

export type CustomFieldContextDefaultValueForgeStringField = Schema.Schema.Type<
  typeof CustomFieldContextDefaultValueForgeStringFieldSchema
>

export const CustomFieldContextDefaultValueForgeMultiStringFieldSchema = Schema.Struct({
  type: Schema.String,
  values: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'List of string values. The maximum length for a value is 254 characters.',
      }),
    ).annotate({
      description: 'List of string values. The maximum length for a value is 254 characters.',
    }),
  ),
})
  .annotate({ description: 'The default text for a Forge collection of strings custom field.' })
  .annotate({ identifier: 'CustomFieldContextDefaultValueForgeMultiStringField' })

export type CustomFieldContextDefaultValueForgeMultiStringField = Schema.Schema.Type<
  typeof CustomFieldContextDefaultValueForgeMultiStringFieldSchema
>

export const CustomFieldContextDefaultValueForgeObjectFieldSchema = Schema.Struct({
  object: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The default JSON object.' }),
  ),
  type: Schema.String,
})
  .annotate({ description: 'The default value for a Forge object custom field.' })
  .annotate({ identifier: 'CustomFieldContextDefaultValueForgeObjectField' })

export type CustomFieldContextDefaultValueForgeObjectField = Schema.Schema.Type<
  typeof CustomFieldContextDefaultValueForgeObjectFieldSchema
>

export const CustomFieldContextDefaultValueForgeDateTimeFieldSchema = Schema.Struct({
  contextId: Schema.String.annotate({ description: 'The ID of the context.' }),
  dateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default date-time in ISO format. Ignored if `useCurrent` is true.',
    }),
  ),
  type: Schema.String,
  useCurrent: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether to use the current date.',
  }),
})
  .annotate({ description: 'The default value for a Forge date time custom field.' })
  .annotate({ identifier: 'CustomFieldContextDefaultValueForgeDateTimeField' })

export type CustomFieldContextDefaultValueForgeDateTimeField = Schema.Schema.Type<
  typeof CustomFieldContextDefaultValueForgeDateTimeFieldSchema
>

export const CustomFieldContextDefaultValueForgeGroupFieldSchema = Schema.Struct({
  contextId: Schema.String.annotate({ description: 'The ID of the context.' }),
  groupId: Schema.String.annotate({ description: 'The ID of the the default group.' }),
  type: Schema.String,
})
  .annotate({ description: 'The default value for a Forge group custom field.' })
  .annotate({ identifier: 'CustomFieldContextDefaultValueForgeGroupField' })

export type CustomFieldContextDefaultValueForgeGroupField = Schema.Schema.Type<
  typeof CustomFieldContextDefaultValueForgeGroupFieldSchema
>

export const CustomFieldContextDefaultValueForgeMultiGroupFieldSchema = Schema.Struct({
  contextId: Schema.String.annotate({ description: 'The ID of the context.' }),
  groupIds: Schema.Array(Schema.String.annotate({ description: 'The IDs of the default groups.' }))
    .check(Schema.isUnique())
    .annotate({ description: 'The IDs of the default groups.' }),
  type: Schema.String,
})
  .annotate({ description: 'The default value for a Forge collection of groups custom field.' })
  .annotate({ identifier: 'CustomFieldContextDefaultValueForgeMultiGroupField' })

export type CustomFieldContextDefaultValueForgeMultiGroupField = Schema.Schema.Type<
  typeof CustomFieldContextDefaultValueForgeMultiGroupFieldSchema
>

export const CustomFieldContextDefaultValueForgeNumberFieldSchema = Schema.Struct({
  contextId: Schema.String.annotate({ description: 'The ID of the context.' }),
  number: Schema.Number.annotate({ description: 'The default floating-point number.' }),
  type: Schema.String,
})
  .annotate({ description: 'Default value for a Forge number custom field.' })
  .annotate({ identifier: 'CustomFieldContextDefaultValueForgeNumberField' })

export type CustomFieldContextDefaultValueForgeNumberField = Schema.Schema.Type<
  typeof CustomFieldContextDefaultValueForgeNumberFieldSchema
>

export const CustomFieldContextDefaultValueForgeUserFieldSchema = Schema.Struct({
  accountId: Schema.String.annotate({ description: 'The ID of the default user.' }),
  contextId: Schema.String.annotate({ description: 'The ID of the context.' }),
  type: Schema.String,
  userFilter: UserFilterSchema,
})
  .annotate({ description: 'Defaults for a Forge user custom field.' })
  .annotate({ identifier: 'CustomFieldContextDefaultValueForgeUserField' })

export type CustomFieldContextDefaultValueForgeUserField = Schema.Schema.Type<
  typeof CustomFieldContextDefaultValueForgeUserFieldSchema
>

export const CustomFieldContextDefaultValueForgeMultiUserFieldSchema = Schema.Struct({
  accountIds: Schema.Array(
    Schema.String.annotate({ description: 'The IDs of the default users.' }),
  ).annotate({ description: 'The IDs of the default users.' }),
  contextId: Schema.String.annotate({ description: 'The ID of the context.' }),
  type: Schema.String,
})
  .annotate({ description: 'Defaults for a Forge collection of users custom field.' })
  .annotate({ identifier: 'CustomFieldContextDefaultValueForgeMultiUserField' })

export type CustomFieldContextDefaultValueForgeMultiUserField = Schema.Schema.Type<
  typeof CustomFieldContextDefaultValueForgeMultiUserFieldSchema
>

export const CustomFieldContextDefaultValueSchema = Schema.Union([
  (() => {
    const M0 = CustomFieldContextDefaultValueCascadingOptionSchema
    const M1 = Schema.Struct({ type: Schema.Literal('option.cascading') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CustomFieldContextDefaultValueMultipleOptionSchema
    const M1 = Schema.Struct({ type: Schema.Literal('option.multiple') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CustomFieldContextDefaultValueSingleOptionSchema
    const M1 = Schema.Struct({ type: Schema.Literal('option.single') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CustomFieldContextSingleUserPickerDefaultsSchema
    const M1 = Schema.Struct({ type: Schema.Literal('single.user.select') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CustomFieldContextDefaultValueMultiUserPickerSchema
    const M1 = Schema.Struct({ type: Schema.Literal('multi.user.select') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CustomFieldContextDefaultValueSingleGroupPickerSchema
    const M1 = Schema.Struct({ type: Schema.Literal('grouppicker.single') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CustomFieldContextDefaultValueMultipleGroupPickerSchema
    const M1 = Schema.Struct({ type: Schema.Literal('grouppicker.multiple') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CustomFieldContextDefaultValueDateSchema
    const M1 = Schema.Struct({ type: Schema.Literal('datepicker') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CustomFieldContextDefaultValueDateTimeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('datetimepicker') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CustomFieldContextDefaultValueURLSchema
    const M1 = Schema.Struct({ type: Schema.Literal('url') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CustomFieldContextDefaultValueProjectSchema
    const M1 = Schema.Struct({ type: Schema.Literal('project') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CustomFieldContextDefaultValueFloatSchema
    const M1 = Schema.Struct({ type: Schema.Literal('float') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CustomFieldContextDefaultValueLabelsSchema
    const M1 = Schema.Struct({ type: Schema.Literal('labels') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CustomFieldContextDefaultValueTextFieldSchema
    const M1 = Schema.Struct({ type: Schema.Literal('textfield') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CustomFieldContextDefaultValueTextAreaSchema
    const M1 = Schema.Struct({ type: Schema.Literal('textarea') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CustomFieldContextDefaultValueReadOnlySchema
    const M1 = Schema.Struct({ type: Schema.Literal('readonly') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CustomFieldContextDefaultValueSingleVersionPickerSchema
    const M1 = Schema.Struct({ type: Schema.Literal('version.single') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CustomFieldContextDefaultValueMultipleVersionPickerSchema
    const M1 = Schema.Struct({ type: Schema.Literal('version.multiple') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CustomFieldContextDefaultValueForgeStringFieldSchema
    const M1 = Schema.Struct({ type: Schema.Literal('forge.string') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CustomFieldContextDefaultValueForgeMultiStringFieldSchema
    const M1 = Schema.Struct({ type: Schema.Literal('forge.string.list') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CustomFieldContextDefaultValueForgeObjectFieldSchema
    const M1 = Schema.Struct({ type: Schema.Literal('forge.object') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CustomFieldContextDefaultValueForgeDateTimeFieldSchema
    const M1 = Schema.Struct({ type: Schema.Literal('forge.datetime') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CustomFieldContextDefaultValueForgeGroupFieldSchema
    const M1 = Schema.Struct({ type: Schema.Literal('forge.group') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CustomFieldContextDefaultValueForgeMultiGroupFieldSchema
    const M1 = Schema.Struct({ type: Schema.Literal('forge.group.list') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CustomFieldContextDefaultValueForgeNumberFieldSchema
    const M1 = Schema.Struct({ type: Schema.Literal('forge.number') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CustomFieldContextDefaultValueForgeUserFieldSchema
    const M1 = Schema.Struct({ type: Schema.Literal('forge.user') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CustomFieldContextDefaultValueForgeMultiUserFieldSchema
    const M1 = Schema.Struct({ type: Schema.Literal('forge.user.list') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({ identifier: 'CustomFieldContextDefaultValue' })

export type CustomFieldContextDefaultValue = Schema.Schema.Type<
  typeof CustomFieldContextDefaultValueSchema
>

export const CustomFieldContextDefaultValueUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    defaultValues: Schema.optionalKey(Schema.Array(CustomFieldContextDefaultValueSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['defaultValues'].includes(key)),
    ),
  )
  .annotate({ description: 'Default values to update.' })
  .annotate({ identifier: 'CustomFieldContextDefaultValueUpdate' })

export type CustomFieldContextDefaultValueUpdate = Schema.Schema.Type<
  typeof CustomFieldContextDefaultValueUpdateSchema
>

export const CustomFieldContextOptionSchema = Schema.StructWithRest(
  Schema.Struct({
    disabled: Schema.Boolean.annotate({ description: 'Whether the option is disabled.' }),
    id: Schema.String.annotate({ description: 'The ID of the custom field option.' }),
    optionId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'For cascading options, the ID of the custom field option containing the cascading option.',
      }),
    ),
    value: Schema.String.annotate({ description: 'The value of the custom field option.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['disabled', 'id', 'optionId', 'value'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of the custom field options for a context.' })
  .annotate({ identifier: 'CustomFieldContextOption' })

export type CustomFieldContextOption = Schema.Schema.Type<typeof CustomFieldContextOptionSchema>

export const CustomFieldContextProjectMappingSchema = Schema.StructWithRest(
  Schema.Struct({
    contextId: Schema.String.annotate({ description: 'The ID of the context.', readOnly: true }),
    isGlobalContext: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether context is global.', readOnly: true }),
    ),
    projectId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ID of the project.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['contextId', 'isGlobalContext', 'projectId'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details of a context to project association.' })
  .annotate({ identifier: 'CustomFieldContextProjectMapping' })

export type CustomFieldContextProjectMapping = Schema.Schema.Type<
  typeof CustomFieldContextProjectMappingSchema
>

export const CustomFieldContextUpdateDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The description of the custom field context. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the custom field context. The name must be unique. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'name'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of a custom field context.' })
  .annotate({ identifier: 'CustomFieldContextUpdateDetails' })

export type CustomFieldContextUpdateDetails = Schema.Schema.Type<
  typeof CustomFieldContextUpdateDetailsSchema
>

export const CustomFieldCreatedContextOptionsListSchema = Schema.StructWithRest(
  Schema.Struct({
    options: Schema.optionalKey(
      Schema.Array(CustomFieldContextOptionSchema).annotate({
        description: 'The created custom field options.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['options'].includes(key))))
  .annotate({ description: 'A list of custom field options for a context.' })
  .annotate({ identifier: 'CustomFieldCreatedContextOptionsList' })

export type CustomFieldCreatedContextOptionsList = Schema.Schema.Type<
  typeof CustomFieldCreatedContextOptionsListSchema
>

export const CustomFieldDefinitionJsonBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the custom field, which is displayed in Jira.',
      }),
    ),
    name: Schema.String.annotate({
      description:
        'The name of the custom field, which is displayed in Jira. This is not the unique identifier.',
    }),
    searcherKey: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({
        description:
          "The searcher defines the way the field is searched in Jira. For example, *com.atlassian.jira.plugin.system.customfieldtypes:grouppickersearcher*.  \nThe search UI (basic search and JQL search) will display different operations and values for the field, based on the field searcher. You must specify a searcher that is valid for the field type, as listed below (abbreviated values shown):\n\n *  `cascadingselect`: `cascadingselectsearcher`\n *  `datepicker`: `daterange`\n *  `datetime`: `datetimerange`\n *  `float`: `exactnumber` or `numberrange`\n *  `grouppicker`: `grouppickersearcher`\n *  `importid`: `exactnumber` or `numberrange`\n *  `labels`: `labelsearcher`\n *  `multicheckboxes`: `multiselectsearcher`\n *  `multigrouppicker`: `multiselectsearcher`\n *  `multiselect`: `multiselectsearcher`\n *  `multiuserpicker`: `userpickergroupsearcher`\n *  `multiversion`: `versionsearcher`\n *  `project`: `projectsearcher`\n *  `radiobuttons`: `multiselectsearcher`\n *  `readonlyfield`: `textsearcher`\n *  `select`: `multiselectsearcher`\n *  `textarea`: `textsearcher`\n *  `textfield`: `textsearcher`\n *  `url`: `exacttextsearcher`\n *  `userpicker`: `userpickergroupsearcher`\n *  `version`: `versionsearcher`\n\nIf no searcher is provided, the field isn't searchable. However, [Forge custom fields](https://developer.atlassian.com/platform/forge/manifest-reference/modules/#jira-custom-field-type--beta-) have a searcher set automatically, so are always searchable.",
      }),
    ),
    type: Schema.String.annotate({
      description:
        'The type of the custom field. These built-in custom field types are available:\n\n *  `cascadingselect`: Enables values to be selected from two levels of select lists (value: `com.atlassian.jira.plugin.system.customfieldtypes:cascadingselect`)\n *  `datepicker`: Stores a date using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:datepicker`)\n *  `datetime`: Stores a date with a time component (value: `com.atlassian.jira.plugin.system.customfieldtypes:datetime`)\n *  `float`: Stores and validates a numeric (floating point) input (value: `com.atlassian.jira.plugin.system.customfieldtypes:float`)\n *  `grouppicker`: Stores a user group using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:grouppicker`)\n *  `importid`: A read-only field that stores the ID the issue had in the system it was imported from (value: `com.atlassian.jira.plugin.system.customfieldtypes:importid`)\n *  `labels`: Stores labels (value: `com.atlassian.jira.plugin.system.customfieldtypes:labels`)\n *  `multicheckboxes`: Stores multiple values using checkboxes (value: ``)\n *  `multigrouppicker`: Stores multiple user groups using a picker control (value: ``)\n *  `multiselect`: Stores multiple values using a select list (value: `com.atlassian.jira.plugin.system.customfieldtypes:multicheckboxes`)\n *  `multiuserpicker`: Stores multiple users using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:multigrouppicker`)\n *  `multiversion`: Stores multiple versions from the versions available in a project using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:multiversion`)\n *  `project`: Stores a project from a list of projects that the user is permitted to view (value: `com.atlassian.jira.plugin.system.customfieldtypes:project`)\n *  `radiobuttons`: Stores a value using radio buttons (value: `com.atlassian.jira.plugin.system.customfieldtypes:radiobuttons`)\n *  `readonlyfield`: Stores a read-only text value, which can only be populated via the API (value: `com.atlassian.jira.plugin.system.customfieldtypes:readonlyfield`)\n *  `select`: Stores a value from a configurable list of options (value: `com.atlassian.jira.plugin.system.customfieldtypes:select`)\n *  `textarea`: Stores a long text string using a multiline text area (value: `com.atlassian.jira.plugin.system.customfieldtypes:textarea`)\n *  `textfield`: Stores a text string using a single-line text box (value: `com.atlassian.jira.plugin.system.customfieldtypes:textfield`)\n *  `url`: Stores a URL (value: `com.atlassian.jira.plugin.system.customfieldtypes:url`)\n *  `userpicker`: Stores a user using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:userpicker`)\n *  `version`: Stores a version using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:version`)\n\nTo create a field based on a [Forge custom field type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/#jira-custom-field-type--beta-), use the ID of the Forge custom field type as the value. For example, `ari:cloud:ecosystem::extension/e62f20a2-4b61-4dbe-bfb9-9a88b5e3ac84/548c5df1-24aa-4f7c-bbbb-3038d947cb05/static/my-cf-type-key`.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['description', 'name', 'searcherKey', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CustomFieldDefinitionJsonBean' })

export type CustomFieldDefinitionJsonBean = Schema.Schema.Type<
  typeof CustomFieldDefinitionJsonBeanSchema
>

export const CustomFieldOptionSchema = Schema.StructWithRest(
  Schema.Struct({
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of these custom field option details.',
        readOnly: true,
      }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The value of the custom field option.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['self', 'value'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of a custom option for a field.' })
  .annotate({ identifier: 'CustomFieldOption' })

export type CustomFieldOption = Schema.Schema.Type<typeof CustomFieldOptionSchema>

export const CustomFieldReplacementSchema = Schema.StructWithRest(
  Schema.Struct({
    customFieldId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The ID of the custom field in which to replace the version number.',
        }),
    ),
    moveTo: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The version number to use as a replacement for the deleted version.',
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['customFieldId', 'moveTo'].includes(key)),
    ),
  )
  .annotate({ description: 'Details about the replacement for a deleted version.' })
  .annotate({ identifier: 'CustomFieldReplacement' })

export type CustomFieldReplacement = Schema.Schema.Type<typeof CustomFieldReplacementSchema>

export const CustomFieldUpdatedContextOptionsListSchema = Schema.StructWithRest(
  Schema.Struct({
    options: Schema.optionalKey(
      Schema.Array(CustomFieldOptionUpdateSchema).annotate({
        description: 'The updated custom field options.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['options'].includes(key))))
  .annotate({ description: 'A list of custom field options for a context.' })
  .annotate({ identifier: 'CustomFieldUpdatedContextOptionsList' })

export type CustomFieldUpdatedContextOptionsList = Schema.Schema.Type<
  typeof CustomFieldUpdatedContextOptionsListSchema
>

export const CustomFieldValueUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    issueIds: Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ writeOnly: true }),
    ).annotate({ description: 'The list of issue IDs.', writeOnly: true }),
    value: Schema.Unknown.annotate({
      description:
        'The value for the custom field. The value must be compatible with the [custom field type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/#data-types) as follows:\n\n *  `string` the value must be a string.\n *  `number` the value must be a number.\n *  `datetime` the value must be a string that represents a date in the ISO format or the simplified extended ISO format. For example, `"2023-01-18T12:00:00-03:00"` or `"2023-01-18T12:00:00.000Z"`. However, the milliseconds part is ignored.\n *  `user` the value must be an object that contains the `accountId` field.\n *  `group` the value must be an object that contains the group `name` or `groupId` field. Because group names can change, we recommend using `groupId`.\n\nA list of appropriate values must be provided if the field is of the `list` [collection type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/#collection-types).',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['issueIds', 'value'].includes(key)),
    ),
  )
  .annotate({
    description: 'A list of issue IDs and the value to update a custom field to.',
    writeOnly: true,
  })
  .annotate({ identifier: 'CustomFieldValueUpdate' })

export type CustomFieldValueUpdate = Schema.Schema.Type<typeof CustomFieldValueUpdateSchema>

export const CustomFieldValueUpdateDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    updates: Schema.optionalKey(
      Schema.Array(CustomFieldValueUpdateSchema).annotate({
        description: 'The list of custom field update details.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['updates'].includes(key))))
  .annotate({ description: 'Details of updates for a custom field.', writeOnly: true })
  .annotate({ identifier: 'CustomFieldValueUpdateDetails' })

export type CustomFieldValueUpdateDetails = Schema.Schema.Type<
  typeof CustomFieldValueUpdateDetailsSchema
>

export const ProjectComponentSchema = Schema.StructWithRest(
  Schema.Struct({
    assignee: Schema.optionalKey(
      UserSchema.annotate({
        description:
          'The details of the user associated with `assigneeType`, if any. See `realAssignee` for details of the user assigned to issues created with this component.',
        readOnly: true,
      }),
    ),
    assigneeType: Schema.optionalKey(
      Schema.Literals(['PROJECT_DEFAULT', 'COMPONENT_LEAD', 'PROJECT_LEAD', 'UNASSIGNED']).annotate(
        {
          description:
            'The nominal user type used to determine the assignee for issues created with this component. See `realAssigneeType` for details on how the type of the user, and hence the user, assigned to issues is determined. Can take the following values:\n\n *  `PROJECT_LEAD` the assignee to any issues created with this component is nominally the lead for the project the component is in.\n *  `COMPONENT_LEAD` the assignee to any issues created with this component is nominally the lead for the component.\n *  `UNASSIGNED` an assignee is not set for issues created with this component.\n *  `PROJECT_DEFAULT` the assignee to any issues created with this component is nominally the default assignee for the project that the component is in.\n\nDefault value: `PROJECT_DEFAULT`.  \nOptional when creating or updating a component.',
        },
      ),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The description for the component. Optional when creating or updating a component.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier for the component.',
        readOnly: true,
      }),
    ),
    isAssigneeTypeValid: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether a user is associated with `assigneeType`. For example, if the `assigneeType` is set to `COMPONENT_LEAD` but the component lead is not set, then `false` is returned.',
        readOnly: true,
      }),
    ),
    lead: Schema.optionalKey(
      UserSchema.annotate({
        description: "The user details for the component's lead user.",
        readOnly: true,
      }),
    ),
    leadAccountId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          "The accountId of the component's lead user. The accountId uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.",
        writeOnly: true,
      }),
    ),
    leadUserName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique name for the component in the project. Required when creating a component. Optional when updating a component. The maximum length is 255 characters.',
      }),
    ),
    project: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The key of the project the component is assigned to. Required when creating a component. Can't be updated.",
      }),
    ),
    projectId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The ID of the project the component is assigned to.',
          readOnly: true,
        }),
    ),
    realAssignee: Schema.optionalKey(
      UserSchema.annotate({
        description:
          'The user assigned to issues created with this component, when `assigneeType` does not identify a valid assignee.',
        readOnly: true,
      }),
    ),
    realAssigneeType: Schema.optionalKey(
      Schema.Literals(['PROJECT_DEFAULT', 'COMPONENT_LEAD', 'PROJECT_LEAD', 'UNASSIGNED']).annotate(
        {
          description:
            'The type of the assignee that is assigned to issues created with this component, when an assignee cannot be set from the `assigneeType`. For example, `assigneeType` is set to `COMPONENT_LEAD` but no component lead is set. This property is set to one of the following values:\n\n *  `PROJECT_LEAD` when `assigneeType` is `PROJECT_LEAD` and the project lead has permission to be assigned issues in the project that the component is in.\n *  `COMPONENT_LEAD` when `assignee`Type is `COMPONENT_LEAD` and the component lead has permission to be assigned issues in the project that the component is in.\n *  `UNASSIGNED` when `assigneeType` is `UNASSIGNED` and Jira is configured to allow unassigned issues.\n *  `PROJECT_DEFAULT` when none of the preceding cases are true.',
          readOnly: true,
        },
      ),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the component.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'assignee',
          'assigneeType',
          'description',
          'id',
          'isAssigneeTypeValid',
          'lead',
          'leadAccountId',
          'leadUserName',
          'name',
          'project',
          'projectId',
          'realAssignee',
          'realAssigneeType',
          'self',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about a project component.' })
  .annotate({ identifier: 'ProjectComponent' })

export type ProjectComponent = Schema.Schema.Type<typeof ProjectComponentSchema>

export const ProjectInsightSchema = Schema.StructWithRest(
  Schema.Struct({
    lastIssueUpdateTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The last issue update time.', readOnly: true }),
    ),
    totalIssueCount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Total issue count.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['lastIssueUpdateTime', 'totalIssueCount'].includes(key)),
    ),
  )
  .annotate({ description: 'Additional details about a project.' })
  .annotate({ identifier: 'ProjectInsight' })

export type ProjectInsight = Schema.Schema.Type<typeof ProjectInsightSchema>

export const SimplifiedHierarchyLevelSchema = Schema.StructWithRest(
  Schema.Struct({
    aboveLevelId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The ID of the level above this one in the hierarchy. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
        }),
    ),
    belowLevelId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The ID of the level below this one in the hierarchy. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
        }),
    ),
    externalUuid: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description:
          'The external UUID of the hierarchy level. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
      }),
    ),
    hierarchyLevelNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The ID of the hierarchy level. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
        }),
    ),
    issueTypeIds: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({ description: 'The issue types available in this hierarchy level.' }),
    ),
    level: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The level of this item in the hierarchy.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of this hierarchy level.' }),
    ),
    projectConfigurationId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The ID of the project configuration. This property is deprecated, see [Change oticen: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'aboveLevelId',
          'belowLevelId',
          'externalUuid',
          'hierarchyLevelNumber',
          'id',
          'issueTypeIds',
          'level',
          'name',
          'projectConfigurationId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SimplifiedHierarchyLevel' })

export type SimplifiedHierarchyLevel = Schema.Schema.Type<typeof SimplifiedHierarchyLevelSchema>

export const HierarchySchema = Schema.StructWithRest(
  Schema.Struct({
    baseLevelId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The ID of the base level. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
        }),
    ),
    levels: Schema.optionalKey(
      Schema.Array(SimplifiedHierarchyLevelSchema).annotate({
        description: 'Details about the hierarchy level.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['baseLevelId', 'levels'].includes(key)),
    ),
  )
  .annotate({ description: 'The project issue type hierarchy.' })
  .annotate({ identifier: 'Hierarchy' })

export type Hierarchy = Schema.Schema.Type<typeof HierarchySchema>

export const ProjectLandingPageInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    boardId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    boardName: Schema.optionalKey(Schema.String),
    projectKey: Schema.optionalKey(Schema.String),
    projectType: Schema.optionalKey(Schema.String),
    queueCategory: Schema.optionalKey(Schema.String),
    queueId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    queueName: Schema.optionalKey(Schema.String),
    simpleBoard: Schema.optionalKey(Schema.Boolean),
    simplified: Schema.optionalKey(Schema.Boolean),
    url: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'attributes',
          'boardId',
          'boardName',
          'projectKey',
          'projectType',
          'queueCategory',
          'queueId',
          'queueName',
          'simpleBoard',
          'simplified',
          'url',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ProjectLandingPageInfo' })

export type ProjectLandingPageInfo = Schema.Schema.Type<typeof ProjectLandingPageInfoSchema>

export const ProjectPermissionsSchema = Schema.StructWithRest(
  Schema.Struct({
    canEdit: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the logged user can edit the project.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['canEdit'].includes(key))))
  .annotate({ description: 'Permissions which a user has on a project.' })
  .annotate({ identifier: 'ProjectPermissions' })

export type ProjectPermissions = Schema.Schema.Type<typeof ProjectPermissionsSchema>

export const ProjectCategorySchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the project category.' }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ID of the project category.', readOnly: true }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the project category. Required on create, optional on update.',
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the project category.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'id', 'name', 'self'].includes(key)),
    ),
  )
  .annotate({ description: 'A project category.' })
  .annotate({ identifier: 'ProjectCategory' })

export type ProjectCategory = Schema.Schema.Type<typeof ProjectCategorySchema>

export const VersionIssuesStatusSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Count of issues with status *done*.', readOnly: true }),
  ),
  inProgress: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Count of issues with status *in progress*.', readOnly: true }),
  ),
  toDo: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Count of issues with status *to do*.', readOnly: true }),
  ),
  unmapped: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Count of issues with a status other than *to do*, *in progress*, and *done*.',
        readOnly: true,
      }),
  ),
})
  .annotate({ description: 'Counts of the number of issues in various statuses.' })
  .annotate({ identifier: 'VersionIssuesStatus' })

export type VersionIssuesStatus = Schema.Schema.Type<typeof VersionIssuesStatusSchema>

export const SimpleLinkSchema = Schema.StructWithRest(
  Schema.Struct({
    href: Schema.optionalKey(Schema.String),
    iconClass: Schema.optionalKey(Schema.String),
    id: Schema.optionalKey(Schema.String),
    label: Schema.optionalKey(Schema.String),
    styleClass: Schema.optionalKey(Schema.String),
    title: Schema.optionalKey(Schema.String),
    weight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['href', 'iconClass', 'id', 'label', 'styleClass', 'title', 'weight'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about the operations available in this version.' })
  .annotate({ identifier: 'SimpleLink' })

export type SimpleLink = Schema.Schema.Type<typeof SimpleLinkSchema>

export const VersionSchema = Schema.StructWithRest(
  Schema.Struct({
    archived: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates that the version is archived. Optional when creating or updating a version.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The description of the version. Optional when creating or updating a version.',
      }),
    ),
    expand: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Use [expand](em>#expansion) to include additional information about version in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `operations` Returns the list of operations available for this version.\n *  `issuesstatus` Returns the count of issues in this version for each of the status categories *to do*, *in progress*, *done*, and *unmapped*. The *unmapped* property contains a count of issues with a status other than *to do*, *in progress*, and *done*.\n\nOptional for create and update.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ID of the version.', readOnly: true }),
    ),
    issuesStatusForFixVersion: Schema.optionalKey(
      VersionIssuesStatusSchema.annotate({
        description:
          'If the expand option `issuesstatus` is used, returns the count of issues in this version for each of the status categories *to do*, *in progress*, *done*, and *unmapped*. The *unmapped* property contains a count of issues with a status other than *to do*, *in progress*, and *done*.',
        readOnly: true,
      }),
    ),
    moveUnfixedIssuesTo: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'The URL of the self link to the version to which all unfixed issues are moved when a version is released. Not applicable when creating a version. Optional when updating a version.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique name of the version. Required when creating a version. Optional when updating a version. The maximum length is 255 characters.',
      }),
    ),
    operations: Schema.optionalKey(
      Schema.Array(SimpleLinkSchema).annotate({
        description:
          'If the expand option `operations` is used, returns the list of operations available for this version.',
        readOnly: true,
      }),
    ),
    overdue: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates that the version is overdue.',
        readOnly: true,
      }),
    ),
    project: Schema.optionalKey(
      Schema.String.annotate({ description: 'Deprecated. Use `projectId`.' }),
    ),
    projectId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The ID of the project to which this version is attached. Required when creating a version. Not applicable when updating a version.',
        }),
    ),
    releaseDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          'The release date of the version. Expressed in ISO 8601 format (yyyy-mm-dd). Optional when creating or updating a version.',
      }),
    ),
    released: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates that the version is released. If the version is released a request to release again is ignored. Not applicable when creating a version. Optional when updating a version.',
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the version.',
        readOnly: true,
      }),
    ),
    startDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          'The start date of the version. Expressed in ISO 8601 format (yyyy-mm-dd). Optional when creating or updating a version.',
      }),
    ),
    userReleaseDate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The date on which work on this version is expected to finish, expressed in the instance's *Day/Month/Year Format* date format.",
        readOnly: true,
      }),
    ),
    userStartDate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The date on which work on this version is expected to start, expressed in the instance's *Day/Month/Year Format* date format.",
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'archived',
          'description',
          'expand',
          'id',
          'issuesStatusForFixVersion',
          'moveUnfixedIssuesTo',
          'name',
          'operations',
          'overdue',
          'project',
          'projectId',
          'releaseDate',
          'released',
          'self',
          'startDate',
          'userReleaseDate',
          'userStartDate',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about a project version.' })
  .annotate({ identifier: 'Version' })

export type Version = Schema.Schema.Type<typeof VersionSchema>

export const ProjectSchema = Schema.StructWithRest(
  Schema.Struct({
    archived: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the project is archived.', readOnly: true }),
    ),
    archivedBy: Schema.optionalKey(
      UserSchema.annotate({ description: 'The user who archived the project.', readOnly: true }),
    ),
    archivedDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date when the project was archived.', readOnly: true }),
    ),
    assigneeType: Schema.optionalKey(
      Schema.Literals(['PROJECT_LEAD', 'UNASSIGNED']).annotate({
        description: 'The default assignee when creating issues for this project.',
        readOnly: true,
      }),
    ),
    avatarUrls: Schema.optionalKey(
      AvatarUrlsBeanSchema.annotate({
        description: "The URLs of the project's avatars.",
        readOnly: true,
      }),
    ),
    components: Schema.optionalKey(
      Schema.Array(ProjectComponentSchema).annotate({
        description: 'List of the components contained in the project.',
        readOnly: true,
      }),
    ),
    deleted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the project is marked as deleted.',
        readOnly: true,
      }),
    ),
    deletedBy: Schema.optionalKey(
      UserSchema.annotate({
        description: 'The user who marked the project as deleted.',
        readOnly: true,
      }),
    ),
    deletedDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The date when the project was marked as deleted.',
        readOnly: true,
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A brief description of the project.',
        readOnly: true,
      }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({ description: 'An email address associated with the project.' }),
    ),
    expand: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Expand options that include additional project details in the response.',
        readOnly: true,
      }),
    ),
    favourite: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the project is selected as a favorite.' }),
    ),
    id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the project.' })),
    insight: Schema.optionalKey(
      ProjectInsightSchema.annotate({ description: 'Insights about the project.', readOnly: true }),
    ),
    isPrivate: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the project is private.', readOnly: true }),
    ),
    issueTypeHierarchy: Schema.optionalKey(
      HierarchySchema.annotate({
        description: 'The issue type hierarchy for the project.',
        readOnly: true,
      }),
    ),
    issueTypes: Schema.optionalKey(
      Schema.Array(IssueTypeDetailsSchema).annotate({
        description: 'List of the issue types available in the project.',
        readOnly: true,
      }),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The key of the project.', readOnly: true }),
    ),
    landingPageInfo: Schema.optionalKey(
      ProjectLandingPageInfoSchema.annotate({
        description: 'The project landing page info.',
        readOnly: true,
      }),
    ),
    lead: Schema.optionalKey(
      UserSchema.annotate({ description: 'The username of the project lead.', readOnly: true }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the project.', readOnly: true }),
    ),
    permissions: Schema.optionalKey(
      ProjectPermissionsSchema.annotate({
        description: 'User permissions on the project',
        readOnly: true,
      }),
    ),
    projectCategory: Schema.optionalKey(
      ProjectCategorySchema.annotate({
        description: 'The category the project belongs to.',
        readOnly: true,
      }),
    ),
    projectTypeKey: Schema.optionalKey(
      Schema.Literals(['software', 'service_desk', 'business']).annotate({
        description:
          'The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes) of the project.',
        readOnly: true,
      }),
    ),
    properties: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Unknown.annotate({ readOnly: true })).annotate({
        description: 'Map of project properties',
        readOnly: true,
      }),
    ),
    retentionTillDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The date when the project is deleted permanently.',
        readOnly: true,
      }),
    ),
    roles: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          readOnly: true,
        }),
      ).annotate({
        description:
          'The name and self URL for each role defined in the project. For more information, see [Create project role](#api-rest-api-3-role-post).',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the project details.',
        readOnly: true,
      }),
    ),
    simplified: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the project is simplified.',
        readOnly: true,
      }),
    ),
    style: Schema.optionalKey(
      Schema.Literals(['classic', 'next-gen']).annotate({
        description: 'The type of the project.',
        readOnly: true,
      }),
    ),
    url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A link to information about this project, such as project documentation.',
        readOnly: true,
      }),
    ),
    uuid: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique ID for next-gen projects.',
        readOnly: true,
      }),
    ),
    versions: Schema.optionalKey(
      Schema.Array(VersionSchema).annotate({
        description:
          'The versions defined in the project. For more information, see [Create version](#api-rest-api-3-version-post).',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'archived',
          'archivedBy',
          'archivedDate',
          'assigneeType',
          'avatarUrls',
          'components',
          'deleted',
          'deletedBy',
          'deletedDate',
          'description',
          'email',
          'expand',
          'favourite',
          'id',
          'insight',
          'isPrivate',
          'issueTypeHierarchy',
          'issueTypes',
          'key',
          'landingPageInfo',
          'lead',
          'name',
          'permissions',
          'projectCategory',
          'projectTypeKey',
          'properties',
          'retentionTillDate',
          'roles',
          'self',
          'simplified',
          'style',
          'url',
          'uuid',
          'versions',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about a project.' })
  .annotate({ identifier: 'Project' })

export type Project = Schema.Schema.Type<typeof ProjectSchema>

export const ProjectRoleGroupSchema = Schema.StructWithRest(
  Schema.Struct({
    displayName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The display name of the group.' }),
    ),
    groupId: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the group.' })),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the group. As a group's name can change, use of `groupId` is recommended to identify the group.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['displayName', 'groupId', 'name'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of the group associated with the role.' })
  .annotate({ identifier: 'ProjectRoleGroup' })

export type ProjectRoleGroup = Schema.Schema.Type<typeof ProjectRoleGroupSchema>

export const ProjectRoleUserSchema = Schema.StructWithRest(
  Schema.Struct({
    accountId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*. Returns *unknown* if the record is deleted and corrupted, for example, as the result of a server import.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['accountId'].includes(key))),
  )
  .annotate({ description: 'Details of the user associated with the role.' })
  .annotate({ identifier: 'ProjectRoleUser' })

export type ProjectRoleUser = Schema.Schema.Type<typeof ProjectRoleUserSchema>

export const RoleActorSchema = Schema.StructWithRest(
  Schema.Struct({
    actorGroup: Schema.optionalKey(ProjectRoleGroupSchema.annotate({ readOnly: true })),
    actorUser: Schema.optionalKey(ProjectRoleUserSchema.annotate({ readOnly: true })),
    avatarUrl: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The avatar of the role actor.',
        readOnly: true,
      }),
    ),
    displayName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The display name of the role actor. For users, depending on the user’s privacy setting, this may return an alternative value for the user's name.",
        readOnly: true,
      }),
    ),
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the role actor.', readOnly: true }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        readOnly: true,
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['atlassian-group-role-actor', 'atlassian-user-role-actor']).annotate({
        description: 'The type of role actor.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['actorGroup', 'actorUser', 'avatarUrl', 'displayName', 'id', 'name', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about a user assigned to a project role.' })
  .annotate({ identifier: 'RoleActor' })

export type RoleActor = Schema.Schema.Type<typeof RoleActorSchema>

export const ProjectRoleSchema = Schema.StructWithRest(
  Schema.Struct({
    actors: Schema.optionalKey(
      Schema.Array(RoleActorSchema).annotate({
        description: 'The list of users who act in this role.',
        readOnly: true,
      }),
    ),
    admin: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether this role is the admin role for the project.',
        readOnly: true,
      }),
    ),
    currentUserRole: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the calling user is part of this role.' }),
    ),
    default: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether this role is the default role for the project',
        readOnly: true,
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the project role.',
        readOnly: true,
      }),
    ),
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the project role.', readOnly: true }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the project role.' }),
    ),
    roleConfigurable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the roles are configurable for this project.',
        readOnly: true,
      }),
    ),
    scope: Schema.optionalKey(
      ScopeSchema.annotate({
        description:
          'The scope of the role. Indicated for roles associated with [next-gen projects](https://confluence.atlassian.com/x/loMyO).',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL the project role details.',
        readOnly: true,
      }),
    ),
    translatedName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The translated name of the project role.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'actors',
          'admin',
          'currentUserRole',
          'default',
          'description',
          'id',
          'name',
          'roleConfigurable',
          'scope',
          'self',
          'translatedName',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about the roles in a project.' })
  .annotate({ identifier: 'ProjectRole' })

export type ProjectRole = Schema.Schema.Type<typeof ProjectRoleSchema>

export const UserBeanAvatarUrlsSchema = Schema.StructWithRest(
  Schema.Struct({
    '16x16': Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: "The URL of the user's 16x16 pixel avatar.",
      }),
    ),
    '24x24': Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: "The URL of the user's 24x24 pixel avatar.",
      }),
    ),
    '32x32': Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: "The URL of the user's 32x32 pixel avatar.",
      }),
    ),
    '48x48': Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: "The URL of the user's 48x48 pixel avatar.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['16x16', '24x24', '32x32', '48x48'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UserBeanAvatarUrls' })

export type UserBeanAvatarUrls = Schema.Schema.Type<typeof UserBeanAvatarUrlsSchema>

export const UserBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    accountId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
      }),
    ),
    active: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the user is active.' }),
    ),
    avatarUrls: Schema.optionalKey(
      UserBeanAvatarUrlsSchema.annotate({ description: 'The avatars of the user.' }),
    ),
    displayName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The display name of the user. Depending on the user’s privacy setting, this may return an alternative value.',
      }),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This property is deprecated in favor of `accountId` because of privacy changes. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.  \nThe key of the user.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This property is deprecated in favor of `accountId` because of privacy changes. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.  \nThe username of the user.',
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the user.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['accountId', 'active', 'avatarUrls', 'displayName', 'key', 'name', 'self'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UserBean' })

export type UserBean = Schema.Schema.Type<typeof UserBeanSchema>

export const SharePermissionSchema = Schema.StructWithRest(
  Schema.Struct({
    group: Schema.optionalKey(
      GroupNameSchema.annotate({
        description:
          "The group that the filter is shared with. For a request, specify the `groupId` or `name` property for the group. As a group's name can change, use of `groupId` is recommended.",
      }),
    ),
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The unique identifier of the share permission.',
          readOnly: true,
        }),
    ),
    project: Schema.optionalKey(
      ProjectSchema.annotate({
        description:
          'The project that the filter is shared with. This is similar to the project object returned by [Get project](#api-rest-api-3-project-projectIdOrKey-get) but it contains a subset of the properties, which are: `self`, `id`, `key`, `assigneeType`, `name`, `roles`, `avatarUrls`, `projectType`, `simplified`.  \nFor a request, specify the `id` for the project.',
      }),
    ),
    role: Schema.optionalKey(
      ProjectRoleSchema.annotate({
        description:
          'The project role that the filter is shared with.  \nFor a request, specify the `id` for the role. You must also specify the `project` object and `id` for the project that the role is in.',
      }),
    ),
    type: Schema.Literals([
      'user',
      'group',
      'project',
      'projectRole',
      'global',
      'loggedin',
      'authenticated',
      'project-unknown',
    ]).annotate({
      description:
        'The type of share permission:\n\n *  `user` Shared with a user.\n *  `group` Shared with a group. If set in a request, then specify `sharePermission.group` as well.\n *  `project` Shared with a project. If set in a request, then specify `sharePermission.project` as well.\n *  `projectRole` Share with a project role in a project. This value is not returned in responses. It is used in requests, where it needs to be specify with `projectId` and `projectRoleId`.\n *  `global` Shared globally. If set in a request, no other `sharePermission` properties need to be specified.\n *  `loggedin` Shared with all logged-in users. Note: This value is set in a request by specifying `authenticated` as the `type`.\n *  `project-unknown` Shared with a project that the user does not have access to. Cannot be set in a request.',
    }),
    user: Schema.optionalKey(
      UserBeanSchema.annotate({
        description:
          'The user account ID that the filter is shared with. For a request, specify the `accountId` property for the user.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['group', 'id', 'project', 'role', 'type', 'user'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details of a share permission for the filter.' })
  .annotate({ identifier: 'SharePermission' })

export type SharePermission = Schema.Schema.Type<typeof SharePermissionSchema>

export const DashboardSchema = Schema.StructWithRest(
  Schema.Struct({
    automaticRefreshMs: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The automatic refresh interval for the dashboard in milliseconds.',
        readOnly: true,
      }),
    ),
    description: Schema.optionalKey(Schema.String),
    editPermissions: Schema.optionalKey(
      Schema.Array(SharePermissionSchema).annotate({
        description: 'The details of any edit share permissions for the dashboard.',
        readOnly: true,
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ID of the dashboard.', readOnly: true }),
    ),
    isFavourite: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the dashboard is selected as a favorite by the user.',
        readOnly: true,
      }),
    ),
    isWritable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the current user has permission to edit the dashboard.',
        readOnly: true,
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the dashboard.', readOnly: true }),
    ),
    owner: Schema.optionalKey(
      UserBeanSchema.annotate({ description: 'The owner of the dashboard.', readOnly: true }),
    ),
    popularity: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The number of users who have this dashboard as a favorite.',
          readOnly: true,
        }),
    ),
    rank: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The rank of this dashboard.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of these dashboard details.',
        readOnly: true,
      }),
    ),
    sharePermissions: Schema.optionalKey(
      Schema.Array(SharePermissionSchema).annotate({
        description: 'The details of any view share permissions for the dashboard.',
        readOnly: true,
      }),
    ),
    systemDashboard: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the current dashboard is system dashboard.',
        readOnly: true,
      }),
    ),
    view: Schema.optionalKey(
      Schema.String.annotate({ description: 'The URL of the dashboard.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'automaticRefreshMs',
          'description',
          'editPermissions',
          'id',
          'isFavourite',
          'isWritable',
          'name',
          'owner',
          'popularity',
          'rank',
          'self',
          'sharePermissions',
          'systemDashboard',
          'view',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details of a dashboard.' })
  .annotate({ identifier: 'Dashboard' })

export type Dashboard = Schema.Schema.Type<typeof DashboardSchema>

export const DashboardDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the dashboard.' }),
    ),
    editPermissions: Schema.Array(SharePermissionSchema).annotate({
      description: 'The edit permissions for the dashboard.',
    }),
    name: Schema.String.annotate({ description: 'The name of the dashboard.' }),
    sharePermissions: Schema.Array(SharePermissionSchema).annotate({
      description: 'The share permissions for the dashboard.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['description', 'editPermissions', 'name', 'sharePermissions'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details of a dashboard.' })
  .annotate({ identifier: 'DashboardDetails' })

export type DashboardDetails = Schema.Schema.Type<typeof DashboardDetailsSchema>

export const DashboardGadgetPositionSchema = Schema.StructWithRest(
  Schema.Struct({
    'The column position of the gadget.': Schema.Number.check(Schema.isInt32()),
    'The row position of the gadget.': Schema.Number.check(Schema.isInt32()),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['The column position of the gadget.', 'The row position of the gadget.'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details of a gadget position.', writeOnly: true })
  .annotate({ identifier: 'DashboardGadgetPosition' })

export type DashboardGadgetPosition = Schema.Schema.Type<typeof DashboardGadgetPositionSchema>

export const DashboardGadgetSchema = Schema.StructWithRest(
  Schema.Struct({
    color: Schema.Literals([
      'blue',
      'red',
      'yellow',
      'green',
      'cyan',
      'purple',
      'gray',
      'white',
    ]).annotate({
      description:
        'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
      readOnly: true,
    }),
    id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The ID of the gadget instance.', readOnly: true }),
    moduleKey: Schema.optionalKey(
      Schema.String.annotate({ description: 'The module key of the gadget type.', readOnly: true }),
    ),
    position: DashboardGadgetPositionSchema.annotate({
      description: 'The position of the gadget.',
      readOnly: true,
    }),
    title: Schema.String.annotate({ description: 'The title of the gadget.', readOnly: true }),
    uri: Schema.optionalKey(
      Schema.String.annotate({ description: 'The URI of the gadget type.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['color', 'id', 'moduleKey', 'position', 'title', 'uri'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details of a gadget.' })
  .annotate({ identifier: 'DashboardGadget' })

export type DashboardGadget = Schema.Schema.Type<typeof DashboardGadgetSchema>

export const DashboardGadgetResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    gadgets: Schema.Array(DashboardGadgetSchema).annotate({
      description: 'The list of gadgets.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['gadgets'].includes(key))))
  .annotate({ description: 'The list of gadgets on the dashboard.' })
  .annotate({ identifier: 'DashboardGadgetResponse' })

export type DashboardGadgetResponse = Schema.Schema.Type<typeof DashboardGadgetResponseSchema>

export const DashboardGadgetSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    color: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
        writeOnly: true,
      }),
    ),
    ignoreUriAndModuleKeyValidation: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether to ignore the validation of module key and URI. For example, when a gadget is created that is a part of an application that isn't installed.",
        writeOnly: true,
      }),
    ),
    moduleKey: Schema.optionalKey(
      Schema.String.annotate({
        description: "The module key of the gadget type. Can't be provided with `uri`.",
        writeOnly: true,
      }),
    ),
    position: Schema.optionalKey(
      DashboardGadgetPositionSchema.annotate({
        description:
          'The position of the gadget. When the gadget is placed into the position, other gadgets in the same column are moved down to accommodate it.',
      }),
    ),
    title: Schema.optionalKey(
      Schema.String.annotate({ description: 'The title of the gadget.', writeOnly: true }),
    ),
    uri: Schema.optionalKey(
      Schema.String.annotate({
        description: "The URI of the gadget type. Can't be provided with `moduleKey`.",
        writeOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'color',
          'ignoreUriAndModuleKeyValidation',
          'moduleKey',
          'position',
          'title',
          'uri',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details of the settings for a dashboard gadget.' })
  .annotate({ identifier: 'DashboardGadgetSettings' })

export type DashboardGadgetSettings = Schema.Schema.Type<typeof DashboardGadgetSettingsSchema>

export const DashboardGadgetUpdateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    color: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
        writeOnly: true,
      }),
    ),
    position: Schema.optionalKey(
      DashboardGadgetPositionSchema.annotate({ description: 'The position of the gadget.' }),
    ),
    title: Schema.optionalKey(
      Schema.String.annotate({ description: 'The title of the gadget.', writeOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['color', 'position', 'title'].includes(key)),
    ),
  )
  .annotate({ description: 'The details of the gadget to update.' })
  .annotate({ identifier: 'DashboardGadgetUpdateRequest' })

export type DashboardGadgetUpdateRequest = Schema.Schema.Type<
  typeof DashboardGadgetUpdateRequestSchema
>

export const DefaultShareScopeSchema = Schema.StructWithRest(
  Schema.Struct({
    scope: Schema.Literals(['GLOBAL', 'AUTHENTICATED', 'PRIVATE']).annotate({
      description:
        'The scope of the default sharing for new filters and dashboards:\n\n *  `AUTHENTICATED` Shared with all logged-in users.\n *  `GLOBAL` Shared with all logged-in users. This shows as `AUTHENTICATED` in the response.\n *  `PRIVATE` Not shared with any users.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['scope'].includes(key))))
  .annotate({
    description: 'Details of the scope of the default sharing for new filters and dashboards.',
  })
  .annotate({ identifier: 'DefaultShareScope' })

export type DefaultShareScope = Schema.Schema.Type<typeof DefaultShareScopeSchema>

export const DefaultWorkflowSchema = Schema.StructWithRest(
  Schema.Struct({
    updateDraftIfNeeded: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new default workflow. Defaults to `false`.',
      }),
    ),
    workflow: Schema.String.annotate({
      description: 'The name of the workflow to set as the default workflow.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['updateDraftIfNeeded', 'workflow'].includes(key)),
    ),
  )
  .annotate({ description: 'Details about the default workflow.' })
  .annotate({ identifier: 'DefaultWorkflow' })

export type DefaultWorkflow = Schema.Schema.Type<typeof DefaultWorkflowSchema>

export const DeleteAndReplaceVersionBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    customFieldReplacementList: Schema.optionalKey(
      Schema.Array(CustomFieldReplacementSchema).annotate({
        description:
          'An array of custom field IDs (`customFieldId`) and version IDs (`moveTo`) to update when the fields contain the deleted version.',
      }),
    ),
    moveAffectedIssuesTo: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The ID of the version to update `affectedVersion` to when the field contains the deleted version.',
        }),
    ),
    moveFixIssuesTo: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The ID of the version to update `fixVersion` to when the field contains the deleted version.',
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['customFieldReplacementList', 'moveAffectedIssuesTo', 'moveFixIssuesTo'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'DeleteAndReplaceVersionBean' })

export type DeleteAndReplaceVersionBean = Schema.Schema.Type<
  typeof DeleteAndReplaceVersionBeanSchema
>

export const DeprecatedWorkflowSchema = Schema.StructWithRest(
  Schema.Struct({
    default: Schema.optionalKey(Schema.Boolean),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the workflow.', readOnly: true }),
    ),
    lastModifiedDate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The datetime the workflow was last modified.',
        readOnly: true,
      }),
    ),
    lastModifiedUser: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        readOnly: true,
      }),
    ),
    lastModifiedUserAccountId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The account ID of the user that last modified the workflow.',
        readOnly: true,
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the workflow.', readOnly: true }),
    ),
    scope: Schema.optionalKey(
      ScopeSchema.annotate({
        description: 'The scope where this workflow applies',
        readOnly: true,
      }),
    ),
    steps: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of steps included in the workflow.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'default',
          'description',
          'lastModifiedDate',
          'lastModifiedUser',
          'lastModifiedUserAccountId',
          'name',
          'scope',
          'steps',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about a workflow.' })
  .annotate({ identifier: 'DeprecatedWorkflow' })

export type DeprecatedWorkflow = Schema.Schema.Type<typeof DeprecatedWorkflowSchema>

export const EntityPropertyDetailsSchema = Schema.Struct({
  entityId: Schema.Number.annotate({
    description: 'The entity property ID.',
    jsonSchemaExamples: [123],
  }),
  key: Schema.String.annotate({
    description: 'The entity property key.',
    jsonSchemaExamples: ['mykey'],
  }),
  value: Schema.String.annotate({
    description: 'The new value of the entity property.',
    jsonSchemaExamples: ['newValue'],
  }),
}).annotate({ identifier: 'EntityPropertyDetails' })

export type EntityPropertyDetails = Schema.Schema.Type<typeof EntityPropertyDetailsSchema>

export const ErrorMessageSchema = Schema.StructWithRest(
  Schema.Struct({ message: Schema.String.annotate({ description: 'The error message.' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))))
  .annotate({ jsonSchemaExamples: [{ message: 'The request is not from a Connect app.' }] })
  .annotate({ identifier: 'ErrorMessage' })

export type ErrorMessage = Schema.Schema.Type<typeof ErrorMessageSchema>

export const JsonTypeBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    configuration: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Unknown.annotate({ readOnly: true })).annotate({
        description: 'If the field is a custom field, the configuration of the field.',
        readOnly: true,
      }),
    ),
    custom: Schema.optionalKey(
      Schema.String.annotate({
        description: 'If the field is a custom field, the URI of the field.',
        readOnly: true,
      }),
    ),
    customId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'If the field is a custom field, the custom ID of the field.',
          readOnly: true,
        }),
    ),
    items: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'When the data type is an array, the name of the field items within the array.',
        readOnly: true,
      }),
    ),
    system: Schema.optionalKey(
      Schema.String.annotate({
        description: 'If the field is a system field, the name of the field.',
        readOnly: true,
      }),
    ),
    type: Schema.String.annotate({ description: 'The data type of the field.', readOnly: true }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['configuration', 'custom', 'customId', 'items', 'system', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The schema of a field.' })
  .annotate({ identifier: 'JsonTypeBean' })

export type JsonTypeBean = Schema.Schema.Type<typeof JsonTypeBeanSchema>

export const FieldDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    clauseNames: Schema.optionalKey(
      Schema.Array(Schema.String)
        .check(Schema.isUnique())
        .annotate({
          description:
            'The names that can be used to reference the field in an advanced search. For more information, see [Advanced searching - fields reference](https://confluence.atlassian.com/x/gwORLQ).',
        }),
    ),
    custom: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the field is a custom field.' }),
    ),
    id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the field.' })),
    key: Schema.optionalKey(Schema.String.annotate({ description: 'The key of the field.' })),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the field.' })),
    navigable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the field can be used as a column on the issue navigator.',
      }),
    ),
    orderable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the content of the field can be used to order lists.',
      }),
    ),
    schema: Schema.optionalKey(
      JsonTypeBeanSchema.annotate({ description: 'The data schema for the field.' }),
    ),
    scope: Schema.optionalKey(ScopeSchema.annotate({ description: 'The scope of the field.' })),
    searchable: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the content of the field can be searched.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'clauseNames',
          'custom',
          'id',
          'key',
          'name',
          'navigable',
          'orderable',
          'schema',
          'scope',
          'searchable',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about a field.' })
  .annotate({ identifier: 'FieldDetails' })

export type FieldDetails = Schema.Schema.Type<typeof FieldDetailsSchema>

export const EventNotificationSchema = Schema.StructWithRest(
  Schema.Struct({
    emailAddress: Schema.optionalKey(Schema.String.annotate({ description: 'The email address.' })),
    expand: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Expand options that include additional event notification details in the response.',
      }),
    ),
    field: Schema.optionalKey(
      FieldDetailsSchema.annotate({ description: 'The custom user or group field.' }),
    ),
    group: Schema.optionalKey(GroupNameSchema.annotate({ description: 'The specified group.' })),
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the notification.' }),
    ),
    notificationType: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({ description: 'Identifies the recipients of the notification.' }),
    ),
    parameter: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "As a group's name can change, use of `recipient` is recommended. The identifier associated with the `notificationType` value that defines the receiver of the notification, where the receiver isn't implied by `notificationType` value. So, when `notificationType` is:\n\n *  `User` The `parameter` is the user account ID.\n *  `Group` The `parameter` is the group name.\n *  `ProjectRole` The `parameter` is the project role ID.\n *  `UserCustomField` The `parameter` is the ID of the custom field.\n *  `GroupCustomField` The `parameter` is the ID of the custom field.",
      }),
    ),
    projectRole: Schema.optionalKey(
      ProjectRoleSchema.annotate({ description: 'The specified project role.' }),
    ),
    recipient: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The identifier associated with the `notificationType` value that defines the receiver of the notification, where the receiver isn't implied by the `notificationType` value. So, when `notificationType` is:\n\n *  `User`, `recipient` is the user account ID.\n *  `Group`, `recipient` is the group ID.\n *  `ProjectRole`, `recipient` is the project role ID.\n *  `UserCustomField`, `recipient` is the ID of the custom field.\n *  `GroupCustomField`, `recipient` is the ID of the custom field.",
      }),
    ),
    user: Schema.optionalKey(UserDetailsSchema.annotate({ description: 'The specified user.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'emailAddress',
          'expand',
          'field',
          'group',
          'id',
          'notificationType',
          'parameter',
          'projectRole',
          'recipient',
          'user',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about a notification associated with an event.' })
  .annotate({ identifier: 'EventNotification' })

export type EventNotification = Schema.Schema.Type<typeof EventNotificationSchema>

export const FailedWebhookSchema = Schema.StructWithRest(
  Schema.Struct({
    body: Schema.optionalKey(Schema.String.annotate({ description: 'The webhook body.' })),
    failureTime: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The time the webhook was added to the list of failed webhooks (that is, the time of the last failed retry).',
      }),
    id: Schema.String.annotate({
      description:
        'The webhook ID, as sent in the `X-Atlassian-Webhook-Identifier` header with the webhook.',
    }),
    url: Schema.String.annotate({ description: 'The original webhook destination.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['body', 'failureTime', 'id', 'url'].includes(key)),
    ),
  )
  .annotate({ description: 'Details about a failed webhook.' })
  .annotate({ identifier: 'FailedWebhook' })

export type FailedWebhook = Schema.Schema.Type<typeof FailedWebhookSchema>

export const FailedWebhooksSchema = Schema.StructWithRest(
  Schema.Struct({
    maxResults: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of items on the page. If the list of values is shorter than this number, then there are no more pages.',
    }),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'The URL to the next page of results. Present only if the request returned at least one result.The next page may be empty at the time of receiving the response, but new failed webhooks may appear in time. You can save the URL to the next page and query for new results periodically (for example, every hour).',
      }),
    ),
    values: Schema.Array(FailedWebhookSchema).annotate({ description: 'The list of webhooks.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['maxResults', 'next', 'values'].includes(key)),
    ),
  )
  .annotate({ description: 'A page of failed webhooks.' })
  .annotate({ identifier: 'FailedWebhooks' })

export type FailedWebhooks = Schema.Schema.Type<typeof FailedWebhooksSchema>

export const FieldLastUsedSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literals(['TRACKED', 'NOT_TRACKED', 'NO_INFORMATION']).annotate({
        description:
          'Last used value type:\n\n *  *TRACKED*: field is tracked and a last used date is available.\n *  *NOT\\_TRACKED*: field is not tracked, last used date is not available.\n *  *NO\\_INFORMATION*: field is tracked, but no last used date is available.',
      }),
    ),
    value: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date when the value of the field last changed.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'value'].includes(key)),
    ),
  )
  .annotate({ description: 'Information about the most recent use of a field.' })
  .annotate({ identifier: 'FieldLastUsed' })

export type FieldLastUsed = Schema.Schema.Type<typeof FieldLastUsedSchema>

export const FieldSchema = Schema.StructWithRest(
  Schema.Struct({
    contextsCount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Number of contexts where the field is used.' }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the field.' }),
    ),
    id: Schema.String.annotate({ description: 'The ID of the field.' }),
    isLocked: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the field is locked.' }),
    ),
    isUnscreenable: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the field is shown on screen or not.' }),
    ),
    key: Schema.optionalKey(Schema.String.annotate({ description: 'The key of the field.' })),
    lastUsed: Schema.optionalKey(FieldLastUsedSchema),
    name: Schema.String.annotate({ description: 'The name of the field.' }),
    projectsCount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Number of projects where the field is used.' }),
    ),
    schema: JsonTypeBeanSchema,
    screensCount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Number of screens where the field is used.' }),
    ),
    searcherKey: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The searcher key of the field. Returned for custom fields.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'contextsCount',
          'description',
          'id',
          'isLocked',
          'isUnscreenable',
          'key',
          'lastUsed',
          'name',
          'projectsCount',
          'schema',
          'screensCount',
          'searcherKey',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details of a field.' })
  .annotate({ identifier: 'Field' })

export type Field = Schema.Schema.Type<typeof FieldSchema>

export const FieldConfigurationSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.String.annotate({
      description: 'The description of the field configuration.',
    }),
    id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The ID of the field configuration.' }),
    isDefault: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the field configuration is the default.' }),
    ),
    name: Schema.String.annotate({ description: 'The name of the field configuration.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'id', 'isDefault', 'name'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of a field configuration.' })
  .annotate({ identifier: 'FieldConfiguration' })

export type FieldConfiguration = Schema.Schema.Type<typeof FieldConfigurationSchema>

export const FieldConfigurationDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: 'The description of the field configuration.', writeOnly: true }),
    ),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'The name of the field configuration. Must be unique.',
      writeOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'name'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of a field configuration.' })
  .annotate({ identifier: 'FieldConfigurationDetails' })

export type FieldConfigurationDetails = Schema.Schema.Type<typeof FieldConfigurationDetailsSchema>

export const FieldConfigurationIssueTypeItemSchema = Schema.StructWithRest(
  Schema.Struct({
    fieldConfigurationId: Schema.String.annotate({
      description: 'The ID of the field configuration.',
    }),
    fieldConfigurationSchemeId: Schema.String.annotate({
      description: 'The ID of the field configuration scheme.',
    }),
    issueTypeId: Schema.String.annotate({
      description:
        'The ID of the issue type or *default*. When set to *default* this field configuration issue type item applies to all issue types without a field configuration.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['fieldConfigurationId', 'fieldConfigurationSchemeId', 'issueTypeId'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The field configuration for an issue type.' })
  .annotate({ identifier: 'FieldConfigurationIssueTypeItem' })

export type FieldConfigurationIssueTypeItem = Schema.Schema.Type<
  typeof FieldConfigurationIssueTypeItemSchema
>

export const FieldConfigurationItemSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the field within the field configuration.',
      }),
    ),
    id: Schema.String.annotate({
      description: 'The ID of the field within the field configuration.',
    }),
    isHidden: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the field is hidden in the field configuration.',
      }),
    ),
    isRequired: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the field is required in the field configuration.',
      }),
    ),
    renderer: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The renderer type for the field within the field configuration.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['description', 'id', 'isHidden', 'isRequired', 'renderer'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A field within a field configuration.' })
  .annotate({ identifier: 'FieldConfigurationItem' })

export type FieldConfigurationItem = Schema.Schema.Type<typeof FieldConfigurationItemSchema>

export const FieldConfigurationItemsDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    fieldConfigurationItems: Schema.Array(FieldConfigurationItemSchema).annotate({
      description: 'Details of fields in a field configuration.',
      writeOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['fieldConfigurationItems'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of field configuration items.' })
  .annotate({ identifier: 'FieldConfigurationItemsDetails' })

export type FieldConfigurationItemsDetails = Schema.Schema.Type<
  typeof FieldConfigurationItemsDetailsSchema
>

export const FieldConfigurationSchemeSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the field configuration scheme.' }),
    ),
    id: Schema.String.annotate({ description: 'The ID of the field configuration scheme.' }),
    name: Schema.String.annotate({ description: 'The name of the field configuration scheme.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'id', 'name'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of a field configuration scheme.' })
  .annotate({ identifier: 'FieldConfigurationScheme' })

export type FieldConfigurationScheme = Schema.Schema.Type<typeof FieldConfigurationSchemeSchema>

export const FieldConfigurationSchemeProjectAssociationSchema = Schema.StructWithRest(
  Schema.Struct({
    fieldConfigurationSchemeId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The ID of the field configuration scheme. If the field configuration scheme ID is `null`, the operation assigns the default field configuration scheme.',
        writeOnly: true,
      }),
    ),
    projectId: Schema.String.annotate({ description: 'The ID of the project.', writeOnly: true }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['fieldConfigurationSchemeId', 'projectId'].includes(key)),
    ),
  )
  .annotate({ description: 'Associated field configuration scheme and project.' })
  .annotate({ identifier: 'FieldConfigurationSchemeProjectAssociation' })

export type FieldConfigurationSchemeProjectAssociation = Schema.Schema.Type<
  typeof FieldConfigurationSchemeProjectAssociationSchema
>

export const FieldConfigurationSchemeProjectsSchema = Schema.StructWithRest(
  Schema.Struct({
    fieldConfigurationScheme: Schema.optionalKey(FieldConfigurationSchemeSchema),
    projectIds: Schema.Array(
      Schema.String.annotate({
        description: 'The IDs of projects using the field configuration scheme.',
      }),
    ).annotate({ description: 'The IDs of projects using the field configuration scheme.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['fieldConfigurationScheme', 'projectIds'].includes(key)),
    ),
  )
  .annotate({ description: 'Project list with assigned field configuration schema.' })
  .annotate({ identifier: 'FieldConfigurationSchemeProjects' })

export type FieldConfigurationSchemeProjects = Schema.Schema.Type<
  typeof FieldConfigurationSchemeProjectsSchema
>

export const FieldMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    allowedValues: Schema.optionalKey(
      Schema.Array(Schema.Unknown.annotate({ readOnly: true })).annotate({
        description: 'The list of values allowed in the field.',
        readOnly: true,
      }),
    ),
    autoCompleteUrl: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL that can be used to automatically complete the field.',
        readOnly: true,
      }),
    ),
    configuration: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Unknown.annotate({ readOnly: true })).annotate({
        description: 'The configuration properties.',
        readOnly: true,
      }),
    ),
    defaultValue: Schema.optionalKey(
      Schema.Unknown.annotate({ description: 'The default value of the field.', readOnly: true }),
    ),
    hasDefaultValue: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the field has a default value.',
        readOnly: true,
      }),
    ),
    key: Schema.String.annotate({ description: 'The key of the field.', readOnly: true }),
    name: Schema.String.annotate({ description: 'The name of the field.', readOnly: true }),
    operations: Schema.Array(Schema.String.annotate({ readOnly: true })).annotate({
      description: 'The list of operations that can be performed on the field.',
      readOnly: true,
    }),
    required: Schema.Boolean.annotate({
      description: 'Whether the field is required.',
      readOnly: true,
    }),
    schema: JsonTypeBeanSchema.annotate({
      description: 'The data type of the field.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'allowedValues',
          'autoCompleteUrl',
          'configuration',
          'defaultValue',
          'hasDefaultValue',
          'key',
          'name',
          'operations',
          'required',
          'schema',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The metadata describing an issue field.' })
  .annotate({ identifier: 'FieldMetadata' })

export type FieldMetadata = Schema.Schema.Type<typeof FieldMetadataSchema>

export const FieldReferenceDataSchema = Schema.StructWithRest(
  Schema.Struct({
    auto: Schema.optionalKey(
      Schema.Literals(['true', 'false']).annotate({
        description: 'Whether the field provide auto-complete suggestions.',
      }),
    ),
    cfid: Schema.optionalKey(
      Schema.String.annotate({
        description: 'If the item is a custom field, the ID of the custom field.',
      }),
    ),
    deprecated: Schema.optionalKey(
      Schema.Literals(['true', 'false']).annotate({
        description: 'Whether this field has been deprecated.',
      }),
    ),
    deprecatedSearcherKey: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The searcher key of the field, only passed when the field is deprecated.',
      }),
    ),
    displayName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The display name contains the following:\n\n *  for system fields, the field name. For example, `Summary`.\n *  for collapsed custom fields, the field name followed by a hyphen and then the field name and field type. For example, `Component - Component[Dropdown]`.\n *  for other custom fields, the field name followed by a hyphen and then the custom field ID. For example, `Component - cf[10061]`.',
      }),
    ),
    operators: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The valid search operators for the field.',
      }),
    ),
    orderable: Schema.optionalKey(
      Schema.Literals(['true', 'false']).annotate({
        description: "Whether the field can be used in a query's `ORDER BY` clause.",
      }),
    ),
    searchable: Schema.optionalKey(
      Schema.Literals(['true', 'false']).annotate({
        description: 'Whether the content of this field can be searched.',
      }),
    ),
    types: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The data types of items in the field.',
      }),
    ),
    value: Schema.optionalKey(Schema.String.annotate({ description: 'The field identifier.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'auto',
          'cfid',
          'deprecated',
          'deprecatedSearcherKey',
          'displayName',
          'operators',
          'orderable',
          'searchable',
          'types',
          'value',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details of a field that can be used in advanced searches.' })
  .annotate({ identifier: 'FieldReferenceData' })

export type FieldReferenceData = Schema.Schema.Type<typeof FieldReferenceDataSchema>

export const FieldUpdateOperationSchema = Schema.StructWithRest(
  Schema.Struct({
    add: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'The value to add to the field.',
        jsonSchemaExamples: ['triaged'],
      }),
    ),
    copy: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'The field value to copy from another issue.',
        jsonSchemaExamples: [{ issuelinks: { sourceIssues: [{ key: 'FP-5' }] } }],
      }),
    ),
    edit: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'The value to edit in the field.',
        jsonSchemaExamples: [{ originalEstimate: '1w 1d', remainingEstimate: '4d' }],
      }),
    ),
    remove: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'The value to removed from the field.',
        jsonSchemaExamples: ['blocker'],
      }),
    ),
    set: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'The value to set in the field.',
        jsonSchemaExamples: ['A new summary'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['add', 'copy', 'edit', 'remove', 'set'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of an operation to perform on a field.' })
  .annotate({ identifier: 'FieldUpdateOperation' })

export type FieldUpdateOperation = Schema.Schema.Type<typeof FieldUpdateOperationSchema>

export const PrioritySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the issue priority.' }),
  ),
  iconUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of the icon for the issue priority.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the issue priority.' })),
  isDefault: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this priority is the default.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the issue priority.' }),
  ),
  self: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of the issue priority.' }),
  ),
  statusColor: Schema.optionalKey(
    Schema.String.annotate({ description: 'The color used to indicate the issue priority.' }),
  ),
})
  .annotate({ description: 'An issue priority.' })
  .annotate({ identifier: 'Priority' })

export type Priority = Schema.Schema.Type<typeof PrioritySchema>

export const StatusCategorySchema = Schema.Struct({
  colorName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the color used to represent the status category.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The ID of the status category.', readOnly: true }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The key of the status category.', readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the status category.', readOnly: true }),
  ),
  self: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of the status category.', readOnly: true }),
  ),
})
  .annotate({ description: 'A status category.' })
  .annotate({ identifier: 'StatusCategory' })

export type StatusCategory = Schema.Schema.Type<typeof StatusCategorySchema>

export const StatusDetailsSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the status.', readOnly: true }),
  ),
  iconUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL of the icon used to represent the status.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the status.', readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the status.', readOnly: true }),
  ),
  self: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of the status.', readOnly: true }),
  ),
  statusCategory: Schema.optionalKey(
    StatusCategorySchema.annotate({
      description: 'The category assigned to the status.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'A status.' })
  .annotate({ identifier: 'StatusDetails' })

export type StatusDetails = Schema.Schema.Type<typeof StatusDetailsSchema>

export const TimeTrackingDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    originalEstimate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The original estimate of time needed for this issue in readable format.',
        readOnly: true,
      }),
    ),
    originalEstimateSeconds: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The original estimate of time needed for this issue in seconds.',
          readOnly: true,
        }),
    ),
    remainingEstimate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The remaining estimate of time needed for this issue in readable format.',
        readOnly: true,
      }),
    ),
    remainingEstimateSeconds: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The remaining estimate of time needed for this issue in seconds.',
          readOnly: true,
        }),
    ),
    timeSpent: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Time worked on this issue in readable format.',
        readOnly: true,
      }),
    ),
    timeSpentSeconds: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Time worked on this issue in seconds.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'originalEstimate',
          'originalEstimateSeconds',
          'remainingEstimate',
          'remainingEstimateSeconds',
          'timeSpent',
          'timeSpentSeconds',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Time tracking details.' })
  .annotate({ identifier: 'TimeTrackingDetails' })

export type TimeTrackingDetails = Schema.Schema.Type<typeof TimeTrackingDetailsSchema>

export const FieldsSchema = Schema.StructWithRest(
  Schema.Struct({
    assignee: Schema.optionalKey(
      UserDetailsSchema.annotate({
        description: 'The assignee of the linked issue.',
        readOnly: true,
      }),
    ),
    issueType: Schema.optionalKey(
      IssueTypeDetailsSchema.annotate({
        description: 'The type of the linked issue.',
        readOnly: true,
      }),
    ),
    issuetype: Schema.optionalKey(
      IssueTypeDetailsSchema.annotate({ description: 'The type of the linked issue.' }),
    ),
    priority: Schema.optionalKey(
      PrioritySchema.annotate({ description: 'The priority of the linked issue.', readOnly: true }),
    ),
    status: Schema.optionalKey(
      StatusDetailsSchema.annotate({
        description: 'The status of the linked issue.',
        readOnly: true,
      }),
    ),
    summary: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The summary description of the linked issue.',
        readOnly: true,
      }),
    ),
    timetracking: Schema.optionalKey(
      TimeTrackingDetailsSchema.annotate({
        description: 'The time tracking of the linked issue.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'assignee',
          'issueType',
          'issuetype',
          'priority',
          'status',
          'summary',
          'timetracking',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Key fields from the linked issue.' })
  .annotate({ identifier: 'Fields' })

export type Fields = Schema.Schema.Type<typeof FieldsSchema>

export const UserListSchema = Schema.StructWithRest(
  Schema.Struct({
    'end-index': Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The index of the last item returned on the page.',
        readOnly: true,
      }),
    ),
    items: Schema.optionalKey(
      Schema.Array(UserSchema).annotate({ description: 'The list of items.', readOnly: true }),
    ),
    'max-results': Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of items on the page.',
        readOnly: true,
      }),
    ),
    'start-index': Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The index of the first item returned on the page.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['end-index', 'items', 'max-results', 'size', 'start-index'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A paginated list of users sharing the filter. This includes users that are members of the groups or can browse the projects that the filter is shared with.',
  })
  .annotate({ identifier: 'UserList' })

export type UserList = Schema.Schema.Type<typeof UserListSchema>

export const FilterSubscriptionSchema = Schema.StructWithRest(
  Schema.Struct({
    group: Schema.optionalKey(
      GroupNameSchema.annotate({ description: 'The group subscribing to filter.', readOnly: true }),
    ),
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the filter subscription.', readOnly: true }),
    ),
    user: Schema.optionalKey(
      UserSchema.annotate({ description: 'The user subscribing to filter.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['group', 'id', 'user'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of a user or group subscribing to a filter.' })
  .annotate({ identifier: 'FilterSubscription' })

export type FilterSubscription = Schema.Schema.Type<typeof FilterSubscriptionSchema>

export const FilterSubscriptionsListSchema = Schema.StructWithRest(
  Schema.Struct({
    'end-index': Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The index of the last item returned on the page.',
        readOnly: true,
      }),
    ),
    items: Schema.optionalKey(
      Schema.Array(FilterSubscriptionSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
    'max-results': Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of items on the page.',
        readOnly: true,
      }),
    ),
    'start-index': Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The index of the first item returned on the page.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['end-index', 'items', 'max-results', 'size', 'start-index'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A paginated list of subscriptions to a filter.' })
  .annotate({ identifier: 'FilterSubscriptionsList' })

export type FilterSubscriptionsList = Schema.Schema.Type<typeof FilterSubscriptionsListSchema>

export const FilterSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'A description of the filter.' }),
    ),
    editPermissions: Schema.optionalKey(
      Schema.Array(SharePermissionSchema).annotate({
        description: 'The groups and projects that can edit the filter.',
      }),
    ),
    favourite: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the filter is selected as a favorite.' }),
    ),
    favouritedCount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The count of how many users have selected this filter as a favorite, including the filter owner.',
          readOnly: true,
        }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier for the filter.',
        readOnly: true,
      }),
    ),
    jql: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The JQL query for the filter. For example, *project = SSP AND issuetype = Bug*.',
      }),
    ),
    name: Schema.String.annotate({ description: 'The name of the filter. Must be unique.' }),
    owner: Schema.optionalKey(
      UserSchema.annotate({
        description:
          'The user who owns the filter. This is defaulted to the creator of the filter, however Jira administrators can change the owner of a shared filter in the admin settings.',
        readOnly: true,
      }),
    ),
    searchUrl: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          "A URL to view the filter results in Jira, using the [Search for issues using JQL](#api-rest-api-3-filter-search-get) operation with the filter's JQL string to return the filter results. For example, *https://your-domain.atlassian.net/rest/api/3/search?jql=project+%3D+SSP+AND+issuetype+%3D+Bug*.",
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the filter.',
        readOnly: true,
      }),
    ),
    sharePermissions: Schema.optionalKey(
      Schema.Array(SharePermissionSchema).annotate({
        description: 'The groups and projects that the filter is shared with.',
      }),
    ),
    sharedUsers: Schema.optionalKey(
      UserListSchema.annotate({
        description:
          'A paginated list of the users that the filter is shared with. This includes users that are members of the groups or can browse the projects that the filter is shared with.',
        readOnly: true,
      }),
    ),
    subscriptions: Schema.optionalKey(
      FilterSubscriptionsListSchema.annotate({
        description: 'A paginated list of the users that are subscribed to the filter.',
        readOnly: true,
      }),
    ),
    viewUrl: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'A URL to view the filter results in Jira, using the ID of the filter. For example, *https://your-domain.atlassian.net/issues/?filter=10100*.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'description',
          'editPermissions',
          'favourite',
          'favouritedCount',
          'id',
          'jql',
          'name',
          'owner',
          'searchUrl',
          'self',
          'sharePermissions',
          'sharedUsers',
          'subscriptions',
          'viewUrl',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about a filter.' })
  .annotate({ identifier: 'Filter' })

export type Filter = Schema.Schema.Type<typeof FilterSchema>

export const FilterDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the filter.' }),
    ),
    editPermissions: Schema.optionalKey(
      Schema.Array(SharePermissionSchema).annotate({
        description:
          'The groups and projects that can edit the filter. This can be specified when updating a filter, but not when creating a filter.',
      }),
    ),
    expand: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Expand options that include additional filter details in the response.',
        readOnly: true,
      }),
    ),
    favourite: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the filter is selected as a favorite by any users, not including the filter owner.',
        readOnly: true,
      }),
    ),
    favouritedCount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The count of how many users have selected this filter as a favorite, including the filter owner.',
          readOnly: true,
        }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier for the filter.',
        readOnly: true,
      }),
    ),
    jql: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The JQL query for the filter. For example, *project = SSP AND issuetype = Bug*.',
        readOnly: true,
      }),
    ),
    name: Schema.String.annotate({ description: 'The name of the filter.' }),
    owner: Schema.optionalKey(
      UserSchema.annotate({
        description:
          'The user who owns the filter. Defaults to the creator of the filter, however, Jira administrators can change the owner of a shared filter in the admin settings.',
        readOnly: true,
      }),
    ),
    searchUrl: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          "A URL to view the filter results in Jira, using the [Search for issues using JQL](#api-rest-api-3-filter-search-get) operation with the filter's JQL string to return the filter results. For example, *https://your-domain.atlassian.net/rest/api/3/search?jql=project+%3D+SSP+AND+issuetype+%3D+Bug*.",
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the filter.',
        readOnly: true,
      }),
    ),
    sharePermissions: Schema.optionalKey(
      Schema.Array(SharePermissionSchema).annotate({
        description:
          'The groups and projects that the filter is shared with. This can be specified when updating a filter, but not when creating a filter.',
      }),
    ),
    subscriptions: Schema.optionalKey(
      Schema.Array(FilterSubscriptionSchema).annotate({
        description: 'The users that are subscribed to the filter.',
        readOnly: true,
      }),
    ),
    viewUrl: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'A URL to view the filter results in Jira, using the ID of the filter. For example, *https://your-domain.atlassian.net/issues/?filter=10100*.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'description',
          'editPermissions',
          'expand',
          'favourite',
          'favouritedCount',
          'id',
          'jql',
          'name',
          'owner',
          'searchUrl',
          'self',
          'sharePermissions',
          'subscriptions',
          'viewUrl',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details of a filter.' })
  .annotate({ identifier: 'FilterDetails' })

export type FilterDetails = Schema.Schema.Type<typeof FilterDetailsSchema>

export const GroupLabelSchema = Schema.StructWithRest(
  Schema.Struct({
    text: Schema.optionalKey(Schema.String.annotate({ description: 'The group label name.' })),
    title: Schema.optionalKey(
      Schema.String.annotate({ description: 'The title of the group label.' }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['ADMIN', 'SINGLE', 'MULTIPLE']).annotate({
        description: 'The type of the group label.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['text', 'title', 'type'].includes(key)),
    ),
  )
  .annotate({ description: 'A group label.' })
  .annotate({ identifier: 'GroupLabel' })

export type GroupLabel = Schema.Schema.Type<typeof GroupLabelSchema>

export const FoundGroupSchema = Schema.StructWithRest(
  Schema.Struct({
    groupId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The ID of the group, which uniquely identifies the group across all Atlassian products. For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*.',
      }),
    ),
    html: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The group name with the matched query string highlighted with the HTML bold tag.',
      }),
    ),
    labels: Schema.optionalKey(Schema.Array(GroupLabelSchema)),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the group. The name of a group is mutable, to reliably identify a group use ``groupId`.`',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['groupId', 'html', 'labels', 'name'].includes(key)),
    ),
  )
  .annotate({ description: 'A group found in a search.' })
  .annotate({ identifier: 'FoundGroup' })

export type FoundGroup = Schema.Schema.Type<typeof FoundGroupSchema>

export const FoundGroupsSchema = Schema.StructWithRest(
  Schema.Struct({
    groups: Schema.optionalKey(Schema.Array(FoundGroupSchema)),
    header: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Header text indicating the number of groups in the response and the total number of groups found in the search.',
      }),
    ),
    total: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The total number of groups found in the search.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['groups', 'header', 'total'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The list of groups found in a search, including header text (Showing X of Y matching groups) and total of matched groups.',
  })
  .annotate({ identifier: 'FoundGroups' })

export type FoundGroups = Schema.Schema.Type<typeof FoundGroupsSchema>

export const UserPickerUserSchema = Schema.StructWithRest(
  Schema.Struct({
    accountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
      }),
    ),
    avatarUrl: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The avatar URL of the user.',
      }),
    ),
    displayName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The display name of the user. Depending on the user’s privacy setting, this may be returned as null.',
      }),
    ),
    html: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The display name, email address, and key of the user with the matched query string highlighted with the HTML bold tag.',
      }),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This property is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This property is no longer available . See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['accountId', 'avatarUrl', 'displayName', 'html', 'key', 'name'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A user found in a search.' })
  .annotate({ identifier: 'UserPickerUser' })

export type UserPickerUser = Schema.Schema.Type<typeof UserPickerUserSchema>

export const FoundUsersSchema = Schema.StructWithRest(
  Schema.Struct({
    header: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Header text indicating the number of users in the response and the total number of users found in the search.',
      }),
    ),
    total: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The total number of users found in the search.',
      }),
    ),
    users: Schema.optionalKey(Schema.Array(UserPickerUserSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['header', 'total', 'users'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The list of users found in a search, including header text (Showing X of Y matching users) and total of matched users.',
  })
  .annotate({ identifier: 'FoundUsers' })

export type FoundUsers = Schema.Schema.Type<typeof FoundUsersSchema>

export const FoundUsersAndGroupsSchema = Schema.StructWithRest(
  Schema.Struct({
    groups: Schema.optionalKey(FoundGroupsSchema),
    users: Schema.optionalKey(FoundUsersSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['groups', 'users'].includes(key)),
    ),
  )
  .annotate({ description: 'List of users and groups found in a search.' })
  .annotate({ identifier: 'FoundUsersAndGroups' })

export type FoundUsersAndGroups = Schema.Schema.Type<typeof FoundUsersAndGroupsSchema>

export const FunctionReferenceDataSchema = Schema.StructWithRest(
  Schema.Struct({
    displayName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The display name of the function.' }),
    ),
    isList: Schema.optionalKey(
      Schema.Literals(['true', 'false']).annotate({
        description: 'Whether the function can take a list of arguments.',
      }),
    ),
    types: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The data types returned by the function.',
      }),
    ),
    value: Schema.optionalKey(Schema.String.annotate({ description: 'The function identifier.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['displayName', 'isList', 'types', 'value'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of functions that can be used in advanced searches.' })
  .annotate({ identifier: 'FunctionReferenceData' })

export type FunctionReferenceData = Schema.Schema.Type<typeof FunctionReferenceDataSchema>

export const GlobalScopeBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Array(Schema.Literals(['notSelectable', 'defaultValue']))
        .check(Schema.isUnique())
        .annotate({
          description:
            "Defines the behavior of the option in the global context.If notSelectable is set, the option cannot be set as the field's value. This is useful for archiving an option that has previously been selected but shouldn't be used anymore.If defaultValue is set, the option is selected by default.",
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['attributes'].includes(key))),
  )
  .annotate({ identifier: 'GlobalScopeBean' })

export type GlobalScopeBean = Schema.Schema.Type<typeof GlobalScopeBeanSchema>

export const PagedListUserDetailsApplicationUserSchema = Schema.StructWithRest(
  Schema.Struct({
    'end-index': Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The index of the last item returned on the page.',
        readOnly: true,
      }),
    ),
    items: Schema.optionalKey(
      Schema.Array(UserDetailsSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
    'max-results': Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of items on the page.',
        readOnly: true,
      }),
    ),
    'start-index': Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The index of the first item returned on the page.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['end-index', 'items', 'max-results', 'size', 'start-index'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A paged list. To access additional details append `[start-index:end-index]` to the expand request. For example, `?expand=sharedUsers[10:40]` returns a list starting at item 10 and finishing at item 40.',
  })
  .annotate({ identifier: 'PagedListUserDetailsApplicationUser' })

export type PagedListUserDetailsApplicationUser = Schema.Schema.Type<
  typeof PagedListUserDetailsApplicationUserSchema
>

export const GroupSchema = Schema.StructWithRest(
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Expand options that include additional group details in the response.',
        readOnly: true,
      }),
    ),
    groupId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The ID of the group, which uniquely identifies the group across all Atlassian products. For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*.',
      }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of group.' })),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL for these group details.',
        readOnly: true,
      }),
    ),
    users: Schema.optionalKey(
      PagedListUserDetailsApplicationUserSchema.annotate({
        description:
          'A paginated list of the users that are members of the group. A maximum of 50 users is returned in the list, to access additional users append `[start-index:end-index]` to the expand request. For example, to access the next 50 users, use`?expand=users[51:100]`.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['expand', 'groupId', 'name', 'self', 'users'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Group' })

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const GroupDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    groupId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The ID of the group, which uniquely identifies the group across all Atlassian products. For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*.',
      }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the group.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['groupId', 'name'].includes(key)),
    ),
  )
  .annotate({ description: 'Details about a group.' })
  .annotate({ identifier: 'GroupDetails' })

export type GroupDetails = Schema.Schema.Type<typeof GroupDetailsSchema>

export const HealthCheckResultSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the Jira health check item.' }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the Jira health check item.' }),
    ),
    passed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the Jira health check item passed or failed.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'name', 'passed'].includes(key)),
    ),
  )
  .annotate({
    description: 'Jira instance health check results. Deprecated and no longer returned.',
  })
  .annotate({ identifier: 'HealthCheckResult' })

export type HealthCheckResult = Schema.Schema.Type<typeof HealthCheckResultSchema>

export const IconSchema = Schema.Struct({
  link: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL of the tooltip, used only for a status icon. If not set, the status icon in Jira is not clickable.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The title of the icon. This is used as follows:\n\n *  For a status icon it is used as a tooltip on the icon. If not set, the status icon doesn\'t display a tooltip in Jira.\n *  For the remote object icon it is used in conjunction with the application name to display a tooltip for the link\'s icon. The tooltip takes the format "\\[application name\\] icon title". Blank itemsare excluded from the tooltip title. If both items are blank, the icon tooltop displays as "Web Link".',
    }),
  ),
  url16x16: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL of an icon that displays at 16x16 pixel in Jira.',
    }),
  ),
})
  .annotate({
    description:
      'An icon. If no icon is defined:\n\n *  for a status icon, no status icon displays in Jira.\n *  for the remote object icon, the default link icon displays in Jira.',
  })
  .annotate({ identifier: 'Icon' })

export type Icon = Schema.Schema.Type<typeof IconSchema>

export const IconBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    link: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL of the tooltip, used only for a status icon.',
      }),
    ),
    title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The title of the icon, for use as a tooltip on the icon.',
      }),
    ),
    url16x16: Schema.optionalKey(
      Schema.String.annotate({ description: 'The URL of a 16x16 pixel icon.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['link', 'title', 'url16x16'].includes(key)),
    ),
  )
  .annotate({ description: 'An icon.' })
  .annotate({ identifier: 'IconBean' })

export type IconBean = Schema.Schema.Type<typeof IconBeanSchema>

export const IdBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The ID of the permission scheme to associate with the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to get a list of permission scheme IDs.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))
  .annotate({ identifier: 'IdBean' })

export type IdBean = Schema.Schema.Type<typeof IdBeanSchema>

export const IdOrKeyBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the referenced item.' }),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The key of the referenced item.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'key'].includes(key))),
  )
  .annotate({ identifier: 'IdOrKeyBean' })

export type IdOrKeyBean = Schema.Schema.Type<typeof IdOrKeyBeanSchema>

export const IncludedFieldsSchema = Schema.StructWithRest(
  Schema.Struct({
    actuallyIncluded: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
    excluded: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
    included: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['actuallyIncluded', 'excluded', 'included'].includes(key)),
    ),
  )
  .annotate({ identifier: 'IncludedFields' })

export type IncludedFields = Schema.Schema.Type<typeof IncludedFieldsSchema>

export const PageOfChangelogsSchema = Schema.StructWithRest(
  Schema.Struct({
    histories: Schema.optionalKey(
      Schema.Array(ChangelogSchema).annotate({
        description: 'The list of changelogs.',
        readOnly: true,
      }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The index of the first item returned on the page.',
        readOnly: true,
      }),
    ),
    total: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of results on the page.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['histories', 'maxResults', 'startAt', 'total'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of changelogs.' })
  .annotate({ identifier: 'PageOfChangelogs' })

export type PageOfChangelogs = Schema.Schema.Type<typeof PageOfChangelogsSchema>

export const IssueUpdateMetadataSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Record(Schema.String, FieldMetadataSchema).annotate({ readOnly: true }),
  ),
})
  .annotate({ description: 'A list of editable field details.' })
  .annotate({ identifier: 'IssueUpdateMetadata' })

export type IssueUpdateMetadata = Schema.Schema.Type<typeof IssueUpdateMetadataSchema>

type LinkGroupType = {
  groups?: readonly LinkGroupType[]
  header?: Schema.Schema.Type<typeof SimpleLinkSchema>
  id?: string
  links?: readonly Schema.Schema.Type<typeof SimpleLinkSchema>[]
  styleClass?: string
  weight?: number
}

export const LinkGroupSchema: Schema.Codec<LinkGroupType, unknown> = Schema.StructWithRest(
  Schema.Struct({
    groups: Schema.optionalKey(Schema.Array(Schema.suspend(() => LinkGroupSchema))),
    header: Schema.optionalKey(SimpleLinkSchema),
    id: Schema.optionalKey(Schema.String),
    links: Schema.optionalKey(Schema.Array(SimpleLinkSchema)),
    styleClass: Schema.optionalKey(Schema.String),
    weight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['groups', 'header', 'id', 'links', 'styleClass', 'weight'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details a link group, which defines issue operations.' })
  .annotate({ identifier: 'LinkGroup' })

export type LinkGroup = Schema.Schema.Type<typeof LinkGroupSchema>

export const OperationsSchema = Schema.Struct({
  linkGroups: Schema.optionalKey(
    Schema.Array(LinkGroupSchema).annotate({
      description: 'Details of the link groups defining issue operations.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Details of the operations that can be performed on the issue.' })
  .annotate({ identifier: 'Operations' })

export type Operations = Schema.Schema.Type<typeof OperationsSchema>

export const IssueTransitionSchema = Schema.Struct({
  expand: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Expand options that include additional transition details in the response.',
      readOnly: true,
    }),
  ),
  fields: Schema.optionalKey(
    Schema.Record(Schema.String, FieldMetadataSchema).annotate({
      description:
        'Details of the fields associated with the issue transition screen. Use this information to populate `fields` and `update` in a transition request.',
      readOnly: true,
    }),
  ),
  hasScreen: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether there is a screen associated with the issue transition.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the issue transition. Required when specifying a transition to undertake.',
    }),
  ),
  isAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the transition is available to be performed.',
      readOnly: true,
    }),
  ),
  isConditional: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the issue has to meet criteria before the issue transition is applied.',
      readOnly: true,
    }),
  ),
  isGlobal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the issue transition is global, that is, the transition is applied to issues regardless of their status.',
      readOnly: true,
    }),
  ),
  isInitial: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this is the initial issue transition for the workflow.',
      readOnly: true,
    }),
  ),
  looped: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the issue transition.', readOnly: true }),
  ),
  to: Schema.optionalKey(
    StatusDetailsSchema.annotate({
      description: 'Details of the issue status after the transition.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Details of an issue transition.' })
  .annotate({ identifier: 'IssueTransition' })

export type IssueTransition = Schema.Schema.Type<typeof IssueTransitionSchema>

export const IssueBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    changelog: Schema.optionalKey(
      PageOfChangelogsSchema.annotate({
        description: 'Details of changelogs associated with the issue.',
        readOnly: true,
      }),
    ),
    editmeta: Schema.optionalKey(
      IssueUpdateMetadataSchema.annotate({
        description: 'The metadata for the fields on the issue that can be amended.',
        readOnly: true,
      }),
    ),
    expand: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Expand options that include additional issue details in the response.',
        readOnly: true,
      }),
    ),
    fields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
    fieldsToInclude: Schema.optionalKey(IncludedFieldsSchema),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ID of the issue.', readOnly: true }),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The key of the issue.', readOnly: true }),
    ),
    names: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String.annotate({ readOnly: true })).annotate({
        description: 'The ID and name of each field present on the issue.',
        readOnly: true,
      }),
    ),
    operations: Schema.optionalKey(
      OperationsSchema.annotate({
        description: 'The operations that can be performed on the issue.',
        readOnly: true,
      }),
    ),
    properties: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Unknown.annotate({ readOnly: true })).annotate({
        description: 'Details of the issue properties identified in the request.',
        readOnly: true,
      }),
    ),
    renderedFields: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Unknown.annotate({ readOnly: true })).annotate({
        description: 'The rendered value of each field present on the issue.',
        readOnly: true,
      }),
    ),
    schema: Schema.optionalKey(
      Schema.Record(Schema.String, JsonTypeBeanSchema).annotate({
        description: 'The schema describing each field present on the issue.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the issue details.',
        readOnly: true,
      }),
    ),
    transitions: Schema.optionalKey(
      Schema.Array(IssueTransitionSchema).annotate({
        description: 'The transitions that can be performed on the issue.',
        readOnly: true,
      }),
    ),
    versionedRepresentations: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Record(Schema.String, Schema.Unknown.annotate({ readOnly: true })).annotate({
          readOnly: true,
        }),
      ).annotate({ description: 'The versions of each field on the issue.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'changelog',
          'editmeta',
          'expand',
          'fields',
          'fieldsToInclude',
          'id',
          'key',
          'names',
          'operations',
          'properties',
          'renderedFields',
          'schema',
          'self',
          'transitions',
          'versionedRepresentations',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about an issue.' })
  .annotate({ identifier: 'IssueBean' })

export type IssueBean = Schema.Schema.Type<typeof IssueBeanSchema>

export const IssueChangelogIdsSchema = Schema.StructWithRest(
  Schema.Struct({
    changelogIds: Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    )
      .check(Schema.isUnique())
      .annotate({ description: 'The list of changelog IDs.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['changelogIds'].includes(key))),
  )
  .annotate({ description: 'A list of changelog IDs.' })
  .annotate({ identifier: 'IssueChangelogIds' })

export type IssueChangelogIds = Schema.Schema.Type<typeof IssueChangelogIdsSchema>

export const IssueCommentListRequestBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    )
      .check(Schema.isUnique())
      .annotate({
        description: 'The list of comment IDs. A maximum of 1000 IDs can be specified.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ids'].includes(key))))
  .annotate({ identifier: 'IssueCommentListRequestBean' })

export type IssueCommentListRequestBean = Schema.Schema.Type<
  typeof IssueCommentListRequestBeanSchema
>

export const IssueTypeIssueCreateMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    avatarId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: "The ID of the issue type's avatar.", readOnly: true }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the issue type.', readOnly: true }),
    ),
    entityId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique ID for next-gen projects.',
        readOnly: true,
      }),
    ),
    expand: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Expand options that include additional issue type metadata details in the response.',
        readOnly: true,
      }),
    ),
    fields: Schema.optionalKey(
      Schema.Record(Schema.String, FieldMetadataSchema).annotate({
        description: 'List of the fields available when creating an issue for the issue type.',
        readOnly: true,
      }),
    ),
    hierarchyLevel: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Hierarchy level of the issue type.',
        readOnly: true,
      }),
    ),
    iconUrl: Schema.optionalKey(
      Schema.String.annotate({
        description: "The URL of the issue type's avatar.",
        readOnly: true,
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ID of the issue type.', readOnly: true }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the issue type.', readOnly: true }),
    ),
    scope: Schema.optionalKey(
      ScopeSchema.annotate({
        description: 'Details of the next-gen projects the issue type is available in.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL of these issue type details.',
        readOnly: true,
      }),
    ),
    subtask: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether this issue type is used to create subtasks.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'avatarId',
          'description',
          'entityId',
          'expand',
          'fields',
          'hierarchyLevel',
          'iconUrl',
          'id',
          'name',
          'scope',
          'self',
          'subtask',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details of the issue creation metadata for an issue type.' })
  .annotate({ identifier: 'IssueTypeIssueCreateMetadata' })

export type IssueTypeIssueCreateMetadata = Schema.Schema.Type<
  typeof IssueTypeIssueCreateMetadataSchema
>

export const ProjectIssueCreateMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    avatarUrls: Schema.optionalKey(
      AvatarUrlsBeanSchema.annotate({
        description: "List of the project's avatars, returning the avatar size and associated URL.",
        readOnly: true,
      }),
    ),
    expand: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Expand options that include additional project issue create metadata details in the response.',
        readOnly: true,
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ID of the project.', readOnly: true }),
    ),
    issuetypes: Schema.optionalKey(
      Schema.Array(IssueTypeIssueCreateMetadataSchema).annotate({
        description: 'List of the issue types supported by the project.',
        readOnly: true,
      }),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The key of the project.', readOnly: true }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the project.', readOnly: true }),
    ),
    self: Schema.optionalKey(
      Schema.String.annotate({ description: 'The URL of the project.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['avatarUrls', 'expand', 'id', 'issuetypes', 'key', 'name', 'self'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details of the issue creation metadata for a project.' })
  .annotate({ identifier: 'ProjectIssueCreateMetadata' })

export type ProjectIssueCreateMetadata = Schema.Schema.Type<typeof ProjectIssueCreateMetadataSchema>

export const IssueCreateMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Expand options that include additional project details in the response.',
        readOnly: true,
      }),
    ),
    projects: Schema.optionalKey(
      Schema.Array(ProjectIssueCreateMetadataSchema).annotate({
        description: 'List of projects and their issue creation metadata.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['expand', 'projects'].includes(key)),
    ),
  )
  .annotate({ description: 'The wrapper for the issue creation metadata for a list of projects.' })
  .annotate({ identifier: 'IssueCreateMetadata' })

export type IssueCreateMetadata = Schema.Schema.Type<typeof IssueCreateMetadataSchema>

export const JsonNodeSchema = Schema.StructWithRest(
  Schema.Struct({
    array: Schema.optionalKey(Schema.Boolean),
    bigDecimal: Schema.optionalKey(Schema.Boolean),
    bigInteger: Schema.optionalKey(Schema.Boolean),
    bigIntegerValue: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    binary: Schema.optionalKey(Schema.Boolean),
    binaryValue: Schema.optionalKey(Schema.Array(Schema.String)),
    boolean: Schema.optionalKey(Schema.Boolean),
    booleanValue: Schema.optionalKey(Schema.Boolean),
    containerNode: Schema.optionalKey(Schema.Boolean),
    decimalValue: Schema.optionalKey(Schema.Number),
    double: Schema.optionalKey(Schema.Boolean),
    doubleValue: Schema.optionalKey(Schema.Number),
    elements: Schema.optionalKey(Schema.Struct({})),
    fieldNames: Schema.optionalKey(Schema.Struct({})),
    fields: Schema.optionalKey(Schema.Struct({})),
    floatingPointNumber: Schema.optionalKey(Schema.Boolean),
    int: Schema.optionalKey(Schema.Boolean),
    intValue: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    integralNumber: Schema.optionalKey(Schema.Boolean),
    long: Schema.optionalKey(Schema.Boolean),
    longValue: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    missingNode: Schema.optionalKey(Schema.Boolean),
    null: Schema.optionalKey(Schema.Boolean),
    number: Schema.optionalKey(Schema.Boolean),
    numberType: Schema.optionalKey(
      Schema.Literals(['INT', 'LONG', 'BIG_INTEGER', 'FLOAT', 'DOUBLE', 'BIG_DECIMAL']),
    ),
    numberValue: Schema.optionalKey(Schema.Number),
    object: Schema.optionalKey(Schema.Boolean),
    pojo: Schema.optionalKey(Schema.Boolean),
    textValue: Schema.optionalKey(Schema.String),
    textual: Schema.optionalKey(Schema.Boolean),
    valueAsBoolean: Schema.optionalKey(Schema.Boolean),
    valueAsDouble: Schema.optionalKey(Schema.Number),
    valueAsInt: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    valueAsLong: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    valueAsText: Schema.optionalKey(Schema.String),
    valueNode: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 1),
    Schema.makeFilter((input) => Object.keys(input).length <= 10),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'array',
          'bigDecimal',
          'bigInteger',
          'bigIntegerValue',
          'binary',
          'binaryValue',
          'boolean',
          'booleanValue',
          'containerNode',
          'decimalValue',
          'double',
          'doubleValue',
          'elements',
          'fieldNames',
          'fields',
          'floatingPointNumber',
          'int',
          'intValue',
          'integralNumber',
          'long',
          'longValue',
          'missingNode',
          'null',
          'number',
          'numberType',
          'numberValue',
          'object',
          'pojo',
          'textValue',
          'textual',
          'valueAsBoolean',
          'valueAsDouble',
          'valueAsInt',
          'valueAsLong',
          'valueAsText',
          'valueNode',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'JsonNode' })

export type JsonNode = Schema.Schema.Type<typeof JsonNodeSchema>

export const IssueEntityPropertiesSchema = Schema.StructWithRest(
  Schema.Struct({
    entitiesIds: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      )
        .check(Schema.isMinLength(1), Schema.isMaxLength(10000), Schema.isUnique())
        .annotate({ description: 'A list of entity property IDs.' }),
    ),
    properties: Schema.optionalKey(
      Schema.Record(Schema.String, JsonNodeSchema).annotate({
        description: 'A list of entity property keys and values.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['entitiesIds', 'properties'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Lists of issues and entity properties. See [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/) for more information.',
  })
  .annotate({ identifier: 'IssueEntityProperties' })

export type IssueEntityProperties = Schema.Schema.Type<typeof IssueEntityPropertiesSchema>

export const IssueEntityPropertiesForMultiUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    issueID: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the issue.' }),
    ),
    properties: Schema.optionalKey(
      Schema.Record(Schema.String, JsonNodeSchema).annotate({
        description:
          'Entity properties to set on the issue. The maximum length of an issue property value is 32768 characters.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 1),
    Schema.makeFilter((input) => Object.keys(input).length <= 100),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['issueID', 'properties'].includes(key)),
    ),
  )
  .annotate({
    description:
      'An issue ID with entity property values. See [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/) for more information.',
  })
  .annotate({ identifier: 'IssueEntityPropertiesForMultiUpdate' })

export type IssueEntityPropertiesForMultiUpdate = Schema.Schema.Type<
  typeof IssueEntityPropertiesForMultiUpdateSchema
>

export const IssueEventSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the event.', readOnly: true }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the event.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  )
  .annotate({ description: 'Details about an issue event.' })
  .annotate({ identifier: 'IssueEvent' })

export type IssueEvent = Schema.Schema.Type<typeof IssueEventSchema>

export const ProjectScopeBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Array(Schema.Literals(['notSelectable', 'defaultValue']))
        .check(Schema.isUnique())
        .annotate({
          description:
            "Defines the behavior of the option in the project.If notSelectable is set, the option cannot be set as the field's value. This is useful for archiving an option that has previously been selected but shouldn't be used anymore.If defaultValue is set, the option is selected by default.",
        }),
    ),
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: "The ID of the project that the option's behavior applies to." }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['attributes', 'id'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ProjectScopeBean' })

export type ProjectScopeBean = Schema.Schema.Type<typeof ProjectScopeBeanSchema>

export const IssueFieldOptionScopeBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    global: Schema.optionalKey(
      GlobalScopeBeanSchema.annotate({
        description:
          'Defines the behavior of the option within the global context. If this property is set, even if set to an empty object, then the option is available in all projects.',
      }),
    ),
    projects: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      )
        .check(Schema.isUnique())
        .annotate({ description: 'DEPRECATED' }),
    ),
    projects2: Schema.optionalKey(
      Schema.Array(ProjectScopeBeanSchema)
        .check(Schema.isUnique())
        .annotate({
          description:
            'Defines the projects in which the option is available and the behavior of the option within each project. Specify one object per project. The behavior of the option in a project context overrides the behavior in the global context.',
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['global', 'projects', 'projects2'].includes(key)),
    ),
  )
  .annotate({ identifier: 'IssueFieldOptionScopeBean' })

export type IssueFieldOptionScopeBean = Schema.Schema.Type<typeof IssueFieldOptionScopeBeanSchema>

export const IssueFieldOptionConfigurationSchema = Schema.StructWithRest(
  Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Array(Schema.Literals(['notSelectable', 'defaultValue']))
        .check(Schema.isUnique())
        .annotate({ description: 'DEPRECATED' }),
    ),
    scope: Schema.optionalKey(
      IssueFieldOptionScopeBeanSchema.annotate({
        description:
          'Defines the projects that the option is available in. If the scope is not defined, then the option is available in all projects.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['attributes', 'scope'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of the projects the option is available in.' })
  .annotate({ identifier: 'IssueFieldOptionConfiguration' })

export type IssueFieldOptionConfiguration = Schema.Schema.Type<
  typeof IssueFieldOptionConfigurationSchema
>

export const IssueFieldOptionSchema = Schema.StructWithRest(
  Schema.Struct({
    config: Schema.optionalKey(IssueFieldOptionConfigurationSchema),
    id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          "The unique identifier for the option. This is only unique within the select field's set of options.",
      }),
    properties: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Unknown).annotate({
        description:
          'The properties of the object, as arbitrary key-value pairs. These properties can be searched using JQL, if the extractions (see [Issue Field Option Property Index](https://developer.atlassian.com/cloud/jira/platform/modules/issue-field-option-property-index/)) are defined in the descriptor for the issue field module.',
      }),
    ),
    value: Schema.String.annotate({
      description: "The option's name, which is displayed in Jira.",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['config', 'id', 'properties', 'value'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of the options for a select list issue field.' })
  .annotate({ identifier: 'IssueFieldOption' })

export type IssueFieldOption = Schema.Schema.Type<typeof IssueFieldOptionSchema>

export const IssueFieldOptionCreateBeanSchema = Schema.Struct({
  config: Schema.optionalKey(IssueFieldOptionConfigurationSchema),
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        'The properties of the option as arbitrary key-value pairs. These properties can be searched using JQL, if the extractions (see https://developer.atlassian.com/cloud/jira/platform/modules/issue-field-option-property-index/) are defined in the descriptor for the issue field module.',
    }),
  ),
  value: Schema.String.annotate({ description: "The option's name, which is displayed in Jira." }),
}).annotate({ identifier: 'IssueFieldOptionCreateBean' })

export type IssueFieldOptionCreateBean = Schema.Schema.Type<typeof IssueFieldOptionCreateBeanSchema>

export const IssueFilterForBulkPropertyDeleteSchema = Schema.StructWithRest(
  Schema.Struct({
    currentValue: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'The value of properties to perform the bulk operation on.',
      }),
    ),
    entityIds: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      )
        .check(Schema.isUnique())
        .annotate({ description: 'List of issues to perform the bulk delete operation on.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['currentValue', 'entityIds'].includes(key)),
    ),
  )
  .annotate({ description: 'Bulk operation filter details.' })
  .annotate({ identifier: 'IssueFilterForBulkPropertyDelete' })

export type IssueFilterForBulkPropertyDelete = Schema.Schema.Type<
  typeof IssueFilterForBulkPropertyDeleteSchema
>

export const LinkedIssueSchema = Schema.StructWithRest(
  Schema.Struct({
    fields: Schema.optionalKey(
      FieldsSchema.annotate({
        description: 'The fields associated with the issue.',
        readOnly: true,
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: "The ID of an issue. Required if `key` isn't provided.",
      }),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({
        description: "The key of an issue. Required if `id` isn't provided.",
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the issue.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['fields', 'id', 'key', 'self'].includes(key)),
    ),
  )
  .annotate({ description: 'The ID or key of a linked issue.' })
  .annotate({ identifier: 'LinkedIssue' })

export type LinkedIssue = Schema.Schema.Type<typeof LinkedIssueSchema>

export const IssueLinkTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the issue link type and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is the type of issue link. Required on create when `name` isn't provided. Otherwise, read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is read only.",
      }),
    ),
    inward: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The description of the issue link type inward link and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the issue link type and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is the type of issue link. Required on create when `id` isn't provided. Otherwise, read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.",
      }),
    ),
    outward: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The description of the issue link type outward link and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.',
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the issue link type. Read only.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'inward', 'name', 'outward', 'self'].includes(key)),
    ),
  )
  .annotate({
    description:
      'This object is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it defines and reports on the type of link between the issues. Find a list of issue link types with [Get issue link types](#api-rest-api-3-issueLinkType-get).\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it defines and reports on issue link types.',
  })
  .annotate({ identifier: 'IssueLinkType' })

export type IssueLinkType = Schema.Schema.Type<typeof IssueLinkTypeSchema>

export const IssueLinkSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ID of the issue link.', readOnly: true }),
    ),
    inwardIssue: LinkedIssueSchema.annotate({
      description:
        'Provides details about the linked issue. If presenting this link in a user interface, use the `inward` field of the issue link type to label the link.',
    }),
    outwardIssue: LinkedIssueSchema.annotate({
      description:
        'Provides details about the linked issue. If presenting this link in a user interface, use the `outward` field of the issue link type to label the link.',
    }),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the issue link.',
        readOnly: true,
      }),
    ),
    type: IssueLinkTypeSchema.annotate({ description: 'The type of link between the issues.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'inwardIssue', 'outwardIssue', 'self', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details of a link between issues.' })
  .annotate({ identifier: 'IssueLink' })

export type IssueLink = Schema.Schema.Type<typeof IssueLinkSchema>

export const IssueLinkTypesSchema = Schema.StructWithRest(
  Schema.Struct({
    issueLinkTypes: Schema.optionalKey(
      Schema.Array(IssueLinkTypeSchema).annotate({
        description: 'The issue link type bean.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['issueLinkTypes'].includes(key)),
    ),
  )
  .annotate({ description: 'A list of issue link type beans.' })
  .annotate({ identifier: 'IssueLinkTypes' })

export type IssueLinkTypes = Schema.Schema.Type<typeof IssueLinkTypesSchema>

export const IssueListSchema = Schema.StructWithRest(
  Schema.Struct({
    issueIds: Schema.Array(Schema.String).annotate({ description: 'The list of issue IDs.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['issueIds'].includes(key))),
  )
  .annotate({ description: 'A list of issue IDs.' })
  .annotate({ identifier: 'IssueList' })

export type IssueList = Schema.Schema.Type<typeof IssueListSchema>

export const IssueMatchesForJQLSchema = Schema.StructWithRest(
  Schema.Struct({
    errors: Schema.Array(Schema.String.annotate({ description: 'A list of errors.' }))
      .check(Schema.isUnique())
      .annotate({ description: 'A list of errors.' }),
    matchedIssues: Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'A list of issue IDs.' }),
    )
      .check(Schema.isUnique())
      .annotate({ description: 'A list of issue IDs.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['errors', 'matchedIssues'].includes(key)),
    ),
  )
  .annotate({
    description:
      'A list of the issues matched to a JQL query or details of errors encountered during matching.',
  })
  .annotate({ identifier: 'IssueMatchesForJQL' })

export type IssueMatchesForJQL = Schema.Schema.Type<typeof IssueMatchesForJQLSchema>

export const IssueMatchesSchema = Schema.StructWithRest(
  Schema.Struct({ matches: Schema.Array(IssueMatchesForJQLSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['matches'].includes(key))))
  .annotate({
    description:
      'A list of matched issues or errors for each JQL query, in the order the JQL queries were passed.',
  })
  .annotate({ identifier: 'IssueMatches' })

export type IssueMatches = Schema.Schema.Type<typeof IssueMatchesSchema>

export const SuggestedIssueSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the issue.', readOnly: true }),
    ),
    img: Schema.optionalKey(
      Schema.String.annotate({
        description: "The URL of the issue type's avatar.",
        readOnly: true,
      }),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The key of the issue.', readOnly: true }),
    ),
    keyHtml: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The key of the issue in HTML format.',
        readOnly: true,
      }),
    ),
    summary: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The phrase containing the query string in HTML format, with the string highlighted with HTML bold tags.',
        readOnly: true,
      }),
    ),
    summaryText: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The phrase containing the query string, as plain text.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'img', 'key', 'keyHtml', 'summary', 'summaryText'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An issue suggested for use in the issue picker auto-completion.' })
  .annotate({ identifier: 'SuggestedIssue' })

export type SuggestedIssue = Schema.Schema.Type<typeof SuggestedIssueSchema>

export const IssuePickerSuggestionsIssueTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ID of the type of issues suggested for use in auto-completion.',
        readOnly: true,
      }),
    ),
    issues: Schema.optionalKey(
      Schema.Array(SuggestedIssueSchema).annotate({
        description: 'A list of issues suggested for use in auto-completion.',
        readOnly: true,
      }),
    ),
    label: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The label of the type of issues suggested for use in auto-completion.',
        readOnly: true,
      }),
    ),
    msg: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'If no issue suggestions are found, returns a message indicating no suggestions were found,',
        readOnly: true,
      }),
    ),
    sub: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'If issue suggestions are found, returns a message indicating the number of issues suggestions found and returned.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'issues', 'label', 'msg', 'sub'].includes(key)),
    ),
  )
  .annotate({ description: 'A type of issue suggested for use in auto-completion.' })
  .annotate({ identifier: 'IssuePickerSuggestionsIssueType' })

export type IssuePickerSuggestionsIssueType = Schema.Schema.Type<
  typeof IssuePickerSuggestionsIssueTypeSchema
>

export const IssuePickerSuggestionsSchema = Schema.StructWithRest(
  Schema.Struct({
    sections: Schema.optionalKey(
      Schema.Array(IssuePickerSuggestionsIssueTypeSchema).annotate({
        description: 'A list of issues for an issue type suggested for use in auto-completion.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['sections'].includes(key))),
  )
  .annotate({ description: 'A list of issues suggested for use in auto-completion.' })
  .annotate({ identifier: 'IssuePickerSuggestions' })

export type IssuePickerSuggestions = Schema.Schema.Type<typeof IssuePickerSuggestionsSchema>

export const PermissionHolderSchema = Schema.StructWithRest(
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Expand options that include additional permission holder details in the response.',
        readOnly: true,
      }),
    ),
    parameter: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "As a group's name can change, use of `value` is recommended. The identifier associated withthe `type` value that defines the holder of the permission.",
      }),
    ),
    type: Schema.String.annotate({ description: 'The type of permission holder.' }),
    value: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The identifier associated with the `type` value that defines the holder of the permission.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['expand', 'parameter', 'type', 'value'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Details of a user, group, field, or project role that holds a permission. See [Holder object](../api-group-permission-schemes/#holder-object) in *Get all permission schemes* for more information.',
  })
  .annotate({ identifier: 'PermissionHolder' })

export type PermissionHolder = Schema.Schema.Type<typeof PermissionHolderSchema>

export const IssueSecurityLevelMemberSchema = Schema.StructWithRest(
  Schema.Struct({
    holder: PermissionHolderSchema.annotate({
      description:
        'The user or group being granted the permission. It consists of a `type` and a type-dependent `parameter`. See [Holder object](../api-group-permission-schemes/#holder-object) in *Get all permission schemes* for more information.',
    }),
    id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The ID of the issue security level member.' }),
    issueSecurityLevelId: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The ID of the issue security level.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['holder', 'id', 'issueSecurityLevelId'].includes(key)),
    ),
  )
  .annotate({ description: 'Issue security level member.' })
  .annotate({ identifier: 'IssueSecurityLevelMember' })

export type IssueSecurityLevelMember = Schema.Schema.Type<typeof IssueSecurityLevelMemberSchema>

export const IssueTypeCreateBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the issue type.' }),
    ),
    hierarchyLevel: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The hierarchy level of the issue type. Use:\n\n *  `-1` for Subtask.\n *  `0` for Base.\n\nDefaults to `0`.',
      }),
    ),
    name: Schema.String.annotate({
      description: 'The unique name for the issue type. The maximum length is 60 characters.',
    }),
    type: Schema.optionalKey(
      Schema.Literals(['subtask', 'standard']).annotate({
        description:
          'Deprecated. Use `hierarchyLevel` instead. See the [deprecation notice](https://community.developer.atlassian.com/t/deprecation-of-the-epic-link-parent-link-and-other-related-fields-in-rest-apis-and-webhooks/54048) for details.\n\nWhether the issue type is `subtype` or `standard`. Defaults to `standard`.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['description', 'hierarchyLevel', 'name', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'IssueTypeCreateBean' })

export type IssueTypeCreateBean = Schema.Schema.Type<typeof IssueTypeCreateBeanSchema>

export const IssueTypeIdsSchema = Schema.StructWithRest(
  Schema.Struct({
    issueTypeIds: Schema.Array(Schema.String.annotate({ writeOnly: true })).annotate({
      description: 'The list of issue type IDs.',
      writeOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['issueTypeIds'].includes(key))),
  )
  .annotate({ description: 'The list of issue type IDs.' })
  .annotate({ identifier: 'IssueTypeIds' })

export type IssueTypeIds = Schema.Schema.Type<typeof IssueTypeIdsSchema>

export const IssueTypeIdsToRemoveSchema = Schema.StructWithRest(
  Schema.Struct({
    issueTypeIds: Schema.Array(Schema.String).annotate({
      description:
        'The list of issue type IDs. Must contain unique values not longer than 255 characters and not be empty. Maximum of 100 IDs.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['issueTypeIds'].includes(key))),
  )
  .annotate({
    description: 'The list of issue type IDs to be removed from the field configuration scheme.',
  })
  .annotate({ identifier: 'IssueTypeIdsToRemove' })

export type IssueTypeIdsToRemove = Schema.Schema.Type<typeof IssueTypeIdsToRemoveSchema>

export const IssueTypeInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    avatarId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The avatar of the issue type.', readOnly: true }),
    ),
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the issue type.', readOnly: true }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the issue type.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['avatarId', 'id', 'name'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of an issue type.' })
  .annotate({ identifier: 'IssueTypeInfo' })

export type IssueTypeInfo = Schema.Schema.Type<typeof IssueTypeInfoSchema>

export const IssueTypeSchemeSchema = Schema.StructWithRest(
  Schema.Struct({
    defaultIssueTypeId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ID of the default issue type of the issue type scheme.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the issue type scheme.' }),
    ),
    id: Schema.String.annotate({ description: 'The ID of the issue type scheme.' }),
    isDefault: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the issue type scheme is the default.' }),
    ),
    name: Schema.String.annotate({ description: 'The name of the issue type scheme.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['defaultIssueTypeId', 'description', 'id', 'isDefault', 'name'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details of an issue type scheme.' })
  .annotate({ identifier: 'IssueTypeScheme' })

export type IssueTypeScheme = Schema.Schema.Type<typeof IssueTypeSchemeSchema>

export const IssueTypeSchemeDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    defaultIssueTypeId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The ID of the default issue type of the issue type scheme. This ID must be included in `issueTypeIds`.',
        writeOnly: true,
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The description of the issue type scheme. The maximum length is 4000 characters.',
        writeOnly: true,
      }),
    ),
    issueTypeIds: Schema.Array(Schema.String.annotate({ writeOnly: true })).annotate({
      description:
        'The list of issue types IDs of the issue type scheme. At least one standard issue type ID is required.',
      writeOnly: true,
    }),
    name: Schema.String.annotate({
      description:
        'The name of the issue type scheme. The name must be unique. The maximum length is 255 characters.',
      writeOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['defaultIssueTypeId', 'description', 'issueTypeIds', 'name'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details of an issue type scheme and its associated issue types.' })
  .annotate({ identifier: 'IssueTypeSchemeDetails' })

export type IssueTypeSchemeDetails = Schema.Schema.Type<typeof IssueTypeSchemeDetailsSchema>

export const IssueTypeSchemeIDSchema = Schema.StructWithRest(
  Schema.Struct({
    issueTypeSchemeId: Schema.String.annotate({
      description: 'The ID of the issue type scheme.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['issueTypeSchemeId'].includes(key)),
    ),
  )
  .annotate({ description: 'The ID of an issue type scheme.' })
  .annotate({ identifier: 'IssueTypeSchemeID' })

export type IssueTypeSchemeID = Schema.Schema.Type<typeof IssueTypeSchemeIDSchema>

export const IssueTypeSchemeMappingSchema = Schema.StructWithRest(
  Schema.Struct({
    issueTypeId: Schema.String.annotate({ description: 'The ID of the issue type.' }),
    issueTypeSchemeId: Schema.String.annotate({ description: 'The ID of the issue type scheme.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['issueTypeId', 'issueTypeSchemeId'].includes(key)),
    ),
  )
  .annotate({ description: 'Issue type scheme item.' })
  .annotate({ identifier: 'IssueTypeSchemeMapping' })

export type IssueTypeSchemeMapping = Schema.Schema.Type<typeof IssueTypeSchemeMappingSchema>

export const IssueTypeSchemeProjectAssociationSchema = Schema.StructWithRest(
  Schema.Struct({
    issueTypeSchemeId: Schema.String.annotate({
      description: 'The ID of the issue type scheme.',
      writeOnly: true,
    }),
    projectId: Schema.String.annotate({ description: 'The ID of the project.', writeOnly: true }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['issueTypeSchemeId', 'projectId'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of the association between an issue type scheme and project.' })
  .annotate({ identifier: 'IssueTypeSchemeProjectAssociation' })

export type IssueTypeSchemeProjectAssociation = Schema.Schema.Type<
  typeof IssueTypeSchemeProjectAssociationSchema
>

export const IssueTypeSchemeProjectsSchema = Schema.StructWithRest(
  Schema.Struct({
    issueTypeScheme: IssueTypeSchemeSchema.annotate({
      description: 'Details of an issue type scheme.',
    }),
    projectIds: Schema.Array(Schema.String).annotate({
      description: 'The IDs of the projects using the issue type scheme.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['issueTypeScheme', 'projectIds'].includes(key)),
    ),
  )
  .annotate({ description: 'Issue type scheme with a list of the projects that use it.' })
  .annotate({ identifier: 'IssueTypeSchemeProjects' })

export type IssueTypeSchemeProjects = Schema.Schema.Type<typeof IssueTypeSchemeProjectsSchema>

export const IssueTypeSchemeUpdateDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    defaultIssueTypeId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ID of the default issue type of the issue type scheme.',
        writeOnly: true,
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The description of the issue type scheme. The maximum length is 4000 characters.',
        writeOnly: true,
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the issue type scheme. The name must be unique. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['defaultIssueTypeId', 'description', 'name'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Details of the name, description, and default issue type for an issue type scheme.',
  })
  .annotate({ identifier: 'IssueTypeSchemeUpdateDetails' })

export type IssueTypeSchemeUpdateDetails = Schema.Schema.Type<
  typeof IssueTypeSchemeUpdateDetailsSchema
>

export const IssueTypeScreenSchemeSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the issue type screen scheme.' }),
    ),
    id: Schema.String.annotate({ description: 'The ID of the issue type screen scheme.' }),
    name: Schema.String.annotate({ description: 'The name of the issue type screen scheme.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'id', 'name'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of an issue type screen scheme.' })
  .annotate({ identifier: 'IssueTypeScreenScheme' })

export type IssueTypeScreenScheme = Schema.Schema.Type<typeof IssueTypeScreenSchemeSchema>

export const IssueTypeScreenSchemeMappingSchema = Schema.StructWithRest(
  Schema.Struct({
    issueTypeId: Schema.String.annotate({
      description:
        'The ID of the issue type or *default*. Only issue types used in classic projects are accepted. An entry for *default* must be provided and defines the mapping for all issue types without a screen scheme.',
      writeOnly: true,
    }),
    screenSchemeId: Schema.String.annotate({
      description:
        'The ID of the screen scheme. Only screen schemes used in classic projects are accepted.',
      writeOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['issueTypeId', 'screenSchemeId'].includes(key)),
    ),
  )
  .annotate({
    description: 'The IDs of the screen schemes for the issue type IDs.',
    writeOnly: true,
  })
  .annotate({ identifier: 'IssueTypeScreenSchemeMapping' })

export type IssueTypeScreenSchemeMapping = Schema.Schema.Type<
  typeof IssueTypeScreenSchemeMappingSchema
>

export const IssueTypeScreenSchemeDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The description of the issue type screen scheme. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    issueTypeMappings: Schema.Array(IssueTypeScreenSchemeMappingSchema).annotate({
      description:
        'The IDs of the screen schemes for the issue type IDs and *default*. A *default* entry is required to create an issue type screen scheme, it defines the mapping for all issue types without a screen scheme.',
      writeOnly: true,
    }),
    name: Schema.String.annotate({
      description:
        'The name of the issue type screen scheme. The name must be unique. The maximum length is 255 characters.',
      writeOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'issueTypeMappings', 'name'].includes(key)),
    ),
  )
  .annotate({ description: 'The details of an issue type screen scheme.' })
  .annotate({ identifier: 'IssueTypeScreenSchemeDetails' })

export type IssueTypeScreenSchemeDetails = Schema.Schema.Type<
  typeof IssueTypeScreenSchemeDetailsSchema
>

export const IssueTypeScreenSchemeIdSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'The ID of the issue type screen scheme.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))
  .annotate({ description: 'The ID of an issue type screen scheme.' })
  .annotate({ identifier: 'IssueTypeScreenSchemeId' })

export type IssueTypeScreenSchemeId = Schema.Schema.Type<typeof IssueTypeScreenSchemeIdSchema>

export const IssueTypeScreenSchemeItemSchema = Schema.StructWithRest(
  Schema.Struct({
    issueTypeId: Schema.String.annotate({
      description:
        "The ID of the issue type or *default*. Only issue types used in classic projects are accepted. When creating an issue screen scheme, an entry for *default* must be provided and defines the mapping for all issue types without a screen scheme. Otherwise, a *default* entry can't be provided.",
    }),
    issueTypeScreenSchemeId: Schema.String.annotate({
      description: 'The ID of the issue type screen scheme.',
    }),
    screenSchemeId: Schema.String.annotate({ description: 'The ID of the screen scheme.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['issueTypeId', 'issueTypeScreenSchemeId', 'screenSchemeId'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The screen scheme for an issue type.' })
  .annotate({ identifier: 'IssueTypeScreenSchemeItem' })

export type IssueTypeScreenSchemeItem = Schema.Schema.Type<typeof IssueTypeScreenSchemeItemSchema>

export const IssueTypeScreenSchemeMappingDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    issueTypeMappings: Schema.Array(IssueTypeScreenSchemeMappingSchema).annotate({
      description:
        'The list of issue type to screen scheme mappings. A *default* entry cannot be specified because a default entry is added when an issue type screen scheme is created.',
      writeOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['issueTypeMappings'].includes(key)),
    ),
  )
  .annotate({ description: 'A list of issue type screen scheme mappings.' })
  .annotate({ identifier: 'IssueTypeScreenSchemeMappingDetails' })

export type IssueTypeScreenSchemeMappingDetails = Schema.Schema.Type<
  typeof IssueTypeScreenSchemeMappingDetailsSchema
>

export const IssueTypeScreenSchemeProjectAssociationSchema = Schema.StructWithRest(
  Schema.Struct({
    issueTypeScreenSchemeId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ID of the issue type screen scheme.',
        writeOnly: true,
      }),
    ),
    projectId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ID of the project.', writeOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['issueTypeScreenSchemeId', 'projectId'].includes(key)),
    ),
  )
  .annotate({ description: 'Associated issue type screen scheme and project.' })
  .annotate({ identifier: 'IssueTypeScreenSchemeProjectAssociation' })

export type IssueTypeScreenSchemeProjectAssociation = Schema.Schema.Type<
  typeof IssueTypeScreenSchemeProjectAssociationSchema
>

export const IssueTypeScreenSchemeUpdateDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The description of the issue type screen scheme. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the issue type screen scheme. The name must be unique. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'name'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of an issue type screen scheme.' })
  .annotate({ identifier: 'IssueTypeScreenSchemeUpdateDetails' })

export type IssueTypeScreenSchemeUpdateDetails = Schema.Schema.Type<
  typeof IssueTypeScreenSchemeUpdateDetailsSchema
>

export const IssueTypeScreenSchemesProjectsSchema = Schema.StructWithRest(
  Schema.Struct({
    issueTypeScreenScheme: IssueTypeScreenSchemeSchema.annotate({
      description: 'Details of an issue type screen scheme.',
    }),
    projectIds: Schema.Array(Schema.String).annotate({
      description: 'The IDs of the projects using the issue type screen scheme.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['issueTypeScreenScheme', 'projectIds'].includes(key)),
    ),
  )
  .annotate({ description: 'Issue type screen scheme with a list of the projects that use it.' })
  .annotate({ identifier: 'IssueTypeScreenSchemesProjects' })

export type IssueTypeScreenSchemesProjects = Schema.Schema.Type<
  typeof IssueTypeScreenSchemesProjectsSchema
>

export const IssueTypeToContextMappingSchema = Schema.StructWithRest(
  Schema.Struct({
    contextId: Schema.String.annotate({ description: 'The ID of the context.' }),
    isAnyIssueType: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the context is mapped to any issue type.' }),
    ),
    issueTypeId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ID of the issue type.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['contextId', 'isAnyIssueType', 'issueTypeId'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Mapping of an issue type to a context.' })
  .annotate({ identifier: 'IssueTypeToContextMapping' })

export type IssueTypeToContextMapping = Schema.Schema.Type<typeof IssueTypeToContextMappingSchema>

export const IssueTypeUpdateBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    avatarId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of an issue type avatar.' }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the issue type.' }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique name for the issue type. The maximum length is 60 characters.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['avatarId', 'description', 'name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'IssueTypeUpdateBean' })

export type IssueTypeUpdateBean = Schema.Schema.Type<typeof IssueTypeUpdateBeanSchema>

export const IssueTypeWithStatusSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The ID of the issue type.', readOnly: true }),
    name: Schema.String.annotate({ description: 'The name of the issue type.', readOnly: true }),
    self: Schema.String.annotate({
      description: "The URL of the issue type's status details.",
      readOnly: true,
    }),
    statuses: Schema.Array(StatusDetailsSchema).annotate({
      description: 'List of status details for the issue type.',
      readOnly: true,
    }),
    subtask: Schema.Boolean.annotate({
      description: 'Whether this issue type represents subtasks.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'self', 'statuses', 'subtask'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Status details for an issue type.' })
  .annotate({ identifier: 'IssueTypeWithStatus' })

export type IssueTypeWithStatus = Schema.Schema.Type<typeof IssueTypeWithStatusSchema>

export const IssueTypeWorkflowMappingSchema = Schema.StructWithRest(
  Schema.Struct({
    issueType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The ID of the issue type. Not required if updating the issue type-workflow mapping.',
      }),
    ),
    updateDraftIfNeeded: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Set to true to create or update the draft of a workflow scheme and update the mapping in the draft, when the workflow scheme cannot be edited. Defaults to `false`. Only applicable when updating the workflow-issue types mapping.',
      }),
    ),
    workflow: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the workflow.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['issueType', 'updateDraftIfNeeded', 'workflow'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about the mapping between an issue type and a workflow.' })
  .annotate({ identifier: 'IssueTypeWorkflowMapping' })

export type IssueTypeWorkflowMapping = Schema.Schema.Type<typeof IssueTypeWorkflowMappingSchema>

export const IssueTypesWorkflowMappingSchema = Schema.StructWithRest(
  Schema.Struct({
    defaultMapping: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the workflow is the default workflow for the workflow scheme.',
      }),
    ),
    issueTypes: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'The list of issue type IDs.' }),
    ),
    updateDraftIfNeeded: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new workflow-issue types mapping. Defaults to `false`.',
      }),
    ),
    workflow: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the workflow. Optional if updating the workflow-issue types mapping.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['defaultMapping', 'issueTypes', 'updateDraftIfNeeded', 'workflow'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about the mapping between issue types and a workflow.' })
  .annotate({ identifier: 'IssueTypesWorkflowMapping' })

export type IssueTypesWorkflowMapping = Schema.Schema.Type<typeof IssueTypesWorkflowMappingSchema>

export const IssueUpdateDetailsSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        'List of issue screen fields to update, specifying the sub-field to update and its value for each field. This field provides a straightforward option when setting a sub-field. When multiple sub-fields or other operations are required, use `update`. Fields included in here cannot be included in `update`.',
    }),
  ),
  historyMetadata: Schema.optionalKey(
    HistoryMetadataSchema.annotate({ description: 'Additional issue history details.' }),
  ),
  properties: Schema.optionalKey(
    Schema.Array(EntityPropertySchema).annotate({
      description: 'Details of issue properties to be add or update.',
    }),
  ),
  transition: Schema.optionalKey(
    IssueTransitionSchema.annotate({
      description:
        'Details of a transition. Required when performing a transition, optional when creating or editing an issue.',
    }),
  ),
  update: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(FieldUpdateOperationSchema)).annotate({
      description:
        'A Map containing the field field name and a list of operations to perform on the issue screen field. Note that fields included in here cannot be included in `fields`.',
    }),
  ),
})
  .annotate({ description: 'Details of an issue update request.' })
  .annotate({ identifier: 'IssueUpdateDetails' })

export type IssueUpdateDetails = Schema.Schema.Type<typeof IssueUpdateDetailsSchema>

export const IssuesAndJQLQueriesSchema = Schema.StructWithRest(
  Schema.Struct({
    issueIds: Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'A list of issue IDs.' }),
    )
      .check(Schema.isUnique())
      .annotate({ description: 'A list of issue IDs.' }),
    jqls: Schema.Array(Schema.String.annotate({ description: 'A list of JQL queries.' })).annotate({
      description: 'A list of JQL queries.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['issueIds', 'jqls'].includes(key)),
    ),
  )
  .annotate({ description: 'List of issues and JQL queries.' })
  .annotate({ identifier: 'IssuesAndJQLQueries' })

export type IssuesAndJQLQueries = Schema.Schema.Type<typeof IssuesAndJQLQueriesSchema>

export const IssuesJqlMetaDataBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of issues that were loaded in this evaluation.',
    }),
    maxResults: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The maximum number of issues that could be loaded in this evaluation.',
    }),
    startAt: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The index of the first issue.' }),
    totalCount: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The total number of issues the JQL returned.' }),
    validationWarnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Any warnings related to the JQL query. Present only if the validation mode was set to `warn`.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['count', 'maxResults', 'startAt', 'totalCount', 'validationWarnings'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'The description of the page of issues loaded by the provided JQL query.',
  })
  .annotate({ identifier: 'IssuesJqlMetaDataBean' })

export type IssuesJqlMetaDataBean = Schema.Schema.Type<typeof IssuesJqlMetaDataBeanSchema>

export const IssuesMetaBeanSchema = Schema.StructWithRest(
  Schema.Struct({ jql: Schema.optionalKey(IssuesJqlMetaDataBeanSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['jql'].includes(key))))
  .annotate({ description: 'Meta data describing the `issues` context variable.' })
  .annotate({ identifier: 'IssuesMetaBean' })

export type IssuesMetaBean = Schema.Schema.Type<typeof IssuesMetaBeanSchema>

export const IssuesUpdateBeanSchema = Schema.Struct({
  issueUpdates: Schema.optionalKey(Schema.Array(IssueUpdateDetailsSchema)),
}).annotate({ identifier: 'IssuesUpdateBean' })

export type IssuesUpdateBean = Schema.Schema.Type<typeof IssuesUpdateBeanSchema>

export const JQLPersonalDataMigrationRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    queryStrings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'A list of queries with user identifiers. Maximum of 100 queries.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['queryStrings'].includes(key))),
  )
  .annotate({ description: 'The JQL queries to be converted.' })
  .annotate({ identifier: 'JQLPersonalDataMigrationRequest' })

export type JQLPersonalDataMigrationRequest = Schema.Schema.Type<
  typeof JQLPersonalDataMigrationRequestSchema
>

export const JQLReferenceDataSchema = Schema.StructWithRest(
  Schema.Struct({
    jqlReservedWords: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'List of JQL query reserved words.' }),
    ),
    visibleFieldNames: Schema.optionalKey(
      Schema.Array(FieldReferenceDataSchema).annotate({
        description: 'List of fields usable in JQL queries.',
      }),
    ),
    visibleFunctionNames: Schema.optionalKey(
      Schema.Array(FunctionReferenceDataSchema).annotate({
        description: 'List of functions usable in JQL queries.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['jqlReservedWords', 'visibleFieldNames', 'visibleFunctionNames'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Lists of JQL reference data.' })
  .annotate({ identifier: 'JQLReferenceData' })

export type JQLReferenceData = Schema.Schema.Type<typeof JQLReferenceDataSchema>

export const JexpJqlIssuesSchema = Schema.StructWithRest(
  Schema.Struct({
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The maximum number of issues to return from the JQL query. Inspect `meta.issues.jql.maxResults` in the response to ensure the maximum value has not been exceeded.',
      }),
    ),
    query: Schema.optionalKey(Schema.String.annotate({ description: 'The JQL query.' })),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first issue to return from the JQL query.' }),
    ),
    validation: Schema.Literals(['strict', 'warn', 'none'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('strict')))
      .annotate({
        description: 'Determines how to validate the JQL query and treat the validation results.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['maxResults', 'query', 'startAt', 'validation'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'The JQL specifying the issues available in the evaluated Jira expression under the `issues` context variable. Not all issues returned by the JQL query are loaded, only those described by the `startAt` and `maxResults` properties. To determine whether it is necessary to iterate to ensure all the issues returned by the JQL query are evaluated, inspect `meta.issues.jql.count` in the response.',
  })
  .annotate({ identifier: 'JexpJqlIssues' })

export type JexpJqlIssues = Schema.Schema.Type<typeof JexpJqlIssuesSchema>

export const JexpIssuesSchema = Schema.StructWithRest(
  Schema.Struct({
    jql: Schema.optionalKey(
      JexpJqlIssuesSchema.annotate({
        description:
          'The JQL query that specifies the set of issues available in the Jira expression.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['jql'].includes(key))))
  .annotate({
    description:
      'The JQL specifying the issues available in the evaluated Jira expression under the `issues` context variable.',
  })
  .annotate({ identifier: 'JexpIssues' })

export type JexpIssues = Schema.Schema.Type<typeof JexpIssuesSchema>

export const JiraExpressionComplexitySchema = Schema.StructWithRest(
  Schema.Struct({
    expensiveOperations: Schema.String.annotate({
      description:
        'Information that can be used to determine how many [expensive operations](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#expensive-operations) the evaluation of the expression will perform. This information may be a formula or number. For example:\n\n *  `issues.map(i => i.comments)` performs as many expensive operations as there are issues on the issues list. So this parameter returns `N`, where `N` is the size of issue list.\n *  `new Issue(10010).comments` gets comments for one issue, so its complexity is `2` (`1` to retrieve issue 10010 from the database plus `1` to get its comments).',
    }),
    variables: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.annotate({
          description:
            'Variables used in the formula, mapped to the parts of the expression they refer to.',
        }),
      ).annotate({
        description:
          'Variables used in the formula, mapped to the parts of the expression they refer to.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['expensiveOperations', 'variables'].includes(key)),
    ),
  )
  .annotate({ description: 'Details about the complexity of the analysed Jira expression.' })
  .annotate({ identifier: 'JiraExpressionComplexity' })

export type JiraExpressionComplexity = Schema.Schema.Type<typeof JiraExpressionComplexitySchema>

export const JiraExpressionValidationErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    column: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The text column in which the error occurred.',
      }),
    ),
    expression: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The part of the expression in which the error occurred.',
      }),
    ),
    line: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The text line in which the error occurred.',
      }),
    ),
    message: Schema.String.annotate({
      description: 'Details about the error.',
      jsonSchemaExamples: [
        '!, -, typeof, (, IDENTIFIER, null, true, false, NUMBER, STRING, TEMPLATE_LITERAL, new, [ or { expected, > encountered.',
      ],
    }),
    type: Schema.Literals(['syntax', 'type', 'other']).annotate({ description: 'The error type.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['column', 'expression', 'line', 'message', 'type'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Details about syntax and type errors. The error details apply to the entire expression, unless the object includes:\n\n *  `line` and `column`\n *  `expression`',
  })
  .annotate({ identifier: 'JiraExpressionValidationError' })

export type JiraExpressionValidationError = Schema.Schema.Type<
  typeof JiraExpressionValidationErrorSchema
>

export const JiraExpressionAnalysisSchema = Schema.StructWithRest(
  Schema.Struct({
    complexity: Schema.optionalKey(JiraExpressionComplexitySchema),
    errors: Schema.optionalKey(
      Schema.Array(JiraExpressionValidationErrorSchema).annotate({
        description: 'A list of validation errors. Not included if the expression is valid.',
      }),
    ),
    expression: Schema.String.annotate({ description: 'The analysed expression.' }),
    type: Schema.optionalKey(
      Schema.String.annotate({ description: 'EXPERIMENTAL. The inferred type of the expression.' }),
    ),
    valid: Schema.Boolean.annotate({
      description:
        'Whether the expression is valid and the interpreter will evaluate it. Note that the expression may fail at runtime (for example, if it executes too many expensive operations).',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['complexity', 'errors', 'expression', 'type', 'valid'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about the analysed Jira expression.' })
  .annotate({ identifier: 'JiraExpressionAnalysis' })

export type JiraExpressionAnalysis = Schema.Schema.Type<typeof JiraExpressionAnalysisSchema>

export const JiraExpressionEvalContextBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    board: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The ID of the board that is available under the `board` variable when evaluating the expression.',
        }),
    ),
    custom: Schema.optionalKey(
      Schema.Array(CustomContextVariableSchema).annotate({
        description:
          'Custom context variables and their types. These variable types are available for use in a custom context:\n\n *  `user`: A [user](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#user) specified as an Atlassian account ID.\n *  `issue`: An [issue](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue) specified by ID or key. All the fields of the issue object are available in the Jira expression.\n *  `json`: A JSON object containing custom content.\n *  `list`: A JSON list of `user`, `issue`, or `json` variable types.',
      }),
    ),
    customerRequest: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The ID of the customer request that is available under the `customerRequest` variable when evaluating the expression. This is the same as the ID of the underlying Jira issue, but the customer request context variable will have a different type.',
        }),
    ),
    issue: Schema.optionalKey(
      IdOrKeyBeanSchema.annotate({
        description:
          'The issue that is available under the `issue` variable when evaluating the expression.',
      }),
    ),
    issues: Schema.optionalKey(
      JexpIssuesSchema.annotate({
        description:
          'The collection of issues that is available under the `issues` variable when evaluating the expression.',
      }),
    ),
    project: Schema.optionalKey(
      IdOrKeyBeanSchema.annotate({
        description:
          'The project that is available under the `project` variable when evaluating the expression.',
      }),
    ),
    serviceDesk: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The ID of the service desk that is available under the `serviceDesk` variable when evaluating the expression.',
        }),
    ),
    sprint: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The ID of the sprint that is available under the `sprint` variable when evaluating the expression.',
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'board',
          'custom',
          'customerRequest',
          'issue',
          'issues',
          'project',
          'serviceDesk',
          'sprint',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'JiraExpressionEvalContextBean' })

export type JiraExpressionEvalContextBean = Schema.Schema.Type<
  typeof JiraExpressionEvalContextBeanSchema
>

export const JiraExpressionEvalRequestBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    context: Schema.optionalKey(
      JiraExpressionEvalContextBeanSchema.annotate({
        description: 'The context in which the Jira expression is evaluated.',
      }),
    ),
    expression: Schema.String.annotate({
      description: 'The Jira expression to evaluate.',
      jsonSchemaExamples: [
        '{ key: issue.key, type: issue.issueType.name, links: issue.links.map(link => link.linkedIssue.id) }',
      ],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['context', 'expression'].includes(key)),
    ),
  )
  .annotate({ identifier: 'JiraExpressionEvalRequestBean' })

export type JiraExpressionEvalRequestBean = Schema.Schema.Type<
  typeof JiraExpressionEvalRequestBeanSchema
>

export const JiraExpressionsComplexityValueBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    limit: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum allowed complexity. The evaluation will fail if this value is exceeded.',
    }),
    value: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The complexity value of the current expression.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['limit', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'JiraExpressionsComplexityValueBean' })

export type JiraExpressionsComplexityValueBean = Schema.Schema.Type<
  typeof JiraExpressionsComplexityValueBeanSchema
>

export const JiraExpressionsComplexityBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    beans: JiraExpressionsComplexityValueBeanSchema.annotate({
      description: 'The number of Jira REST API beans returned in the response.',
    }),
    expensiveOperations: JiraExpressionsComplexityValueBeanSchema.annotate({
      description:
        'The number of expensive operations executed while evaluating the expression. Expensive operations are those that load additional data, such as entity properties, comments, or custom fields.',
    }),
    primitiveValues: JiraExpressionsComplexityValueBeanSchema.annotate({
      description: 'The number of primitive values returned in the response.',
    }),
    steps: JiraExpressionsComplexityValueBeanSchema.annotate({
      description:
        'The number of steps it took to evaluate the expression, where a step is a high-level operation performed by the expression. A step is an operation such as arithmetic, accessing a property, accessing a context variable, or calling a function.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['beans', 'expensiveOperations', 'primitiveValues', 'steps'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'JiraExpressionsComplexityBean' })

export type JiraExpressionsComplexityBean = Schema.Schema.Type<
  typeof JiraExpressionsComplexityBeanSchema
>

export const JiraExpressionEvaluationMetaDataBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    complexity: Schema.optionalKey(
      JiraExpressionsComplexityBeanSchema.annotate({
        description:
          'Contains information about the expression complexity. For example, the number of steps it took to evaluate the expression.',
      }),
    ),
    issues: Schema.optionalKey(
      IssuesMetaBeanSchema.annotate({
        description:
          'Contains information about the `issues` variable in the context. For example, is the issues were loaded with JQL, information about the page will be included here.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['complexity', 'issues'].includes(key)),
    ),
  )
  .annotate({ identifier: 'JiraExpressionEvaluationMetaDataBean' })

export type JiraExpressionEvaluationMetaDataBean = Schema.Schema.Type<
  typeof JiraExpressionEvaluationMetaDataBeanSchema
>

export const JiraExpressionForAnalysisSchema = Schema.StructWithRest(
  Schema.Struct({
    contextVariables: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.annotate({
          description:
            'Context variables and their types. The type checker assumes that <a href="https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#context-variables">common context variables</a>, such as <code>issue</code> or <code>project</code>, are available in context and sets their type. Use this property to override the default types or provide details of new variables.',
        }),
      ).annotate({
        description:
          'Context variables and their types. The type checker assumes that [common context variables](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#context-variables), such as `issue` or `project`, are available in context and sets their type. Use this property to override the default types or provide details of new variables.',
      }),
    ),
    expressions: Schema.Array(
      Schema.String.annotate({
        description: 'The list of Jira expressions to analyse.',
        jsonSchemaExamples: ["issues.map(issue => issue.properties['property_key'])"],
      }),
    ).annotate({
      description: 'The list of Jira expressions to analyse.',
      jsonSchemaExamples: ["issues.map(issue => issue.properties['property_key'])"],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['contextVariables', 'expressions'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of Jira expressions for analysis.' })
  .annotate({ identifier: 'JiraExpressionForAnalysis' })

export type JiraExpressionForAnalysis = Schema.Schema.Type<typeof JiraExpressionForAnalysisSchema>

export const JiraExpressionResultSchema = Schema.StructWithRest(
  Schema.Struct({
    meta: Schema.optionalKey(
      JiraExpressionEvaluationMetaDataBeanSchema.annotate({
        description: 'Contains various characteristics of the performed expression evaluation.',
      }),
    ),
    value: Schema.Unknown.annotate({
      description:
        "The value of the evaluated expression. It may be a primitive JSON value or a Jira REST API object. (Some expressions do not produce any meaningful results—for example, an expression that returns a lambda function—if that's the case a simple string representation is returned. These string representations should not be relied upon and may change without notice.)",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['meta', 'value'].includes(key)),
    ),
  )
  .annotate({ description: 'The result of evaluating a Jira expression.' })
  .annotate({ identifier: 'JiraExpressionResult' })

export type JiraExpressionResult = Schema.Schema.Type<typeof JiraExpressionResultSchema>

export const JiraExpressionsAnalysisSchema = Schema.StructWithRest(
  Schema.Struct({
    results: Schema.Array(JiraExpressionAnalysisSchema).annotate({
      description: 'The results of Jira expressions analysis.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['results'].includes(key))))
  .annotate({ description: 'Details about the analysed Jira expression.' })
  .annotate({ identifier: 'JiraExpressionsAnalysis' })

export type JiraExpressionsAnalysis = Schema.Schema.Type<typeof JiraExpressionsAnalysisSchema>

export const ProjectIdSchema = Schema.StructWithRest(
  Schema.Struct({ id: Schema.String.annotate({ description: 'The ID of the project.' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))
  .annotate({ description: 'Project ID details.' })
  .annotate({ identifier: 'ProjectId' })

export type ProjectId = Schema.Schema.Type<typeof ProjectIdSchema>

export const StatusScopeSchema = Schema.StructWithRest(
  Schema.Struct({
    project: Schema.optionalKey(ProjectIdSchema),
    type: Schema.Literals(['PROJECT', 'GLOBAL']).annotate({
      description:
        'The scope of the status. `GLOBAL` for company-managed projects and `PROJECT` for team-managed projects.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['project', 'type'].includes(key)),
    ),
  )
  .annotate({ description: 'The scope of the status.' })
  .annotate({ identifier: 'StatusScope' })

export type StatusScope = Schema.Schema.Type<typeof StatusScopeSchema>

export const ProjectIssueTypesSchema = Schema.StructWithRest(
  Schema.Struct({
    issueTypes: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ description: 'IDs of the issue types' }))
        .check(Schema.isUnique())
        .annotate({ description: 'IDs of the issue types' }),
    ),
    project: Schema.optionalKey(ProjectIdSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['issueTypes', 'project'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Projects and issue types where the status is used. Only available if the `usages` expand is requested.',
  })
  .annotate({ identifier: 'ProjectIssueTypes' })

export type ProjectIssueTypes = Schema.Schema.Type<typeof ProjectIssueTypesSchema>

export const JiraStatusSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the status.' }),
    ),
    id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the status.' })),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the status.' })),
    scope: Schema.optionalKey(StatusScopeSchema),
    statusCategory: Schema.optionalKey(
      Schema.Literals(['TODO', 'IN_PROGRESS', 'DONE']).annotate({
        description: 'The category of the status.',
      }),
    ),
    usages: Schema.optionalKey(
      Schema.Array(ProjectIssueTypesSchema)
        .check(Schema.isUnique())
        .annotate({
          description:
            'Projects and issue types where the status is used. Only available if the `usages` expand is requested.',
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['description', 'id', 'name', 'scope', 'statusCategory', 'usages'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details of a status.' })
  .annotate({ identifier: 'JiraStatus' })

export type JiraStatus = Schema.Schema.Type<typeof JiraStatusSchema>

export const JqlFunctionPrecomputationBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    arguments: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ readOnly: true })).annotate({ readOnly: true }),
    ),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    field: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    functionKey: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    functionName: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    operator: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    updated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    used: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    value: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'arguments',
          'created',
          'field',
          'functionKey',
          'functionName',
          'id',
          'operator',
          'updated',
          'used',
          'value',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Jql function precomputation.' })
  .annotate({ identifier: 'JqlFunctionPrecomputationBean' })

export type JqlFunctionPrecomputationBean = Schema.Schema.Type<
  typeof JqlFunctionPrecomputationBeanSchema
>

export const JqlFunctionPrecomputationUpdateBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ writeOnly: true }),
    value: Schema.String.annotate({ writeOnly: true }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'value'].includes(key))),
  )
  .annotate({ description: 'Precomputation id and its new value.', writeOnly: true })
  .annotate({ identifier: 'JqlFunctionPrecomputationUpdateBean' })

export type JqlFunctionPrecomputationUpdateBean = Schema.Schema.Type<
  typeof JqlFunctionPrecomputationUpdateBeanSchema
>

export const JqlFunctionPrecomputationUpdateRequestBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    values: Schema.optionalKey(Schema.Array(JqlFunctionPrecomputationUpdateBeanSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['values'].includes(key))))
  .annotate({
    description: 'List of pairs (id and value) for precomputation updates.',
    writeOnly: true,
  })
  .annotate({ identifier: 'JqlFunctionPrecomputationUpdateRequestBean' })

export type JqlFunctionPrecomputationUpdateRequestBean = Schema.Schema.Type<
  typeof JqlFunctionPrecomputationUpdateRequestBeanSchema
>

export const JqlQueriesToParseSchema = Schema.StructWithRest(
  Schema.Struct({
    queries: Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ).annotate({ description: 'A list of queries to parse.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['queries'].includes(key))))
  .annotate({ description: 'A list of JQL queries to parse.', writeOnly: true })
  .annotate({ identifier: 'JqlQueriesToParse' })

export type JqlQueriesToParse = Schema.Schema.Type<typeof JqlQueriesToParseSchema>

export const JqlQueryToSanitizeSchema = Schema.StructWithRest(
  Schema.Struct({
    accountId: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ),
      ).annotate({
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
      }),
    ),
    query: Schema.String.annotate({ description: 'The query to sanitize.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['accountId', 'query'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The JQL query to sanitize for the account ID. If the account ID is null, sanitizing is performed for an anonymous user.',
    writeOnly: true,
  })
  .annotate({ identifier: 'JqlQueryToSanitize' })

export type JqlQueryToSanitize = Schema.Schema.Type<typeof JqlQueryToSanitizeSchema>

export const JqlQueriesToSanitizeSchema = Schema.StructWithRest(
  Schema.Struct({
    queries: Schema.Array(JqlQueryToSanitizeSchema).annotate({
      description:
        'The list of JQL queries to sanitize. Must contain unique values. Maximum of 20 queries.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['queries'].includes(key))))
  .annotate({
    description: 'The list of JQL queries to sanitize for the given account IDs.',
    writeOnly: true,
  })
  .annotate({ identifier: 'JqlQueriesToSanitize' })

export type JqlQueriesToSanitize = Schema.Schema.Type<typeof JqlQueriesToSanitizeSchema>

export const JqlQueryOrderByClauseElementSchema = Schema.StructWithRest(
  Schema.Struct({
    direction: Schema.optionalKey(
      Schema.Literals(['asc', 'desc']).annotate({
        description: 'The direction in which to order the results.',
      }),
    ),
    field: JqlQueryFieldSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['direction', 'field'].includes(key)),
    ),
  )
  .annotate({ description: 'An element of the order-by JQL clause.' })
  .annotate({ identifier: 'JqlQueryOrderByClauseElement' })

export type JqlQueryOrderByClauseElement = Schema.Schema.Type<
  typeof JqlQueryOrderByClauseElementSchema
>

export const JqlQueryOrderByClauseSchema = Schema.StructWithRest(
  Schema.Struct({
    fields: Schema.Array(JqlQueryOrderByClauseElementSchema).annotate({
      description: 'The list of order-by clause fields and their ordering directives.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['fields'].includes(key))))
  .annotate({ description: 'Details of the order-by JQL clause.' })
  .annotate({ identifier: 'JqlQueryOrderByClause' })

export type JqlQueryOrderByClause = Schema.Schema.Type<typeof JqlQueryOrderByClauseSchema>

export const JqlQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    orderBy: Schema.optionalKey(JqlQueryOrderByClauseSchema),
    where: Schema.optionalKey(JqlQueryClauseSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['orderBy', 'where'].includes(key)),
    ),
  )
  .annotate({ description: 'A parsed JQL query.' })
  .annotate({ identifier: 'JqlQuery' })

export type JqlQuery = Schema.Schema.Type<typeof JqlQuerySchema>

export const LicensedApplicationSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The ID of the application.', readOnly: true }),
    plan: Schema.Literals(['UNLICENSED', 'FREE', 'PAID']).annotate({
      description: 'The licensing plan.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'plan'].includes(key))),
  )
  .annotate({ description: 'Details about a licensed Jira application.' })
  .annotate({ identifier: 'LicensedApplication' })

export type LicensedApplication = Schema.Schema.Type<typeof LicensedApplicationSchema>

export const LicenseSchema = Schema.StructWithRest(
  Schema.Struct({
    applications: Schema.Array(LicensedApplicationSchema).annotate({
      description: 'The applications under this license.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['applications'].includes(key))),
  )
  .annotate({ description: 'Details about a license for the Jira instance.' })
  .annotate({ identifier: 'License' })

export type License = Schema.Schema.Type<typeof LicenseSchema>

export const LicenseMetricSchema = Schema.StructWithRest(
  Schema.Struct({
    key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The key of the license metric.' }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({ description: 'The value for the license metric.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['key', 'value'].includes(key))),
  )
  .annotate({ description: 'A license metric' })
  .annotate({ identifier: 'LicenseMetric' })

export type LicenseMetric = Schema.Schema.Type<typeof LicenseMetricSchema>

export const LinkIssueRequestJsonBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    comment: Schema.optionalKey(CommentSchema),
    inwardIssue: LinkedIssueSchema,
    outwardIssue: LinkedIssueSchema,
    type: IssueLinkTypeSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['comment', 'inwardIssue', 'outwardIssue', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LinkIssueRequestJsonBean' })

export type LinkIssueRequestJsonBean = Schema.Schema.Type<typeof LinkIssueRequestJsonBeanSchema>

export const LocaleSchema = Schema.StructWithRest(
  Schema.Struct({
    locale: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The locale code. The Java the locale format is used: a two character language code (ISO 639), an underscore, and two letter country code (ISO 3166). For example, en\\_US represents a locale of English (United States). Required on create.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['locale'].includes(key))))
  .annotate({ description: 'Details of a locale.' })
  .annotate({ identifier: 'Locale' })

export type Locale = Schema.Schema.Type<typeof LocaleSchema>

export const MoveFieldBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    after: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          "The ID of the screen tab field after which to place the moved screen tab field. Required if `position` isn't provided.",
      }),
    ),
    position: Schema.optionalKey(
      Schema.Literals(['Earlier', 'Later', 'First', 'Last']).annotate({
        description:
          "The named position to which the screen tab field should be moved. Required if `after` isn't provided.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['after', 'position'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MoveFieldBean' })

export type MoveFieldBean = Schema.Schema.Type<typeof MoveFieldBeanSchema>

export const MultiIssueEntityPropertiesSchema = Schema.StructWithRest(
  Schema.Struct({
    issues: Schema.optionalKey(
      Schema.Array(IssueEntityPropertiesForMultiUpdateSchema).annotate({
        description: 'A list of issue IDs and their respective properties.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['issues'].includes(key))))
  .annotate({
    description:
      'A list of issues and their respective properties to set or update. See [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/) for more information.',
  })
  .annotate({ identifier: 'MultiIssueEntityProperties' })

export type MultiIssueEntityProperties = Schema.Schema.Type<typeof MultiIssueEntityPropertiesSchema>

export const MultipleCustomFieldValuesUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    customField: Schema.String.annotate({
      description: 'The ID or key of the custom field. For example, `customfield_10010`.',
      writeOnly: true,
    }),
    issueIds: Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ writeOnly: true }),
    ).annotate({ description: 'The list of issue IDs.', writeOnly: true }),
    value: Schema.Unknown.annotate({
      description:
        'The value for the custom field. The value must be compatible with the [custom field type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/#data-types) as follows:\n\n *  `string` the value must be a string.\n *  `number` the value must be a number.\n *  `datetime` the value must be a string that represents a date in the ISO format or the simplified extended ISO format. For example, `"2023-01-18T12:00:00-03:00"` or `"2023-01-18T12:00:00.000Z"`. However, the milliseconds part is ignored.\n *  `user` the value must be an object that contains the `accountId` field.\n *  `group` the value must be an object that contains the group `name` or `groupId` field. Because group names can change, we recommend using `groupId`.\n\nA list of appropriate values must be provided if the field is of the `list` [collection type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/#collection-types).',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['customField', 'issueIds', 'value'].includes(key)),
    ),
  )
  .annotate({
    description: 'A custom field and its new value with a list of issue to update.',
    writeOnly: true,
  })
  .annotate({ identifier: 'MultipleCustomFieldValuesUpdate' })

export type MultipleCustomFieldValuesUpdate = Schema.Schema.Type<
  typeof MultipleCustomFieldValuesUpdateSchema
>

export const MultipleCustomFieldValuesUpdateDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    updates: Schema.optionalKey(Schema.Array(MultipleCustomFieldValuesUpdateSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['updates'].includes(key))))
  .annotate({ description: 'List of updates for a custom fields.', writeOnly: true })
  .annotate({ identifier: 'MultipleCustomFieldValuesUpdateDetails' })

export type MultipleCustomFieldValuesUpdateDetails = Schema.Schema.Type<
  typeof MultipleCustomFieldValuesUpdateDetailsSchema
>

export const NewUserDetailsSchema = Schema.Struct({
  applicationKeys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Deprecated, do not use.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This property is no longer available. If the user has an Atlassian account, their display name is not changed. If the user does not have an Atlassian account, they are sent an email asking them set up an account.',
    }),
  ),
  emailAddress: Schema.String.annotate({ description: 'The email address for the user.' }),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This property is no longer available. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This property is no longer available. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This property is no longer available. If the user has an Atlassian account, their password is not changed. If the user does not have an Atlassian account, they are sent an email asking them set up an account.',
    }),
  ),
  self: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of the user.', readOnly: true }),
  ),
})
  .annotate({ description: 'The user details.' })
  .annotate({ identifier: 'NewUserDetails' })

export type NewUserDetails = Schema.Schema.Type<typeof NewUserDetailsSchema>

export const RestrictedPermissionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the permission. Either `id` or `key` must be specified. Use [Get all permissions](#api-rest-api-3-permissions-get) to get the list of permissions.',
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The key of the permission. Either `id` or `key` must be specified. Use [Get all permissions](#api-rest-api-3-permissions-get) to get the list of permissions.',
    }),
  ),
})
  .annotate({ description: 'Details of the permission.' })
  .annotate({ identifier: 'RestrictedPermission' })

export type RestrictedPermission = Schema.Schema.Type<typeof RestrictedPermissionSchema>

export const NotificationRecipientsRestrictionsSchema = Schema.StructWithRest(
  Schema.Struct({
    groupIds: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'List of groupId memberships required to receive the notification.',
      }),
    ),
    groups: Schema.optionalKey(
      Schema.Array(GroupNameSchema).annotate({
        description: 'List of group memberships required to receive the notification.',
      }),
    ),
    permissions: Schema.optionalKey(
      Schema.Array(RestrictedPermissionSchema).annotate({
        description: 'List of permissions required to receive the notification.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['groupIds', 'groups', 'permissions'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Details of the group membership or permissions needed to receive the notification.',
  })
  .annotate({ identifier: 'NotificationRecipientsRestrictions' })

export type NotificationRecipientsRestrictions = Schema.Schema.Type<
  typeof NotificationRecipientsRestrictionsSchema
>

export const NotificationRecipientsSchema = Schema.Struct({
  assignee: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether the notification should be sent to the issue's assignees.",
    }),
  ),
  groupIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of groupIds to receive the notification.',
    }),
  ),
  groups: Schema.optionalKey(
    Schema.Array(GroupNameSchema).annotate({
      description: 'List of groups to receive the notification.',
    }),
  ),
  reporter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether the notification should be sent to the issue's reporter.",
    }),
  ),
  users: Schema.optionalKey(
    Schema.Array(UserDetailsSchema).annotate({
      description: 'List of users to receive the notification.',
    }),
  ),
  voters: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether the notification should be sent to the issue's voters.",
    }),
  ),
  watchers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether the notification should be sent to the issue's watchers.",
    }),
  ),
})
  .annotate({ description: 'Details of the users and groups to receive the notification.' })
  .annotate({ identifier: 'NotificationRecipients' })

export type NotificationRecipients = Schema.Schema.Type<typeof NotificationRecipientsSchema>

export const NotificationSchema = Schema.Struct({
  htmlBody: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The HTML body of the email notification for the issue.',
    }),
  ),
  restrict: Schema.optionalKey(
    NotificationRecipientsRestrictionsSchema.annotate({
      description: 'Restricts the notifications to users with the specified permissions.',
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The subject of the email notification for the issue. If this is not specified, then the subject is set to the issue key and summary.',
    }),
  ),
  textBody: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The plain text body of the email notification for the issue.',
    }),
  ),
  to: Schema.optionalKey(
    NotificationRecipientsSchema.annotate({
      description: 'The recipients of the email notification for the issue.',
    }),
  ),
})
  .annotate({ description: 'Details about a notification.' })
  .annotate({ identifier: 'Notification' })

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

type NotificationEventType = {
  description?: string
  id?: number
  name?: string
  templateEvent?: NotificationEventType
}

export const NotificationEventSchema: Schema.Codec<NotificationEventType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'The description of the event.' }),
      ),
      id: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The ID of the event. The event can be a [Jira system event](https://confluence.atlassian.com/x/8YdKLg#Creatinganotificationscheme-eventsEvents) or a [custom event](https://confluence.atlassian.com/x/AIlKLg).',
          }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the event.' })),
      templateEvent: Schema.optionalKey(
        Schema.suspend(() => NotificationEventSchema).annotate({
          description:
            'The template of the event. Only custom events configured by Jira administrators have template.',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['description', 'id', 'name', 'templateEvent'].includes(key),
        ),
      ),
    )
    .annotate({ description: 'Details about a notification event.' })
    .annotate({ identifier: 'NotificationEvent' })

export type NotificationEvent = Schema.Schema.Type<typeof NotificationEventSchema>

export const NotificationSchemeEventSchema = Schema.StructWithRest(
  Schema.Struct({
    event: Schema.optionalKey(NotificationEventSchema),
    notifications: Schema.optionalKey(Schema.Array(EventNotificationSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['event', 'notifications'].includes(key)),
    ),
  )
  .annotate({ description: 'Details about a notification scheme event.' })
  .annotate({ identifier: 'NotificationSchemeEvent' })

export type NotificationSchemeEvent = Schema.Schema.Type<typeof NotificationSchemeEventSchema>

export const NotificationSchemeSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the notification scheme.' }),
    ),
    expand: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Expand options that include additional notification scheme details in the response.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the notification scheme.' }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the notification scheme.' }),
    ),
    notificationSchemeEvents: Schema.optionalKey(
      Schema.Array(NotificationSchemeEventSchema).annotate({
        description: 'The notification events and associated recipients.',
      }),
    ),
    projects: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({
        description: 'The list of project IDs associated with the notification scheme.',
      }),
    ),
    scope: Schema.optionalKey(
      ScopeSchema.annotate({ description: 'The scope of the notification scheme.' }),
    ),
    self: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'description',
          'expand',
          'id',
          'name',
          'notificationSchemeEvents',
          'projects',
          'scope',
          'self',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about a notification scheme.' })
  .annotate({ identifier: 'NotificationScheme' })

export type NotificationScheme = Schema.Schema.Type<typeof NotificationSchemeSchema>

export const NotificationSchemeAndProjectMappingJsonBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    notificationSchemeId: Schema.optionalKey(Schema.String),
    projectId: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['notificationSchemeId', 'projectId'].includes(key)),
    ),
  )
  .annotate({ identifier: 'NotificationSchemeAndProjectMappingJsonBean' })

export type NotificationSchemeAndProjectMappingJsonBean = Schema.Schema.Type<
  typeof NotificationSchemeAndProjectMappingJsonBeanSchema
>

export const NotificationSchemeIdSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of a notification scheme.', readOnly: true }),
})
  .annotate({ description: 'The ID of a notification scheme.' })
  .annotate({ identifier: 'NotificationSchemeId' })

export type NotificationSchemeId = Schema.Schema.Type<typeof NotificationSchemeIdSchema>

export const OperationMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.String.annotate({
      description: 'The human-readable message that describes the result.',
    }),
    statusCode: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The status code of the response.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['message', 'statusCode'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ message: 'An example message.', statusCode: 200 }] })
  .annotate({ identifier: 'OperationMessage' })

export type OperationMessage = Schema.Schema.Type<typeof OperationMessageSchema>

export const OrderOfCustomFieldOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    after: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the custom field option or cascading option to place the moved options after. Required if `position` isn't provided.",
        writeOnly: true,
      }),
    ),
    customFieldOptionIds: Schema.Array(Schema.String.annotate({ writeOnly: true })).annotate({
      description:
        'A list of IDs of custom field options to move. The order of the custom field option IDs in the list is the order they are given after the move. The list must contain custom field options or cascading options, but not both.',
      writeOnly: true,
    }),
    position: Schema.optionalKey(
      Schema.Literals(['First', 'Last']).annotate({
        description:
          "The position the custom field options should be moved to. Required if `after` isn't provided.",
        writeOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['after', 'customFieldOptionIds', 'position'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'An ordered list of custom field option IDs and information on where to move them.',
  })
  .annotate({ identifier: 'OrderOfCustomFieldOptions' })

export type OrderOfCustomFieldOptions = Schema.Schema.Type<typeof OrderOfCustomFieldOptionsSchema>

export const OrderOfIssueTypesSchema = Schema.StructWithRest(
  Schema.Struct({
    after: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the issue type to place the moved issue types after. Required if `position` isn't provided.",
        writeOnly: true,
      }),
    ),
    issueTypeIds: Schema.Array(Schema.String.annotate({ writeOnly: true })).annotate({
      description:
        'A list of the issue type IDs to move. The order of the issue type IDs in the list is the order they are given after the move.',
      writeOnly: true,
    }),
    position: Schema.optionalKey(
      Schema.Literals(['First', 'Last']).annotate({
        description:
          "The position the issue types should be moved to. Required if `after` isn't provided.",
        writeOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['after', 'issueTypeIds', 'position'].includes(key)),
    ),
  )
  .annotate({
    description: 'An ordered list of issue type IDs and information about where to move them.',
  })
  .annotate({ identifier: 'OrderOfIssueTypes' })

export type OrderOfIssueTypes = Schema.Schema.Type<typeof OrderOfIssueTypesSchema>

export const PageBeanChangelogSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(ChangelogSchema).annotate({ description: 'The list of items.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanChangelog' })

export type PageBeanChangelog = Schema.Schema.Type<typeof PageBeanChangelogSchema>

export const PageBeanCommentSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(CommentSchema).annotate({ description: 'The list of items.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanComment' })

export type PageBeanComment = Schema.Schema.Type<typeof PageBeanCommentSchema>

export const PageBeanComponentWithIssueCountSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(ComponentWithIssueCountSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanComponentWithIssueCount' })

export type PageBeanComponentWithIssueCount = Schema.Schema.Type<
  typeof PageBeanComponentWithIssueCountSchema
>

export const PageBeanContextSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(ContextSchema).annotate({ description: 'The list of items.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanContext' })

export type PageBeanContext = Schema.Schema.Type<typeof PageBeanContextSchema>

export const PageBeanContextForProjectAndIssueTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(ContextForProjectAndIssueTypeSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanContextForProjectAndIssueType' })

export type PageBeanContextForProjectAndIssueType = Schema.Schema.Type<
  typeof PageBeanContextForProjectAndIssueTypeSchema
>

export const PageBeanContextualConfigurationSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(ContextualConfigurationSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanContextualConfiguration' })

export type PageBeanContextualConfiguration = Schema.Schema.Type<
  typeof PageBeanContextualConfigurationSchema
>

export const PageBeanCustomFieldContextSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(CustomFieldContextSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanCustomFieldContext' })

export type PageBeanCustomFieldContext = Schema.Schema.Type<typeof PageBeanCustomFieldContextSchema>

export const PageBeanCustomFieldContextDefaultValueSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(CustomFieldContextDefaultValueSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanCustomFieldContextDefaultValue' })

export type PageBeanCustomFieldContextDefaultValue = Schema.Schema.Type<
  typeof PageBeanCustomFieldContextDefaultValueSchema
>

export const PageBeanCustomFieldContextOptionSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(CustomFieldContextOptionSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanCustomFieldContextOption' })

export type PageBeanCustomFieldContextOption = Schema.Schema.Type<
  typeof PageBeanCustomFieldContextOptionSchema
>

export const PageBeanCustomFieldContextProjectMappingSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(CustomFieldContextProjectMappingSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanCustomFieldContextProjectMapping' })

export type PageBeanCustomFieldContextProjectMapping = Schema.Schema.Type<
  typeof PageBeanCustomFieldContextProjectMappingSchema
>

export const PageBeanDashboardSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(DashboardSchema).annotate({ description: 'The list of items.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanDashboard' })

export type PageBeanDashboard = Schema.Schema.Type<typeof PageBeanDashboardSchema>

export const PageBeanFieldSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(FieldSchema).annotate({ description: 'The list of items.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanField' })

export type PageBeanField = Schema.Schema.Type<typeof PageBeanFieldSchema>

export const PageBeanFieldConfigurationDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(FieldConfigurationDetailsSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanFieldConfigurationDetails' })

export type PageBeanFieldConfigurationDetails = Schema.Schema.Type<
  typeof PageBeanFieldConfigurationDetailsSchema
>

export const PageBeanFieldConfigurationIssueTypeItemSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(FieldConfigurationIssueTypeItemSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanFieldConfigurationIssueTypeItem' })

export type PageBeanFieldConfigurationIssueTypeItem = Schema.Schema.Type<
  typeof PageBeanFieldConfigurationIssueTypeItemSchema
>

export const PageBeanFieldConfigurationItemSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(FieldConfigurationItemSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanFieldConfigurationItem' })

export type PageBeanFieldConfigurationItem = Schema.Schema.Type<
  typeof PageBeanFieldConfigurationItemSchema
>

export const PageBeanFieldConfigurationSchemeSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(FieldConfigurationSchemeSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanFieldConfigurationScheme' })

export type PageBeanFieldConfigurationScheme = Schema.Schema.Type<
  typeof PageBeanFieldConfigurationSchemeSchema
>

export const PageBeanFieldConfigurationSchemeProjectsSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(FieldConfigurationSchemeProjectsSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanFieldConfigurationSchemeProjects' })

export type PageBeanFieldConfigurationSchemeProjects = Schema.Schema.Type<
  typeof PageBeanFieldConfigurationSchemeProjectsSchema
>

export const PageBeanFilterDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(FilterDetailsSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanFilterDetails' })

export type PageBeanFilterDetails = Schema.Schema.Type<typeof PageBeanFilterDetailsSchema>

export const PageBeanGroupDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(GroupDetailsSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanGroupDetails' })

export type PageBeanGroupDetails = Schema.Schema.Type<typeof PageBeanGroupDetailsSchema>

export const PageBeanIssueFieldOptionSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(IssueFieldOptionSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanIssueFieldOption' })

export type PageBeanIssueFieldOption = Schema.Schema.Type<typeof PageBeanIssueFieldOptionSchema>

export const PageBeanIssueSecurityLevelMemberSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(IssueSecurityLevelMemberSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanIssueSecurityLevelMember' })

export type PageBeanIssueSecurityLevelMember = Schema.Schema.Type<
  typeof PageBeanIssueSecurityLevelMemberSchema
>

export const PageBeanIssueTypeSchemeSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(IssueTypeSchemeSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanIssueTypeScheme' })

export type PageBeanIssueTypeScheme = Schema.Schema.Type<typeof PageBeanIssueTypeSchemeSchema>

export const PageBeanIssueTypeSchemeMappingSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(IssueTypeSchemeMappingSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanIssueTypeSchemeMapping' })

export type PageBeanIssueTypeSchemeMapping = Schema.Schema.Type<
  typeof PageBeanIssueTypeSchemeMappingSchema
>

export const PageBeanIssueTypeSchemeProjectsSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(IssueTypeSchemeProjectsSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanIssueTypeSchemeProjects' })

export type PageBeanIssueTypeSchemeProjects = Schema.Schema.Type<
  typeof PageBeanIssueTypeSchemeProjectsSchema
>

export const PageBeanIssueTypeScreenSchemeSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(IssueTypeScreenSchemeSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanIssueTypeScreenScheme' })

export type PageBeanIssueTypeScreenScheme = Schema.Schema.Type<
  typeof PageBeanIssueTypeScreenSchemeSchema
>

export const PageBeanIssueTypeScreenSchemeItemSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(IssueTypeScreenSchemeItemSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanIssueTypeScreenSchemeItem' })

export type PageBeanIssueTypeScreenSchemeItem = Schema.Schema.Type<
  typeof PageBeanIssueTypeScreenSchemeItemSchema
>

export const PageBeanIssueTypeScreenSchemesProjectsSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(IssueTypeScreenSchemesProjectsSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanIssueTypeScreenSchemesProjects' })

export type PageBeanIssueTypeScreenSchemesProjects = Schema.Schema.Type<
  typeof PageBeanIssueTypeScreenSchemesProjectsSchema
>

export const PageBeanIssueTypeToContextMappingSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(IssueTypeToContextMappingSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanIssueTypeToContextMapping' })

export type PageBeanIssueTypeToContextMapping = Schema.Schema.Type<
  typeof PageBeanIssueTypeToContextMappingSchema
>

export const PageBeanJqlFunctionPrecomputationBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(JqlFunctionPrecomputationBeanSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanJqlFunctionPrecomputationBean' })

export type PageBeanJqlFunctionPrecomputationBean = Schema.Schema.Type<
  typeof PageBeanJqlFunctionPrecomputationBeanSchema
>

export const PageBeanNotificationSchemeSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(NotificationSchemeSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanNotificationScheme' })

export type PageBeanNotificationScheme = Schema.Schema.Type<typeof PageBeanNotificationSchemeSchema>

export const PageBeanNotificationSchemeAndProjectMappingJsonBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(NotificationSchemeAndProjectMappingJsonBeanSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanNotificationSchemeAndProjectMappingJsonBean' })

export type PageBeanNotificationSchemeAndProjectMappingJsonBean = Schema.Schema.Type<
  typeof PageBeanNotificationSchemeAndProjectMappingJsonBeanSchema
>

export const PageBeanPrioritySchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(PrioritySchema).annotate({ description: 'The list of items.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanPriority' })

export type PageBeanPriority = Schema.Schema.Type<typeof PageBeanPrioritySchema>

export const PageBeanProjectSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(ProjectSchema).annotate({ description: 'The list of items.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanProject' })

export type PageBeanProject = Schema.Schema.Type<typeof PageBeanProjectSchema>

export const PageBeanProjectDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(ProjectDetailsSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanProjectDetails' })

export type PageBeanProjectDetails = Schema.Schema.Type<typeof PageBeanProjectDetailsSchema>

export const ResolutionJsonBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    default: Schema.optionalKey(Schema.Boolean),
    description: Schema.optionalKey(Schema.String),
    iconUrl: Schema.optionalKey(Schema.String),
    id: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    self: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['default', 'description', 'iconUrl', 'id', 'name', 'self'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ResolutionJsonBean' })

export type ResolutionJsonBean = Schema.Schema.Type<typeof ResolutionJsonBeanSchema>

export const PageBeanResolutionJsonBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(ResolutionJsonBeanSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanResolutionJsonBean' })

export type PageBeanResolutionJsonBean = Schema.Schema.Type<typeof PageBeanResolutionJsonBeanSchema>

export const ScreenSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the screen.', readOnly: true }),
    ),
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the screen.', readOnly: true }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the screen.', readOnly: true }),
    ),
    scope: Schema.optionalKey(ScopeSchema.annotate({ description: 'The scope of the screen.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'id', 'name', 'scope'].includes(key)),
    ),
  )
  .annotate({ description: 'A screen.' })
  .annotate({ identifier: 'Screen' })

export type Screen = Schema.Schema.Type<typeof ScreenSchema>

export const PageBeanScreenSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(ScreenSchema).annotate({ description: 'The list of items.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanScreen' })

export type PageBeanScreen = Schema.Schema.Type<typeof PageBeanScreenSchema>

export const ScreenTypesSchema = Schema.StructWithRest(
  Schema.Struct({
    create: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the create screen.' }),
    ),
    default: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The ID of the default screen. Required when creating a screen scheme.',
        }),
    ),
    edit: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the edit screen.' }),
    ),
    view: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the view screen.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => ['defaultScreen'].every((key) => key in input)),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['create', 'default', 'edit', 'view'].includes(key)),
    ),
  )
  .annotate({
    description: 'The IDs of the screens for the screen types of the screen scheme.',
    writeOnly: true,
  })
  .annotate({ identifier: 'ScreenTypes' })

export type ScreenTypes = Schema.Schema.Type<typeof ScreenTypesSchema>

export const ScreenSchemeSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the screen scheme.' }),
    ),
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the screen scheme.' }),
    ),
    issueTypeScreenSchemes: Schema.optionalKey(
      PageBeanIssueTypeScreenSchemeSchema.annotate({
        description: 'Details of the issue type screen schemes associated with the screen scheme.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the screen scheme.' }),
    ),
    screens: Schema.optionalKey(
      ScreenTypesSchema.annotate({
        description: 'The IDs of the screens for the screen types of the screen scheme.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['description', 'id', 'issueTypeScreenSchemes', 'name', 'screens'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A screen scheme.' })
  .annotate({ identifier: 'ScreenScheme' })

export type ScreenScheme = Schema.Schema.Type<typeof ScreenSchemeSchema>

export const PageBeanScreenSchemeSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(ScreenSchemeSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanScreenScheme' })

export type PageBeanScreenScheme = Schema.Schema.Type<typeof PageBeanScreenSchemeSchema>

export const ScreenableTabSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the screen tab.', readOnly: true }),
    ),
    name: Schema.String.annotate({
      description: 'The name of the screen tab. The maximum length is 255 characters.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  )
  .annotate({ description: 'A screen tab.' })
  .annotate({ identifier: 'ScreenableTab' })

export type ScreenableTab = Schema.Schema.Type<typeof ScreenableTabSchema>

export const ScreenWithTabSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the screen.', readOnly: true }),
    ),
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the screen.', readOnly: true }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the screen.', readOnly: true }),
    ),
    scope: Schema.optionalKey(ScopeSchema.annotate({ description: 'The scope of the screen.' })),
    tab: Schema.optionalKey(
      ScreenableTabSchema.annotate({ description: 'The tab for the screen.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['description', 'id', 'name', 'scope', 'tab'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A screen with tab details.' })
  .annotate({ identifier: 'ScreenWithTab' })

export type ScreenWithTab = Schema.Schema.Type<typeof ScreenWithTabSchema>

export const PageBeanScreenWithTabSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(ScreenWithTabSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanScreenWithTab' })

export type PageBeanScreenWithTab = Schema.Schema.Type<typeof PageBeanScreenWithTabSchema>

export const PageBeanStringSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ readOnly: true })).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanString' })

export type PageBeanString = Schema.Schema.Type<typeof PageBeanStringSchema>

export const UiModificationDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    contexts: Schema.optionalKey(
      Schema.Array(UiModificationContextDetailsSchema).annotate({
        description:
          'List of contexts of the UI modification. The maximum number of contexts is 1000.',
        readOnly: true,
      }),
    ),
    data: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The data of the UI modification. The maximum size of the data is 50000 characters.',
        readOnly: true,
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The description of the UI modification. The maximum length is 255 characters.',
        readOnly: true,
      }),
    ),
    id: Schema.String.annotate({ description: 'The ID of the UI modification.', readOnly: true }),
    name: Schema.String.annotate({
      description: 'The name of the UI modification. The maximum length is 255 characters.',
      readOnly: true,
    }),
    self: Schema.String.annotate({
      description: 'The URL of the UI modification.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['contexts', 'data', 'description', 'id', 'name', 'self'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The details of a UI modification.' })
  .annotate({ identifier: 'UiModificationDetails' })

export type UiModificationDetails = Schema.Schema.Type<typeof UiModificationDetailsSchema>

export const PageBeanUiModificationDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(UiModificationDetailsSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanUiModificationDetails' })

export type PageBeanUiModificationDetails = Schema.Schema.Type<
  typeof PageBeanUiModificationDetailsSchema
>

export const PageBeanUserSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(UserSchema).annotate({ description: 'The list of items.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanUser' })

export type PageBeanUser = Schema.Schema.Type<typeof PageBeanUserSchema>

export const PageBeanUserDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(UserDetailsSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanUserDetails' })

export type PageBeanUserDetails = Schema.Schema.Type<typeof PageBeanUserDetailsSchema>

export const UserKeySchema = Schema.StructWithRest(
  Schema.Struct({
    accountId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*. Returns *unknown* if the record is deleted and corrupted, for example, as the result of a server import.',
      }),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['accountId', 'key'].includes(key)),
    ),
  )
  .annotate({ description: 'List of user account IDs.' })
  .annotate({ identifier: 'UserKey' })

export type UserKey = Schema.Schema.Type<typeof UserKeySchema>

export const PageBeanUserKeySchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(UserKeySchema).annotate({ description: 'The list of items.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanUserKey' })

export type PageBeanUserKey = Schema.Schema.Type<typeof PageBeanUserKeySchema>

export const PageBeanVersionSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(VersionSchema).annotate({ description: 'The list of items.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanVersion' })

export type PageBeanVersion = Schema.Schema.Type<typeof PageBeanVersionSchema>

export const WebhookSchema = Schema.StructWithRest(
  Schema.Struct({
    events: Schema.Array(
      Schema.Literals([
        'jira:issue_created',
        'jira:issue_updated',
        'jira:issue_deleted',
        'comment_created',
        'comment_updated',
        'comment_deleted',
        'issue_property_set',
        'issue_property_deleted',
      ]),
    ).annotate({ description: 'The Jira events that trigger the webhook.' }),
    expirationDate: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The date after which the webhook is no longer sent. Use [Extend webhook life](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-webhooks/#api-rest-api-3-webhook-refresh-put) to extend the date.',
          readOnly: true,
        }),
    ),
    fieldIdsFilter: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description:
            'A list of field IDs. When the issue changelog contains any of the fields, the webhook <code>jira:issue_updated</code> is sent. If this parameter is not present, the app is notified about all field updates.',
        }),
      ).annotate({
        description:
          'A list of field IDs. When the issue changelog contains any of the fields, the webhook `jira:issue_updated` is sent. If this parameter is not present, the app is notified about all field updates.',
      }),
    ),
    id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The ID of the webhook.' }),
    issuePropertyKeysFilter: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description:
            'A list of issue property keys. A change of those issue properties triggers the <code>issue_property_set</code> or <code>issue_property_deleted</code> webhooks. If this parameter is not present, the app is notified about all issue property updates.',
        }),
      ).annotate({
        description:
          'A list of issue property keys. A change of those issue properties triggers the `issue_property_set` or `issue_property_deleted` webhooks. If this parameter is not present, the app is notified about all issue property updates.',
      }),
    ),
    jqlFilter: Schema.String.annotate({
      description: 'The JQL filter that specifies which issues the webhook is sent for.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'events',
          'expirationDate',
          'fieldIdsFilter',
          'id',
          'issuePropertyKeysFilter',
          'jqlFilter',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A webhook.' })
  .annotate({ identifier: 'Webhook' })

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const PageBeanWebhookSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(WebhookSchema).annotate({ description: 'The list of items.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanWebhook' })

export type PageBeanWebhook = Schema.Schema.Type<typeof PageBeanWebhookSchema>

export const PublishedWorkflowIdSchema = Schema.StructWithRest(
  Schema.Struct({
    entityId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The entity ID of the workflow.' }),
    ),
    name: Schema.String.annotate({ description: 'The name of the workflow.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['entityId', 'name'].includes(key)),
    ),
  )
  .annotate({ description: 'Properties that identify a published workflow.' })
  .annotate({ identifier: 'PublishedWorkflowId' })

export type PublishedWorkflowId = Schema.Schema.Type<typeof PublishedWorkflowIdSchema>

export const WorkflowOperationsSchema = Schema.StructWithRest(
  Schema.Struct({
    canDelete: Schema.Boolean.annotate({ description: 'Whether the workflow can be deleted.' }),
    canEdit: Schema.Boolean.annotate({ description: 'Whether the workflow can be updated.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['canDelete', 'canEdit'].includes(key)),
    ),
  )
  .annotate({ description: 'Operations allowed on a workflow' })
  .annotate({ identifier: 'WorkflowOperations' })

export type WorkflowOperations = Schema.Schema.Type<typeof WorkflowOperationsSchema>

export const WorkflowSchemeIdNameSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The ID of the workflow scheme.' }),
    name: Schema.String.annotate({ description: 'The name of the workflow scheme.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  )
  .annotate({ description: 'The ID and the name of the workflow scheme.' })
  .annotate({ identifier: 'WorkflowSchemeIdName' })

export type WorkflowSchemeIdName = Schema.Schema.Type<typeof WorkflowSchemeIdNameSchema>

export const WorkflowStatusSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The ID of the issue status.' }),
    name: Schema.String.annotate({ description: 'The name of the status in the workflow.' }),
    properties: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description:
            'Additional properties that modify the behavior of issues in this status. Supports the properties <code>jira.issue.editable</code> and <code>issueEditable</code> (deprecated) that indicate whether issues are editable.',
        }),
      ).annotate({
        description:
          'Additional properties that modify the behavior of issues in this status. Supports the properties `jira.issue.editable` and `issueEditable` (deprecated) that indicate whether issues are editable.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'name', 'properties'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of a workflow status.' })
  .annotate({ identifier: 'WorkflowStatus' })

export type WorkflowStatus = Schema.Schema.Type<typeof WorkflowStatusSchema>

export const WorkflowSimpleConditionSchema = Schema.Struct({
  configuration: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'EXPERIMENTAL. The configuration of the transition rule.',
    }),
  ),
  nodeType: Schema.String,
  type: Schema.String.annotate({ description: 'The type of the transition rule.' }),
})
  .annotate({
    description:
      'A workflow transition rule condition. This object returns `nodeType` as `simple`.',
  })
  .annotate({ identifier: 'WorkflowSimpleCondition' })

export type WorkflowSimpleCondition = Schema.Schema.Type<typeof WorkflowSimpleConditionSchema>

type WorkflowConditionType =
  | Schema.Schema.Type<typeof WorkflowSimpleConditionSchema>
  | Schema.Schema.Type<typeof WorkflowCompoundConditionSchema>

export const WorkflowConditionSchema: Schema.Codec<WorkflowConditionType, unknown> = Schema.Union([
  (() => {
    const M0 = WorkflowSimpleConditionSchema
    const M1 = Schema.Struct({ nodeType: Schema.Literal('simple') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.suspend(() => WorkflowCompoundConditionSchema)
    const M1 = Schema.Struct({ nodeType: Schema.Literal('compound') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])
  .annotate({ description: 'The workflow transition rule conditions tree.' })
  .annotate({ identifier: 'WorkflowCondition' })

export type WorkflowCondition = Schema.Schema.Type<typeof WorkflowConditionSchema>

type WorkflowCompoundConditionType = {
  conditions: readonly Schema.Schema.Type<typeof WorkflowConditionSchema>[]
  nodeType: string
  operator: 'AND' | 'OR'
}

export const WorkflowCompoundConditionSchema: Schema.Codec<WorkflowCompoundConditionType, unknown> =
  Schema.Struct({
    conditions: Schema.Array(Schema.suspend(() => WorkflowConditionSchema)).annotate({
      description: 'The list of workflow conditions.',
    }),
    nodeType: Schema.String,
    operator: Schema.Literals(['AND', 'OR']).annotate({
      description: 'The compound condition operator.',
    }),
  })
    .annotate({
      description:
        'A compound workflow transition rule condition. This object returns `nodeType` as `compound`.',
    })
    .annotate({ identifier: 'WorkflowCompoundCondition' })

export type WorkflowCompoundCondition = Schema.Schema.Type<typeof WorkflowCompoundConditionSchema>

export const WorkflowTransitionRuleSchema = Schema.StructWithRest(
  Schema.Struct({
    configuration: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'EXPERIMENTAL. The configuration of the transition rule.',
      }),
    ),
    type: Schema.String.annotate({ description: 'The type of the transition rule.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['configuration', 'type'].includes(key)),
    ),
  )
  .annotate({ description: 'A workflow transition rule.' })
  .annotate({ identifier: 'WorkflowTransitionRule' })

export type WorkflowTransitionRule = Schema.Schema.Type<typeof WorkflowTransitionRuleSchema>

export const WorkflowRulesSchema = Schema.StructWithRest(
  Schema.Struct({
    conditionsTree: Schema.optionalKey(WorkflowConditionSchema),
    postFunctions: Schema.optionalKey(
      Schema.Array(WorkflowTransitionRuleSchema).annotate({
        description: 'The workflow post functions.',
      }),
    ),
    validators: Schema.optionalKey(
      Schema.Array(WorkflowTransitionRuleSchema).annotate({
        description: 'The workflow validators.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['conditionsTree', 'postFunctions', 'validators'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A collection of transition rules.' })
  .annotate({ identifier: 'WorkflowRules' })

export type WorkflowRules = Schema.Schema.Type<typeof WorkflowRulesSchema>

export const TransitionScreenDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The ID of the screen.' }),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the screen.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  )
  .annotate({ description: 'The details of a transition screen.' })
  .annotate({ identifier: 'TransitionScreenDetails' })

export type TransitionScreenDetails = Schema.Schema.Type<typeof TransitionScreenDetailsSchema>

export const TransitionSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.String.annotate({ description: 'The description of the transition.' }),
    from: Schema.Array(
      Schema.String.annotate({ description: 'The statuses the transition can start from.' }),
    ).annotate({ description: 'The statuses the transition can start from.' }),
    id: Schema.String.annotate({ description: 'The ID of the transition.' }),
    name: Schema.String.annotate({ description: 'The name of the transition.' }),
    properties: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({ description: 'The properties of the transition.' }),
      ).annotate({ description: 'The properties of the transition.' }),
    ),
    rules: Schema.optionalKey(WorkflowRulesSchema),
    screen: Schema.optionalKey(TransitionScreenDetailsSchema),
    to: Schema.String.annotate({ description: 'The status the transition goes to.' }),
    type: Schema.Literals(['global', 'initial', 'directed']).annotate({
      description: 'The type of the transition.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'description',
          'from',
          'id',
          'name',
          'properties',
          'rules',
          'screen',
          'to',
          'type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details of a workflow transition.' })
  .annotate({ identifier: 'Transition' })

export type Transition = Schema.Schema.Type<typeof TransitionSchema>

export const WorkflowSchema = Schema.StructWithRest(
  Schema.Struct({
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The creation date of the workflow.' }),
    ),
    description: Schema.String.annotate({ description: 'The description of the workflow.' }),
    hasDraftWorkflow: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the workflow has a draft version.' }),
    ),
    id: PublishedWorkflowIdSchema,
    isDefault: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the default workflow.' }),
    ),
    operations: Schema.optionalKey(WorkflowOperationsSchema),
    projects: Schema.optionalKey(
      Schema.Array(ProjectDetailsSchema).annotate({
        description: 'The projects the workflow is assigned to, through workflow schemes.',
      }),
    ),
    schemes: Schema.optionalKey(
      Schema.Array(WorkflowSchemeIdNameSchema).annotate({
        description: 'The workflow schemes the workflow is assigned to.',
      }),
    ),
    statuses: Schema.optionalKey(
      Schema.Array(WorkflowStatusSchema).annotate({ description: 'The statuses of the workflow.' }),
    ),
    transitions: Schema.optionalKey(
      Schema.Array(TransitionSchema).annotate({ description: 'The transitions of the workflow.' }),
    ),
    updated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The last edited date of the workflow.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'created',
          'description',
          'hasDraftWorkflow',
          'id',
          'isDefault',
          'operations',
          'projects',
          'schemes',
          'statuses',
          'transitions',
          'updated',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about a workflow.' })
  .annotate({ identifier: 'Workflow' })

export type Workflow = Schema.Schema.Type<typeof WorkflowSchema>

export const PageBeanWorkflowSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(WorkflowSchema).annotate({ description: 'The list of items.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanWorkflow' })

export type PageBeanWorkflow = Schema.Schema.Type<typeof PageBeanWorkflowSchema>

export const PageBeanWorkflowSchemeSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(WorkflowSchemeSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanWorkflowScheme' })

export type PageBeanWorkflowScheme = Schema.Schema.Type<typeof PageBeanWorkflowSchemeSchema>

export const WorkflowIdSchema = Schema.StructWithRest(
  Schema.Struct({
    draft: Schema.Boolean.annotate({ description: 'Whether the workflow is in the draft state.' }),
    name: Schema.String.annotate({ description: 'The name of the workflow.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['draft', 'name'].includes(key)),
    ),
  )
  .annotate({ description: 'Properties that identify a workflow.' })
  .annotate({ identifier: 'WorkflowId' })

export type WorkflowId = Schema.Schema.Type<typeof WorkflowIdSchema>

export const WorkflowTransitionRulesSchema = Schema.StructWithRest(
  Schema.Struct({
    conditions: Schema.optionalKey(
      Schema.Array(ConnectWorkflowTransitionRuleSchema).annotate({
        description: 'The list of conditions within the workflow.',
      }),
    ),
    postFunctions: Schema.optionalKey(
      Schema.Array(ConnectWorkflowTransitionRuleSchema).annotate({
        description: 'The list of post functions within the workflow.',
      }),
    ),
    validators: Schema.optionalKey(
      Schema.Array(ConnectWorkflowTransitionRuleSchema).annotate({
        description: 'The list of validators within the workflow.',
      }),
    ),
    workflowId: WorkflowIdSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['conditions', 'postFunctions', 'validators', 'workflowId'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A workflow with transition rules.' })
  .annotate({ identifier: 'WorkflowTransitionRules' })

export type WorkflowTransitionRules = Schema.Schema.Type<typeof WorkflowTransitionRulesSchema>

export const PageBeanWorkflowTransitionRulesSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Schema.optionalKey(
      Schema.Array(WorkflowTransitionRulesSchema).annotate({
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of items.' })
  .annotate({ identifier: 'PageBeanWorkflowTransitionRules' })

export type PageBeanWorkflowTransitionRules = Schema.Schema.Type<
  typeof PageBeanWorkflowTransitionRulesSchema
>

export const PageOfCommentsSchema = Schema.Struct({
  comments: Schema.optionalKey(
    Schema.Array(CommentSchema).annotate({ description: 'The list of comments.', readOnly: true }),
  ),
  maxResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The maximum number of items that could be returned.',
      readOnly: true,
    }),
  ),
  startAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The index of the first item returned.', readOnly: true }),
  ),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of items returned.', readOnly: true }),
  ),
})
  .annotate({ description: 'A page of comments.' })
  .annotate({ identifier: 'PageOfComments' })

export type PageOfComments = Schema.Schema.Type<typeof PageOfCommentsSchema>

export const PageOfDashboardsSchema = Schema.StructWithRest(
  Schema.Struct({
    dashboards: Schema.optionalKey(
      Schema.Array(DashboardSchema).annotate({
        description: 'List of dashboards.',
        readOnly: true,
      }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      }),
    ),
    next: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL of the next page of results, if any.',
        readOnly: true,
      }),
    ),
    prev: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL of the previous page of results, if any.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The index of the first item returned on the page.',
        readOnly: true,
      }),
    ),
    total: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of results on the page.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['dashboards', 'maxResults', 'next', 'prev', 'startAt', 'total'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page containing dashboard details.' })
  .annotate({ identifier: 'PageOfDashboards' })

export type PageOfDashboards = Schema.Schema.Type<typeof PageOfDashboardsSchema>

export const PageOfStatusesSchema = Schema.StructWithRest(
  Schema.Struct({
    isLast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is the last page.' }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of items that could be returned.',
      }),
    ),
    nextPage: Schema.optionalKey(
      Schema.String.annotate({ description: 'The URL of the next page of results, if any.' }),
    ),
    self: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of this page.' })),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The index of the first item returned on the page.' }),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Number of items that satisfy the search.' }),
    ),
    values: Schema.optionalKey(
      Schema.Array(JiraStatusSchema).annotate({ description: 'The list of items.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isLast', 'maxResults', 'nextPage', 'self', 'startAt', 'total', 'values'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PageOfStatuses' })

export type PageOfStatuses = Schema.Schema.Type<typeof PageOfStatusesSchema>

export const WorklogSchema = Schema.Struct({
  author: Schema.optionalKey(
    UserDetailsSchema.annotate({
      description: 'Details of the user who created the worklog.',
      readOnly: true,
    }),
  ),
  comment: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'A comment about the worklog in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/). Optional when creating or updating a worklog.',
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The datetime on which the worklog was created.', readOnly: true }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the worklog record.', readOnly: true }),
  ),
  issueId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the issue this worklog is for.',
      readOnly: true,
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Array(EntityPropertySchema).annotate({
      description:
        'Details of properties for the worklog. Optional when creating or updating a worklog.',
    }),
  ),
  self: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL of the worklog item.',
      readOnly: true,
    }),
  ),
  started: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The datetime on which the worklog effort was started. Required when creating a worklog. Optional when updating a worklog.',
    }),
  ),
  timeSpent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The time spent working on the issue as days (\\#d), hours (\\#h), or minutes (\\#m or \\#). Required when creating a worklog if `timeSpentSeconds` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpentSecond` is provided.",
    }),
  ),
  timeSpentSeconds: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          "The time in seconds spent working on the issue. Required when creating a worklog if `timeSpent` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpent` is provided.",
      }),
  ),
  updateAuthor: Schema.optionalKey(
    UserDetailsSchema.annotate({
      description: 'Details of the user who last updated the worklog.',
      readOnly: true,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The datetime on which the worklog was last updated.',
      readOnly: true,
    }),
  ),
  visibility: Schema.optionalKey(
    VisibilitySchema.annotate({
      description:
        'Details about any restrictions in the visibility of the worklog. Optional when creating or updating a worklog.',
    }),
  ),
})
  .annotate({ description: 'Details of a worklog.' })
  .annotate({ identifier: 'Worklog' })

export type Worklog = Schema.Schema.Type<typeof WorklogSchema>

export const PageOfWorklogsSchema = Schema.Struct({
  maxResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The maximum number of results that could be on the page.',
      readOnly: true,
    }),
  ),
  startAt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The index of the first item returned on the page.',
      readOnly: true,
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of results on the page.',
      readOnly: true,
    }),
  ),
  worklogs: Schema.optionalKey(
    Schema.Array(WorklogSchema).annotate({ description: 'List of worklogs.', readOnly: true }),
  ),
})
  .annotate({ description: 'Paginated list of worklog details' })
  .annotate({ identifier: 'PageOfWorklogs' })

export type PageOfWorklogs = Schema.Schema.Type<typeof PageOfWorklogsSchema>

export const PaginatedResponseCommentSchema = Schema.StructWithRest(
  Schema.Struct({
    maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    results: Schema.optionalKey(Schema.Array(CommentSchema)),
    startAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    total: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['maxResults', 'results', 'startAt', 'total'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PaginatedResponseComment' })

export type PaginatedResponseComment = Schema.Schema.Type<typeof PaginatedResponseCommentSchema>

export const ParsedJqlQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    errors: Schema.optionalKey(
      Schema.Array(Schema.String)
        .check(Schema.isUnique())
        .annotate({ description: 'The list of syntax or validation errors.' }),
    ),
    query: Schema.String.annotate({ description: 'The JQL query that was parsed and validated.' }),
    structure: Schema.optionalKey(
      JqlQuerySchema.annotate({
        description: 'The syntax tree of the query. Empty if the query was invalid.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['errors', 'query', 'structure'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of a parsed JQL query.' })
  .annotate({ identifier: 'ParsedJqlQuery' })

export type ParsedJqlQuery = Schema.Schema.Type<typeof ParsedJqlQuerySchema>

export const ParsedJqlQueriesSchema = Schema.StructWithRest(
  Schema.Struct({
    queries: Schema.Array(ParsedJqlQuerySchema).annotate({
      description: 'A list of parsed JQL queries.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['queries'].includes(key))))
  .annotate({ description: 'A list of parsed JQL queries.' })
  .annotate({ identifier: 'ParsedJqlQueries' })

export type ParsedJqlQueries = Schema.Schema.Type<typeof ParsedJqlQueriesSchema>

export const PermissionGrantSchema = Schema.StructWithRest(
  Schema.Struct({
    holder: Schema.optionalKey(
      PermissionHolderSchema.annotate({
        description:
          'The user or group being granted the permission. It consists of a `type`, a type-dependent `parameter` and a type-dependent `value`. See [Holder object](../api-group-permission-schemes/#holder-object) in *Get all permission schemes* for more information.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the permission granted details.', readOnly: true }),
    ),
    permission: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The permission to grant. This permission can be one of the built-in permissions or a custom permission added by an app. See [Built-in permissions](../api-group-permission-schemes/#built-in-permissions) in *Get all permission schemes* for more information about the built-in permissions. See the [project permission](https://developer.atlassian.com/cloud/jira/platform/modules/project-permission/) and [global permission](https://developer.atlassian.com/cloud/jira/platform/modules/global-permission/) module documentation for more information about custom permissions.',
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the permission granted details.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['holder', 'id', 'permission', 'self'].includes(key)),
    ),
  )
  .annotate({ description: 'Details about a permission granted to a user or group.' })
  .annotate({ identifier: 'PermissionGrant' })

export type PermissionGrant = Schema.Schema.Type<typeof PermissionGrantSchema>

export const PermissionGrantsSchema = Schema.StructWithRest(
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Expand options that include additional permission grant details in the response.',
        readOnly: true,
      }),
    ),
    permissions: Schema.optionalKey(
      Schema.Array(PermissionGrantSchema).annotate({
        description: 'Permission grants list.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['expand', 'permissions'].includes(key)),
    ),
  )
  .annotate({ description: 'List of permission grants.' })
  .annotate({ identifier: 'PermissionGrants' })

export type PermissionGrants = Schema.Schema.Type<typeof PermissionGrantsSchema>

export const PermissionSchemeSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description for the permission scheme.' }),
  ),
  expand: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The expand options available for the permission scheme.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The ID of the permission scheme.', readOnly: true }),
  ),
  name: Schema.String.annotate({
    description: 'The name of the permission scheme. Must be unique.',
  }),
  permissions: Schema.optionalKey(
    Schema.Array(PermissionGrantSchema).annotate({
      description:
        'The permission scheme to create or update. See [About permission schemes and grants](../api-group-permission-schemes/#about-permission-schemes-and-grants) for more information.',
    }),
  ),
  scope: Schema.optionalKey(
    ScopeSchema.annotate({ description: 'The scope of the permission scheme.' }),
  ),
  self: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL of the permission scheme.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Details of a permission scheme.' })
  .annotate({ identifier: 'PermissionScheme' })

export type PermissionScheme = Schema.Schema.Type<typeof PermissionSchemeSchema>

export const PermissionSchemesSchema = Schema.StructWithRest(
  Schema.Struct({
    permissionSchemes: Schema.optionalKey(
      Schema.Array(PermissionSchemeSchema).annotate({
        description: 'Permission schemes list.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['permissionSchemes'].includes(key)),
    ),
  )
  .annotate({ description: 'List of all permission schemes.' })
  .annotate({ identifier: 'PermissionSchemes' })

export type PermissionSchemes = Schema.Schema.Type<typeof PermissionSchemesSchema>

export const UserPermissionSchema = Schema.Struct({
  deprecatedKey: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicate whether the permission key is deprecated. Note that deprecated keys cannot be used in the `permissions parameter of Get my permissions. Deprecated keys are not returned by Get all permissions.`',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the permission.' }),
  ),
  havePermission: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the permission is available to the user in the queried context.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the permission. Either `id` or `key` must be specified. Use [Get all permissions](#api-rest-api-3-permissions-get) to get the list of permissions.',
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The key of the permission. Either `id` or `key` must be specified. Use [Get all permissions](#api-rest-api-3-permissions-get) to get the list of permissions.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the permission.' })),
  type: Schema.optionalKey(
    Schema.Literals(['GLOBAL', 'PROJECT']).annotate({ description: 'The type of the permission.' }),
  ),
})
  .annotate({ description: 'Details of a permission and its availability to a user.' })
  .annotate({ identifier: 'UserPermission' })

export type UserPermission = Schema.Schema.Type<typeof UserPermissionSchema>

export const PermissionsSchema = Schema.StructWithRest(
  Schema.Struct({
    permissions: Schema.optionalKey(
      Schema.Record(Schema.String, UserPermissionSchema).annotate({
        description: 'List of permissions.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['permissions'].includes(key))),
  )
  .annotate({ description: 'Details about permissions.' })
  .annotate({ identifier: 'Permissions' })

export type Permissions = Schema.Schema.Type<typeof PermissionsSchema>

export const PermissionsKeysBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    permissions: Schema.Array(Schema.String).annotate({
      description: 'A list of permission keys.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['permissions'].includes(key))),
  )
  .annotate({ identifier: 'PermissionsKeysBean' })

export type PermissionsKeysBean = Schema.Schema.Type<typeof PermissionsKeysBeanSchema>

export const ProjectIdentifierBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the project.', readOnly: true }),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The key of the project.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'key'].includes(key))),
  )
  .annotate({ description: 'The identifiers for a project.' })
  .annotate({ identifier: 'ProjectIdentifierBean' })

export type ProjectIdentifierBean = Schema.Schema.Type<typeof ProjectIdentifierBeanSchema>

export const PermittedProjectsSchema = Schema.StructWithRest(
  Schema.Struct({
    projects: Schema.optionalKey(
      Schema.Array(ProjectIdentifierBeanSchema).annotate({
        description: 'A list of projects.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['projects'].includes(key))),
  )
  .annotate({ description: 'A list of projects in which a user is granted permissions.' })
  .annotate({ identifier: 'PermittedProjects' })

export type PermittedProjects = Schema.Schema.Type<typeof PermittedProjectsSchema>

export const PriorityIdSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the issue priority.', readOnly: true }),
})
  .annotate({ description: 'The ID of an issue priority.' })
  .annotate({ identifier: 'PriorityId' })

export type PriorityId = Schema.Schema.Type<typeof PriorityIdSchema>

export const ProjectAvatarsSchema = Schema.StructWithRest(
  Schema.Struct({
    custom: Schema.optionalKey(
      Schema.Array(AvatarSchema).annotate({
        description: 'List of avatars added to Jira. These avatars may be deleted.',
        readOnly: true,
      }),
    ),
    system: Schema.optionalKey(
      Schema.Array(AvatarSchema).annotate({
        description: 'List of avatars included with Jira. These avatars cannot be deleted.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['custom', 'system'].includes(key)),
    ),
  )
  .annotate({ description: 'List of project avatars.' })
  .annotate({ identifier: 'ProjectAvatars' })

export type ProjectAvatars = Schema.Schema.Type<typeof ProjectAvatarsSchema>

export const ProjectEmailAddressSchema = Schema.StructWithRest(
  Schema.Struct({
    emailAddress: Schema.optionalKey(Schema.String.annotate({ description: 'The email address.' })),
    emailAddressStatus: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'When using a custom domain, the status of the email address.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['emailAddress', 'emailAddressStatus'].includes(key)),
    ),
  )
  .annotate({ description: "A project's sender email address." })
  .annotate({ identifier: 'ProjectEmailAddress' })

export type ProjectEmailAddress = Schema.Schema.Type<typeof ProjectEmailAddressSchema>

export const ProjectFeatureStateSchema = Schema.StructWithRest(
  Schema.Struct({
    state: Schema.optionalKey(
      Schema.Literals(['ENABLED', 'DISABLED', 'COMING_SOON']).annotate({
        description: 'The feature state.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['state'].includes(key))))
  .annotate({ description: 'Details of the feature state.' })
  .annotate({ identifier: 'ProjectFeatureState' })

export type ProjectFeatureState = Schema.Schema.Type<typeof ProjectFeatureStateSchema>

export const ProjectIdentifiersSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The ID of the created project.', readOnly: true }),
    key: Schema.String.annotate({ description: 'The key of the created project.', readOnly: true }),
    self: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL of the created project.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'key', 'self'].includes(key)),
    ),
  )
  .annotate({ description: 'Identifiers for a project.' })
  .annotate({ identifier: 'ProjectIdentifiers' })

export type ProjectIdentifiers = Schema.Schema.Type<typeof ProjectIdentifiersSchema>

export const ProjectIdsSchema = Schema.StructWithRest(
  Schema.Struct({
    projectIds: Schema.Array(Schema.String.annotate({ writeOnly: true })).annotate({
      description: 'The IDs of projects.',
      writeOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['projectIds'].includes(key))),
  )
  .annotate({ description: 'A list of project IDs.' })
  .annotate({ identifier: 'ProjectIds' })

export type ProjectIds = Schema.Schema.Type<typeof ProjectIdsSchema>

export const SecurityLevelSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the issue level security item.',
        readOnly: true,
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ID of the issue level security item.',
        readOnly: true,
      }),
    ),
    isDefault: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the issue level security item is the default.',
        readOnly: true,
      }),
    ),
    issueSecuritySchemeId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ID of the issue level security scheme.',
        readOnly: true,
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the issue level security item.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL of the issue level security item.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['description', 'id', 'isDefault', 'issueSecuritySchemeId', 'name', 'self'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details of an issue level security item.' })
  .annotate({ identifier: 'SecurityLevel' })

export type SecurityLevel = Schema.Schema.Type<typeof SecurityLevelSchema>

export const ProjectIssueSecurityLevelsSchema = Schema.StructWithRest(
  Schema.Struct({
    levels: Schema.Array(SecurityLevelSchema).annotate({
      description: 'Issue level security items list.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['levels'].includes(key))))
  .annotate({ description: 'List of issue level security items in a project.' })
  .annotate({ identifier: 'ProjectIssueSecurityLevels' })

export type ProjectIssueSecurityLevels = Schema.Schema.Type<typeof ProjectIssueSecurityLevelsSchema>

export const ProjectIssueTypesHierarchyLevelSchema = Schema.StructWithRest(
  Schema.Struct({
    entityId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description:
          'The ID of the issue type hierarchy level. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
        readOnly: true,
      }),
    ),
    issueTypes: Schema.optionalKey(
      Schema.Array(IssueTypeInfoSchema).annotate({
        description: 'The list of issue types in the hierarchy level.',
        readOnly: true,
      }),
    ),
    level: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The level of the issue type hierarchy level.',
        readOnly: true,
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the issue type hierarchy level.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['entityId', 'issueTypes', 'level', 'name'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of an issue type hierarchy level.' })
  .annotate({ identifier: 'ProjectIssueTypesHierarchyLevel' })

export type ProjectIssueTypesHierarchyLevel = Schema.Schema.Type<
  typeof ProjectIssueTypesHierarchyLevelSchema
>

export const ProjectIssueTypeHierarchySchema = Schema.StructWithRest(
  Schema.Struct({
    hierarchy: Schema.optionalKey(
      Schema.Array(ProjectIssueTypesHierarchyLevelSchema).annotate({
        description: 'Details of an issue type hierarchy level.',
        readOnly: true,
      }),
    ),
    projectId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the project.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['hierarchy', 'projectId'].includes(key)),
    ),
  )
  .annotate({ description: 'The hierarchy of issue types within a project.' })
  .annotate({ identifier: 'ProjectIssueTypeHierarchy' })

export type ProjectIssueTypeHierarchy = Schema.Schema.Type<typeof ProjectIssueTypeHierarchySchema>

export const ProjectIssueTypeMappingSchema = Schema.StructWithRest(
  Schema.Struct({
    issueTypeId: Schema.String.annotate({
      description: 'The ID of the issue type.',
      writeOnly: true,
    }),
    projectId: Schema.String.annotate({ description: 'The ID of the project.', writeOnly: true }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['issueTypeId', 'projectId'].includes(key)),
    ),
  )
  .annotate({ description: 'The project and issue type mapping.', writeOnly: true })
  .annotate({ identifier: 'ProjectIssueTypeMapping' })

export type ProjectIssueTypeMapping = Schema.Schema.Type<typeof ProjectIssueTypeMappingSchema>

export const ProjectIssueTypeMappingsSchema = Schema.StructWithRest(
  Schema.Struct({
    mappings: Schema.Array(ProjectIssueTypeMappingSchema).annotate({
      description: 'The project and issue type mappings.',
      writeOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['mappings'].includes(key))),
  )
  .annotate({ description: 'The project and issue type mappings.' })
  .annotate({ identifier: 'ProjectIssueTypeMappings' })

export type ProjectIssueTypeMappings = Schema.Schema.Type<typeof ProjectIssueTypeMappingsSchema>

export const ProjectRoleActorsUpdateBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    categorisedActors: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
        description:
          'The actors to add to the project role.\n\nAdd groups using:\n\n *  `atlassian-group-role-actor` and a list of group names.\n *  `atlassian-group-role-actor-id` and a list of group IDs.\n\nAs a group\'s name can change, use of `atlassian-group-role-actor-id` is recommended. For example, `"atlassian-group-role-actor-id":["eef79f81-0b89-4fca-a736-4be531a10869","77f6ab39-e755-4570-a6ae-2d7a8df0bcb8"]`.\n\nAdd users using `atlassian-user-role-actor` and a list of account IDs. For example, `"atlassian-user-role-actor":["12345678-9abc-def1-2345-6789abcdef12", "abcdef12-3456-789a-bcde-f123456789ab"]`.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The ID of the project role. Use [Get all project roles](#api-rest-api-3-role-get) to get a list of project role IDs.',
          readOnly: true,
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['categorisedActors', 'id'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ProjectRoleActorsUpdateBean' })

export type ProjectRoleActorsUpdateBean = Schema.Schema.Type<
  typeof ProjectRoleActorsUpdateBeanSchema
>

export const ProjectRoleDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    admin: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether this role is the admin role for the project.',
        readOnly: true,
      }),
    ),
    default: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether this role is the default role for the project.',
        readOnly: true,
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the project role.',
        readOnly: true,
      }),
    ),
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the project role.', readOnly: true }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the project role.' }),
    ),
    roleConfigurable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the roles are configurable for this project.',
        readOnly: true,
      }),
    ),
    scope: Schema.optionalKey(
      ScopeSchema.annotate({
        description:
          'The scope of the role. Indicated for roles associated with [next-gen projects](https://confluence.atlassian.com/x/loMyO).',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL the project role details.',
        readOnly: true,
      }),
    ),
    translatedName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The translated name of the project role.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'admin',
          'default',
          'description',
          'id',
          'name',
          'roleConfigurable',
          'scope',
          'self',
          'translatedName',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about a project role.' })
  .annotate({ identifier: 'ProjectRoleDetails' })

export type ProjectRoleDetails = Schema.Schema.Type<typeof ProjectRoleDetailsSchema>

export const ProjectTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    color: Schema.optionalKey(
      Schema.String.annotate({ description: 'The color of the project type.', readOnly: true }),
    ),
    descriptionI18nKey: Schema.optionalKey(
      Schema.String.annotate({
        description: "The key of the project type's description.",
        readOnly: true,
      }),
    ),
    formattedKey: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The formatted key of the project type.',
        readOnly: true,
      }),
    ),
    icon: Schema.optionalKey(
      Schema.String.annotate({ description: 'The icon of the project type.', readOnly: true }),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The key of the project type.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['color', 'descriptionI18nKey', 'formattedKey', 'icon', 'key'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about a project type.' })
  .annotate({ identifier: 'ProjectType' })

export type ProjectType = Schema.Schema.Type<typeof ProjectTypeSchema>

export const PropertyKeySchema = Schema.StructWithRest(
  Schema.Struct({
    key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The key of the property.', readOnly: true }),
    ),
    self: Schema.optionalKey(
      Schema.String.annotate({ description: 'The URL of the property.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['key', 'self'].includes(key))),
  )
  .annotate({ description: 'Property key details.' })
  .annotate({ identifier: 'PropertyKey' })

export type PropertyKey = Schema.Schema.Type<typeof PropertyKeySchema>

export const PropertyKeysSchema = Schema.StructWithRest(
  Schema.Struct({
    keys: Schema.optionalKey(
      Schema.Array(PropertyKeySchema).annotate({
        description: 'Property key details.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['keys'].includes(key))))
  .annotate({ description: 'List of property keys.' })
  .annotate({ identifier: 'PropertyKeys' })

export type PropertyKeys = Schema.Schema.Type<typeof PropertyKeysSchema>

export const StatusMappingSchema = Schema.StructWithRest(
  Schema.Struct({
    issueTypeId: Schema.String.annotate({ description: 'The ID of the issue type.' }),
    newStatusId: Schema.String.annotate({ description: 'The ID of the new status.' }),
    statusId: Schema.String.annotate({ description: 'The ID of the status.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['issueTypeId', 'newStatusId', 'statusId'].includes(key)),
    ),
  )
  .annotate({
    description: 'Details about the mapping from a status to a new status for an issue type.',
  })
  .annotate({ identifier: 'StatusMapping' })

export type StatusMapping = Schema.Schema.Type<typeof StatusMappingSchema>

export const PublishDraftWorkflowSchemeSchema = Schema.StructWithRest(
  Schema.Struct({
    statusMappings: Schema.optionalKey(
      Schema.Array(StatusMappingSchema)
        .check(Schema.isUnique())
        .annotate({ description: 'Mappings of statuses to new statuses for issue types.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['statusMappings'].includes(key)),
    ),
  )
  .annotate({
    description: 'Details about the status mappings for publishing a draft workflow scheme.',
  })
  .annotate({ identifier: 'PublishDraftWorkflowScheme' })

export type PublishDraftWorkflowScheme = Schema.Schema.Type<typeof PublishDraftWorkflowSchemeSchema>

export const StatusSchema = Schema.Struct({
  icon: Schema.optionalKey(
    IconSchema.annotate({
      description:
        'Details of the icon representing the status. If not provided, no status icon displays in Jira.',
    }),
  ),
  resolved: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the item is resolved. If set to "true", the link to the issue is displayed in a strikethrough font, otherwise the link displays in normal font.',
    }),
  ),
})
  .annotate({ description: 'The status of the item.' })
  .annotate({ identifier: 'Status' })

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const RemoteObjectSchema = Schema.Struct({
  icon: Schema.optionalKey(
    IconSchema.annotate({
      description:
        'Details of the icon for the item. If no icon is defined, the default link icon is used in Jira.',
    }),
  ),
  status: Schema.optionalKey(StatusSchema.annotate({ description: 'The status of the item.' })),
  summary: Schema.optionalKey(
    Schema.String.annotate({ description: 'The summary details of the item.' }),
  ),
  title: Schema.String.annotate({ description: 'The title of the item.' }),
  url: Schema.String.annotate({ description: 'The URL of the item.' }),
})
  .annotate({ description: 'The linked item.' })
  .annotate({ identifier: 'RemoteObject' })

export type RemoteObject = Schema.Schema.Type<typeof RemoteObjectSchema>

export const RemoteIssueLinkSchema = Schema.StructWithRest(
  Schema.Struct({
    application: Schema.optionalKey(
      ApplicationSchema.annotate({
        description: 'Details of the remote application the linked item is in.',
      }),
    ),
    globalId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The global ID of the link, such as the ID of the item on the remote system.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the link.' }),
    ),
    object: Schema.optionalKey(
      RemoteObjectSchema.annotate({ description: 'Details of the item linked to.' }),
    ),
    relationship: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Description of the relationship between the issue and the linked item.',
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the link.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['application', 'globalId', 'id', 'object', 'relationship', 'self'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details of an issue remote link.' })
  .annotate({ identifier: 'RemoteIssueLink' })

export type RemoteIssueLink = Schema.Schema.Type<typeof RemoteIssueLinkSchema>

export const RemoteIssueLinkIdentifiesSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The ID of the remote issue link, such as the ID of the item on the remote system.',
          readOnly: true,
        }),
    ),
    self: Schema.optionalKey(
      Schema.String.annotate({ description: 'The URL of the remote issue link.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'self'].includes(key))),
  )
  .annotate({
    description: 'Details of the identifiers for a created or updated remote issue link.',
  })
  .annotate({ identifier: 'RemoteIssueLinkIdentifies' })

export type RemoteIssueLinkIdentifies = Schema.Schema.Type<typeof RemoteIssueLinkIdentifiesSchema>

export const RemoteIssueLinkRequestSchema = Schema.Struct({
  application: Schema.optionalKey(
    ApplicationSchema.annotate({
      description: 'Details of the remote application the linked item is in. For example, trello.',
    }),
  ),
  globalId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An identifier for the remote item in the remote system. For example, the global ID for a remote item in Confluence would consist of the app ID and page ID, like this: `appId=456&pageId=123`.\n\nSetting this field enables the remote issue link details to be updated or deleted using remote system and item details as the record identifier, rather than using the record's Jira ID.\n\nThe maximum length is 255 characters.",
    }),
  ),
  object: RemoteObjectSchema.annotate({ description: 'Details of the item linked to.' }),
  relationship: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Description of the relationship between the issue and the linked item. If not set, the relationship description "links to" is used in Jira.',
    }),
  ),
})
  .annotate({ description: 'Details of a remote issue link.' })
  .annotate({ identifier: 'RemoteIssueLinkRequest' })

export type RemoteIssueLinkRequest = Schema.Schema.Type<typeof RemoteIssueLinkRequestSchema>

export const SimpleErrorCollectionSchema = Schema.StructWithRest(
  Schema.Struct({
    errorMessages: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of error messages produced by this operation. For example, "input parameter \'key\' must be provided"',
      }),
    ),
    errors: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'The list of errors by parameter returned by the operation. For example,"projectKey": "Project keys must start with an uppercase letter, followed by one or more uppercase alphanumeric characters."',
      }),
    ),
    httpStatusCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['errorMessages', 'errors', 'httpStatusCode'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SimpleErrorCollection' })

export type SimpleErrorCollection = Schema.Schema.Type<typeof SimpleErrorCollectionSchema>

export const RemoveOptionFromIssuesResultSchema = Schema.StructWithRest(
  Schema.Struct({
    errors: Schema.optionalKey(
      SimpleErrorCollectionSchema.annotate({
        description:
          'A collection of errors related to unchanged issues. The collection size is limited, which means not all errors may be returned.',
      }),
    ),
    modifiedIssues: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({ description: 'The IDs of the modified issues.' }),
    ),
    unmodifiedIssues: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({
        description:
          'The IDs of the unchanged issues, those issues where errors prevent modification.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['errors', 'modifiedIssues', 'unmodifiedIssues'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RemoveOptionFromIssuesResult' })

export type RemoveOptionFromIssuesResult = Schema.Schema.Type<
  typeof RemoveOptionFromIssuesResultSchema
>

export const ReorderIssuePrioritiesSchema = Schema.StructWithRest(
  Schema.Struct({
    after: Schema.optionalKey(
      Schema.String.annotate({
        description: "The ID of the priority. Required if `position` isn't provided.",
        writeOnly: true,
      }),
    ),
    ids: Schema.Array(Schema.String.annotate({ writeOnly: true })).annotate({
      description: 'The list of issue IDs to be reordered. Cannot contain duplicates nor after ID.',
      writeOnly: true,
    }),
    position: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The position for issue priorities to be moved to. Required if `after` isn't provided.",
        writeOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['after', 'ids', 'position'].includes(key)),
    ),
  )
  .annotate({ description: 'Change the order of issue priorities.' })
  .annotate({ identifier: 'ReorderIssuePriorities' })

export type ReorderIssuePriorities = Schema.Schema.Type<typeof ReorderIssuePrioritiesSchema>

export const ReorderIssueResolutionsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    after: Schema.optionalKey(
      Schema.String.annotate({
        description: "The ID of the resolution. Required if `position` isn't provided.",
        writeOnly: true,
      }),
    ),
    ids: Schema.Array(Schema.String.annotate({ writeOnly: true })).annotate({
      description:
        'The list of resolution IDs to be reordered. Cannot contain duplicates nor after ID.',
      writeOnly: true,
    }),
    position: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The position for issue resolutions to be moved to. Required if `after` isn't provided.",
        writeOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['after', 'ids', 'position'].includes(key)),
    ),
  )
  .annotate({ description: 'Change the order of issue resolutions.' })
  .annotate({ identifier: 'ReorderIssueResolutionsRequest' })

export type ReorderIssueResolutionsRequest = Schema.Schema.Type<
  typeof ReorderIssueResolutionsRequestSchema
>

export const ResolutionSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the issue resolution.' }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ID of the issue resolution.' }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the issue resolution.' }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the issue resolution.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'id', 'name', 'self'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of an issue resolution.' })
  .annotate({ identifier: 'Resolution' })

export type Resolution = Schema.Schema.Type<typeof ResolutionSchema>

export const ResolutionIdSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the issue resolution.', readOnly: true }),
})
  .annotate({ description: 'The ID of an issue resolution.' })
  .annotate({ identifier: 'ResolutionId' })

export type ResolutionId = Schema.Schema.Type<typeof ResolutionIdSchema>

export const RichTextSchema = Schema.Struct({
  empty: Schema.optionalKey(Schema.Boolean),
  emptyAdf: Schema.optionalKey(Schema.Boolean),
  finalised: Schema.optionalKey(Schema.Boolean),
  valueSet: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'RichText' })

export type RichText = Schema.Schema.Type<typeof RichTextSchema>

export const SanitizedJqlQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    accountId: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ),
      ).annotate({
        description: 'The account ID of the user for whom sanitization was performed.',
      }),
    ),
    errors: Schema.optionalKey(
      ErrorCollectionSchema.annotate({ description: 'The list of errors.' }),
    ),
    initialQuery: Schema.optionalKey(Schema.String.annotate({ description: 'The initial query.' })),
    sanitizedQuery: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The sanitized query, if there were no errors.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['accountId', 'errors', 'initialQuery', 'sanitizedQuery'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details of the sanitized JQL query.' })
  .annotate({ identifier: 'SanitizedJqlQuery' })

export type SanitizedJqlQuery = Schema.Schema.Type<typeof SanitizedJqlQuerySchema>

export const SanitizedJqlQueriesSchema = Schema.StructWithRest(
  Schema.Struct({
    queries: Schema.optionalKey(
      Schema.Array(SanitizedJqlQuerySchema).annotate({
        description: 'The list of sanitized JQL queries.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['queries'].includes(key))))
  .annotate({ description: 'The sanitized JQL queries for the given account IDs.' })
  .annotate({ identifier: 'SanitizedJqlQueries' })

export type SanitizedJqlQueries = Schema.Schema.Type<typeof SanitizedJqlQueriesSchema>

export const ScreenDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the screen. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    name: Schema.String.annotate({
      description:
        'The name of the screen. The name must be unique. The maximum length is 255 characters.',
      writeOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'name'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of a screen.' })
  .annotate({ identifier: 'ScreenDetails' })

export type ScreenDetails = Schema.Schema.Type<typeof ScreenDetailsSchema>

export const ScreenSchemeDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the screen scheme. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    name: Schema.String.annotate({
      description:
        'The name of the screen scheme. The name must be unique. The maximum length is 255 characters.',
      writeOnly: true,
    }),
    screens: ScreenTypesSchema.annotate({
      description:
        'The IDs of the screens for the screen types of the screen scheme. Only screens used in classic projects are accepted.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'name', 'screens'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of a screen scheme.' })
  .annotate({ identifier: 'ScreenSchemeDetails' })

export type ScreenSchemeDetails = Schema.Schema.Type<typeof ScreenSchemeDetailsSchema>

export const ScreenSchemeIdSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The ID of the screen scheme.', readOnly: true }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))
  .annotate({ description: 'The ID of a screen scheme.' })
  .annotate({ identifier: 'ScreenSchemeId' })

export type ScreenSchemeId = Schema.Schema.Type<typeof ScreenSchemeIdSchema>

export const ScreenableFieldSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ID of the screen tab field.', readOnly: true }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the screen tab field. Required on create and update. The maximum length is 255 characters.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  )
  .annotate({ description: 'A screen tab field.' })
  .annotate({ identifier: 'ScreenableField' })

export type ScreenableField = Schema.Schema.Type<typeof ScreenableFieldSchema>

export const SearchAutoCompleteFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    includeCollapsedFields: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Include collapsed fields for fields that have non-unique names.' }),
    projectIds: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({
        description: 'List of project IDs used to filter the visible field details returned.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['includeCollapsedFields', 'projectIds'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of how to filter and list search auto complete information.' })
  .annotate({ identifier: 'SearchAutoCompleteFilter' })

export type SearchAutoCompleteFilter = Schema.Schema.Type<typeof SearchAutoCompleteFilterSchema>

export const SearchRequestBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "Use [expand](em>#expansion) to include additional information about issues in the response. Note that, unlike the majority of instances where `expand` is specified, `expand` is defined as a list of values. The expand options are:\n\n *  `renderedFields` Returns field values rendered in HTML format.\n *  `names` Returns the display name of each field.\n *  `schema` Returns the schema describing a field type.\n *  `transitions` Returns all possible transitions for the issue.\n *  `operations` Returns all possible operations for the issue.\n *  `editmeta` Returns information about how each field can be edited.\n *  `changelog` Returns a list of recent updates to an issue, sorted by date, starting from the most recent.\n *  `versionedRepresentations` Instead of `fields`, returns `versionedRepresentations` a JSON array containing each version of a field's value, with the highest numbered item representing the most recent version.",
      }),
    ),
    fields: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'A list of fields to return for each issue, use it to retrieve a subset of fields. This parameter accepts a comma-separated list. Expand options include:\n\n *  `*all` Returns all fields.\n *  `*navigable` Returns navigable fields.\n *  Any issue field, prefixed with a minus to exclude.\n\nThe default is `*navigable`.\n\nExamples:\n\n *  `summary,comment` Returns the summary and comments fields only.\n *  `-description` Returns all navigable (default) fields except description.\n *  `*all,-comment` Returns all fields except comments.\n\nMultiple `fields` parameters can be included in a request.\n\nNote: All navigable fields are returned by default. This differs from [GET issue](#api-rest-api-3-issue-issueIdOrKey-get) where the default is all fields.',
      }),
    ),
    fieldsByKeys: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Reference fields by their key (rather than ID). The default is `false`.',
      }),
    ),
    jql: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A [JQL](https://confluence.atlassian.com/x/egORLQ) expression.',
      }),
    ),
    maxResults: Schema.Number.check(Schema.isInt32())
      .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
      .annotate({ description: 'The maximum number of items to return per page.' }),
    properties: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'A list of up to 5 issue properties to include in the results. This parameter accepts a comma-separated list.',
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The index of the first item to return in the page of results (page offset). The base index is `0`.',
      }),
    ),
    validateQuery: Schema.optionalKey(
      Schema.Literals(['strict', 'warn', 'none', 'true', 'false']).annotate({
        description:
          'Determines how to validate the JQL query and treat the validation results. Supported values:\n\n *  `strict` Returns a 400 response code if any errors are found, along with a list of all errors (and warnings).\n *  `warn` Returns all errors as warnings.\n *  `none` No validation is performed.\n *  `true` *Deprecated* A legacy synonym for `strict`.\n *  `false` *Deprecated* A legacy synonym for `warn`.\n\nThe default is `strict`.\n\nNote: If the JQL is not correctly formed a 400 response code is returned, regardless of the `validateQuery` value.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'expand',
          'fields',
          'fieldsByKeys',
          'jql',
          'maxResults',
          'properties',
          'startAt',
          'validateQuery',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SearchRequestBean' })

export type SearchRequestBean = Schema.Schema.Type<typeof SearchRequestBeanSchema>

export const SearchResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Expand options that include additional search result details in the response.',
        readOnly: true,
      }),
    ),
    issues: Schema.optionalKey(
      Schema.Array(IssueBeanSchema).annotate({
        description: 'The list of issues found by the search.',
        readOnly: true,
      }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      }),
    ),
    names: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String.annotate({ readOnly: true })).annotate({
        description: 'The ID and name of each field in the search results.',
        readOnly: true,
      }),
    ),
    schema: Schema.optionalKey(
      Schema.Record(Schema.String, JsonTypeBeanSchema).annotate({
        description: 'The schema describing the field types in the search results.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The index of the first item returned on the page.',
        readOnly: true,
      }),
    ),
    total: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of results on the page.',
        readOnly: true,
      }),
    ),
    warningMessages: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ readOnly: true })).annotate({
        description: 'Any warnings related to the JQL query.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'expand',
          'issues',
          'maxResults',
          'names',
          'schema',
          'startAt',
          'total',
          'warningMessages',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The result of a JQL search.' })
  .annotate({ identifier: 'SearchResults' })

export type SearchResults = Schema.Schema.Type<typeof SearchResultsSchema>

export const SecuritySchemeSchema = Schema.StructWithRest(
  Schema.Struct({
    defaultSecurityLevelId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the default security level.', readOnly: true }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the issue security scheme.',
        readOnly: true,
      }),
    ),
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the issue security scheme.', readOnly: true }),
    ),
    levels: Schema.optionalKey(Schema.Array(SecurityLevelSchema)),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the issue security scheme.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL of the issue security scheme.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['defaultSecurityLevelId', 'description', 'id', 'levels', 'name', 'self'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about a security scheme.' })
  .annotate({ identifier: 'SecurityScheme' })

export type SecurityScheme = Schema.Schema.Type<typeof SecuritySchemeSchema>

export const SecuritySchemesSchema = Schema.StructWithRest(
  Schema.Struct({
    issueSecuritySchemes: Schema.optionalKey(
      Schema.Array(SecuritySchemeSchema).annotate({
        description: 'List of security schemes.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['issueSecuritySchemes'].includes(key)),
    ),
  )
  .annotate({ description: 'List of security schemes.' })
  .annotate({ identifier: 'SecuritySchemes' })

export type SecuritySchemes = Schema.Schema.Type<typeof SecuritySchemesSchema>

export const ServerInformationSchema = Schema.StructWithRest(
  Schema.Struct({
    baseUrl: Schema.optionalKey(
      Schema.String.annotate({ description: 'The base URL of the Jira instance.' }),
    ),
    buildDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp when the Jira version was built.' }),
    ),
    buildNumber: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The build number of the Jira version.',
      }),
    ),
    deploymentType: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The type of server deployment. This is always returned as *Cloud*.',
      }),
    ),
    healthChecks: Schema.optionalKey(
      Schema.Array(HealthCheckResultSchema).annotate({
        description: 'Jira instance health check results. Deprecated and no longer returned.',
      }),
    ),
    scmInfo: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the Jira version.' }),
    ),
    serverTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The time in Jira when this request was responded to.' }),
    ),
    serverTitle: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the Jira instance.' }),
    ),
    version: Schema.optionalKey(Schema.String.annotate({ description: 'The version of Jira.' })),
    versionNumbers: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'The major, minor, and revision version numbers of the Jira version.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'baseUrl',
          'buildDate',
          'buildNumber',
          'deploymentType',
          'healthChecks',
          'scmInfo',
          'serverTime',
          'serverTitle',
          'version',
          'versionNumbers',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about the Jira instance.' })
  .annotate({ identifier: 'ServerInformation' })

export type ServerInformation = Schema.Schema.Type<typeof ServerInformationSchema>

export const ServiceManagementNavigationInfoSchema = Schema.Struct({
  queueCategory: Schema.optionalKey(Schema.String),
  queueId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  queueName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ServiceManagementNavigationInfo' })

export type ServiceManagementNavigationInfo = Schema.Schema.Type<
  typeof ServiceManagementNavigationInfoSchema
>

export const SetDefaultPriorityRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description:
        'The ID of the new default issue priority. Must be an existing ID or null. Setting this to null erases the default priority setting.',
      writeOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))
  .annotate({ description: 'The new default issue priority.' })
  .annotate({ identifier: 'SetDefaultPriorityRequest' })

export type SetDefaultPriorityRequest = Schema.Schema.Type<typeof SetDefaultPriorityRequestSchema>

export const SetDefaultResolutionRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description:
        'The ID of the new default issue resolution. Must be an existing ID or null. Setting this to null erases the default resolution setting.',
      writeOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))
  .annotate({ description: 'The new default issue resolution.' })
  .annotate({ identifier: 'SetDefaultResolutionRequest' })

export type SetDefaultResolutionRequest = Schema.Schema.Type<
  typeof SetDefaultResolutionRequestSchema
>

export const SharePermissionInputBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    accountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The user account ID that the filter is shared with. For a request, specify the `accountId` property for the user.',
      }),
    ),
    groupId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The ID of the group, which uniquely identifies the group across all Atlassian products.For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*. Cannot be provided with `groupname`.',
      }),
    ),
    groupname: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the group to share the filter with. Set `type` to `group`. Please note that the name of a group is mutable, to reliably identify a group use `groupId`.',
      }),
    ),
    projectId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ID of the project to share the filter with. Set `type` to `project`.',
      }),
    ),
    projectRoleId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The ID of the project role to share the filter with. Set `type` to `projectRole` and the `projectId` for the project that the role is in.',
      }),
    ),
    rights: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The rights for the share permission.',
      }),
    ),
    type: Schema.Literals([
      'user',
      'project',
      'group',
      'projectRole',
      'global',
      'authenticated',
    ]).annotate({
      description:
        'The type of the share permission.Specify the type as follows:\n\n *  `user` Share with a user.\n *  `group` Share with a group. Specify `groupname` as well.\n *  `project` Share with a project. Specify `projectId` as well.\n *  `projectRole` Share with a project role in a project. Specify `projectId` and `projectRoleId` as well.\n *  `global` Share globally, including anonymous users. If set, this type overrides all existing share permissions and must be deleted before any non-global share permissions is set.\n *  `authenticated` Share with all logged-in users. This shows as `loggedin` in the response. If set, this type overrides all existing share permissions and must be deleted before any non-global share permissions is set.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountId',
          'groupId',
          'groupname',
          'projectId',
          'projectRoleId',
          'rights',
          'type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SharePermissionInputBean' })

export type SharePermissionInputBean = Schema.Schema.Type<typeof SharePermissionInputBeanSchema>

export const SimpleApplicationPropertyBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ID of the application property.' }),
    ),
    value: Schema.optionalKey(Schema.String.annotate({ description: 'The new value.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'value'].includes(key))),
  )
  .annotate({ identifier: 'SimpleApplicationPropertyBean' })

export type SimpleApplicationPropertyBean = Schema.Schema.Type<
  typeof SimpleApplicationPropertyBeanSchema
>

export const SoftwareNavigationInfoSchema = Schema.Struct({
  boardId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  boardName: Schema.optionalKey(Schema.String),
  simpleBoard: Schema.optionalKey(Schema.Boolean),
  totalBoardsInProject: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ identifier: 'SoftwareNavigationInfo' })

export type SoftwareNavigationInfo = Schema.Schema.Type<typeof SoftwareNavigationInfoSchema>

export const StatusCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the status.' }),
    ),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The name of the status.' }),
    statusCategory: Schema.Literals(['TODO', 'IN_PROGRESS', 'DONE']).annotate({
      description: 'The category of the status.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'name', 'statusCategory'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of the status being created.' })
  .annotate({ identifier: 'StatusCreate' })

export type StatusCreate = Schema.Schema.Type<typeof StatusCreateSchema>

export const StatusCreateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    scope: StatusScopeSchema,
    statuses: Schema.Array(StatusCreateSchema).annotate({
      description: 'Details of the statuses being created.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['scope', 'statuses'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of the statuses being created and their scope.' })
  .annotate({ identifier: 'StatusCreateRequest' })

export type StatusCreateRequest = Schema.Schema.Type<typeof StatusCreateRequestSchema>

export const StatusUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the status.' }),
    ),
    id: Schema.String.annotate({ description: 'The ID of the status.' }),
    name: Schema.String.annotate({ description: 'The name of the status.' }),
    statusCategory: Schema.Literals(['TODO', 'IN_PROGRESS', 'DONE']).annotate({
      description: 'The category of the status.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['description', 'id', 'name', 'statusCategory'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details of the status being updated.' })
  .annotate({ identifier: 'StatusUpdate' })

export type StatusUpdate = Schema.Schema.Type<typeof StatusUpdateSchema>

export const StatusUpdateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    statuses: Schema.optionalKey(
      Schema.Array(StatusUpdateSchema).annotate({
        description: 'The list of statuses that will be updated.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['statuses'].includes(key))),
  )
  .annotate({ description: 'The list of statuses that will be updated.' })
  .annotate({ identifier: 'StatusUpdateRequest' })

export type StatusUpdateRequest = Schema.Schema.Type<typeof StatusUpdateRequestSchema>

export const StringListSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(Schema.makeFilter((input) => Object.keys(input).length === 0))
  .annotate({ identifier: 'StringList' })

export type StringList = Schema.Schema.Type<typeof StringListSchema>

export const SystemAvatarsSchema = Schema.StructWithRest(
  Schema.Struct({
    system: Schema.optionalKey(
      Schema.Array(AvatarSchema).annotate({
        description: 'A list of avatar details.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['system'].includes(key))))
  .annotate({ description: 'List of system avatars.' })
  .annotate({ identifier: 'SystemAvatars' })

export type SystemAvatars = Schema.Schema.Type<typeof SystemAvatarsSchema>

export const TaskProgressBeanObjectSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the task.' }),
    ),
    elapsedRuntime: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The execution time of the task, in milliseconds.' }),
    finished: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'A timestamp recording when the task was finished.' }),
    ),
    id: Schema.String.annotate({ description: 'The ID of the task.' }),
    lastUpdate: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'A timestamp recording when the task progress was last updated.' }),
    message: Schema.optionalKey(
      Schema.String.annotate({ description: 'Information about the progress of the task.' }),
    ),
    progress: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The progress of the task, as a percentage complete.' }),
    result: Schema.optionalKey(
      Schema.Unknown.annotate({ description: 'The result of the task execution.' }),
    ),
    self: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL of the task.',
    }),
    started: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'A timestamp recording when the task was started.' }),
    ),
    status: Schema.Literals([
      'ENQUEUED',
      'RUNNING',
      'COMPLETE',
      'FAILED',
      'CANCEL_REQUESTED',
      'CANCELLED',
      'DEAD',
    ]).annotate({ description: 'The status of the task.' }),
    submitted: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'A timestamp recording when the task was submitted.' }),
    submittedBy: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The ID of the user who submitted the task.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'description',
          'elapsedRuntime',
          'finished',
          'id',
          'lastUpdate',
          'message',
          'progress',
          'result',
          'self',
          'started',
          'status',
          'submitted',
          'submittedBy',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about a task.' })
  .annotate({ identifier: 'TaskProgressBeanObject' })

export type TaskProgressBeanObject = Schema.Schema.Type<typeof TaskProgressBeanObjectSchema>

export const TaskProgressBeanRemoveOptionFromIssuesResultSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the task.' }),
    ),
    elapsedRuntime: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The execution time of the task, in milliseconds.' }),
    finished: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'A timestamp recording when the task was finished.' }),
    ),
    id: Schema.String.annotate({ description: 'The ID of the task.' }),
    lastUpdate: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'A timestamp recording when the task progress was last updated.' }),
    message: Schema.optionalKey(
      Schema.String.annotate({ description: 'Information about the progress of the task.' }),
    ),
    progress: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The progress of the task, as a percentage complete.' }),
    result: Schema.optionalKey(
      RemoveOptionFromIssuesResultSchema.annotate({
        description: 'The result of the task execution.',
      }),
    ),
    self: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL of the task.',
    }),
    started: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'A timestamp recording when the task was started.' }),
    ),
    status: Schema.Literals([
      'ENQUEUED',
      'RUNNING',
      'COMPLETE',
      'FAILED',
      'CANCEL_REQUESTED',
      'CANCELLED',
      'DEAD',
    ]).annotate({ description: 'The status of the task.' }),
    submitted: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'A timestamp recording when the task was submitted.' }),
    submittedBy: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The ID of the user who submitted the task.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'description',
          'elapsedRuntime',
          'finished',
          'id',
          'lastUpdate',
          'message',
          'progress',
          'result',
          'self',
          'started',
          'status',
          'submitted',
          'submittedBy',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about a task.' })
  .annotate({ identifier: 'TaskProgressBeanRemoveOptionFromIssuesResult' })

export type TaskProgressBeanRemoveOptionFromIssuesResult = Schema.Schema.Type<
  typeof TaskProgressBeanRemoveOptionFromIssuesResultSchema
>

export const TimeTrackingProviderSchema = Schema.StructWithRest(
  Schema.Struct({
    key: Schema.String.annotate({
      description: 'The key for the time tracking provider. For example, *JIRA*.',
    }),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the time tracking provider. For example, *JIRA provided time tracking*.',
      }),
    ),
    url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The URL of the configuration page for the time tracking provider app. For example, */example/config/url*. This property is only returned if the `adminPageKey` property is set in the module descriptor of the time tracking provider app.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['key', 'name', 'url'].includes(key)),
    ),
  )
  .annotate({ description: 'Details about the time tracking provider.' })
  .annotate({ identifier: 'TimeTrackingProvider' })

export type TimeTrackingProvider = Schema.Schema.Type<typeof TimeTrackingProviderSchema>

export const TransitionsSchema = Schema.StructWithRest(
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Expand options that include additional transitions details in the response.',
        readOnly: true,
      }),
    ),
    transitions: Schema.optionalKey(
      Schema.Array(IssueTransitionSchema).annotate({
        description: 'List of issue transitions.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['expand', 'transitions'].includes(key)),
    ),
  )
  .annotate({ description: 'List of issue transitions.' })
  .annotate({ identifier: 'Transitions' })

export type Transitions = Schema.Schema.Type<typeof TransitionsSchema>

export const UiModificationIdentifiersSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The ID of the UI modification.', readOnly: true }),
    self: Schema.String.annotate({
      description: 'The URL of the UI modification.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'self'].includes(key))),
  )
  .annotate({ description: 'Identifiers for a UI modification.' })
  .annotate({ identifier: 'UiModificationIdentifiers' })

export type UiModificationIdentifiers = Schema.Schema.Type<typeof UiModificationIdentifiersSchema>

export const UnrestrictedUserEmailSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The accountId of the user' }),
  ),
  email: Schema.optionalKey(Schema.String.annotate({ description: 'The email of the user' })),
}).annotate({ identifier: 'UnrestrictedUserEmail' })

export type UnrestrictedUserEmail = Schema.Schema.Type<typeof UnrestrictedUserEmailSchema>

export const UpdateCustomFieldDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the custom field. The maximum length is 40000 characters.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the custom field. It doesn't have to be unique. The maximum length is 255 characters.",
      }),
    ),
    searcherKey: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({
        description:
          'The searcher that defines the way the field is searched in Jira. It can be set to `null`, otherwise you must specify the valid searcher for the field type, as listed below (abbreviated values shown):\n\n *  `cascadingselect`: `cascadingselectsearcher`\n *  `datepicker`: `daterange`\n *  `datetime`: `datetimerange`\n *  `float`: `exactnumber` or `numberrange`\n *  `grouppicker`: `grouppickersearcher`\n *  `importid`: `exactnumber` or `numberrange`\n *  `labels`: `labelsearcher`\n *  `multicheckboxes`: `multiselectsearcher`\n *  `multigrouppicker`: `multiselectsearcher`\n *  `multiselect`: `multiselectsearcher`\n *  `multiuserpicker`: `userpickergroupsearcher`\n *  `multiversion`: `versionsearcher`\n *  `project`: `projectsearcher`\n *  `radiobuttons`: `multiselectsearcher`\n *  `readonlyfield`: `textsearcher`\n *  `select`: `multiselectsearcher`\n *  `textarea`: `textsearcher`\n *  `textfield`: `textsearcher`\n *  `url`: `exacttextsearcher`\n *  `userpicker`: `userpickergroupsearcher`\n *  `version`: `versionsearcher`',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'name', 'searcherKey'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of a custom field.', writeOnly: true })
  .annotate({ identifier: 'UpdateCustomFieldDetails' })

export type UpdateCustomFieldDetails = Schema.Schema.Type<typeof UpdateCustomFieldDetailsSchema>

export const UpdateDefaultScreenSchemeSchema = Schema.StructWithRest(
  Schema.Struct({
    screenSchemeId: Schema.String.annotate({
      description: 'The ID of the screen scheme.',
      writeOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['screenSchemeId'].includes(key)),
    ),
  )
  .annotate({ description: 'The ID of a screen scheme.' })
  .annotate({ identifier: 'UpdateDefaultScreenScheme' })

export type UpdateDefaultScreenScheme = Schema.Schema.Type<typeof UpdateDefaultScreenSchemeSchema>

export const UpdateFieldConfigurationSchemeDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ).annotate({
        description: 'The description of the field configuration scheme.',
        writeOnly: true,
      }),
    ),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'The name of the field configuration scheme. The name must be unique.',
      writeOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'name'].includes(key)),
    ),
  )
  .annotate({ description: 'The details of the field configuration scheme.' })
  .annotate({ identifier: 'UpdateFieldConfigurationSchemeDetails' })

export type UpdateFieldConfigurationSchemeDetails = Schema.Schema.Type<
  typeof UpdateFieldConfigurationSchemeDetailsSchema
>

export const UpdateNotificationSchemeDetailsSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({ description: 'The description of the notification scheme.', writeOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'The name of the notification scheme. Must be unique.',
      writeOnly: true,
    }),
  ),
})
  .annotate({ description: 'Details of a notification scheme.' })
  .annotate({ identifier: 'UpdateNotificationSchemeDetails' })

export type UpdateNotificationSchemeDetails = Schema.Schema.Type<
  typeof UpdateNotificationSchemeDetailsSchema
>

export const UpdatePriorityDetailsSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The description of the priority.', writeOnly: true }),
  ),
  iconUrl: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The URL of an icon for the priority. Accepted protocols are HTTP and HTTPS. Built in icons can also be used.',
      writeOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 60, {
        expected: 'a string of at most 60 characters',
      }),
    ).annotate({ description: 'The name of the priority. Must be unique.', writeOnly: true }),
  ),
  statusColor: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status color of the priority in 3-digit or 6-digit hexadecimal format.',
      writeOnly: true,
    }),
  ),
})
  .annotate({ description: 'Details of an issue priority.' })
  .annotate({ identifier: 'UpdatePriorityDetails' })

export type UpdatePriorityDetails = Schema.Schema.Type<typeof UpdatePriorityDetailsSchema>

export const UpdateProjectDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    assigneeType: Schema.optionalKey(
      Schema.Literals(['PROJECT_LEAD', 'UNASSIGNED']).annotate({
        description: 'The default assignee when creating issues for this project.',
      }),
    ),
    avatarId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: "An integer value for the project's avatar." }),
    ),
    categoryId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            "The ID of the project's category. A complete list of category IDs is found using the [Get all project categories](#api-rest-api-3-projectCategory-get) operation. To remove the project category from the project, set the value to `-1.`",
        }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'A brief description of the project.' }),
    ),
    issueSecurityScheme: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The ID of the issue security scheme for the project, which enables you to control who can and cannot view issues. Use the [Get issue security schemes](#api-rest-api-3-issuesecurityschemes-get) resource to get all issue security scheme IDs.',
        }),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Project keys must be unique and start with an uppercase letter followed by one or more uppercase alphanumeric characters. The maximum length is 10 characters.',
      }),
    ),
    lead: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This parameter is deprecated because of privacy changes. Use `leadAccountId` instead. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. The user name of the project lead. Cannot be provided with `leadAccountId`.',
      }),
    ),
    leadAccountId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description: 'The account ID of the project lead. Cannot be provided with `lead`.',
      }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the project.' })),
    notificationScheme: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The ID of the notification scheme for the project. Use the [Get notification schemes](#api-rest-api-3-notificationscheme-get) resource to get a list of notification scheme IDs.',
        }),
    ),
    permissionScheme: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The ID of the permission scheme for the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to see a list of all permission scheme IDs.',
        }),
    ),
    url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A link to information about this project, such as project documentation',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'assigneeType',
          'avatarId',
          'categoryId',
          'description',
          'issueSecurityScheme',
          'key',
          'lead',
          'leadAccountId',
          'name',
          'notificationScheme',
          'permissionScheme',
          'url',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about the project.' })
  .annotate({ identifier: 'UpdateProjectDetails' })

export type UpdateProjectDetails = Schema.Schema.Type<typeof UpdateProjectDetailsSchema>

export const UpdateResolutionDetailsSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The description of the resolution.', writeOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 60, {
      expected: 'a string of at most 60 characters',
    }),
  ).annotate({ description: 'The name of the resolution. Must be unique.', writeOnly: true }),
})
  .annotate({ description: 'Details of an issue resolution.' })
  .annotate({ identifier: 'UpdateResolutionDetails' })

export type UpdateResolutionDetails = Schema.Schema.Type<typeof UpdateResolutionDetailsSchema>

export const UpdateScreenDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the screen. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the screen. The name must be unique. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'name'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of a screen.' })
  .annotate({ identifier: 'UpdateScreenDetails' })

export type UpdateScreenDetails = Schema.Schema.Type<typeof UpdateScreenDetailsSchema>

export const UpdateScreenTypesSchema = Schema.StructWithRest(
  Schema.Struct({
    create: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ID of the create screen. To remove the screen association, pass a null.',
        writeOnly: true,
      }),
    ),
    default: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The ID of the default screen. When specified, must include a screen ID as a default screen is required.',
        writeOnly: true,
      }),
    ),
    edit: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ID of the edit screen. To remove the screen association, pass a null.',
        writeOnly: true,
      }),
    ),
    view: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ID of the view screen. To remove the screen association, pass a null.',
        writeOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['create', 'default', 'edit', 'view'].includes(key)),
    ),
  )
  .annotate({
    description: 'The IDs of the screens for the screen types of the screen scheme.',
    writeOnly: true,
  })
  .annotate({ identifier: 'UpdateScreenTypes' })

export type UpdateScreenTypes = Schema.Schema.Type<typeof UpdateScreenTypesSchema>

export const UpdateScreenSchemeDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the screen scheme. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the screen scheme. The name must be unique. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    screens: Schema.optionalKey(
      UpdateScreenTypesSchema.annotate({
        description:
          'The IDs of the screens for the screen types of the screen scheme. Only screens used in classic projects are accepted.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'name', 'screens'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of a screen scheme.' })
  .annotate({ identifier: 'UpdateScreenSchemeDetails' })

export type UpdateScreenSchemeDetails = Schema.Schema.Type<typeof UpdateScreenSchemeDetailsSchema>

export const UpdateUiModificationDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    contexts: Schema.optionalKey(
      Schema.Array(UiModificationContextDetailsSchema).annotate({
        description:
          'List of contexts of the UI modification. The maximum number of contexts is 1000. If provided, replaces all existing contexts.',
        writeOnly: true,
      }),
    ),
    data: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The data of the UI modification. The maximum size of the data is 50000 characters.',
        writeOnly: true,
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The description of the UI modification. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the UI modification. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['contexts', 'data', 'description', 'name'].includes(key)),
    ),
  )
  .annotate({ description: 'The details of a UI modification.' })
  .annotate({ identifier: 'UpdateUiModificationDetails' })

export type UpdateUiModificationDetails = Schema.Schema.Type<
  typeof UpdateUiModificationDetailsSchema
>

export const UpdateUserToGroupBeanSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This property is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
    }),
  ),
}).annotate({ identifier: 'UpdateUserToGroupBean' })

export type UpdateUserToGroupBean = Schema.Schema.Type<typeof UpdateUserToGroupBeanSchema>

export const UserMigrationBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    accountId: Schema.optionalKey(Schema.String),
    key: Schema.optionalKey(Schema.String),
    username: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['accountId', 'key', 'username'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UserMigrationBean' })

export type UserMigrationBean = Schema.Schema.Type<typeof UserMigrationBeanSchema>

export const VersionUsageInCustomFieldSchema = Schema.StructWithRest(
  Schema.Struct({
    customFieldId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the custom field.', readOnly: true }),
    ),
    fieldName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the custom field.', readOnly: true }),
    ),
    issueCountWithVersionInCustomField: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'Count of the issues where the custom field contains the version.',
          readOnly: true,
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['customFieldId', 'fieldName', 'issueCountWithVersionInCustomField'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'List of custom fields using the version.' })
  .annotate({ identifier: 'VersionUsageInCustomField' })

export type VersionUsageInCustomField = Schema.Schema.Type<typeof VersionUsageInCustomFieldSchema>

export const VersionIssueCountsSchema = Schema.StructWithRest(
  Schema.Struct({
    customFieldUsage: Schema.optionalKey(
      Schema.Array(VersionUsageInCustomFieldSchema).annotate({
        description: 'List of custom fields using the version.',
        readOnly: true,
      }),
    ),
    issueCountWithCustomFieldsShowingVersion: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'Count of issues where a version custom field is set to the version.',
          readOnly: true,
        }),
    ),
    issuesAffectedCount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'Count of issues where the `affectedVersion` is set to the version.',
          readOnly: true,
        }),
    ),
    issuesFixedCount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'Count of issues where the `fixVersion` is set to the version.',
          readOnly: true,
        }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of these count details.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'customFieldUsage',
          'issueCountWithCustomFieldsShowingVersion',
          'issuesAffectedCount',
          'issuesFixedCount',
          'self',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Various counts of issues within a version.' })
  .annotate({ identifier: 'VersionIssueCounts' })

export type VersionIssueCounts = Schema.Schema.Type<typeof VersionIssueCountsSchema>

export const VersionMoveBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    after: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'The URL (self link) of the version after which to place the moved version. Cannot be used with `position`.',
      }),
    ),
    position: Schema.optionalKey(
      Schema.Literals(['Earlier', 'Later', 'First', 'Last']).annotate({
        description:
          'An absolute position in which to place the moved version. Cannot be used with `after`.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['after', 'position'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VersionMoveBean' })

export type VersionMoveBean = Schema.Schema.Type<typeof VersionMoveBeanSchema>

export const VersionUnresolvedIssuesCountSchema = Schema.StructWithRest(
  Schema.Struct({
    issuesCount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Count of issues.', readOnly: true }),
    ),
    issuesUnresolvedCount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Count of unresolved issues.', readOnly: true }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of these count details.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['issuesCount', 'issuesUnresolvedCount', 'self'].includes(key),
      ),
    ),
  )
  .annotate({ description: "Count of a version's unresolved issues." })
  .annotate({ identifier: 'VersionUnresolvedIssuesCount' })

export type VersionUnresolvedIssuesCount = Schema.Schema.Type<
  typeof VersionUnresolvedIssuesCountSchema
>

export const VotesSchema = Schema.StructWithRest(
  Schema.Struct({
    hasVoted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the user making this request has voted on the issue.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of these issue vote details.',
        readOnly: true,
      }),
    ),
    voters: Schema.optionalKey(
      Schema.Array(UserSchema).annotate({
        description:
          "List of the users who have voted on this issue. An empty list is returned when the calling user doesn't have the *View voters and watchers* project permission.",
        readOnly: true,
      }),
    ),
    votes: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of votes on the issue.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['hasVoted', 'self', 'voters', 'votes'].includes(key)),
    ),
  )
  .annotate({ description: 'The details of votes on an issue.' })
  .annotate({ identifier: 'Votes' })

export type Votes = Schema.Schema.Type<typeof VotesSchema>

export const WatchersSchema = Schema.StructWithRest(
  Schema.Struct({
    isWatching: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the calling user is watching this issue.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL of these issue watcher details.',
        readOnly: true,
      }),
    ),
    watchCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of users watching this issue.',
        readOnly: true,
      }),
    ),
    watchers: Schema.optionalKey(
      Schema.Array(UserDetailsSchema).annotate({
        description: 'Details of the users watching this issue.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['isWatching', 'self', 'watchCount', 'watchers'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The details of watchers on an issue.' })
  .annotate({ identifier: 'Watchers' })

export type Watchers = Schema.Schema.Type<typeof WatchersSchema>

export const WebhookDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    events: Schema.Array(
      Schema.Literals([
        'jira:issue_created',
        'jira:issue_updated',
        'jira:issue_deleted',
        'comment_created',
        'comment_updated',
        'comment_deleted',
        'issue_property_set',
        'issue_property_deleted',
      ]),
    ).annotate({ description: 'The Jira events that trigger the webhook.' }),
    fieldIdsFilter: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description:
            'A list of field IDs. When the issue changelog contains any of the fields, the webhook <code>jira:issue_updated</code> is sent. If this parameter is not present, the app is notified about all field updates.',
        }),
      ).annotate({
        description:
          'A list of field IDs. When the issue changelog contains any of the fields, the webhook `jira:issue_updated` is sent. If this parameter is not present, the app is notified about all field updates.',
      }),
    ),
    issuePropertyKeysFilter: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description:
            'A list of issue property keys. A change of those issue properties triggers the <code>issue_property_set</code> or <code>issue_property_deleted</code> webhooks. If this parameter is not present, the app is notified about all issue property updates.',
        }),
      ).annotate({
        description:
          'A list of issue property keys. A change of those issue properties triggers the `issue_property_set` or `issue_property_deleted` webhooks. If this parameter is not present, the app is notified about all issue property updates.',
      }),
    ),
    jqlFilter: Schema.String.annotate({
      description:
        'The JQL filter that specifies which issues the webhook is sent for. Only a subset of JQL can be used. The supported elements are:\n\n *  Fields: `issueKey`, `project`, `issuetype`, `status`, `assignee`, `reporter`, `issue.property`, and `cf[id]`. For custom fields (`cf[id]`), only the epic label custom field is supported.".\n *  Operators: `=`, `!=`, `IN`, and `NOT IN`.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['events', 'fieldIdsFilter', 'issuePropertyKeysFilter', 'jqlFilter'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A list of webhooks.' })
  .annotate({ identifier: 'WebhookDetails' })

export type WebhookDetails = Schema.Schema.Type<typeof WebhookDetailsSchema>

export const WebhookRegistrationDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    url: Schema.String.annotate({
      description:
        'The URL that specifies where to send the webhooks. This URL must use the same base URL as the Connect app. Only a single URL per app is allowed to be registered.',
    }),
    webhooks: Schema.Array(WebhookDetailsSchema).annotate({ description: 'A list of webhooks.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['url', 'webhooks'].includes(key)),
    ),
  )
  .annotate({ description: 'Details of webhooks to register.' })
  .annotate({ identifier: 'WebhookRegistrationDetails' })

export type WebhookRegistrationDetails = Schema.Schema.Type<typeof WebhookRegistrationDetailsSchema>

export const WebhooksExpirationDateSchema = Schema.StructWithRest(
  Schema.Struct({
    expirationDate: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The expiration date of all the refreshed webhooks.',
        readOnly: true,
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['expirationDate'].includes(key)),
    ),
  )
  .annotate({ description: 'The date the refreshed webhooks expire.' })
  .annotate({ identifier: 'WebhooksExpirationDate' })

export type WebhooksExpirationDate = Schema.Schema.Type<typeof WebhooksExpirationDateSchema>

export const WorkManagementNavigationInfoSchema = Schema.Struct({
  boardName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'WorkManagementNavigationInfo' })

export type WorkManagementNavigationInfo = Schema.Schema.Type<
  typeof WorkManagementNavigationInfoSchema
>

export const WorkflowIDsSchema = Schema.StructWithRest(
  Schema.Struct({
    entityId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The entity ID of the workflow.' }),
    ),
    name: Schema.String.annotate({ description: 'The name of the workflow.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['entityId', 'name'].includes(key)),
    ),
  )
  .annotate({ description: 'The classic workflow identifiers.' })
  .annotate({ identifier: 'WorkflowIDs' })

export type WorkflowIDs = Schema.Schema.Type<typeof WorkflowIDsSchema>

export const WorkflowRulesSearchSchema = Schema.Struct({
  expand: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Use expand to include additional information in the response. This parameter accepts `transition` which, for each rule, returns information about the transition the rule is assigned to.',
      jsonSchemaExamples: ['transition'],
    }),
  ),
  ruleIds: Schema.Array(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Workflow rule ID.',
      jsonSchemaExamples: ['55d44f1d-c859-42e5-9c27-2c5ec3f340b1'],
    }),
  )
    .check(Schema.isMinLength(1), Schema.isMaxLength(10))
    .annotate({ description: 'The list of workflow rule IDs.' }),
  workflowEntityId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The workflow ID.',
    jsonSchemaExamples: ['a498d711-685d-428d-8c3e-bc03bb450ea7'],
  }),
})
  .annotate({ description: 'Details of the workflow and its transition rules.' })
  .annotate({ identifier: 'WorkflowRulesSearch' })

export type WorkflowRulesSearch = Schema.Schema.Type<typeof WorkflowRulesSearchSchema>

export const WorkflowRulesSearchDetailsSchema = Schema.Struct({
  invalidRules: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Workflow rule ID.',
        jsonSchemaExamples: ['55d44f1d-c859-42e5-9c27-2c5ec3f340b1'],
      }),
    ).annotate({
      description:
        'List of workflow rule IDs that do not belong to the workflow or can not be found.',
    }),
  ),
  validRules: Schema.optionalKey(
    Schema.Array(WorkflowTransitionRulesSchema).annotate({
      description: 'List of valid workflow transition rules.',
    }),
  ),
  workflowEntityId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The workflow ID.',
      jsonSchemaExamples: ['a498d711-685d-428d-8c3e-bc03bb450ea7'],
    }),
  ),
})
  .annotate({ description: 'Details of workflow transition rules.' })
  .annotate({ identifier: 'WorkflowRulesSearchDetails' })

export type WorkflowRulesSearchDetails = Schema.Schema.Type<typeof WorkflowRulesSearchDetailsSchema>

export const WorkflowSchemeProjectAssociationSchema = Schema.StructWithRest(
  Schema.Struct({
    projectId: Schema.String.annotate({ description: 'The ID of the project.' }),
    workflowSchemeId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The ID of the workflow scheme. If the workflow scheme ID is `null`, the operation assigns the default workflow scheme.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['projectId', 'workflowSchemeId'].includes(key)),
    ),
  )
  .annotate({ description: 'An associated workflow scheme and project.' })
  .annotate({ identifier: 'WorkflowSchemeProjectAssociation' })

export type WorkflowSchemeProjectAssociation = Schema.Schema.Type<
  typeof WorkflowSchemeProjectAssociationSchema
>

export const WorkflowTransitionPropertySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the transition property.', readOnly: true }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The key of the transition property. Also known as the name of the transition property.',
      readOnly: true,
    }),
  ),
  value: Schema.String.annotate({ description: 'The value of the transition property.' }),
})
  .annotate({ description: 'Details about the server Jira is running on.' })
  .annotate({ identifier: 'WorkflowTransitionProperty' })

export type WorkflowTransitionProperty = Schema.Schema.Type<typeof WorkflowTransitionPropertySchema>

export const WorkflowTransitionRulesDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    workflowId: WorkflowIdSchema,
    workflowRuleIds: Schema.Array(
      Schema.String.annotate({ description: 'The list of connect workflow rule IDs.' }),
    )
      .check(Schema.isUnique())
      .annotate({ description: 'The list of connect workflow rule IDs.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['workflowId', 'workflowRuleIds'].includes(key)),
    ),
  )
  .annotate({ description: 'Details about a workflow configuration update request.' })
  .annotate({ identifier: 'WorkflowTransitionRulesDetails' })

export type WorkflowTransitionRulesDetails = Schema.Schema.Type<
  typeof WorkflowTransitionRulesDetailsSchema
>

export const WorkflowTransitionRulesUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    workflows: Schema.Array(WorkflowTransitionRulesSchema).annotate({
      description: 'The list of workflows with transition rules to update.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['workflows'].includes(key))),
  )
  .annotate({ description: 'Details about a workflow configuration update request.' })
  .annotate({ identifier: 'WorkflowTransitionRulesUpdate' })

export type WorkflowTransitionRulesUpdate = Schema.Schema.Type<
  typeof WorkflowTransitionRulesUpdateSchema
>

export const WorkflowTransitionRulesUpdateErrorDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    ruleUpdateErrors: Schema.Record(
      Schema.String,
      Schema.Array(
        Schema.String.annotate({
          description:
            "A list of transition rule update errors, indexed by the transition rule ID. Any transition rule that appears here wasn't updated.",
        }),
      )
        .check(Schema.isUnique())
        .annotate({
          description:
            "A list of transition rule update errors, indexed by the transition rule ID. Any transition rule that appears here wasn't updated.",
        }),
    ).annotate({
      description:
        "A list of transition rule update errors, indexed by the transition rule ID. Any transition rule that appears here wasn't updated.",
    }),
    updateErrors: Schema.Array(
      Schema.String.annotate({
        description: 'An error specifying why the workflow update failed.',
      }),
    )
      .check(Schema.isUnique())
      .annotate({
        description:
          'The list of errors that specify why the workflow update failed. The workflow was not updated if the list contains any entries.',
      }),
    workflowId: WorkflowIdSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['ruleUpdateErrors', 'updateErrors', 'workflowId'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Details of any errors encountered while updating workflow transition rules for a workflow.',
  })
  .annotate({ identifier: 'WorkflowTransitionRulesUpdateErrorDetails' })

export type WorkflowTransitionRulesUpdateErrorDetails = Schema.Schema.Type<
  typeof WorkflowTransitionRulesUpdateErrorDetailsSchema
>

export const WorkflowTransitionRulesUpdateErrorsSchema = Schema.StructWithRest(
  Schema.Struct({
    updateResults: Schema.Array(WorkflowTransitionRulesUpdateErrorDetailsSchema).annotate({
      description: 'A list of workflows.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['updateResults'].includes(key)),
    ),
  )
  .annotate({
    description: 'Details of any errors encountered while updating workflow transition rules.',
  })
  .annotate({ identifier: 'WorkflowTransitionRulesUpdateErrors' })

export type WorkflowTransitionRulesUpdateErrors = Schema.Schema.Type<
  typeof WorkflowTransitionRulesUpdateErrorsSchema
>

export const WorkflowsWithTransitionRulesDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    workflows: Schema.Array(WorkflowTransitionRulesDetailsSchema).annotate({
      description: 'The list of workflows with transition rules to delete.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['workflows'].includes(key))),
  )
  .annotate({ description: 'Details of workflows and their transition rules to delete.' })
  .annotate({ identifier: 'WorkflowsWithTransitionRulesDetails' })

export type WorkflowsWithTransitionRulesDetails = Schema.Schema.Type<
  typeof WorkflowsWithTransitionRulesDetailsSchema
>

export const WorklogIdsRequestBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    )
      .check(Schema.isUnique())
      .annotate({ description: 'A list of worklog IDs.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ids'].includes(key))))
  .annotate({ identifier: 'WorklogIdsRequestBean' })

export type WorklogIdsRequestBean = Schema.Schema.Type<typeof WorklogIdsRequestBeanSchema>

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
