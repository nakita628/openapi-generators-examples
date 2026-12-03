import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const UserSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A plain text displayable name for this user.',
    }),
  ),
  emailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The email address of the user. This may not be present in certain contexts if the user has not made their email address visible to the requester.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('drive#user'))).annotate({
    description:
      'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#user"`.',
  }),
  me: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Whether this user is the requesting user.',
    }),
  ),
  permissionId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. The user's ID as visible in Permission resources.",
    }),
  ),
  photoLink: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. A link to the user's profile photo, if available.",
    }),
  ),
}).annotate({ description: 'Information about a Drive user.' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const AboutSchema = Schema.Struct({
  appInstalled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the user has installed the requesting app.' }),
  ),
  canCreateDrives: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the user can create shared drives.' }),
  ),
  canCreateTeamDrives: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated: Use `canCreateDrives` instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  driveThemes: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        backgroundImageLink: Schema.optionalKey(
          Schema.String.annotate({ description: "A link to this theme's background image." }),
        ),
        colorRgb: Schema.optionalKey(
          Schema.String.annotate({ description: 'The color of this theme as an RGB hex string.' }),
        ),
        id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the theme.' })),
      }),
    ).annotate({ description: 'A list of themes that are supported for shared drives.' }),
  ),
  exportFormats: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description: 'A map of source MIME type to possible targets for all supported exports.',
    }),
  ),
  folderColorPalette: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The currently supported folder colors as RGB hex strings.',
    }),
  ),
  importFormats: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description: 'A map of source MIME type to possible targets for all supported imports.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('drive#about'))).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string `"drive#about"`.',
  }),
  maxImportSizes: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'A map of maximum import sizes by MIME type, in bytes.',
    }),
  ),
  maxUploadSize: Schema.optionalKey(
    Schema.String.annotate({ description: 'The maximum upload size in bytes.' }),
  ),
  storageQuota: Schema.optionalKey(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The usage limit, if applicable. This will not be present if the user has unlimited storage.',
        }),
      ),
      usage: Schema.optionalKey(
        Schema.String.annotate({ description: 'The total usage across all services.' }),
      ),
      usageInDrive: Schema.optionalKey(
        Schema.String.annotate({ description: 'The usage by all files in Google Drive.' }),
      ),
      usageInDriveTrash: Schema.optionalKey(
        Schema.String.annotate({ description: 'The usage by trashed files in Google Drive.' }),
      ),
    }).annotate({
      description: "The user's storage quota limits and usage. All fields are measured in bytes.",
    }),
  ),
  teamDriveThemes: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        backgroundImageLink: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Deprecated: Use `driveThemes/backgroundImageLink` instead.',
            jsonSchemaDeprecated: true,
          }),
        ),
        colorRgb: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Deprecated: Use `driveThemes/colorRgb` instead.',
            jsonSchemaDeprecated: true,
          }),
        ),
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Deprecated: Use `driveThemes/id` instead.',
            jsonSchemaDeprecated: true,
          }),
        ),
      }),
    ).annotate({
      description: 'Deprecated: Use `driveThemes` instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  user: Schema.optionalKey(UserSchema.annotate({ description: 'The authenticated user.' })),
}).annotate({
  description: "Information about the user, the user's Drive, and system capabilities.",
})

export type About = Schema.Schema.Type<typeof AboutSchema>

export const AppIconsSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Category of the icon. Allowed values are: * `application` - The icon for the application. * `document` - The icon for a file associated with the app. * `documentShared` - The icon for a shared file associated with the app.',
    }),
  ),
  iconUrl: Schema.optionalKey(Schema.String.annotate({ description: 'URL for the icon.' })),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Size of the icon. Represented as the maximum of the width and height.',
    }),
  ),
})

export type AppIcons = Schema.Schema.Type<typeof AppIconsSchema>

export const AppSchema = Schema.Struct({
  authorized: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether the app is authorized to access data on the user's Drive.",
    }),
  ),
  createInFolderTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The template URL to create a file with this app in a given folder. The template contains the {folderId} to be replaced by the folder ID house the new file.',
    }),
  ),
  createUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL to create a file with this app.' }),
  ),
  hasDriveWideScope: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the app has Drive-wide scope. An app with Drive-wide scope can access all files in the user's Drive.",
    }),
  ),
  icons: Schema.optionalKey(
    Schema.Array(AppIconsSchema).annotate({ description: 'The various icons for the app.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the app.' })),
  installed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the app is installed.' }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('drive#app'))).annotate({
    description:
      'Output only. Identifies what kind of resource this is. Value: the fixed string "drive#app".',
  }),
  longDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'A long description of the app.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the app.' })),
  objectType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of object this app creates such as a Chart. If empty, the app name should be used instead.',
    }),
  ),
  openUrlTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The template URL for opening files with this app. The template contains {ids} or {exportIds} to be replaced by the actual file IDs. For more information, see Open Files for the full documentation.',
    }),
  ),
  primaryFileExtensions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The list of primary file extensions.' }),
  ),
  primaryMimeTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The list of primary MIME types.' }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the product listing for this app.' }),
  ),
  productUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'A link to the product listing for this app.' }),
  ),
  secondaryFileExtensions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The list of secondary file extensions.' }),
  ),
  secondaryMimeTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The list of secondary MIME types.' }),
  ),
  shortDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short description of the app.' }),
  ),
  supportsCreate: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this app supports creating objects.' }),
  ),
  supportsImport: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this app supports importing from Google Docs.',
    }),
  ),
  supportsMultiOpen: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this app supports opening more than one file.',
    }),
  ),
  supportsOfflineCreate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this app supports creating files when offline.',
    }),
  ),
  useByDefault: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the app is selected as the default handler for the types it supports.',
    }),
  ),
}).annotate({
  description:
    "The `apps` resource provides a list of apps that a user has installed, with information about each app's supported MIME types, file extensions, and other details. Some resource methods (such as `apps.get`) require an `appId`. Use the `apps.list` method to retrieve the ID for an installed application.",
})

export type App = Schema.Schema.Type<typeof AppSchema>

export const AppListSchema = Schema.Struct({
  defaultAppIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of app IDs that the user has specified to use by default. The list is in reverse-priority order (lowest to highest).',
    }),
  ),
  items: Schema.optionalKey(Schema.Array(AppSchema).annotate({ description: 'The list of apps.' })),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('drive#appList'))).annotate({
    description:
      'Output only. Identifies what kind of resource this is. Value: the fixed string "drive#appList".',
  }),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'A link back to this list.' }),
  ),
}).annotate({
  description:
    'A list of third-party applications which the user has installed or given access to Google Drive.',
})

export type AppList = Schema.Schema.Type<typeof AppListSchema>

