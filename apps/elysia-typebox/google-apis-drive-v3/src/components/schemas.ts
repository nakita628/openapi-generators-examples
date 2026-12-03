import { t } from 'elysia'

export const UserSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({ description: 'Output only. A plain text displayable name for this user.' }),
    ),
    emailAddress: t.Optional(
      t.String({
        description:
          'Output only. The email address of the user. This may not be present in certain contexts if the user has not made their email address visible to the requester.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#user"`.',
        default: 'drive#user',
      }),
    ),
    me: t.Optional(
      t.Boolean({ description: 'Output only. Whether this user is the requesting user.' }),
    ),
    permissionId: t.Optional(
      t.String({ description: "Output only. The user's ID as visible in Permission resources." }),
    ),
    photoLink: t.Optional(
      t.String({ description: "Output only. A link to the user's profile photo, if available." }),
    ),
  },
  { description: 'Information about a Drive user.' },
)

export const AboutSchema = t.Object(
  {
    appInstalled: t.Optional(
      t.Boolean({ description: 'Whether the user has installed the requesting app.' }),
    ),
    canCreateDrives: t.Optional(
      t.Boolean({ description: 'Whether the user can create shared drives.' }),
    ),
    canCreateTeamDrives: t.Optional(
      t.Boolean({ description: 'Deprecated: Use `canCreateDrives` instead.', deprecated: true }),
    ),
    driveThemes: t.Optional(
      t.Array(
        t.Object({
          backgroundImageLink: t.Optional(
            t.String({ description: "A link to this theme's background image." }),
          ),
          colorRgb: t.Optional(
            t.String({ description: 'The color of this theme as an RGB hex string.' }),
          ),
          id: t.Optional(t.String({ description: 'The ID of the theme.' })),
        }),
        { description: 'A list of themes that are supported for shared drives.' },
      ),
    ),
    exportFormats: t.Optional(
      t.Record(t.String(), t.Array(t.String()), {
        description: 'A map of source MIME type to possible targets for all supported exports.',
      }),
    ),
    folderColorPalette: t.Optional(
      t.Array(t.String(), {
        description: 'The currently supported folder colors as RGB hex strings.',
      }),
    ),
    importFormats: t.Optional(
      t.Record(t.String(), t.Array(t.String()), {
        description: 'A map of source MIME type to possible targets for all supported imports.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"drive#about"`.',
        default: 'drive#about',
      }),
    ),
    maxImportSizes: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'A map of maximum import sizes by MIME type, in bytes.',
      }),
    ),
    maxUploadSize: t.Optional(t.String({ description: 'The maximum upload size in bytes.' })),
    storageQuota: t.Optional(
      t.Object(
        {
          limit: t.Optional(
            t.String({
              description:
                'The usage limit, if applicable. This will not be present if the user has unlimited storage.',
            }),
          ),
          usage: t.Optional(t.String({ description: 'The total usage across all services.' })),
          usageInDrive: t.Optional(
            t.String({ description: 'The usage by all files in Google Drive.' }),
          ),
          usageInDriveTrash: t.Optional(
            t.String({ description: 'The usage by trashed files in Google Drive.' }),
          ),
        },
        {
          description:
            "The user's storage quota limits and usage. All fields are measured in bytes.",
        },
      ),
    ),
    teamDriveThemes: t.Optional(
      t.Array(
        t.Object({
          backgroundImageLink: t.Optional(
            t.String({
              description: 'Deprecated: Use `driveThemes/backgroundImageLink` instead.',
              deprecated: true,
            }),
          ),
          colorRgb: t.Optional(
            t.String({
              description: 'Deprecated: Use `driveThemes/colorRgb` instead.',
              deprecated: true,
            }),
          ),
          id: t.Optional(
            t.String({
              description: 'Deprecated: Use `driveThemes/id` instead.',
              deprecated: true,
            }),
          ),
        }),
        { description: 'Deprecated: Use `driveThemes` instead.', deprecated: true },
      ),
    ),
    user: t.Optional(UserSchema),
  },
  { description: "Information about the user, the user's Drive, and system capabilities." },
)

export const AppIconsSchema = t.Object({
  category: t.Optional(
    t.String({
      description:
        'Category of the icon. Allowed values are: * `application` - The icon for the application. * `document` - The icon for a file associated with the app. * `documentShared` - The icon for a shared file associated with the app.',
    }),
  ),
  iconUrl: t.Optional(t.String({ description: 'URL for the icon.' })),
  size: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Size of the icon. Represented as the maximum of the width and height.',
    }),
  ),
})

export const AppSchema = t.Object(
  {
    authorized: t.Optional(
      t.Boolean({
        description: "Whether the app is authorized to access data on the user's Drive.",
      }),
    ),
    createInFolderTemplate: t.Optional(
      t.String({
        description:
          'The template URL to create a file with this app in a given folder. The template contains the {folderId} to be replaced by the folder ID house the new file.',
      }),
    ),
    createUrl: t.Optional(t.String({ description: 'The URL to create a file with this app.' })),
    hasDriveWideScope: t.Optional(
      t.Boolean({
        description:
          "Whether the app has Drive-wide scope. An app with Drive-wide scope can access all files in the user's Drive.",
      }),
    ),
    icons: t.Optional(t.Array(AppIconsSchema, { description: 'The various icons for the app.' })),
    id: t.Optional(t.String({ description: 'The ID of the app.' })),
    installed: t.Optional(t.Boolean({ description: 'Whether the app is installed.' })),
    kind: t.Optional(
      t.String({
        description:
          'Output only. Identifies what kind of resource this is. Value: the fixed string "drive#app".',
        default: 'drive#app',
      }),
    ),
    longDescription: t.Optional(t.String({ description: 'A long description of the app.' })),
    name: t.Optional(t.String({ description: 'The name of the app.' })),
    objectType: t.Optional(
      t.String({
        description:
          'The type of object this app creates such as a Chart. If empty, the app name should be used instead.',
      }),
    ),
    openUrlTemplate: t.Optional(
      t.String({
        description:
          'The template URL for opening files with this app. The template contains {ids} or {exportIds} to be replaced by the actual file IDs. For more information, see Open Files for the full documentation.',
      }),
    ),
    primaryFileExtensions: t.Optional(
      t.Array(t.String(), { description: 'The list of primary file extensions.' }),
    ),
    primaryMimeTypes: t.Optional(
      t.Array(t.String(), { description: 'The list of primary MIME types.' }),
    ),
    productId: t.Optional(t.String({ description: 'The ID of the product listing for this app.' })),
    productUrl: t.Optional(
      t.String({ description: 'A link to the product listing for this app.' }),
    ),
    secondaryFileExtensions: t.Optional(
      t.Array(t.String(), { description: 'The list of secondary file extensions.' }),
    ),
    secondaryMimeTypes: t.Optional(
      t.Array(t.String(), { description: 'The list of secondary MIME types.' }),
    ),
    shortDescription: t.Optional(t.String({ description: 'A short description of the app.' })),
    supportsCreate: t.Optional(
      t.Boolean({ description: 'Whether this app supports creating objects.' }),
    ),
    supportsImport: t.Optional(
      t.Boolean({ description: 'Whether this app supports importing from Google Docs.' }),
    ),
    supportsMultiOpen: t.Optional(
      t.Boolean({ description: 'Whether this app supports opening more than one file.' }),
    ),
    supportsOfflineCreate: t.Optional(
      t.Boolean({ description: 'Whether this app supports creating files when offline.' }),
    ),
    useByDefault: t.Optional(
      t.Boolean({
        description:
          'Whether the app is selected as the default handler for the types it supports.',
      }),
    ),
  },
  {
    description:
      "The `apps` resource provides a list of apps that a user has installed, with information about each app's supported MIME types, file extensions, and other details. Some resource methods (such as `apps.get`) require an `appId`. Use the `apps.list` method to retrieve the ID for an installed application.",
  },
)

export const AppListSchema = t.Object(
  {
    defaultAppIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of app IDs that the user has specified to use by default. The list is in reverse-priority order (lowest to highest).',
      }),
    ),
    items: t.Optional(t.Array(AppSchema, { description: 'The list of apps.' })),
    kind: t.Optional(
      t.String({
        description:
          'Output only. Identifies what kind of resource this is. Value: the fixed string "drive#appList".',
        default: 'drive#appList',
      }),
    ),
    selfLink: t.Optional(t.String({ description: 'A link back to this list.' })),
  },
  {
    description:
      'A list of third-party applications which the user has installed or given access to Google Drive.',
  },
)