export const DriveSchema = Schema.Struct({
  backgroundImageFile: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The ID of an image file in Google Drive to use for the background image.',
        }),
      ),
      width: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description:
            'The width of the cropped image in the closed range of 0 to 1. This value represents the width of the cropped image divided by the width of the entire image. The height is computed by applying a width to height aspect ratio of 80 to 9. The resulting image must be at least 1280 pixels wide and 144 pixels high.',
        }),
      ),
      xCoordinate: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description:
            'The X coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the horizontal distance from the left side of the entire image to the left side of the cropping area divided by the width of the entire image.',
        }),
      ),
      yCoordinate: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description:
            'The Y coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the vertical distance from the top side of the entire image to the top side of the cropping area divided by the height of the entire image.',
        }),
      ),
    }).annotate({
      description:
        "An image file and cropping parameters from which a background image for this shared drive is set. This is a write only field; it can only be set on `drive.drives.update` requests that don't set `themeId`. When specified, all fields of the `backgroundImageFile` must be set.",
    }),
  ),
  backgroundImageLink: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. A short-lived link to this shared drive's background image.",
    }),
  ),
  capabilities: Schema.optionalKey(
    Schema.Struct({
      canAddChildren: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can add children to folders in this shared drive.',
        }),
      ),
      canChangeCopyRequiresWriterPermissionRestriction: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can change the `copyRequiresWriterPermission` restriction of this shared drive.',
        }),
      ),
      canChangeDomainUsersOnlyRestriction: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can change the `domainUsersOnly` restriction of this shared drive.',
        }),
      ),
      canChangeDriveBackground: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can change the background of this shared drive.',
        }),
      ),
      canChangeDriveMembersOnlyRestriction: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can change the `driveMembersOnly` restriction of this shared drive.',
        }),
      ),
      canChangeSharingFoldersRequiresOrganizerPermissionRestriction: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can change the `sharingFoldersRequiresOrganizerPermission` restriction of this shared drive.',
        }),
      ),
      canComment: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can comment on files in this shared drive.',
        }),
      ),
      canCopy: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Output only. Whether the current user can copy files in this shared drive.',
        }),
      ),
      canDeleteChildren: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can delete children from folders in this shared drive.',
        }),
      ),
      canDeleteDrive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can delete this shared drive. Attempting to delete the shared drive may still fail if there are untrashed items inside the shared drive.',
        }),
      ),
      canDownload: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can download files in this shared drive.',
        }),
      ),
      canEdit: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Output only. Whether the current user can edit files in this shared drive',
        }),
      ),
      canListChildren: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can list the children of folders in this shared drive.',
        }),
      ),
      canManageMembers: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can add members to this shared drive or remove them or change their role.',
        }),
      ),
      canReadRevisions: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can read the revisions resource of files in this shared drive.',
        }),
      ),
      canRename: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can rename files or folders in this shared drive.',
        }),
      ),
      canRenameDrive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Output only. Whether the current user can rename this shared drive.',
        }),
      ),
      canResetDriveRestrictions: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can reset the shared drive restrictions to defaults.',
        }),
      ),
      canShare: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can share files or folders in this shared drive.',
        }),
      ),
      canTrashChildren: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can trash children from folders in this shared drive.',
        }),
      ),
    }).annotate({
      description: 'Output only. Capabilities the current user has on this shared drive.',
    }),
  ),
  colorRgb: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The color of this shared drive as an RGB hex string. It can only be set on a `drive.drives.update` request that does not set `themeId`.',
    }),
  ),
  createdTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time at which the shared drive was created (RFC 3339 date-time).',
    }),
  ),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the shared drive is hidden from default view.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The ID of this shared drive which is also the ID of the top level folder of this shared drive.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('drive#drive'))).annotate({
    description:
      'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#drive"`.',
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of this shared drive.' }),
  ),
  orgUnitId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The organizational unit of this shared drive. This field is only populated on `drives.list` responses when the `useDomainAdminAccess` parameter is set to `true`.',
    }),
  ),
  restrictions: Schema.optionalKey(
    Schema.Struct({
      adminManagedRestrictions: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether administrative privileges on this shared drive are required to modify restrictions.',
        }),
      ),
      copyRequiresWriterPermission: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the options to copy, print, or download files inside this shared drive, should be disabled for readers and commenters. When this restriction is set to `true`, it will override the similarly named field to `true` for any file inside this shared drive.',
        }),
      ),
      domainUsersOnly: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether access to this shared drive and items inside this shared drive is restricted to users of the domain to which this shared drive belongs. This restriction may be overridden by other sharing policies controlled outside of this shared drive.',
        }),
      ),
      driveMembersOnly: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether access to items inside this shared drive is restricted to its members.',
        }),
      ),
      sharingFoldersRequiresOrganizerPermission: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If true, only users with the organizer role can share folders. If false, users with either the organizer role or the file organizer role can share folders.',
        }),
      ),
    }).annotate({
      description:
        "A set of restrictions that apply to this shared drive or items inside this shared drive. Note that restrictions can't be set when creating a shared drive. To add a restriction, first create a shared drive and then use `drives.update` to add restrictions.",
    }),
  ),
  themeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the theme from which the background image and color will be set. The set of possible `driveThemes` can be retrieved from a `drive.about.get` response. When not specified on a `drive.drives.create` request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set `colorRgb` or `backgroundImageFile`.",
    }),
  ),
}).annotate({
  description:
    'Representation of a shared drive. Some resource methods (such as `drives.update`) require a `driveId`. Use the `drives.list` method to retrieve the ID for a shared drive.',
})

export type Drive = Schema.Schema.Type<typeof DriveSchema>

export const ContentRestrictionSchema = Schema.Struct({
  ownerRestricted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the content restriction can only be modified or removed by a user who owns the file. For files in shared drives, any user with `organizer` capabilities can modify or remove this content restriction.',
    }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the content of the file is read-only. If a file is read-only, a new revision of the file may not be added, comments may not be added or modified, and the title of the file may not be modified.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Reason for why the content of the file is restricted. This is only mutable on requests that also set `readOnly=true`.',
    }),
  ),
  restrictingUser: Schema.optionalKey(
    UserSchema.annotate({
      description:
        'Output only. The user who set the content restriction. Only populated if `readOnly` is true.',
    }),
  ),
  restrictionTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time at which the content restriction was set (formatted RFC 3339 timestamp). Only populated if readOnly is true.',
    }),
  ),
  systemRestricted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether the content restriction was applied by the system, for example due to an esignature. Users cannot modify or remove system restricted content restrictions.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The type of the content restriction. Currently the only possible value is `globalContentRestriction`.',
    }),
  ),
}).annotate({ description: 'A restriction for accessing the content of the file.' })

export type ContentRestriction = Schema.Schema.Type<typeof ContentRestrictionSchema>

export const LabelFieldSchema = Schema.Struct({
  dateString: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description: 'Only present if valueType is dateString. RFC 3339 formatted date: YYYY-MM-DD.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identifier of this label field.' }),
  ),
  integer: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Only present if `valueType` is `integer`.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always drive#labelField.' }),
  ),
  selection: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Only present if `valueType` is `selection`',
    }),
  ),
  text: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Only present if `valueType` is `text`.' }),
  ),
  user: Schema.optionalKey(
    Schema.Array(UserSchema).annotate({ description: 'Only present if `valueType` is `user`.' }),
  ),
  valueType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The field type. While new values may be supported in the future, the following are currently allowed: * `dateString` * `integer` * `selection` * `text` * `user`',
    }),
  ),
}).annotate({ description: 'Representation of field, which is a typed key-value pair.' })

export type LabelField = Schema.Schema.Type<typeof LabelFieldSchema>

export const LabelSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Record(Schema.String, LabelFieldSchema).annotate({
      description: "A map of the fields on the label, keyed by the field's ID.",
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the label.' })),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'This is always drive#label' })),
  revisionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The revision ID of the label.' }),
  ),
}).annotate({ description: 'Representation of label and label fields.' })

export type Label = Schema.Schema.Type<typeof LabelSchema>

export const PermissionSchema = Schema.Struct({
  allowFileDiscovery: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the permission allows the file to be discovered through search. This is only applicable for permissions of type `domain` or `anyone`.',
    }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether the account associated with this permission has been deleted. This field only pertains to user and group permissions.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The "pretty" name of the value of the permission. The following is a list of examples for each type of permission: * `user` - User\'s full name, as defined for their Google account, such as "Joe Smith." * `group` - Name of the Google Group, such as "The Company Administrators." * `domain` - String domain name, such as "thecompany.com." * `anyone` - No `displayName` is present.',
    }),
  ),
  domain: Schema.optionalKey(
    Schema.String.annotate({ description: 'The domain to which this permission refers.' }),
  ),
  emailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email address of the user or group to which this permission refers.',
    }),
  ),
  expirationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time at which this permission will expire (RFC 3339 date-time). Expiration times have the following restrictions: - They can only be set on user and group permissions - The time must be in the future - The time cannot be more than a year in the future',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The ID of this permission. This is a unique identifier for the grantee, and is published in User resources as `permissionId`. IDs should be treated as opaque values.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('drive#permission'))).annotate(
    {
      description:
        'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#permission"`.',
    },
  ),
  pendingOwner: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the account associated with this permission is a pending owner. Only populated for `user` type permissions for files that are not in a shared drive.',
    }),
  ),
  permissionDetails: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        inherited: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Output only. Whether this permission is inherited. This field is always populated. This is an output-only field.',
          }),
        ),
        inheritedFrom: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Output only. The ID of the item from which this permission is inherited. This is an output-only field.',
          }),
        ),
        permissionType: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Output only. The permission type for this user. While new values may be added in future, the following are currently possible: * `file` * `member`',
          }),
        ),
        role: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Output only. The primary role for this user. While new values may be added in the future, the following are currently possible: * `organizer` * `fileOrganizer` * `writer` * `commenter` * `reader`',
          }),
        ),
      }),
    ).annotate({
      description:
        'Output only. Details of whether the permissions on this shared drive item are inherited or directly on this item. This is an output-only field which is present only for shared drive items.',
      readOnly: true,
    }),
  ),
  photoLink: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. A link to the user's profile photo, if available.",
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The role granted by this permission. While new values may be supported in the future, the following are currently allowed: * `owner` * `organizer` * `fileOrganizer` * `writer` * `commenter` * `reader`',
    }),
  ),
  teamDrivePermissionDetails: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        inherited: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Deprecated: Output only. Use `permissionDetails/inherited` instead.',
            jsonSchemaDeprecated: true,
          }),
        ),
        inheritedFrom: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Deprecated: Output only. Use `permissionDetails/inheritedFrom` instead.',
            jsonSchemaDeprecated: true,
          }),
        ),
        role: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Deprecated: Output only. Use `permissionDetails/role` instead.',
            jsonSchemaDeprecated: true,
          }),
        ),
        teamDrivePermissionType: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Deprecated: Output only. Use `permissionDetails/permissionType` instead.',
            jsonSchemaDeprecated: true,
          }),
        ),
      }),
    ).annotate({
      description: 'Output only. Deprecated: Output only. Use `permissionDetails` instead.',
      jsonSchemaDeprecated: true,
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of the grantee. Valid values are: * `user` * `group` * `domain` * `anyone` When creating a permission, if `type` is `user` or `group`, you must provide an `emailAddress` for the user or group. When `type` is `domain`, you must provide a `domain`. There isn't extra information required for an `anyone` type.",
    }),
  ),
  view: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates the view for this permission. Only populated for permissions that belong to a view. 'published' is the only supported value.",
    }),
  ),
}).annotate({
  description:
    'A permission for a file. A permission grants a user, group, domain, or the world access to a file or a folder hierarchy. Some resource methods (such as `permissions.update`) require a `permissionId`. Use the `permissions.list` method to retrieve the ID for a file, folder, or shared drive.',
})

export type Permission = Schema.Schema.Type<typeof PermissionSchema>

export const FileSchema = Schema.Struct({
  appProperties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'A collection of arbitrary key-value pairs which are private to the requesting app.\nEntries with null values are cleared in update and copy requests. These properties can only be retrieved using an authenticated request. An authenticated request uses an access token obtained with a OAuth 2 client ID. You cannot use an API key to retrieve private properties.',
    }),
  ),
  capabilities: Schema.optionalKey(
    Schema.Struct({
      canAcceptOwnership: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user is the pending owner of the file. Not populated for shared drive files.',
        }),
      ),
      canAddChildren: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can add children to this folder. This is always false when the item is not a folder.',
        }),
      ),
      canAddFolderFromAnotherDrive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can add a folder from another drive (different shared drive or My Drive) to this folder. This is false when the item is not a folder. Only populated for items in shared drives.',
        }),
      ),
      canAddMyDriveParent: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can add a parent for the item without removing an existing parent in the same request. Not populated for shared drive files.',
        }),
      ),
      canChangeCopyRequiresWriterPermission: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can change the `copyRequiresWriterPermission` restriction of this file.',
        }),
      ),
      canChangeSecurityUpdateEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can change the securityUpdateEnabled field on link share metadata.',
        }),
      ),
      canChangeViewersCanCopyContent: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Deprecated: Output only.',
          jsonSchemaDeprecated: true,
        }),
      ),
      canComment: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Output only. Whether the current user can comment on this file.',
        }),
      ),
      canCopy: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can copy this file. For an item in a shared drive, whether the current user can copy non-folder descendants of this item, or this item itself if it is not a folder.',
        }),
      ),
      canDelete: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Output only. Whether the current user can delete this file.',
        }),
      ),
      canDeleteChildren: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can delete children of this folder. This is false when the item is not a folder. Only populated for items in shared drives.',
        }),
      ),
      canDownload: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Output only. Whether the current user can download this file.',
        }),
      ),
      canEdit: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can edit this file. Other factors may limit the type of changes a user can make to a file. For example, see `canChangeCopyRequiresWriterPermission` or `canModifyContent`.',
        }),
      ),
      canListChildren: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can list the children of this folder. This is always false when the item is not a folder.',
        }),
      ),
      canModifyContent: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Output only. Whether the current user can modify the content of this file.',
        }),
      ),
      canModifyContentRestriction: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Deprecated: Output only. Use one of `canModifyEditorContentRestriction`, `canModifyOwnerContentRestriction` or `canRemoveContentRestriction`.',
          jsonSchemaDeprecated: true,
        }),
      ),
      canModifyEditorContentRestriction: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can add or modify content restrictions on the file which are editor restricted.',
        }),
      ),
      canModifyLabels: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Output only. Whether the current user can modify the labels on the file.',
        }),
      ),
      canModifyOwnerContentRestriction: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can add or modify content restrictions which are owner restricted.',
        }),
      ),
      canMoveChildrenOutOfDrive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can move children of this folder outside of the shared drive. This is false when the item is not a folder. Only populated for items in shared drives.',
        }),
      ),
      canMoveChildrenOutOfTeamDrive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Deprecated: Output only. Use `canMoveChildrenOutOfDrive` instead.',
          jsonSchemaDeprecated: true,
        }),
      ),
      canMoveChildrenWithinDrive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Output only. Whether the current user can move children of this folder within this drive. This is false when the item is not a folder. Note that a request to move the child may still fail depending on the current user's access to the child and to the destination folder.",
        }),
      ),
      canMoveChildrenWithinTeamDrive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Deprecated: Output only. Use `canMoveChildrenWithinDrive` instead.',
          jsonSchemaDeprecated: true,
        }),
      ),
      canMoveItemIntoTeamDrive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Deprecated: Output only. Use `canMoveItemOutOfDrive` instead.',
          jsonSchemaDeprecated: true,
        }),
      ),
      canMoveItemOutOfDrive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can move this item outside of this drive by changing its parent. Note that a request to change the parent of the item may still fail depending on the new parent that is being added.',
        }),
      ),
      canMoveItemOutOfTeamDrive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Deprecated: Output only. Use `canMoveItemOutOfDrive` instead.',
          jsonSchemaDeprecated: true,
        }),
      ),
      canMoveItemWithinDrive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can move this item within this drive. Note that a request to change the parent of the item may still fail depending on the new parent that is being added and the parent that is being removed.',
        }),
      ),
      canMoveItemWithinTeamDrive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Deprecated: Output only. Use `canMoveItemWithinDrive` instead.',
          jsonSchemaDeprecated: true,
        }),
      ),
      canMoveTeamDriveItem: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Deprecated: Output only. Use `canMoveItemWithinDrive` or `canMoveItemOutOfDrive` instead.',
          jsonSchemaDeprecated: true,
        }),
      ),
      canReadDrive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can read the shared drive to which this file belongs. Only populated for items in shared drives.',
        }),
      ),
      canReadLabels: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Output only. Whether the current user can read the labels on the file.',
        }),
      ),
      canReadRevisions: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can read the revisions resource of this file. For a shared drive item, whether revisions of non-folder descendants of this item, or this item itself if it is not a folder, can be read.',
        }),
      ),
      canReadTeamDrive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Deprecated: Output only. Use `canReadDrive` instead.',
          jsonSchemaDeprecated: true,
        }),
      ),
      canRemoveChildren: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can remove children from this folder. This is always false when the item is not a folder. For a folder in a shared drive, use `canDeleteChildren` or `canTrashChildren` instead.',
        }),
      ),
      canRemoveContentRestriction: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether there is a content restriction on the file that can be removed by the current user.',
        }),
      ),
      canRemoveMyDriveParent: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can remove a parent from the item without adding another parent in the same request. Not populated for shared drive files.',
        }),
      ),
      canRename: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Output only. Whether the current user can rename this file.',
        }),
      ),
      canShare: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can modify the sharing settings for this file.',
        }),
      ),
      canTrash: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Output only. Whether the current user can move this file to trash.',
        }),
      ),
      canTrashChildren: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Output only. Whether the current user can trash children of this folder. This is false when the item is not a folder. Only populated for items in shared drives.',
        }),
      ),
      canUntrash: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Output only. Whether the current user can restore this file from trash.',
        }),
      ),
    }).annotate({
      description:
        'Output only. Capabilities the current user has on this file. Each capability corresponds to a fine-grained action that a user may take.',
    }),
  ),
  contentHints: Schema.optionalKey(
    Schema.Struct({
      indexableText: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Text to be indexed for the file to improve fullText queries. This is limited to 128KB in length and may contain HTML elements.',
        }),
      ),
      thumbnail: Schema.optionalKey(
        Schema.Struct({
          image: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The thumbnail data encoded with URL-safe Base64 (RFC 4648 section 5).',
            }),
          ),
          mimeType: Schema.optionalKey(
            Schema.String.annotate({ description: 'The MIME type of the thumbnail.' }),
          ),
        }).annotate({
          description:
            'A thumbnail for the file. This will only be used if Google Drive cannot generate a standard thumbnail.',
        }),
      ),
    }).annotate({
      description:
        'Additional information about the content of the file. These fields are never populated in responses.',
    }),
  ),
  contentRestrictions: Schema.optionalKey(
    Schema.Array(ContentRestrictionSchema).annotate({
      description:
        'Restrictions for accessing the content of the file. Only populated if such a restriction exists.',
    }),
  ),
  copyRequiresWriterPermission: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the options to copy, print, or download this file, should be disabled for readers and commenters.',
    }),
  ),
  createdTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time at which the file was created (RFC 3339 date-time).' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short description of the file.' }),
  ),
  driveId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. ID of the shared drive the file resides in. Only populated for items in shared drives.',
    }),
  ),
  explicitlyTrashed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether the file has been explicitly trashed, as opposed to recursively trashed from a parent folder.',
    }),
  ),
  exportLinks: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Output only. Links for exporting Docs Editors files to specific formats.',
      readOnly: true,
    }),
  ),
  fileExtension: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The final component of `fullFileExtension`. This is only available for files with binary content in Google Drive.',
    }),
  ),
  folderColorRgb: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The color for a folder or a shortcut to a folder as an RGB hex string. The supported colors are published in the `folderColorPalette` field of the About resource. If an unsupported color is specified, the closest color in the palette is used instead.',
    }),
  ),
  fullFileExtension: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The full file extension extracted from the `name` field. May contain multiple concatenated extensions, such as "tar.gz". This is only available for files with binary content in Google Drive. This is automatically updated when the `name` field changes, however it is not cleared if the new name does not contain a valid extension.',
    }),
  ),
  hasAugmentedPermissions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether there are permissions directly on this file. This field is only populated for items in shared drives.',
    }),
  ),
  hasThumbnail: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether this file has a thumbnail. This does not indicate whether the requesting app has access to the thumbnail. To check access, look for the presence of the thumbnailLink field.',
    }),
  ),
  headRevisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The ID of the file's head revision. This is currently only available for files with binary content in Google Drive.",
    }),
  ),
  iconLink: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. A static, unauthenticated link to the file's icon.",
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the file.' })),
  imageMediaMetadata: Schema.optionalKey(
    Schema.Struct({
      aperture: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Output only. The aperture used to create the photo (f-number).',
        }),
      ),
      cameraMake: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Output only. The make of the camera used to create the photo.',
        }),
      ),
      cameraModel: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Output only. The model of the camera used to create the photo.',
        }),
      ),
      colorSpace: Schema.optionalKey(
        Schema.String.annotate({ description: 'Output only. The color space of the photo.' }),
      ),
      exposureBias: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({ description: 'Output only. The exposure bias of the photo (APEX value).' }),
      ),
      exposureMode: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Output only. The exposure mode used to create the photo.',
        }),
      ),
      exposureTime: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({ description: 'Output only. The length of the exposure, in seconds.' }),
      ),
      flashUsed: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Output only. Whether a flash was used to create the photo.',
        }),
      ),
      focalLength: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Output only. The focal length used to create the photo, in millimeters.',
        }),
      ),
      height: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Output only. The height of the image in pixels.',
        }),
      ),
      isoSpeed: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Output only. The ISO speed used to create the photo.',
        }),
      ),
      lens: Schema.optionalKey(
        Schema.String.annotate({ description: 'Output only. The lens used to create the photo.' }),
      ),
      location: Schema.optionalKey(
        Schema.Struct({
          altitude: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Output only. The altitude stored in the image.',
            }),
          ),
          latitude: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Output only. The latitude stored in the image.',
            }),
          ),
          longitude: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Output only. The longitude stored in the image.',
            }),
          ),
        }).annotate({
          description: 'Output only. Geographic location information stored in the image.',
        }),
      ),
      maxApertureValue: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description:
            'Output only. The smallest f-number of the lens at the focal length used to create the photo (APEX value).',
        }),
      ),
      meteringMode: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Output only. The metering mode used to create the photo.',
        }),
      ),
      rotation: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description:
            "Output only. The number of clockwise 90 degree rotations applied from the image's original orientation.",
        }),
      ),
      sensor: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Output only. The type of sensor used to create the photo.',
        }),
      ),
      subjectDistance: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Output only. The distance to the subject of the photo, in meters.',
        }),
      ),
      time: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Output only. The date and time the photo was taken (EXIF DateTime).',
        }),
      ),
      whiteBalance: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Output only. The white balance mode used to create the photo.',
        }),
      ),
      width: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Output only. The width of the image in pixels.',
        }),
      ),
    }).annotate({
      description: 'Output only. Additional metadata about image media, if available.',
    }),
  ),
  isAppAuthorized: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Whether the file was created or opened by the requesting app.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('drive#file'))).annotate({
    description:
      'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#file"`.',
  }),
  labelInfo: Schema.optionalKey(
    Schema.Struct({
      labels: Schema.optionalKey(
        Schema.Array(LabelSchema).annotate({
          description:
            'Output only. The set of labels on the file as requested by the label IDs in the `includeLabels` parameter. By default, no labels are returned.',
        }),
      ),
    }).annotate({ description: 'Output only. An overview of the labels on the file.' }),
  ),
  lastModifyingUser: Schema.optionalKey(
    UserSchema.annotate({ description: 'Output only. The last user to modify the file.' }),
  ),
  linkShareMetadata: Schema.optionalKey(
    Schema.Struct({
      securityUpdateEligible: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Output only. Whether the file is eligible for security update.',
        }),
      ),
      securityUpdateEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Output only. Whether the security update is enabled for this file.',
        }),
      ),
    }).annotate({
      description:
        'Contains details about the link URLs that clients are using to refer to this item.',
    }),
  ),
  md5Checksum: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The MD5 checksum for the content of the file. This is only applicable to files with binary content in Google Drive.',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The MIME type of the file. Google Drive attempts to automatically detect an appropriate value from uploaded content, if no value is provided. The value cannot be changed unless a new revision is uploaded. If a file is created with a Google Doc MIME type, the uploaded content is imported, if possible. The supported import formats are published in the About resource.',
    }),
  ),
  modifiedByMe: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Whether the file has been modified by this user.',
    }),
  ),
  modifiedByMeTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The last time the file was modified by the user (RFC 3339 date-time).',
    }),
  ),
  modifiedTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'he last time the file was modified by anyone (RFC 3339 date-time). Note that setting modifiedTime will also update modifiedByMeTime for the user.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the file. This is not necessarily unique within a folder. Note that for immutable items such as the top level folders of shared drives, My Drive root folder, and Application Data folder the name is constant.',
    }),
  ),
  originalFilename: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The original filename of the uploaded content if available, or else the original value of the `name` field. This is only available for files with binary content in Google Drive.',
    }),
  ),
  ownedByMe: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether the user owns the file. Not populated for items in shared drives.',
    }),
  ),
  owners: Schema.optionalKey(
    Schema.Array(UserSchema).annotate({
      description:
        "Output only. The owner of this file. Only certain legacy files may have more than one owner. This field isn't populated for items in shared drives.",
    }),
  ),
  parents: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The IDs of the parent folders which contain the file. If not specified as part of a create request, the file is placed directly in the user's My Drive folder. If not specified as part of a copy request, the file inherits any discoverable parents of the source file. Update requests must use the `addParents` and `removeParents` parameters to modify the parents list.",
    }),
  ),
  permissionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. List of permission IDs for users with access to this file.',
    }),
  ),
  permissions: Schema.optionalKey(
    Schema.Array(PermissionSchema).annotate({
      description:
        'Output only. The full list of permissions for the file. This is only available if the requesting user can share the file. Not populated for items in shared drives.',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'A collection of arbitrary key-value pairs which are visible to all apps.\nEntries with null values are cleared in update and copy requests.',
    }),
  ),
  quotaBytesUsed: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The number of storage quota bytes used by the file. This includes the head revision as well as previous revisions with `keepForever` enabled.',
    }),
  ),
  resourceKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A key needed to access the item via a shared link.',
    }),
  ),
  sha1Checksum: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The SHA1 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.',
    }),
  ),
  sha256Checksum: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The SHA256 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.',
    }),
  ),
  shared: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether the file has been shared. Not populated for items in shared drives.',
    }),
  ),
  sharedWithMeTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time at which the file was shared with the user, if applicable (RFC 3339 date-time).',
    }),
  ),
  sharingUser: Schema.optionalKey(
    UserSchema.annotate({
      description:
        'Output only. The user who shared the file with the requesting user, if applicable.',
    }),
  ),
  shortcutDetails: Schema.optionalKey(
    Schema.Struct({
      targetId: Schema.optionalKey(
        Schema.String.annotate({ description: 'The ID of the file that this shortcut points to.' }),
      ),
      targetMimeType: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Output only. The MIME type of the file that this shortcut points to. The value of this field is a snapshot of the target's MIME type, captured when the shortcut is created.",
        }),
      ),
      targetResourceKey: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Output only. The ResourceKey for the target file.',
        }),
      ),
    }).annotate({
      description:
        'Shortcut file details. Only populated for shortcut files, which have the mimeType field set to `application/vnd.google-apps.shortcut`.',
    }),
  ),
  size: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. Size in bytes of blobs and first party editor files. Won't be populated for files that have no size, like shortcuts and folders.",
    }),
  ),
  spaces: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Output only. The list of spaces which contain the file. The currently supported values are 'drive', 'appDataFolder' and 'photos'.",
    }),
  ),
  starred: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the user has starred the file.' }),
  ),
  teamDriveId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deprecated: Output only. Use `driveId` instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  thumbnailLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. A short-lived link to the file's thumbnail, if available. Typically lasts on the order of hours. Only populated when the requesting app can access the file's content. If the file isn't shared publicly, the URL returned in `Files.thumbnailLink` must be fetched using a credentialed request.",
    }),
  ),
  thumbnailVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The thumbnail version for use in thumbnail cache invalidation.',
    }),
  ),
  trashed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the file has been trashed, either explicitly or from a trashed parent folder. Only the owner may trash a file, and other users cannot see files in the owner's trash.",
    }),
  ),
  trashedTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time that the item was trashed (RFC 3339 date-time). Only populated for items in shared drives.',
    }),
  ),
  trashingUser: Schema.optionalKey(
    UserSchema.annotate({
      description:
        'Output only. If the file has been explicitly trashed, the user who trashed it. Only populated for items in shared drives.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A monotonically increasing version number for the file. This reflects every change made to the file on the server, even those not visible to the user.',
    }),
  ),
  videoMediaMetadata: Schema.optionalKey(
    Schema.Struct({
      durationMillis: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Output only. The duration of the video in milliseconds.',
        }),
      ),
      height: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Output only. The height of the video in pixels.',
        }),
      ),
      width: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Output only. The width of the video in pixels.',
        }),
      ),
    }).annotate({
      description:
        'Output only. Additional metadata about video media. This may not be available immediately upon upload.',
    }),
  ),
  viewedByMe: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Whether the file has been viewed by this user.',
    }),
  ),
  viewedByMeTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The last time the file was viewed by the user (RFC 3339 date-time).',
    }),
  ),
  viewersCanCopyContent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated: Use `copyRequiresWriterPermission` instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  webContentLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A link for downloading the content of the file in a browser. This is only available for files with binary content in Google Drive.',
    }),
  ),
  webViewLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A link for opening the file in a relevant Google editor or viewer in a browser.',
    }),
  ),
  writersCanShare: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether users with only `writer` permission can modify the file's permissions. Not populated for items in shared drives.",
    }),
  ),
}).annotate({
  description:
    'The metadata for a file. Some resource methods (such as `files.update`) require a `fileId`. Use the `files.list` method to retrieve the ID for a file.',
})