export const DriveSchema = t.Object(
  {
    backgroundImageFile: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              description:
                'The ID of an image file in Google Drive to use for the background image.',
            }),
          ),
          width: t.Optional(
            t.Number({
              format: 'float',
              description:
                'The width of the cropped image in the closed range of 0 to 1. This value represents the width of the cropped image divided by the width of the entire image. The height is computed by applying a width to height aspect ratio of 80 to 9. The resulting image must be at least 1280 pixels wide and 144 pixels high.',
            }),
          ),
          xCoordinate: t.Optional(
            t.Number({
              format: 'float',
              description:
                'The X coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the horizontal distance from the left side of the entire image to the left side of the cropping area divided by the width of the entire image.',
            }),
          ),
          yCoordinate: t.Optional(
            t.Number({
              format: 'float',
              description:
                'The Y coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the vertical distance from the top side of the entire image to the top side of the cropping area divided by the height of the entire image.',
            }),
          ),
        },
        {
          description:
            "An image file and cropping parameters from which a background image for this shared drive is set. This is a write only field; it can only be set on `drive.drives.update` requests that don't set `themeId`. When specified, all fields of the `backgroundImageFile` must be set.",
        },
      ),
    ),
    backgroundImageLink: t.Optional(
      t.String({
        description: "Output only. A short-lived link to this shared drive's background image.",
      }),
    ),
    capabilities: t.Optional(
      t.Object(
        {
          canAddChildren: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can add children to folders in this shared drive.',
            }),
          ),
          canChangeCopyRequiresWriterPermissionRestriction: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can change the `copyRequiresWriterPermission` restriction of this shared drive.',
            }),
          ),
          canChangeDomainUsersOnlyRestriction: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can change the `domainUsersOnly` restriction of this shared drive.',
            }),
          ),
          canChangeDriveBackground: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can change the background of this shared drive.',
            }),
          ),
          canChangeDriveMembersOnlyRestriction: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can change the `driveMembersOnly` restriction of this shared drive.',
            }),
          ),
          canChangeSharingFoldersRequiresOrganizerPermissionRestriction: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can change the `sharingFoldersRequiresOrganizerPermission` restriction of this shared drive.',
            }),
          ),
          canComment: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can comment on files in this shared drive.',
            }),
          ),
          canCopy: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can copy files in this shared drive.',
            }),
          ),
          canDeleteChildren: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can delete children from folders in this shared drive.',
            }),
          ),
          canDeleteDrive: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can delete this shared drive. Attempting to delete the shared drive may still fail if there are untrashed items inside the shared drive.',
            }),
          ),
          canDownload: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can download files in this shared drive.',
            }),
          ),
          canEdit: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can edit files in this shared drive',
            }),
          ),
          canListChildren: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can list the children of folders in this shared drive.',
            }),
          ),
          canManageMembers: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can add members to this shared drive or remove them or change their role.',
            }),
          ),
          canReadRevisions: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can read the revisions resource of files in this shared drive.',
            }),
          ),
          canRename: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can rename files or folders in this shared drive.',
            }),
          ),
          canRenameDrive: t.Optional(
            t.Boolean({
              description: 'Output only. Whether the current user can rename this shared drive.',
            }),
          ),
          canResetDriveRestrictions: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can reset the shared drive restrictions to defaults.',
            }),
          ),
          canShare: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can share files or folders in this shared drive.',
            }),
          ),
          canTrashChildren: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can trash children from folders in this shared drive.',
            }),
          ),
        },
        { description: 'Output only. Capabilities the current user has on this shared drive.' },
      ),
    ),
    colorRgb: t.Optional(
      t.String({
        description:
          'The color of this shared drive as an RGB hex string. It can only be set on a `drive.drives.update` request that does not set `themeId`.',
      }),
    ),
    createdTime: t.Optional(
      t.Date({
        description: 'The time at which the shared drive was created (RFC 3339 date-time).',
      }),
    ),
    hidden: t.Optional(
      t.Boolean({ description: 'Whether the shared drive is hidden from default view.' }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Output only. The ID of this shared drive which is also the ID of the top level folder of this shared drive.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#drive"`.',
        default: 'drive#drive',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of this shared drive.' })),
    orgUnitId: t.Optional(
      t.String({
        description:
          'Output only. The organizational unit of this shared drive. This field is only populated on `drives.list` responses when the `useDomainAdminAccess` parameter is set to `true`.',
      }),
    ),
    restrictions: t.Optional(
      t.Object(
        {
          adminManagedRestrictions: t.Optional(
            t.Boolean({
              description:
                'Whether administrative privileges on this shared drive are required to modify restrictions.',
            }),
          ),
          copyRequiresWriterPermission: t.Optional(
            t.Boolean({
              description:
                'Whether the options to copy, print, or download files inside this shared drive, should be disabled for readers and commenters. When this restriction is set to `true`, it will override the similarly named field to `true` for any file inside this shared drive.',
            }),
          ),
          domainUsersOnly: t.Optional(
            t.Boolean({
              description:
                'Whether access to this shared drive and items inside this shared drive is restricted to users of the domain to which this shared drive belongs. This restriction may be overridden by other sharing policies controlled outside of this shared drive.',
            }),
          ),
          driveMembersOnly: t.Optional(
            t.Boolean({
              description:
                'Whether access to items inside this shared drive is restricted to its members.',
            }),
          ),
          sharingFoldersRequiresOrganizerPermission: t.Optional(
            t.Boolean({
              description:
                'If true, only users with the organizer role can share folders. If false, users with either the organizer role or the file organizer role can share folders.',
            }),
          ),
        },
        {
          description:
            "A set of restrictions that apply to this shared drive or items inside this shared drive. Note that restrictions can't be set when creating a shared drive. To add a restriction, first create a shared drive and then use `drives.update` to add restrictions.",
        },
      ),
    ),
    themeId: t.Optional(
      t.String({
        description:
          "The ID of the theme from which the background image and color will be set. The set of possible `driveThemes` can be retrieved from a `drive.about.get` response. When not specified on a `drive.drives.create` request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set `colorRgb` or `backgroundImageFile`.",
      }),
    ),
  },
  {
    description:
      'Representation of a shared drive. Some resource methods (such as `drives.update`) require a `driveId`. Use the `drives.list` method to retrieve the ID for a shared drive.',
  },
)

export const ContentRestrictionSchema = t.Object(
  {
    ownerRestricted: t.Optional(
      t.Boolean({
        description:
          'Whether the content restriction can only be modified or removed by a user who owns the file. For files in shared drives, any user with `organizer` capabilities can modify or remove this content restriction.',
      }),
    ),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'Whether the content of the file is read-only. If a file is read-only, a new revision of the file may not be added, comments may not be added or modified, and the title of the file may not be modified.',
      }),
    ),
    reason: t.Optional(
      t.String({
        description:
          'Reason for why the content of the file is restricted. This is only mutable on requests that also set `readOnly=true`.',
      }),
    ),
    restrictingUser: t.Optional(UserSchema),
    restrictionTime: t.Optional(
      t.Date({
        description:
          'The time at which the content restriction was set (formatted RFC 3339 timestamp). Only populated if readOnly is true.',
      }),
    ),
    systemRestricted: t.Optional(
      t.Boolean({
        description:
          'Output only. Whether the content restriction was applied by the system, for example due to an esignature. Users cannot modify or remove system restricted content restrictions.',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'Output only. The type of the content restriction. Currently the only possible value is `globalContentRestriction`.',
      }),
    ),
  },
  { description: 'A restriction for accessing the content of the file.' },
)

export const LabelFieldSchema = t.Object(
  {
    dateString: t.Optional(
      t.Array(t.Date(), {
        description:
          'Only present if valueType is dateString. RFC 3339 formatted date: YYYY-MM-DD.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The identifier of this label field.' })),
    integer: t.Optional(
      t.Array(t.String(), { description: 'Only present if `valueType` is `integer`.' }),
    ),
    kind: t.Optional(t.String({ description: 'This is always drive#labelField.' })),
    selection: t.Optional(
      t.Array(t.String(), { description: 'Only present if `valueType` is `selection`' }),
    ),
    text: t.Optional(
      t.Array(t.String(), { description: 'Only present if `valueType` is `text`.' }),
    ),
    user: t.Optional(
      t.Array(UserSchema, { description: 'Only present if `valueType` is `user`.' }),
    ),
    valueType: t.Optional(
      t.String({
        description:
          'The field type. While new values may be supported in the future, the following are currently allowed: * `dateString` * `integer` * `selection` * `text` * `user`',
      }),
    ),
  },
  { description: 'Representation of field, which is a typed key-value pair.' },
)