export type File = Schema.Schema.Type<typeof FileSchema>

export const TeamDriveSchema = Schema.Struct({
  backgroundImageFile: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The ID of an image file in Drive to use for the background image.',
        }),
      ),
      width: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description:
            'The width of the cropped image in the closed range of 0 to 1. This value represents the width of the cropped image divided by the width of the entire image. The height is computed by applying a width to height aspect ratio of 80 to 9. The resulting image must be at least 1280 pixels wide and 144 pixels high.',
        }),
      ),
      xCoordinate: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description:
            'The X coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the horizontal distance from the left side of the entire image to the left side of the cropping area divided by the width of the entire image.',
        }),
      ),
      yCoordinate: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description:
            'The Y coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the vertical distance from the top side of the entire image to the top side of the cropping area divided by the height of the entire image.',
        }),
      ),
    }).annotate({
      description:
        "An image file and cropping parameters from which a background image for this Team Drive is set. This is a write only field; it can only be set on `drive.teamdrives.update` requests that don't set `themeId`. When specified, all fields of the `backgroundImageFile` must be set.",
    }),
  ),
  backgroundImageLink: Schema.optionalKey(
    Schema.String.annotate({
      description: "A short-lived link to this Team Drive's background image.",
    }),
  ),
  capabilities: Schema.optionalKey(
    Schema.Struct({
      canAddChildren: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the current user can add children to folders in this Team Drive.',
        }),
      ),
      canChangeCopyRequiresWriterPermissionRestriction: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the current user can change the `copyRequiresWriterPermission` restriction of this Team Drive.',
        }),
      ),
      canChangeDomainUsersOnlyRestriction: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the current user can change the `domainUsersOnly` restriction of this Team Drive.',
        }),
      ),
      canChangeSharingFoldersRequiresOrganizerPermissionRestriction: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the current user can change the `sharingFoldersRequiresOrganizerPermission` restriction of this Team Drive.',
        }),
      ),
      canChangeTeamDriveBackground: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the current user can change the background of this Team Drive.',
        }),
      ),
      canChangeTeamMembersOnlyRestriction: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the current user can change the `teamMembersOnly` restriction of this Team Drive.',
        }),
      ),
      canComment: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the current user can comment on files in this Team Drive.',
        }),
      ),
      canCopy: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the current user can copy files in this Team Drive.',
        }),
      ),
      canDeleteChildren: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the current user can delete children from folders in this Team Drive.',
        }),
      ),
      canDeleteTeamDrive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the current user can delete this Team Drive. Attempting to delete the Team Drive may still fail if there are untrashed items inside the Team Drive.',
        }),
      ),
      canDownload: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the current user can download files in this Team Drive.',
        }),
      ),
      canEdit: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the current user can edit files in this Team Drive',
        }),
      ),
      canListChildren: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the current user can list the children of folders in this Team Drive.',
        }),
      ),
      canManageMembers: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the current user can add members to this Team Drive or remove them or change their role.',
        }),
      ),
      canReadRevisions: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the current user can read the revisions resource of files in this Team Drive.',
        }),
      ),
      canRemoveChildren: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Deprecated: Use `canDeleteChildren` or `canTrashChildren` instead.',
          jsonSchemaDeprecated: true,
        }),
      ),
      canRename: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the current user can rename files or folders in this Team Drive.',
        }),
      ),
      canRenameTeamDrive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the current user can rename this Team Drive.',
        }),
      ),
      canResetTeamDriveRestrictions: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the current user can reset the Team Drive restrictions to defaults.',
        }),
      ),
      canShare: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the current user can share files or folders in this Team Drive.',
        }),
      ),
      canTrashChildren: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the current user can trash children from folders in this Team Drive.',
        }),
      ),
    }).annotate({ description: 'Capabilities the current user has on this Team Drive.' }),
  ),
  colorRgb: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The color of this Team Drive as an RGB hex string. It can only be set on a `drive.teamdrives.update` request that does not set `themeId`.',
    }),
  ),
  createdTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time at which the Team Drive was created (RFC 3339 date-time).',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of this Team Drive which is also the ID of the top level folder of this Team Drive.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('drive#teamDrive'))).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string `"drive#teamDrive"`.',
  }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of this Team Drive.' })),
  orgUnitId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The organizational unit of this shared drive. This field is only populated on `drives.list` responses when the `useDomainAdminAccess` parameter is set to `true`.',
    }),
  ),
  restrictions: Schema.optionalKey(
    Schema.Struct({
      adminManagedRestrictions: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether administrative privileges on this Team Drive are required to modify restrictions.',
        }),
      ),
      copyRequiresWriterPermission: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the options to copy, print, or download files inside this Team Drive, should be disabled for readers and commenters. When this restriction is set to `true`, it will override the similarly named field to `true` for any file inside this Team Drive.',
        }),
      ),
      domainUsersOnly: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether access to this Team Drive and items inside this Team Drive is restricted to users of the domain to which this Team Drive belongs. This restriction may be overridden by other sharing policies controlled outside of this Team Drive.',
        }),
      ),
      sharingFoldersRequiresOrganizerPermission: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If true, only users with the organizer role can share folders. If false, users with either the organizer role or the file organizer role can share folders.',
        }),
      ),
      teamMembersOnly: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether access to items inside this Team Drive is restricted to members of this Team Drive.',
        }),
      ),
    }).annotate({
      description:
        'A set of restrictions that apply to this Team Drive or items inside this Team Drive.',
    }),
  ),
  themeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the theme from which the background image and color will be set. The set of possible `teamDriveThemes` can be retrieved from a `drive.about.get` response. When not specified on a `drive.teamdrives.create` request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set `colorRgb` or `backgroundImageFile`.",
    }),
  ),
}).annotate({ description: 'Deprecated: use the drive collection instead.' })

export type TeamDrive = Schema.Schema.Type<typeof TeamDriveSchema>

export const ChangeSchema = Schema.Struct({
  changeType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the change. Possible values are `file` and `drive`.',
    }),
  ),
  drive: Schema.optionalKey(
    DriveSchema.annotate({
      description:
        'The updated state of the shared drive. Present if the changeType is drive, the user is still a member of the shared drive, and the shared drive has not been deleted.',
    }),
  ),
  driveId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the shared drive associated with this change.',
    }),
  ),
  file: Schema.optionalKey(
    FileSchema.annotate({
      description:
        'The updated state of the file. Present if the type is file and the file has not been removed from this list of changes.',
    }),
  ),
  fileId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the file which has changed.' }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('drive#change'))).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string `"drive#change"`.',
  }),
  removed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the file or shared drive has been removed from this list of changes, for example by deletion or loss of access.',
    }),
  ),
  teamDrive: Schema.optionalKey(
    TeamDriveSchema.annotate({
      description: 'Deprecated: Use `drive` instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  teamDriveId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deprecated: Use `driveId` instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time of this change (RFC 3339 date-time).' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deprecated: Use `changeType` instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ description: 'A change to a file or shared drive.' })

export type Change = Schema.Schema.Type<typeof ChangeSchema>

export const ChangeListSchema = Schema.Struct({
  changes: Schema.optionalKey(
    Schema.Array(ChangeSchema).annotate({
      description:
        'The list of changes. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('drive#changeList'))).annotate(
    {
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"drive#changeList"`.',
    },
  ),
  newStartPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The starting page token for future changes. This will be present only if the end of the current changes list has been reached. The page token doesn't expire.",
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The page token for the next page of changes. This will be absent if the end of the changes list has been reached. The page token doesn't expire.",
    }),
  ),
}).annotate({ description: 'A list of changes for a user.' })

export type ChangeList = Schema.Schema.Type<typeof ChangeListSchema>

export const ChannelSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The address where notifications are delivered for this channel.',
    }),
  ),
  expiration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A UUID or similar unique string that identifies this channel.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('api#channel'))).annotate({
    description:
      'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
  }),
  params: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Additional parameters controlling delivery channel behavior. Optional.',
    }),
  ),
  payload: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A Boolean value to indicate whether payload is wanted. Optional.',
    }),
  ),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
    }),
  ),
  resourceUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A version-specific identifier for the watched resource.',
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of delivery mechanism used for this channel. Valid values are "web_hook" or "webhook".',
    }),
  ),
}).annotate({ description: 'A notification channel used to watch for resource changes.' })

export type Channel = Schema.Schema.Type<typeof ChannelSchema>

export const ReplySchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The action the reply performed to the parent comment. Valid values are: * `resolve` * `reopen`',
    }),
  ),
  author: Schema.optionalKey(
    UserSchema.annotate({
      description:
        "Output only. The author of the reply. The author's email address and permission ID will not be populated.",
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The plain text content of the reply. This field is used for setting the content, while `htmlContent` should be displayed. This is required on creates if no `action` is specified.',
    }),
  ),
  createdTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time at which the reply was created (RFC 3339 date-time).' }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether the reply has been deleted. A deleted reply has no content.',
    }),
  ),
  htmlContent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The content of the reply with HTML formatting.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The ID of the reply.' }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('drive#reply'))).annotate({
    description:
      'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#reply"`.',
  }),
  modifiedTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The last time the reply was modified (RFC 3339 date-time).' }),
  ),
}).annotate({
  description:
    'A reply to a comment on a file. Some resource methods (such as `replies.update`) require a `replyId`. Use the `replies.list` method to retrieve the ID for a reply.',
})

export type Reply = Schema.Schema.Type<typeof ReplySchema>

export const CommentSchema = Schema.Struct({
  anchor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A region of the document represented as a JSON string. For details on defining anchor properties, refer to [Manage comments and replies](https://developers.google.com/drive/api/v3/manage-comments).',
    }),
  ),
  author: Schema.optionalKey(
    UserSchema.annotate({
      description:
        "Output only. The author of the comment. The author's email address and permission ID will not be populated.",
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The plain text content of the comment. This field is used for setting the content, while `htmlContent` should be displayed.',
    }),
  ),
  createdTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time at which the comment was created (RFC 3339 date-time).' }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether the comment has been deleted. A deleted comment has no content.',
    }),
  ),
  htmlContent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The content of the comment with HTML formatting.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The ID of the comment.' }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('drive#comment'))).annotate({
    description:
      'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#comment"`.',
  }),
  modifiedTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The last time the comment or any of its replies was modified (RFC 3339 date-time).',
    }),
  ),
  quotedFileContent: Schema.optionalKey(
    Schema.Struct({
      mimeType: Schema.optionalKey(
        Schema.String.annotate({ description: 'The MIME type of the quoted content.' }),
      ),
      value: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The quoted content itself. This is interpreted as plain text if set through the API.',
        }),
      ),
    }).annotate({
      description:
        'The file content to which the comment refers, typically within the anchor region. For a text file, for example, this would be the text at the location of the comment.',
    }),
  ),
  replies: Schema.optionalKey(
    Schema.Array(ReplySchema).annotate({
      description: 'Output only. The full list of replies to the comment in chronological order.',
    }),
  ),
  resolved: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Whether the comment has been resolved by one of its replies.',
    }),
  ),
}).annotate({
  description:
    'A comment on a file. Some resource methods (such as `comments.update`) require a `commentId`. Use the `comments.list` method to retrieve the ID for a comment in a file.',
})

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const CommentListSchema = Schema.Struct({
  comments: Schema.optionalKey(
    Schema.Array(CommentSchema).annotate({
      description:
        'The list of comments. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('drive#commentList')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string `"drive#commentList"`.',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The page token for the next page of comments. This will be absent if the end of the comments list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results. The page token is typically valid for several hours. However, if new items are added or removed, your expected results might differ.',
    }),
  ),
}).annotate({ description: 'A list of comments on a file.' })