export const LabelSchema = t.Object(
  {
    fields: t.Optional(
      t.Record(t.String(), LabelFieldSchema, {
        description: "A map of the fields on the label, keyed by the field's ID.",
      }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the label.' })),
    kind: t.Optional(t.String({ description: 'This is always drive#label' })),
    revisionId: t.Optional(t.String({ description: 'The revision ID of the label.' })),
  },
  { description: 'Representation of label and label fields.' },
)

export const PermissionSchema = t.Object(
  {
    allowFileDiscovery: t.Optional(
      t.Boolean({
        description:
          'Whether the permission allows the file to be discovered through search. This is only applicable for permissions of type `domain` or `anyone`.',
      }),
    ),
    deleted: t.Optional(
      t.Boolean({
        description:
          'Output only. Whether the account associated with this permission has been deleted. This field only pertains to user and group permissions.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Output only. The "pretty" name of the value of the permission. The following is a list of examples for each type of permission: * `user` - User\'s full name, as defined for their Google account, such as "Joe Smith." * `group` - Name of the Google Group, such as "The Company Administrators." * `domain` - String domain name, such as "thecompany.com." * `anyone` - No `displayName` is present.',
      }),
    ),
    domain: t.Optional(t.String({ description: 'The domain to which this permission refers.' })),
    emailAddress: t.Optional(
      t.String({
        description: 'The email address of the user or group to which this permission refers.',
      }),
    ),
    expirationTime: t.Optional(
      t.Date({
        description:
          'The time at which this permission will expire (RFC 3339 date-time). Expiration times have the following restrictions: - They can only be set on user and group permissions - The time must be in the future - The time cannot be more than a year in the future',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Output only. The ID of this permission. This is a unique identifier for the grantee, and is published in User resources as `permissionId`. IDs should be treated as opaque values.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#permission"`.',
        default: 'drive#permission',
      }),
    ),
    pendingOwner: t.Optional(
      t.Boolean({
        description:
          'Whether the account associated with this permission is a pending owner. Only populated for `user` type permissions for files that are not in a shared drive.',
      }),
    ),
    permissionDetails: t.ReadonlyOptional(
      t.Array(
        t.Object({
          inherited: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether this permission is inherited. This field is always populated. This is an output-only field.',
            }),
          ),
          inheritedFrom: t.Optional(
            t.String({
              description:
                'Output only. The ID of the item from which this permission is inherited. This is an output-only field.',
            }),
          ),
          permissionType: t.Optional(
            t.String({
              description:
                'Output only. The permission type for this user. While new values may be added in future, the following are currently possible: * `file` * `member`',
            }),
          ),
          role: t.Optional(
            t.String({
              description:
                'Output only. The primary role for this user. While new values may be added in the future, the following are currently possible: * `organizer` * `fileOrganizer` * `writer` * `commenter` * `reader`',
            }),
          ),
        }),
        {
          description:
            'Output only. Details of whether the permissions on this shared drive item are inherited or directly on this item. This is an output-only field which is present only for shared drive items.',
          readOnly: true,
        },
      ),
    ),
    photoLink: t.Optional(
      t.String({ description: "Output only. A link to the user's profile photo, if available." }),
    ),
    role: t.Optional(
      t.String({
        description:
          'The role granted by this permission. While new values may be supported in the future, the following are currently allowed: * `owner` * `organizer` * `fileOrganizer` * `writer` * `commenter` * `reader`',
      }),
    ),
    teamDrivePermissionDetails: t.ReadonlyOptional(
      t.Array(
        t.Object({
          inherited: t.Optional(
            t.Boolean({
              description: 'Deprecated: Output only. Use `permissionDetails/inherited` instead.',
              deprecated: true,
            }),
          ),
          inheritedFrom: t.Optional(
            t.String({
              description:
                'Deprecated: Output only. Use `permissionDetails/inheritedFrom` instead.',
              deprecated: true,
            }),
          ),
          role: t.Optional(
            t.String({
              description: 'Deprecated: Output only. Use `permissionDetails/role` instead.',
              deprecated: true,
            }),
          ),
          teamDrivePermissionType: t.Optional(
            t.String({
              description:
                'Deprecated: Output only. Use `permissionDetails/permissionType` instead.',
              deprecated: true,
            }),
          ),
        }),
        {
          description: 'Output only. Deprecated: Output only. Use `permissionDetails` instead.',
          readOnly: true,
          deprecated: true,
        },
      ),
    ),
    type: t.Optional(
      t.String({
        description:
          "The type of the grantee. Valid values are: * `user` * `group` * `domain` * `anyone` When creating a permission, if `type` is `user` or `group`, you must provide an `emailAddress` for the user or group. When `type` is `domain`, you must provide a `domain`. There isn't extra information required for an `anyone` type.",
      }),
    ),
    view: t.Optional(
      t.String({
        description:
          "Indicates the view for this permission. Only populated for permissions that belong to a view. 'published' is the only supported value.",
      }),
    ),
  },
  {
    description:
      'A permission for a file. A permission grants a user, group, domain, or the world access to a file or a folder hierarchy. Some resource methods (such as `permissions.update`) require a `permissionId`. Use the `permissions.list` method to retrieve the ID for a file, folder, or shared drive.',
  },
)

export const FileSchema = t.Object(
  {
    appProperties: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'A collection of arbitrary key-value pairs which are private to the requesting app.\nEntries with null values are cleared in update and copy requests. These properties can only be retrieved using an authenticated request. An authenticated request uses an access token obtained with a OAuth 2 client ID. You cannot use an API key to retrieve private properties.',
      }),
    ),
    capabilities: t.Optional(
      t.Object(
        {
          canAcceptOwnership: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user is the pending owner of the file. Not populated for shared drive files.',
            }),
          ),
          canAddChildren: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can add children to this folder. This is always false when the item is not a folder.',
            }),
          ),
          canAddFolderFromAnotherDrive: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can add a folder from another drive (different shared drive or My Drive) to this folder. This is false when the item is not a folder. Only populated for items in shared drives.',
            }),
          ),
          canAddMyDriveParent: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can add a parent for the item without removing an existing parent in the same request. Not populated for shared drive files.',
            }),
          ),
          canChangeCopyRequiresWriterPermission: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can change the `copyRequiresWriterPermission` restriction of this file.',
            }),
          ),
          canChangeSecurityUpdateEnabled: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can change the securityUpdateEnabled field on link share metadata.',
            }),
          ),
          canChangeViewersCanCopyContent: t.Optional(
            t.Boolean({ description: 'Deprecated: Output only.', deprecated: true }),
          ),
          canComment: t.Optional(
            t.Boolean({
              description: 'Output only. Whether the current user can comment on this file.',
            }),
          ),
          canCopy: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can copy this file. For an item in a shared drive, whether the current user can copy non-folder descendants of this item, or this item itself if it is not a folder.',
            }),
          ),
          canDelete: t.Optional(
            t.Boolean({
              description: 'Output only. Whether the current user can delete this file.',
            }),
          ),
          canDeleteChildren: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can delete children of this folder. This is false when the item is not a folder. Only populated for items in shared drives.',
            }),
          ),
          canDownload: t.Optional(
            t.Boolean({
              description: 'Output only. Whether the current user can download this file.',
            }),
          ),
          canEdit: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can edit this file. Other factors may limit the type of changes a user can make to a file. For example, see `canChangeCopyRequiresWriterPermission` or `canModifyContent`.',
            }),
          ),
          canListChildren: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can list the children of this folder. This is always false when the item is not a folder.',
            }),
          ),
          canModifyContent: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can modify the content of this file.',
            }),
          ),
          canModifyContentRestriction: t.Optional(
            t.Boolean({
              description:
                'Deprecated: Output only. Use one of `canModifyEditorContentRestriction`, `canModifyOwnerContentRestriction` or `canRemoveContentRestriction`.',
              deprecated: true,
            }),
          ),
          canModifyEditorContentRestriction: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can add or modify content restrictions on the file which are editor restricted.',
            }),
          ),
          canModifyLabels: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can modify the labels on the file.',
            }),
          ),
          canModifyOwnerContentRestriction: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can add or modify content restrictions which are owner restricted.',
            }),
          ),
          canMoveChildrenOutOfDrive: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can move children of this folder outside of the shared drive. This is false when the item is not a folder. Only populated for items in shared drives.',
            }),
          ),
          canMoveChildrenOutOfTeamDrive: t.Optional(
            t.Boolean({
              description: 'Deprecated: Output only. Use `canMoveChildrenOutOfDrive` instead.',
              deprecated: true,
            }),
          ),
          canMoveChildrenWithinDrive: t.Optional(
            t.Boolean({
              description:
                "Output only. Whether the current user can move children of this folder within this drive. This is false when the item is not a folder. Note that a request to move the child may still fail depending on the current user's access to the child and to the destination folder.",
            }),
          ),
          canMoveChildrenWithinTeamDrive: t.Optional(
            t.Boolean({
              description: 'Deprecated: Output only. Use `canMoveChildrenWithinDrive` instead.',
              deprecated: true,
            }),
          ),
          canMoveItemIntoTeamDrive: t.Optional(
            t.Boolean({
              description: 'Deprecated: Output only. Use `canMoveItemOutOfDrive` instead.',
              deprecated: true,
            }),
          ),
          canMoveItemOutOfDrive: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can move this item outside of this drive by changing its parent. Note that a request to change the parent of the item may still fail depending on the new parent that is being added.',
            }),
          ),
          canMoveItemOutOfTeamDrive: t.Optional(
            t.Boolean({
              description: 'Deprecated: Output only. Use `canMoveItemOutOfDrive` instead.',
              deprecated: true,
            }),
          ),
          canMoveItemWithinDrive: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can move this item within this drive. Note that a request to change the parent of the item may still fail depending on the new parent that is being added and the parent that is being removed.',
            }),
          ),
          canMoveItemWithinTeamDrive: t.Optional(
            t.Boolean({
              description: 'Deprecated: Output only. Use `canMoveItemWithinDrive` instead.',
              deprecated: true,
            }),
          ),
          canMoveTeamDriveItem: t.Optional(
            t.Boolean({
              description:
                'Deprecated: Output only. Use `canMoveItemWithinDrive` or `canMoveItemOutOfDrive` instead.',
              deprecated: true,
            }),
          ),
          canReadDrive: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can read the shared drive to which this file belongs. Only populated for items in shared drives.',
            }),
          ),
          canReadLabels: t.Optional(
            t.Boolean({
              description: 'Output only. Whether the current user can read the labels on the file.',
            }),
          ),
          canReadRevisions: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can read the revisions resource of this file. For a shared drive item, whether revisions of non-folder descendants of this item, or this item itself if it is not a folder, can be read.',
            }),
          ),
          canReadTeamDrive: t.Optional(
            t.Boolean({
              description: 'Deprecated: Output only. Use `canReadDrive` instead.',
              deprecated: true,
            }),
          ),
          canRemoveChildren: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can remove children from this folder. This is always false when the item is not a folder. For a folder in a shared drive, use `canDeleteChildren` or `canTrashChildren` instead.',
            }),
          ),
          canRemoveContentRestriction: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether there is a content restriction on the file that can be removed by the current user.',
            }),
          ),
          canRemoveMyDriveParent: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can remove a parent from the item without adding another parent in the same request. Not populated for shared drive files.',
            }),
          ),
          canRename: t.Optional(
            t.Boolean({
              description: 'Output only. Whether the current user can rename this file.',
            }),
          ),
          canShare: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can modify the sharing settings for this file.',
            }),
          ),
          canTrash: t.Optional(
            t.Boolean({
              description: 'Output only. Whether the current user can move this file to trash.',
            }),
          ),
          canTrashChildren: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can trash children of this folder. This is false when the item is not a folder. Only populated for items in shared drives.',
            }),
          ),
          canUntrash: t.Optional(
            t.Boolean({
              description:
                'Output only. Whether the current user can restore this file from trash.',
            }),
          ),
        },
        {
          description:
            'Output only. Capabilities the current user has on this file. Each capability corresponds to a fine-grained action that a user may take.',
        },
      ),
    ),
    contentHints: t.Optional(
      t.Object(
        {
          indexableText: t.Optional(
            t.String({
              description:
                'Text to be indexed for the file to improve fullText queries. This is limited to 128KB in length and may contain HTML elements.',
            }),
          ),
          thumbnail: t.Optional(
            t.Object(
              {
                image: t.Optional(
                  t.String({
                    format: 'byte',
                    description:
                      'The thumbnail data encoded with URL-safe Base64 (RFC 4648 section 5).',
                  }),
                ),
                mimeType: t.Optional(t.String({ description: 'The MIME type of the thumbnail.' })),
              },
              {
                description:
                  'A thumbnail for the file. This will only be used if Google Drive cannot generate a standard thumbnail.',
              },
            ),
          ),
        },
        {
          description:
            'Additional information about the content of the file. These fields are never populated in responses.',
        },
      ),
    ),
    contentRestrictions: t.Optional(
      t.Array(ContentRestrictionSchema, {
        description:
          'Restrictions for accessing the content of the file. Only populated if such a restriction exists.',
      }),
    ),
    copyRequiresWriterPermission: t.Optional(
      t.Boolean({
        description:
          'Whether the options to copy, print, or download this file, should be disabled for readers and commenters.',
      }),
    ),
    createdTime: t.Optional(
      t.Date({ description: 'The time at which the file was created (RFC 3339 date-time).' }),
    ),
    description: t.Optional(t.String({ description: 'A short description of the file.' })),
    driveId: t.Optional(
      t.String({
        description:
          'Output only. ID of the shared drive the file resides in. Only populated for items in shared drives.',
      }),
    ),
    explicitlyTrashed: t.Optional(
      t.Boolean({
        description:
          'Output only. Whether the file has been explicitly trashed, as opposed to recursively trashed from a parent folder.',
      }),
    ),
    exportLinks: t.ReadonlyOptional(
      t.Record(t.String(), t.String(), {
        description: 'Output only. Links for exporting Docs Editors files to specific formats.',
        readOnly: true,
      }),
    ),
    fileExtension: t.Optional(
      t.String({
        description:
          'Output only. The final component of `fullFileExtension`. This is only available for files with binary content in Google Drive.',
      }),
    ),
    folderColorRgb: t.Optional(
      t.String({
        description:
          'The color for a folder or a shortcut to a folder as an RGB hex string. The supported colors are published in the `folderColorPalette` field of the About resource. If an unsupported color is specified, the closest color in the palette is used instead.',
      }),
    ),
    fullFileExtension: t.Optional(
      t.String({
        description:
          'Output only. The full file extension extracted from the `name` field. May contain multiple concatenated extensions, such as "tar.gz". This is only available for files with binary content in Google Drive. This is automatically updated when the `name` field changes, however it is not cleared if the new name does not contain a valid extension.',
      }),
    ),
    hasAugmentedPermissions: t.Optional(
      t.Boolean({
        description:
          'Output only. Whether there are permissions directly on this file. This field is only populated for items in shared drives.',
      }),
    ),
    hasThumbnail: t.Optional(
      t.Boolean({
        description:
          'Output only. Whether this file has a thumbnail. This does not indicate whether the requesting app has access to the thumbnail. To check access, look for the presence of the thumbnailLink field.',
      }),
    ),
    headRevisionId: t.Optional(
      t.String({
        description:
          "Output only. The ID of the file's head revision. This is currently only available for files with binary content in Google Drive.",
      }),
    ),
    iconLink: t.Optional(
      t.String({ description: "Output only. A static, unauthenticated link to the file's icon." }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the file.' })),
    imageMediaMetadata: t.Optional(
      t.Object(
        {
          aperture: t.Optional(
            t.Number({
              format: 'float',
              description: 'Output only. The aperture used to create the photo (f-number).',
            }),
          ),
          cameraMake: t.Optional(
            t.String({
              description: 'Output only. The make of the camera used to create the photo.',
            }),
          ),
          cameraModel: t.Optional(
            t.String({
              description: 'Output only. The model of the camera used to create the photo.',
            }),
          ),
          colorSpace: t.Optional(
            t.String({ description: 'Output only. The color space of the photo.' }),
          ),
          exposureBias: t.Optional(
            t.Number({
              format: 'float',
              description: 'Output only. The exposure bias of the photo (APEX value).',
            }),
          ),
          exposureMode: t.Optional(
            t.String({ description: 'Output only. The exposure mode used to create the photo.' }),
          ),
          exposureTime: t.Optional(
            t.Number({
              format: 'float',
              description: 'Output only. The length of the exposure, in seconds.',
            }),
          ),
          flashUsed: t.Optional(
            t.Boolean({
              description: 'Output only. Whether a flash was used to create the photo.',
            }),
          ),
          focalLength: t.Optional(
            t.Number({
              format: 'float',
              description:
                'Output only. The focal length used to create the photo, in millimeters.',
            }),
          ),
          height: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Output only. The height of the image in pixels.',
            }),
          ),
          isoSpeed: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Output only. The ISO speed used to create the photo.',
            }),
          ),
          lens: t.Optional(
            t.String({ description: 'Output only. The lens used to create the photo.' }),
          ),
          location: t.Optional(
            t.Object(
              {
                altitude: t.Optional(
                  t.Number({
                    format: 'double',
                    description: 'Output only. The altitude stored in the image.',
                  }),
                ),
                latitude: t.Optional(
                  t.Number({
                    format: 'double',
                    description: 'Output only. The latitude stored in the image.',
                  }),
                ),
                longitude: t.Optional(
                  t.Number({
                    format: 'double',
                    description: 'Output only. The longitude stored in the image.',
                  }),
                ),
              },
              { description: 'Output only. Geographic location information stored in the image.' },
            ),
          ),
          maxApertureValue: t.Optional(
            t.Number({
              format: 'float',
              description:
                'Output only. The smallest f-number of the lens at the focal length used to create the photo (APEX value).',
            }),
          ),
          meteringMode: t.Optional(
            t.String({ description: 'Output only. The metering mode used to create the photo.' }),
          ),
          rotation: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description:
                "Output only. The number of clockwise 90 degree rotations applied from the image's original orientation.",
            }),
          ),
          sensor: t.Optional(
            t.String({ description: 'Output only. The type of sensor used to create the photo.' }),
          ),
          subjectDistance: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Output only. The distance to the subject of the photo, in meters.',
            }),
          ),
          time: t.Optional(
            t.String({
              description: 'Output only. The date and time the photo was taken (EXIF DateTime).',
            }),
          ),
          whiteBalance: t.Optional(
            t.String({
              description: 'Output only. The white balance mode used to create the photo.',
            }),
          ),
          width: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Output only. The width of the image in pixels.',
            }),
          ),
        },
        { description: 'Output only. Additional metadata about image media, if available.' },
      ),
    ),
    isAppAuthorized: t.Optional(
      t.Boolean({
        description: 'Output only. Whether the file was created or opened by the requesting app.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#file"`.',
        default: 'drive#file',
      }),
    ),
    labelInfo: t.Optional(
      t.Object(
        {
          labels: t.Optional(
            t.Array(LabelSchema, {
              description:
                'Output only. The set of labels on the file as requested by the label IDs in the `includeLabels` parameter. By default, no labels are returned.',
            }),
          ),
        },
        { description: 'Output only. An overview of the labels on the file.' },
      ),
    ),
    lastModifyingUser: t.Optional(UserSchema),
    linkShareMetadata: t.Optional(
      t.Object(
        {
          securityUpdateEligible: t.Optional(
            t.Boolean({
              description: 'Output only. Whether the file is eligible for security update.',
            }),
          ),
          securityUpdateEnabled: t.Optional(
            t.Boolean({
              description: 'Output only. Whether the security update is enabled for this file.',
            }),
          ),
        },
        {
          description:
            'Contains details about the link URLs that clients are using to refer to this item.',
        },
      ),
    ),
    md5Checksum: t.Optional(
      t.String({
        description:
          'Output only. The MD5 checksum for the content of the file. This is only applicable to files with binary content in Google Drive.',
      }),
    ),
    mimeType: t.Optional(
      t.String({
        description:
          'The MIME type of the file. Google Drive attempts to automatically detect an appropriate value from uploaded content, if no value is provided. The value cannot be changed unless a new revision is uploaded. If a file is created with a Google Doc MIME type, the uploaded content is imported, if possible. The supported import formats are published in the About resource.',
      }),
    ),
    modifiedByMe: t.Optional(
      t.Boolean({ description: 'Output only. Whether the file has been modified by this user.' }),
    ),
    modifiedByMeTime: t.Optional(
      t.Date({
        description: 'The last time the file was modified by the user (RFC 3339 date-time).',
      }),
    ),
    modifiedTime: t.Optional(
      t.Date({
        description:
          'he last time the file was modified by anyone (RFC 3339 date-time). Note that setting modifiedTime will also update modifiedByMeTime for the user.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the file. This is not necessarily unique within a folder. Note that for immutable items such as the top level folders of shared drives, My Drive root folder, and Application Data folder the name is constant.',
      }),
    ),
    originalFilename: t.Optional(
      t.String({
        description:
          'The original filename of the uploaded content if available, or else the original value of the `name` field. This is only available for files with binary content in Google Drive.',
      }),
    ),
    ownedByMe: t.Optional(
      t.Boolean({
        description:
          'Output only. Whether the user owns the file. Not populated for items in shared drives.',
      }),
    ),
    owners: t.Optional(
      t.Array(UserSchema, {
        description:
          "Output only. The owner of this file. Only certain legacy files may have more than one owner. This field isn't populated for items in shared drives.",
      }),
    ),
    parents: t.Optional(
      t.Array(t.String(), {
        description:
          "The IDs of the parent folders which contain the file. If not specified as part of a create request, the file is placed directly in the user's My Drive folder. If not specified as part of a copy request, the file inherits any discoverable parents of the source file. Update requests must use the `addParents` and `removeParents` parameters to modify the parents list.",
      }),
    ),
    permissionIds: t.Optional(
      t.Array(t.String(), {
        description: 'Output only. List of permission IDs for users with access to this file.',
      }),
    ),
    permissions: t.Optional(
      t.Array(PermissionSchema, {
        description:
          'Output only. The full list of permissions for the file. This is only available if the requesting user can share the file. Not populated for items in shared drives.',
      }),
    ),
    properties: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'A collection of arbitrary key-value pairs which are visible to all apps.\nEntries with null values are cleared in update and copy requests.',
      }),
    ),
    quotaBytesUsed: t.Optional(
      t.String({
        description:
          'Output only. The number of storage quota bytes used by the file. This includes the head revision as well as previous revisions with `keepForever` enabled.',
      }),
    ),
    resourceKey: t.Optional(
      t.String({ description: 'Output only. A key needed to access the item via a shared link.' }),
    ),
    sha1Checksum: t.Optional(
      t.String({
        description:
          'Output only. The SHA1 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.',
      }),
    ),
    sha256Checksum: t.Optional(
      t.String({
        description:
          'Output only. The SHA256 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.',
      }),
    ),
    shared: t.Optional(
      t.Boolean({
        description:
          'Output only. Whether the file has been shared. Not populated for items in shared drives.',
      }),
    ),
    sharedWithMeTime: t.Optional(
      t.Date({
        description:
          'The time at which the file was shared with the user, if applicable (RFC 3339 date-time).',
      }),
    ),
    sharingUser: t.Optional(UserSchema),
    shortcutDetails: t.Optional(
      t.Object(
        {
          targetId: t.Optional(
            t.String({ description: 'The ID of the file that this shortcut points to.' }),
          ),
          targetMimeType: t.Optional(
            t.String({
              description:
                "Output only. The MIME type of the file that this shortcut points to. The value of this field is a snapshot of the target's MIME type, captured when the shortcut is created.",
            }),
          ),
          targetResourceKey: t.Optional(
            t.String({ description: 'Output only. The ResourceKey for the target file.' }),
          ),
        },
        {
          description:
            'Shortcut file details. Only populated for shortcut files, which have the mimeType field set to `application/vnd.google-apps.shortcut`.',
        },
      ),
    ),
    size: t.Optional(
      t.String({
        description:
          "Output only. Size in bytes of blobs and first party editor files. Won't be populated for files that have no size, like shortcuts and folders.",
      }),
    ),
    spaces: t.Optional(
      t.Array(t.String(), {
        description:
          "Output only. The list of spaces which contain the file. The currently supported values are 'drive', 'appDataFolder' and 'photos'.",
      }),
    ),
    starred: t.Optional(t.Boolean({ description: 'Whether the user has starred the file.' })),
    teamDriveId: t.Optional(
      t.String({
        description: 'Deprecated: Output only. Use `driveId` instead.',
        deprecated: true,
      }),
    ),
    thumbnailLink: t.Optional(
      t.String({
        description:
          "Output only. A short-lived link to the file's thumbnail, if available. Typically lasts on the order of hours. Only populated when the requesting app can access the file's content. If the file isn't shared publicly, the URL returned in `Files.thumbnailLink` must be fetched using a credentialed request.",
      }),
    ),
    thumbnailVersion: t.Optional(
      t.String({
        description: 'Output only. The thumbnail version for use in thumbnail cache invalidation.',
      }),
    ),
    trashed: t.Optional(
      t.Boolean({
        description:
          "Whether the file has been trashed, either explicitly or from a trashed parent folder. Only the owner may trash a file, and other users cannot see files in the owner's trash.",
      }),
    ),
    trashedTime: t.Optional(
      t.Date({
        description:
          'The time that the item was trashed (RFC 3339 date-time). Only populated for items in shared drives.',
      }),
    ),
    trashingUser: t.Optional(UserSchema),
    version: t.Optional(
      t.String({
        description:
          'Output only. A monotonically increasing version number for the file. This reflects every change made to the file on the server, even those not visible to the user.',
      }),
    ),
    videoMediaMetadata: t.Optional(
      t.Object(
        {
          durationMillis: t.Optional(
            t.String({ description: 'Output only. The duration of the video in milliseconds.' }),
          ),
          height: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Output only. The height of the video in pixels.',
            }),
          ),
          width: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Output only. The width of the video in pixels.',
            }),
          ),
        },
        {
          description:
            'Output only. Additional metadata about video media. This may not be available immediately upon upload.',
        },
      ),
    ),
    viewedByMe: t.Optional(
      t.Boolean({ description: 'Output only. Whether the file has been viewed by this user.' }),
    ),
    viewedByMeTime: t.Optional(
      t.Date({
        description: 'The last time the file was viewed by the user (RFC 3339 date-time).',
      }),
    ),
    viewersCanCopyContent: t.Optional(
      t.Boolean({
        description: 'Deprecated: Use `copyRequiresWriterPermission` instead.',
        deprecated: true,
      }),
    ),
    webContentLink: t.Optional(
      t.String({
        description:
          'Output only. A link for downloading the content of the file in a browser. This is only available for files with binary content in Google Drive.',
      }),
    ),
    webViewLink: t.Optional(
      t.String({
        description:
          'Output only. A link for opening the file in a relevant Google editor or viewer in a browser.',
      }),
    ),
    writersCanShare: t.Optional(
      t.Boolean({
        description:
          "Whether users with only `writer` permission can modify the file's permissions. Not populated for items in shared drives.",
      }),
    ),
  },
  {
    description:
      'The metadata for a file. Some resource methods (such as `files.update`) require a `fileId`. Use the `files.list` method to retrieve the ID for a file.',
  },
)