export type CommentList = Schema.Schema.Type<typeof CommentListSchema>

export const DriveListSchema = Schema.Struct({
  drives: Schema.optionalKey(
    Schema.Array(DriveSchema).annotate({
      description:
        'The list of shared drives. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('drive#driveList'))).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string `"drive#driveList"`.',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The page token for the next page of shared drives. This will be absent if the end of the list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results. The page token is typically valid for several hours. However, if new items are added or removed, your expected results might differ.',
    }),
  ),
}).annotate({ description: 'A list of shared drives.' })

export type DriveList = Schema.Schema.Type<typeof DriveListSchema>

export const FileListSchema = Schema.Struct({
  files: Schema.optionalKey(
    Schema.Array(FileSchema).annotate({
      description:
        'The list of files. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
    }),
  ),
  incompleteSearch: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the search process was incomplete. If true, then some search results might be missing, since all documents were not searched. This can occur when searching multiple drives with the 'allDrives' corpora, but all corpora couldn't be searched. When this happens, it's suggested that clients narrow their query by choosing a different corpus such as 'user' or 'drive'.",
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('drive#fileList'))).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string `"drive#fileList"`.',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The page token for the next page of files. This will be absent if the end of the files list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results. The page token is typically valid for several hours. However, if new items are added or removed, your expected results might differ.',
    }),
  ),
}).annotate({ description: 'A list of files.' })

export type FileList = Schema.Schema.Type<typeof FileListSchema>

export const GeneratedIdsSchema = Schema.Struct({
  ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The IDs generated for the requesting user in the specified space.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('drive#generatedIds')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string `"drive#generatedIds"`.',
  }),
  space: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of file that can be created with these IDs.' }),
  ),
}).annotate({
  description: 'A list of generated file IDs which can be provided in create requests.',
})

export type GeneratedIds = Schema.Schema.Type<typeof GeneratedIdsSchema>

export const LabelFieldModificationSchema = Schema.Struct({
  fieldId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the field to be modified.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always drive#labelFieldModification.' }),
  ),
  setDateValues: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        'Replaces the value of a dateString Field with these new values. The string must be in the RFC 3339 full-date format: YYYY-MM-DD.',
    }),
  ),
  setIntegerValues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Replaces the value of an `integer` field with these new values.',
    }),
  ),
  setSelectionValues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Replaces a `selection` field with these new values.',
    }),
  ),
  setTextValues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Sets the value of a `text` field.' }),
  ),
  setUserValues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Replaces a `user` field with these new values. The values must be valid email addresses.',
    }),
  ),
  unsetValues: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Unsets the values for this field.' }),
  ),
}).annotate({ description: "A modification to a label's field." })

export type LabelFieldModification = Schema.Schema.Type<typeof LabelFieldModificationSchema>