export const TeamDriveSchema = t.Object(
  {
    backgroundImageFile: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              description: 'The ID of an image file in Drive to use for the background image.',
            }),
          ),
          width: t.Optional(
            t.Number({
              format: 'float',
              description:
                'The width of the cropped image in the closed range of 0 to 1. This value represents the width of the cropped image divided by the width of the entire image. The height is computed by applying a width to height aspect ratio of 80 to 9. The resulting image must be at least 1280 pixels wide and 144 pixels high.',
            }),
          ),
          xCoordinate: t.Optional(
            t.Number({
              format: 'float',
              description:
                'The X coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the horizontal distance from the left side of the entire image to the left side of the cropping area divided by the width of the entire image.',
            }),
          ),
          yCoordinate: t.Optional(
            t.Number({
              format: 'float',
              description:
                'The Y coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the vertical distance from the top side of the entire image to the top side of the cropping area divided by the height of the entire image.',
            }),
          ),
        },
        {
          description:
            "An image file and cropping parameters from which a background image for this Team Drive is set. This is a write only field; it can only be set on `drive.teamdrives.update` requests that don't set `themeId`. When specified, all fields of the `backgroundImageFile` must be set.",
        },
      ),
    ),
    backgroundImageLink: t.Optional(
      t.String({ description: "A short-lived link to this Team Drive's background image." }),
    ),
    capabilities: t.Optional(
      t.Object(
        {
          canAddChildren: t.Optional(
            t.Boolean({
              description:
                'Whether the current user can add children to folders in this Team Drive.',
            }),
          ),
          canChangeCopyRequiresWriterPermissionRestriction: t.Optional(
            t.Boolean({
              description:
                'Whether the current user can change the `copyRequiresWriterPermission` restriction of this Team Drive.',
            }),
          ),
          canChangeDomainUsersOnlyRestriction: t.Optional(
            t.Boolean({
              description:
                'Whether the current user can change the `domainUsersOnly` restriction of this Team Drive.',
            }),
          ),
          canChangeSharingFoldersRequiresOrganizerPermissionRestriction: t.Optional(
            t.Boolean({
              description:
                'Whether the current user can change the `sharingFoldersRequiresOrganizerPermission` restriction of this Team Drive.',
            }),
          ),
          canChangeTeamDriveBackground: t.Optional(
            t.Boolean({
              description: 'Whether the current user can change the background of this Team Drive.',
            }),
          ),
          canChangeTeamMembersOnlyRestriction: t.Optional(
            t.Boolean({
              description:
                'Whether the current user can change the `teamMembersOnly` restriction of this Team Drive.',
            }),
          ),
          canComment: t.Optional(
            t.Boolean({
              description: 'Whether the current user can comment on files in this Team Drive.',
            }),
          ),
          canCopy: t.Optional(
            t.Boolean({
              description: 'Whether the current user can copy files in this Team Drive.',
            }),
          ),
          canDeleteChildren: t.Optional(
            t.Boolean({
              description:
                'Whether the current user can delete children from folders in this Team Drive.',
            }),
          ),
          canDeleteTeamDrive: t.Optional(
            t.Boolean({
              description:
                'Whether the current user can delete this Team Drive. Attempting to delete the Team Drive may still fail if there are untrashed items inside the Team Drive.',
            }),
          ),
          canDownload: t.Optional(
            t.Boolean({
              description: 'Whether the current user can download files in this Team Drive.',
            }),
          ),
          canEdit: t.Optional(
            t.Boolean({
              description: 'Whether the current user can edit files in this Team Drive',
            }),
          ),
          canListChildren: t.Optional(
            t.Boolean({
              description:
                'Whether the current user can list the children of folders in this Team Drive.',
            }),
          ),
          canManageMembers: t.Optional(
            t.Boolean({
              description:
                'Whether the current user can add members to this Team Drive or remove them or change their role.',
            }),
          ),
          canReadRevisions: t.Optional(
            t.Boolean({
              description:
                'Whether the current user can read the revisions resource of files in this Team Drive.',
            }),
          ),
          canRemoveChildren: t.Optional(
            t.Boolean({
              description: 'Deprecated: Use `canDeleteChildren` or `canTrashChildren` instead.',
              deprecated: true,
            }),
          ),
          canRename: t.Optional(
            t.Boolean({
              description:
                'Whether the current user can rename files or folders in this Team Drive.',
            }),
          ),
          canRenameTeamDrive: t.Optional(
            t.Boolean({ description: 'Whether the current user can rename this Team Drive.' }),
          ),
          canResetTeamDriveRestrictions: t.Optional(
            t.Boolean({
              description:
                'Whether the current user can reset the Team Drive restrictions to defaults.',
            }),
          ),
          canShare: t.Optional(
            t.Boolean({
              description:
                'Whether the current user can share files or folders in this Team Drive.',
            }),
          ),
          canTrashChildren: t.Optional(
            t.Boolean({
              description:
                'Whether the current user can trash children from folders in this Team Drive.',
            }),
          ),
        },
        { description: 'Capabilities the current user has on this Team Drive.' },
      ),
    ),
    colorRgb: t.Optional(
      t.String({
        description:
          'The color of this Team Drive as an RGB hex string. It can only be set on a `drive.teamdrives.update` request that does not set `themeId`.',
      }),
    ),
    createdTime: t.Optional(
      t.Date({ description: 'The time at which the Team Drive was created (RFC 3339 date-time).' }),
    ),
    id: t.Optional(
      t.String({
        description:
          'The ID of this Team Drive which is also the ID of the top level folder of this Team Drive.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"drive#teamDrive"`.',
        default: 'drive#teamDrive',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of this Team Drive.' })),
    orgUnitId: t.Optional(
      t.String({
        description:
          'The organizational unit of this shared drive. This field is only populated on `drives.list` responses when the `useDomainAdminAccess` parameter is set to `true`.',
      }),
    ),
    restrictions: t.Optional(
      t.Object(
        {
          adminManagedRestrictions: t.Optional(
            t.Boolean({
              description:
                'Whether administrative privileges on this Team Drive are required to modify restrictions.',
            }),
          ),
          copyRequiresWriterPermission: t.Optional(
            t.Boolean({
              description:
                'Whether the options to copy, print, or download files inside this Team Drive, should be disabled for readers and commenters. When this restriction is set to `true`, it will override the similarly named field to `true` for any file inside this Team Drive.',
            }),
          ),
          domainUsersOnly: t.Optional(
            t.Boolean({
              description:
                'Whether access to this Team Drive and items inside this Team Drive is restricted to users of the domain to which this Team Drive belongs. This restriction may be overridden by other sharing policies controlled outside of this Team Drive.',
            }),
          ),
          sharingFoldersRequiresOrganizerPermission: t.Optional(
            t.Boolean({
              description:
                'If true, only users with the organizer role can share folders. If false, users with either the organizer role or the file organizer role can share folders.',
            }),
          ),
          teamMembersOnly: t.Optional(
            t.Boolean({
              description:
                'Whether access to items inside this Team Drive is restricted to members of this Team Drive.',
            }),
          ),
        },
        {
          description:
            'A set of restrictions that apply to this Team Drive or items inside this Team Drive.',
        },
      ),
    ),
    themeId: t.Optional(
      t.String({
        description:
          "The ID of the theme from which the background image and color will be set. The set of possible `teamDriveThemes` can be retrieved from a `drive.about.get` response. When not specified on a `drive.teamdrives.create` request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set `colorRgb` or `backgroundImageFile`.",
      }),
    ),
  },
  { description: 'Deprecated: use the drive collection instead.' },
)

export const ChangeSchema = t.Object(
  {
    changeType: t.Optional(
      t.String({ description: 'The type of the change. Possible values are `file` and `drive`.' }),
    ),
    drive: t.Optional(DriveSchema),
    driveId: t.Optional(
      t.String({ description: 'The ID of the shared drive associated with this change.' }),
    ),
    file: t.Optional(FileSchema),
    fileId: t.Optional(t.String({ description: 'The ID of the file which has changed.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"drive#change"`.',
        default: 'drive#change',
      }),
    ),
    removed: t.Optional(
      t.Boolean({
        description:
          'Whether the file or shared drive has been removed from this list of changes, for example by deletion or loss of access.',
      }),
    ),
    teamDrive: t.Optional(TeamDriveSchema),
    teamDriveId: t.Optional(
      t.String({ description: 'Deprecated: Use `driveId` instead.', deprecated: true }),
    ),
    time: t.Optional(t.Date({ description: 'The time of this change (RFC 3339 date-time).' })),
    type: t.Optional(
      t.String({ description: 'Deprecated: Use `changeType` instead.', deprecated: true }),
    ),
  },
  { description: 'A change to a file or shared drive.' },
)

export const ChangeListSchema = t.Object(
  {
    changes: t.Optional(
      t.Array(ChangeSchema, {
        description:
          'The list of changes. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"drive#changeList"`.',
        default: 'drive#changeList',
      }),
    ),
    newStartPageToken: t.Optional(
      t.String({
        description:
          "The starting page token for future changes. This will be present only if the end of the current changes list has been reached. The page token doesn't expire.",
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          "The page token for the next page of changes. This will be absent if the end of the changes list has been reached. The page token doesn't expire.",
      }),
    ),
  },
  { description: 'A list of changes for a user.' },
)

export const ChannelSchema = t.Object(
  {
    address: t.Optional(
      t.String({ description: 'The address where notifications are delivered for this channel.' }),
    ),
    expiration: t.Optional(
      t.String({
        description:
          'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
      }),
    ),
    id: t.Optional(
      t.String({ description: 'A UUID or similar unique string that identifies this channel.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
        default: 'api#channel',
      }),
    ),
    params: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Additional parameters controlling delivery channel behavior. Optional.',
      }),
    ),
    payload: t.Optional(
      t.Boolean({
        description: 'A Boolean value to indicate whether payload is wanted. Optional.',
      }),
    ),
    resourceId: t.Optional(
      t.String({
        description:
          'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
      }),
    ),
    resourceUri: t.Optional(
      t.String({ description: 'A version-specific identifier for the watched resource.' }),
    ),
    token: t.Optional(
      t.String({
        description:
          'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'The type of delivery mechanism used for this channel. Valid values are "web_hook" or "webhook".',
      }),
    ),
  },
  { description: 'A notification channel used to watch for resource changes.' },
)

export const ReplySchema = t.Object(
  {
    action: t.Optional(
      t.String({
        description:
          'The action the reply performed to the parent comment. Valid values are: * `resolve` * `reopen`',
      }),
    ),
    author: t.Optional(UserSchema),
    content: t.Optional(
      t.String({
        description:
          'The plain text content of the reply. This field is used for setting the content, while `htmlContent` should be displayed. This is required on creates if no `action` is specified.',
      }),
    ),
    createdTime: t.Optional(
      t.Date({ description: 'The time at which the reply was created (RFC 3339 date-time).' }),
    ),
    deleted: t.Optional(
      t.Boolean({
        description:
          'Output only. Whether the reply has been deleted. A deleted reply has no content.',
      }),
    ),
    htmlContent: t.Optional(
      t.String({ description: 'Output only. The content of the reply with HTML formatting.' }),
    ),
    id: t.Optional(t.String({ description: 'Output only. The ID of the reply.' })),
    kind: t.Optional(
      t.String({
        description:
          'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#reply"`.',
        default: 'drive#reply',
      }),
    ),
    modifiedTime: t.Optional(
      t.Date({ description: 'The last time the reply was modified (RFC 3339 date-time).' }),
    ),
  },
  {
    description:
      'A reply to a comment on a file. Some resource methods (such as `replies.update`) require a `replyId`. Use the `replies.list` method to retrieve the ID for a reply.',
  },
)