export const LabelListSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always drive#labelList' }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(LabelSchema).annotate({ description: 'The list of labels.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The page token for the next page of labels. This field will be absent if the end of the list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results. The page token is typically valid for several hours. However, if new items are added or removed, your expected results might differ.',
    }),
  ),
}).annotate({ description: 'A list of labels applied to a file.' })

export type LabelList = Schema.Schema.Type<typeof LabelListSchema>

export const LabelModificationSchema = Schema.Struct({
  fieldModifications: Schema.optionalKey(
    Schema.Array(LabelFieldModificationSchema).annotate({
      description: "The list of modifications to this label's fields.",
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always drive#labelModification.' }),
  ),
  labelId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the label to modify.' }),
  ),
  removeLabel: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, the label will be removed from the file.' }),
  ),
}).annotate({
  description:
    'A modification to a label on a file. A LabelModification can be used to apply a label to a file, update an existing label on a file, or remove a label from a file.',
})

export type LabelModification = Schema.Schema.Type<typeof LabelModificationSchema>

export const ModifyLabelsRequestSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always drive#modifyLabelsRequest.' }),
  ),
  labelModifications: Schema.optionalKey(
    Schema.Array(LabelModificationSchema).annotate({
      description: 'The list of modifications to apply to the labels on the file.',
    }),
  ),
}).annotate({
  description:
    'A request to modify the set of labels on a file. This request may contain many modifications that will either all succeed or all fail atomically.',
})

export type ModifyLabelsRequest = Schema.Schema.Type<typeof ModifyLabelsRequestSchema>

export const ModifyLabelsResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always drive#modifyLabelsResponse' }),
  ),
  modifiedLabels: Schema.optionalKey(
    Schema.Array(LabelSchema).annotate({
      description: 'The list of labels which were added or updated by the request.',
    }),
  ),
}).annotate({
  description:
    'Response to a ModifyLabels request. This contains only those labels which were added or updated by the request.',
})

export type ModifyLabelsResponse = Schema.Schema.Type<typeof ModifyLabelsResponseSchema>

export const PermissionListSchema = Schema.Struct({
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('drive#permissionList')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string `"drive#permissionList"`.',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The page token for the next page of permissions. This field will be absent if the end of the permissions list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results. The page token is typically valid for several hours. However, if new items are added or removed, your expected results might differ.',
    }),
  ),
  permissions: Schema.optionalKey(
    Schema.Array(PermissionSchema).annotate({
      description:
        'The list of permissions. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
    }),
  ),
}).annotate({ description: 'A list of permissions for a file.' })

export type PermissionList = Schema.Schema.Type<typeof PermissionListSchema>

export const ReplyListSchema = Schema.Struct({
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('drive#replyList'))).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string `"drive#replyList"`.',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The page token for the next page of replies. This will be absent if the end of the replies list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results. The page token is typically valid for several hours. However, if new items are added or removed, your expected results might differ.',
    }),
  ),
  replies: Schema.optionalKey(
    Schema.Array(ReplySchema).annotate({
      description:
        'The list of replies. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
    }),
  ),
}).annotate({ description: 'A list of replies to a comment on a file.' })

export type ReplyList = Schema.Schema.Type<typeof ReplyListSchema>

export const RevisionSchema = Schema.Struct({
  exportLinks: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Output only. Links for exporting Docs Editors files to specific formats.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The ID of the revision.' }),
  ),
  keepForever: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to keep this revision forever, even if it is no longer the head revision. If not set, the revision will be automatically purged 30 days after newer content is uploaded. This can be set on a maximum of 200 revisions for a file. This field is only applicable to files with binary content in Drive.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('drive#revision'))).annotate({
    description:
      'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#revision"`.',
  }),
  lastModifyingUser: Schema.optionalKey(
    UserSchema.annotate({ description: 'Output only. The last user to modify this revision.' }),
  ),
  md5Checksum: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The MD5 checksum of the revision's content. This is only applicable to files with binary content in Drive.",
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The MIME type of the revision.' }),
  ),
  modifiedTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The last time the revision was modified (RFC 3339 date-time).' }),
  ),
  originalFilename: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The original filename used to create this revision. This is only applicable to files with binary content in Drive.',
    }),
  ),
  publishAuto: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether subsequent revisions will be automatically republished. This is only applicable to Docs Editors files.',
    }),
  ),
  published: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this revision is published. This is only applicable to Docs Editors files.',
    }),
  ),
  publishedLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A link to the published revision. This is only populated for Google Sites files.',
    }),
  ),
  publishedOutsideDomain: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this revision is published outside the domain. This is only applicable to Docs Editors files.',
    }),
  ),
  size: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The size of the revision's content in bytes. This is only applicable to files with binary content in Drive.",
    }),
  ),
}).annotate({
  description:
    'The metadata for a revision to a file. Some resource methods (such as `revisions.update`) require a `revisionId`. Use the `revisions.list` method to retrieve the ID for a revision.',
})

export type Revision = Schema.Schema.Type<typeof RevisionSchema>

export const RevisionListSchema = Schema.Struct({
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('drive#revisionList')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string `"drive#revisionList"`.',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The page token for the next page of revisions. This will be absent if the end of the revisions list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results. The page token is typically valid for several hours. However, if new items are added or removed, your expected results might differ.',
    }),
  ),
  revisions: Schema.optionalKey(
    Schema.Array(RevisionSchema).annotate({
      description:
        'The list of revisions. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
    }),
  ),
}).annotate({ description: 'A list of revisions of a file.' })

export type RevisionList = Schema.Schema.Type<typeof RevisionListSchema>

export const StartPageTokenSchema = Schema.Struct({
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('drive#startPageToken')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string `"drive#startPageToken"`.',
  }),
  startPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The starting page token for listing future changes. The page token doesn't expire.",
    }),
  ),
})

export type StartPageToken = Schema.Schema.Type<typeof StartPageTokenSchema>

export const TeamDriveListSchema = Schema.Struct({
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('drive#teamDriveList')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string `"drive#teamDriveList"`.',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The page token for the next page of Team Drives. This will be absent if the end of the Team Drives list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results. The page token is typically valid for several hours. However, if new items are added or removed, your expected results might differ.',
    }),
  ),
  teamDrives: Schema.optionalKey(
    Schema.Array(TeamDriveSchema).annotate({
      description:
        'The list of Team Drives. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
    }),
  ),
}).annotate({ description: 'A list of Team Drives.' })

export type TeamDriveList = Schema.Schema.Type<typeof TeamDriveListSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/drive':
          'See, edit, create, and delete all of your Google Drive files',
        'https://www.googleapis.com/auth/drive.appdata':
          'See, create, and delete its own configuration data in your Google Drive',
        'https://www.googleapis.com/auth/drive.apps.readonly': 'View your Google Drive apps',
        'https://www.googleapis.com/auth/drive.file':
          'See, edit, create, and delete only the specific Google Drive files you use with this app',
        'https://www.googleapis.com/auth/drive.metadata':
          'View and manage metadata of files in your Google Drive',
        'https://www.googleapis.com/auth/drive.metadata.readonly':
          'See information about your Google Drive files',
        'https://www.googleapis.com/auth/drive.photos.readonly':
          'View the photos, videos and albums in your Google Photos',
        'https://www.googleapis.com/auth/drive.readonly':
          'See and download all your Google Drive files',
        'https://www.googleapis.com/auth/drive.scripts':
          "Modify your Google Apps Script scripts' behavior",
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/drive':
          'See, edit, create, and delete all of your Google Drive files',
        'https://www.googleapis.com/auth/drive.appdata':
          'See, create, and delete its own configuration data in your Google Drive',
        'https://www.googleapis.com/auth/drive.apps.readonly': 'View your Google Drive apps',
        'https://www.googleapis.com/auth/drive.file':
          'See, edit, create, and delete only the specific Google Drive files you use with this app',
        'https://www.googleapis.com/auth/drive.metadata':
          'View and manage metadata of files in your Google Drive',
        'https://www.googleapis.com/auth/drive.metadata.readonly':
          'See information about your Google Drive files',
        'https://www.googleapis.com/auth/drive.photos.readonly':
          'View the photos, videos and albums in your Google Photos',
        'https://www.googleapis.com/auth/drive.readonly':
          'See and download all your Google Drive files',
        'https://www.googleapis.com/auth/drive.scripts':
          "Modify your Google Apps Script scripts' behavior",
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getAboutHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AboutSchema),
})

export const getAppsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      appFilterExtensions: Schema.optionalKey(Schema.String),
      appFilterMimeTypes: Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppListSchema),
})

export const getAppsAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppSchema),
})