export const CommentSchema = t.Object(
  {
    anchor: t.Optional(
      t.String({
        description:
          'A region of the document represented as a JSON string. For details on defining anchor properties, refer to [Manage comments and replies](https://developers.google.com/drive/api/v3/manage-comments).',
      }),
    ),
    author: t.Optional(UserSchema),
    content: t.Optional(
      t.String({
        description:
          'The plain text content of the comment. This field is used for setting the content, while `htmlContent` should be displayed.',
      }),
    ),
    createdTime: t.Optional(
      t.Date({ description: 'The time at which the comment was created (RFC 3339 date-time).' }),
    ),
    deleted: t.Optional(
      t.Boolean({
        description:
          'Output only. Whether the comment has been deleted. A deleted comment has no content.',
      }),
    ),
    htmlContent: t.Optional(
      t.String({ description: 'Output only. The content of the comment with HTML formatting.' }),
    ),
    id: t.Optional(t.String({ description: 'Output only. The ID of the comment.' })),
    kind: t.Optional(
      t.String({
        description:
          'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#comment"`.',
        default: 'drive#comment',
      }),
    ),
    modifiedTime: t.Optional(
      t.Date({
        description:
          'The last time the comment or any of its replies was modified (RFC 3339 date-time).',
      }),
    ),
    quotedFileContent: t.Optional(
      t.Object(
        {
          mimeType: t.Optional(t.String({ description: 'The MIME type of the quoted content.' })),
          value: t.Optional(
            t.String({
              description:
                'The quoted content itself. This is interpreted as plain text if set through the API.',
            }),
          ),
        },
        {
          description:
            'The file content to which the comment refers, typically within the anchor region. For a text file, for example, this would be the text at the location of the comment.',
        },
      ),
    ),
    replies: t.Optional(
      t.Array(ReplySchema, {
        description: 'Output only. The full list of replies to the comment in chronological order.',
      }),
    ),
    resolved: t.Optional(
      t.Boolean({
        description: 'Output only. Whether the comment has been resolved by one of its replies.',
      }),
    ),
  },
  {
    description:
      'A comment on a file. Some resource methods (such as `comments.update`) require a `commentId`. Use the `comments.list` method to retrieve the ID for a comment in a file.',
  },
)

export const CommentListSchema = t.Object(
  {
    comments: t.Optional(
      t.Array(CommentSchema, {
        description:
          'The list of comments. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"drive#commentList"`.',
        default: 'drive#commentList',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'The page token for the next page of comments. This will be absent if the end of the comments list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results. The page token is typically valid for several hours. However, if new items are added or removed, your expected results might differ.',
      }),
    ),
  },
  { description: 'A list of comments on a file.' },
)

export const DriveListSchema = t.Object(
  {
    drives: t.Optional(
      t.Array(DriveSchema, {
        description:
          'The list of shared drives. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"drive#driveList"`.',
        default: 'drive#driveList',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'The page token for the next page of shared drives. This will be absent if the end of the list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results. The page token is typically valid for several hours. However, if new items are added or removed, your expected results might differ.',
      }),
    ),
  },
  { description: 'A list of shared drives.' },
)