export const getChangesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageToken: Schema.String,
      driveId: Schema.optionalKey(Schema.String),
      includeCorpusRemovals: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      includeItemsFromAllDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      includeLabels: Schema.optionalKey(Schema.String),
      includePermissionsForView: Schema.optionalKey(Schema.String),
      includeRemoved: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      includeTeamDriveItems: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      restrictToMyDrive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      spaces: Schema.optionalKey(Schema.String),
      supportsAllDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      supportsTeamDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      teamDriveId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChangeListSchema),
})

export const getChangesStartPageTokenHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      driveId: Schema.optionalKey(Schema.String),
      supportsAllDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      supportsTeamDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      teamDriveId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(StartPageTokenSchema),
})

export const postChangesWatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageToken: Schema.String,
      driveId: Schema.optionalKey(Schema.String),
      includeCorpusRemovals: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      includeItemsFromAllDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      includeLabels: Schema.optionalKey(Schema.String),
      includePermissionsForView: Schema.optionalKey(Schema.String),
      includeRemoved: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      includeTeamDriveItems: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      restrictToMyDrive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      spaces: Schema.optionalKey(Schema.String),
      supportsAllDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      supportsTeamDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      teamDriveId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChannelSchema),
  response: Schema.toStandardSchemaV1(ChannelSchema),
})

export const postChannelsStopHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChannelSchema),
})

export const getDrivesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      useDomainAdminAccess: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DriveListSchema),
})

export const postDrivesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      requestId: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(DriveSchema),
  response: Schema.toStandardSchemaV1(DriveSchema),
})

export const getDrivesDriveIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ driveId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      useDomainAdminAccess: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DriveSchema),
})

export const deleteDrivesDriveIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ driveId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      allowItemDeletion: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      useDomainAdminAccess: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const patchDrivesDriveIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ driveId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      useDomainAdminAccess: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(DriveSchema),
  response: Schema.toStandardSchemaV1(DriveSchema),
})

export const postDrivesDriveIdHideHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ driveId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DriveSchema),
})

export const postDrivesDriveIdUnhideHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ driveId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DriveSchema),
})

export const getFilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      corpora: Schema.optionalKey(Schema.String),
      corpus: Schema.optionalKey(Schema.Literals(['domain', 'user'])),
      driveId: Schema.optionalKey(Schema.String),
      includeItemsFromAllDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      includeLabels: Schema.optionalKey(Schema.String),
      includePermissionsForView: Schema.optionalKey(Schema.String),
      includeTeamDriveItems: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      spaces: Schema.optionalKey(Schema.String),
      supportsAllDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      supportsTeamDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      teamDriveId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FileListSchema),
})

export const postFilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      enforceSingleParent: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      ignoreDefaultVisibility: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      includeLabels: Schema.optionalKey(Schema.String),
      includePermissionsForView: Schema.optionalKey(Schema.String),
      keepRevisionForever: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      ocrLanguage: Schema.optionalKey(Schema.String),
      supportsAllDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      supportsTeamDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      useContentAsIndexableText: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FileSchema),
})

export const getFilesGenerateIdsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      space: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GeneratedIdsSchema),
})

export const deleteFilesTrashHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      driveId: Schema.optionalKey(Schema.String),
      enforceSingleParent: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const getFilesFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ fileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      acknowledgeAbuse: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      includeLabels: Schema.optionalKey(Schema.String),
      includePermissionsForView: Schema.optionalKey(Schema.String),
      supportsAllDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      supportsTeamDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FileSchema),
})

export const deleteFilesFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ fileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      enforceSingleParent: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      supportsAllDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      supportsTeamDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const patchFilesFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ fileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      addParents: Schema.optionalKey(Schema.String),
      enforceSingleParent: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      includeLabels: Schema.optionalKey(Schema.String),
      includePermissionsForView: Schema.optionalKey(Schema.String),
      keepRevisionForever: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      ocrLanguage: Schema.optionalKey(Schema.String),
      removeParents: Schema.optionalKey(Schema.String),
      supportsAllDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      supportsTeamDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      useContentAsIndexableText: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FileSchema),
})

export const getFilesFileIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ fileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      includeDeleted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      startModifiedTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommentListSchema),
})

export const postFilesFileIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ fileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CommentSchema),
  response: Schema.toStandardSchemaV1(CommentSchema),
})

export const getFilesFileIdCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ fileId: Schema.String, commentId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      includeDeleted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommentSchema),
})

export const deleteFilesFileIdCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ fileId: Schema.String, commentId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchFilesFileIdCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ fileId: Schema.String, commentId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CommentSchema),
  response: Schema.toStandardSchemaV1(CommentSchema),
})

export const getFilesFileIdCommentsCommentIdRepliesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ fileId: Schema.String, commentId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      includeDeleted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReplyListSchema),
})

export const postFilesFileIdCommentsCommentIdRepliesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ fileId: Schema.String, commentId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReplySchema),
  response: Schema.toStandardSchemaV1(ReplySchema),
})

export const getFilesFileIdCommentsCommentIdRepliesReplyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ fileId: Schema.String, commentId: Schema.String, replyId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      includeDeleted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReplySchema),
})

export const deleteFilesFileIdCommentsCommentIdRepliesReplyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ fileId: Schema.String, commentId: Schema.String, replyId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchFilesFileIdCommentsCommentIdRepliesReplyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ fileId: Schema.String, commentId: Schema.String, replyId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReplySchema),
  response: Schema.toStandardSchemaV1(ReplySchema),
})

export const postFilesFileIdCopyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ fileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      enforceSingleParent: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      ignoreDefaultVisibility: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      includeLabels: Schema.optionalKey(Schema.String),
      includePermissionsForView: Schema.optionalKey(Schema.String),
      keepRevisionForever: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      ocrLanguage: Schema.optionalKey(Schema.String),
      supportsAllDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      supportsTeamDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(FileSchema),
  response: Schema.toStandardSchemaV1(FileSchema),
})

export const getFilesFileIdExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ fileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      mimeType: Schema.String,
    }),
  ),
})

export const getFilesFileIdListLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ fileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LabelListSchema),
})

export const postFilesFileIdModifyLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ fileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ModifyLabelsRequestSchema),
  response: Schema.toStandardSchemaV1(ModifyLabelsResponseSchema),
})

export const getFilesFileIdPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ fileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      includePermissionsForView: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      supportsAllDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      supportsTeamDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      useDomainAdminAccess: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PermissionListSchema),
})

export const postFilesFileIdPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ fileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      emailMessage: Schema.optionalKey(Schema.String),
      enforceSingleParent: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      moveToNewOwnersRoot: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      sendNotificationEmail: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      supportsAllDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      supportsTeamDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      transferOwnership: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      useDomainAdminAccess: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PermissionSchema),
  response: Schema.toStandardSchemaV1(PermissionSchema),
})

export const getFilesFileIdPermissionsPermissionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ fileId: Schema.String, permissionId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      supportsAllDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      supportsTeamDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      useDomainAdminAccess: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PermissionSchema),
})

export const deleteFilesFileIdPermissionsPermissionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ fileId: Schema.String, permissionId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      supportsAllDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      supportsTeamDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      useDomainAdminAccess: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const patchFilesFileIdPermissionsPermissionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ fileId: Schema.String, permissionId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      removeExpiration: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      supportsAllDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      supportsTeamDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      transferOwnership: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      useDomainAdminAccess: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PermissionSchema),
  response: Schema.toStandardSchemaV1(PermissionSchema),
})

export const getFilesFileIdRevisionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ fileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RevisionListSchema),
})

export const getFilesFileIdRevisionsRevisionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ fileId: Schema.String, revisionId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      acknowledgeAbuse: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RevisionSchema),
})

export const deleteFilesFileIdRevisionsRevisionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ fileId: Schema.String, revisionId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchFilesFileIdRevisionsRevisionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ fileId: Schema.String, revisionId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RevisionSchema),
  response: Schema.toStandardSchemaV1(RevisionSchema),
})

export const postFilesFileIdWatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ fileId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      acknowledgeAbuse: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      includeLabels: Schema.optionalKey(Schema.String),
      includePermissionsForView: Schema.optionalKey(Schema.String),
      supportsAllDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      supportsTeamDrives: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChannelSchema),
  response: Schema.toStandardSchemaV1(ChannelSchema),
})

export const getTeamdrivesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      useDomainAdminAccess: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TeamDriveListSchema),
})

export const postTeamdrivesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      requestId: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(TeamDriveSchema),
  response: Schema.toStandardSchemaV1(TeamDriveSchema),
})

export const getTeamdrivesTeamDriveIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamDriveId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      useDomainAdminAccess: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TeamDriveSchema),
})

export const deleteTeamdrivesTeamDriveIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamDriveId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchTeamdrivesTeamDriveIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamDriveId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      useDomainAdminAccess: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TeamDriveSchema),
  response: Schema.toStandardSchemaV1(TeamDriveSchema),
})