export const FileListSchema = t.Object(
  {
    files: t.Optional(
      t.Array(FileSchema, {
        description:
          'The list of files. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
      }),
    ),
    incompleteSearch: t.Optional(
      t.Boolean({
        description:
          "Whether the search process was incomplete. If true, then some search results might be missing, since all documents were not searched. This can occur when searching multiple drives with the 'allDrives' corpora, but all corpora couldn't be searched. When this happens, it's suggested that clients narrow their query by choosing a different corpus such as 'user' or 'drive'.",
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"drive#fileList"`.',
        default: 'drive#fileList',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'The page token for the next page of files. This will be absent if the end of the files list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results. The page token is typically valid for several hours. However, if new items are added or removed, your expected results might differ.',
      }),
    ),
  },
  { description: 'A list of files.' },
)

export const GeneratedIdsSchema = t.Object(
  {
    ids: t.Optional(
      t.Array(t.String(), {
        description: 'The IDs generated for the requesting user in the specified space.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"drive#generatedIds"`.',
        default: 'drive#generatedIds',
      }),
    ),
    space: t.Optional(
      t.String({ description: 'The type of file that can be created with these IDs.' }),
    ),
  },
  { description: 'A list of generated file IDs which can be provided in create requests.' },
)

export const LabelFieldModificationSchema = t.Object(
  {
    fieldId: t.Optional(t.String({ description: 'The ID of the field to be modified.' })),
    kind: t.Optional(t.String({ description: 'This is always drive#labelFieldModification.' })),
    setDateValues: t.Optional(
      t.Array(t.Date(), {
        description:
          'Replaces the value of a dateString Field with these new values. The string must be in the RFC 3339 full-date format: YYYY-MM-DD.',
      }),
    ),
    setIntegerValues: t.Optional(
      t.Array(t.String(), {
        description: 'Replaces the value of an `integer` field with these new values.',
      }),
    ),
    setSelectionValues: t.Optional(
      t.Array(t.String(), { description: 'Replaces a `selection` field with these new values.' }),
    ),
    setTextValues: t.Optional(
      t.Array(t.String(), { description: 'Sets the value of a `text` field.' }),
    ),
    setUserValues: t.Optional(
      t.Array(t.String(), {
        description:
          'Replaces a `user` field with these new values. The values must be valid email addresses.',
      }),
    ),
    unsetValues: t.Optional(t.Boolean({ description: 'Unsets the values for this field.' })),
  },
  { description: "A modification to a label's field." },
)

export const LabelListSchema = t.Object(
  {
    kind: t.Optional(t.String({ description: 'This is always drive#labelList' })),
    labels: t.Optional(t.Array(LabelSchema, { description: 'The list of labels.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'The page token for the next page of labels. This field will be absent if the end of the list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results. The page token is typically valid for several hours. However, if new items are added or removed, your expected results might differ.',
      }),
    ),
  },
  { description: 'A list of labels applied to a file.' },
)

export const LabelModificationSchema = t.Object(
  {
    fieldModifications: t.Optional(
      t.Array(LabelFieldModificationSchema, {
        description: "The list of modifications to this label's fields.",
      }),
    ),
    kind: t.Optional(t.String({ description: 'This is always drive#labelModification.' })),
    labelId: t.Optional(t.String({ description: 'The ID of the label to modify.' })),
    removeLabel: t.Optional(
      t.Boolean({ description: 'If true, the label will be removed from the file.' }),
    ),
  },
  {
    description:
      'A modification to a label on a file. A LabelModification can be used to apply a label to a file, update an existing label on a file, or remove a label from a file.',
  },
)

export const ModifyLabelsRequestSchema = t.Object(
  {
    kind: t.Optional(t.String({ description: 'This is always drive#modifyLabelsRequest.' })),
    labelModifications: t.Optional(
      t.Array(LabelModificationSchema, {
        description: 'The list of modifications to apply to the labels on the file.',
      }),
    ),
  },
  {
    description:
      'A request to modify the set of labels on a file. This request may contain many modifications that will either all succeed or all fail atomically.',
  },
)

export const ModifyLabelsResponseSchema = t.Object(
  {
    kind: t.Optional(t.String({ description: 'This is always drive#modifyLabelsResponse' })),
    modifiedLabels: t.Optional(
      t.Array(LabelSchema, {
        description: 'The list of labels which were added or updated by the request.',
      }),
    ),
  },
  {
    description:
      'Response to a ModifyLabels request. This contains only those labels which were added or updated by the request.',
  },
)

export const PermissionListSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"drive#permissionList"`.',
        default: 'drive#permissionList',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'The page token for the next page of permissions. This field will be absent if the end of the permissions list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results. The page token is typically valid for several hours. However, if new items are added or removed, your expected results might differ.',
      }),
    ),
    permissions: t.Optional(
      t.Array(PermissionSchema, {
        description:
          'The list of permissions. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
      }),
    ),
  },
  { description: 'A list of permissions for a file.' },
)

export const ReplyListSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"drive#replyList"`.',
        default: 'drive#replyList',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'The page token for the next page of replies. This will be absent if the end of the replies list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results. The page token is typically valid for several hours. However, if new items are added or removed, your expected results might differ.',
      }),
    ),
    replies: t.Optional(
      t.Array(ReplySchema, {
        description:
          'The list of replies. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
      }),
    ),
  },
  { description: 'A list of replies to a comment on a file.' },
)

export const RevisionSchema = t.Object(
  {
    exportLinks: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Output only. Links for exporting Docs Editors files to specific formats.',
      }),
    ),
    id: t.Optional(t.String({ description: 'Output only. The ID of the revision.' })),
    keepForever: t.Optional(
      t.Boolean({
        description:
          'Whether to keep this revision forever, even if it is no longer the head revision. If not set, the revision will be automatically purged 30 days after newer content is uploaded. This can be set on a maximum of 200 revisions for a file. This field is only applicable to files with binary content in Drive.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#revision"`.',
        default: 'drive#revision',
      }),
    ),
    lastModifyingUser: t.Optional(UserSchema),
    md5Checksum: t.Optional(
      t.String({
        description:
          "Output only. The MD5 checksum of the revision's content. This is only applicable to files with binary content in Drive.",
      }),
    ),
    mimeType: t.Optional(t.String({ description: 'Output only. The MIME type of the revision.' })),
    modifiedTime: t.Optional(
      t.Date({ description: 'The last time the revision was modified (RFC 3339 date-time).' }),
    ),
    originalFilename: t.Optional(
      t.String({
        description:
          'Output only. The original filename used to create this revision. This is only applicable to files with binary content in Drive.',
      }),
    ),
    publishAuto: t.Optional(
      t.Boolean({
        description:
          'Whether subsequent revisions will be automatically republished. This is only applicable to Docs Editors files.',
      }),
    ),
    published: t.Optional(
      t.Boolean({
        description:
          'Whether this revision is published. This is only applicable to Docs Editors files.',
      }),
    ),
    publishedLink: t.Optional(
      t.String({
        description:
          'Output only. A link to the published revision. This is only populated for Google Sites files.',
      }),
    ),
    publishedOutsideDomain: t.Optional(
      t.Boolean({
        description:
          'Whether this revision is published outside the domain. This is only applicable to Docs Editors files.',
      }),
    ),
    size: t.Optional(
      t.String({
        description:
          "Output only. The size of the revision's content in bytes. This is only applicable to files with binary content in Drive.",
      }),
    ),
  },
  {
    description:
      'The metadata for a revision to a file. Some resource methods (such as `revisions.update`) require a `revisionId`. Use the `revisions.list` method to retrieve the ID for a revision.',
  },
)

export const RevisionListSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"drive#revisionList"`.',
        default: 'drive#revisionList',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'The page token for the next page of revisions. This will be absent if the end of the revisions list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results. The page token is typically valid for several hours. However, if new items are added or removed, your expected results might differ.',
      }),
    ),
    revisions: t.Optional(
      t.Array(RevisionSchema, {
        description:
          'The list of revisions. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
      }),
    ),
  },
  { description: 'A list of revisions of a file.' },
)

export const StartPageTokenSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"drive#startPageToken"`.',
      default: 'drive#startPageToken',
    }),
  ),
  startPageToken: t.Optional(
    t.String({
      description:
        "The starting page token for listing future changes. The page token doesn't expire.",
    }),
  ),
})

export const TeamDriveListSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"drive#teamDriveList"`.',
        default: 'drive#teamDriveList',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'The page token for the next page of Team Drives. This will be absent if the end of the Team Drives list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results. The page token is typically valid for several hours. However, if new items are added or removed, your expected results might differ.',
      }),
    ),
    teamDrives: t.Optional(
      t.Array(TeamDriveSchema, {
        description:
          'The list of Team Drives. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
      }),
    ),
  },
  { description: 'A list of Team Drives.' },
)
