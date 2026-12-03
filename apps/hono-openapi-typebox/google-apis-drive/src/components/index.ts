import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const UserSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'A plain text displayable name for this user.' }),
    ),
    emailAddress: Type.Optional(
      Type.String({
        description:
          'The email address of the user. This may not be present in certain contexts if the user has not made their email address visible to the requester.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "drive#user".',
        default: 'drive#user',
      }),
    ),
    me: Type.Optional(Type.Boolean({ description: 'Whether this user is the requesting user.' })),
    permissionId: Type.Optional(
      Type.String({ description: "The user's ID as visible in Permission resources." }),
    ),
    photoLink: Type.Optional(
      Type.String({ description: "A link to the user's profile photo, if available." }),
    ),
  },
  { ref: 'User', description: 'Information about a Drive user.' },
)

export type User = Static<typeof UserSchema>

export const AboutSchema = Type.Object(
  {
    appInstalled: Type.Optional(
      Type.Boolean({ description: 'Whether the user has installed the requesting app.' }),
    ),
    canCreateDrives: Type.Optional(
      Type.Boolean({ description: 'Whether the user can create shared drives.' }),
    ),
    canCreateTeamDrives: Type.Optional(
      Type.Boolean({ description: 'Deprecated - use canCreateDrives instead.' }),
    ),
    driveThemes: Type.Optional(
      Type.Array(
        Type.Object({
          backgroundImageLink: Type.Optional(
            Type.String({ description: "A link to this theme's background image." }),
          ),
          colorRgb: Type.Optional(
            Type.String({ description: 'The color of this theme as an RGB hex string.' }),
          ),
          id: Type.Optional(Type.String({ description: 'The ID of the theme.' })),
        }),
        { description: 'A list of themes that are supported for shared drives.' },
      ),
    ),
    exportFormats: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description: 'A map of source MIME type to possible targets for all supported exports.',
      }),
    ),
    folderColorPalette: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The currently supported folder colors as RGB hex strings.',
      }),
    ),
    importFormats: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description: 'A map of source MIME type to possible targets for all supported imports.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "drive#about".',
        default: 'drive#about',
      }),
    ),
    maxImportSizes: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'A map of maximum import sizes by MIME type, in bytes.',
      }),
    ),
    maxUploadSize: Type.Optional(Type.String({ description: 'The maximum upload size in bytes.' })),
    storageQuota: Type.Optional(
      Type.Object(
        {
          limit: Type.Optional(
            Type.String({
              description:
                'The usage limit, if applicable. This will not be present if the user has unlimited storage.',
            }),
          ),
          usage: Type.Optional(
            Type.String({ description: 'The total usage across all services.' }),
          ),
          usageInDrive: Type.Optional(
            Type.String({ description: 'The usage by all files in Google Drive.' }),
          ),
          usageInDriveTrash: Type.Optional(
            Type.String({ description: 'The usage by trashed files in Google Drive.' }),
          ),
        },
        {
          description:
            "The user's storage quota limits and usage. All fields are measured in bytes.",
        },
      ),
    ),
    teamDriveThemes: Type.Optional(
      Type.Array(
        Type.Object({
          backgroundImageLink: Type.Optional(
            Type.String({
              description: 'Deprecated - use driveThemes/backgroundImageLink instead.',
            }),
          ),
          colorRgb: Type.Optional(
            Type.String({ description: 'Deprecated - use driveThemes/colorRgb instead.' }),
          ),
          id: Type.Optional(
            Type.String({ description: 'Deprecated - use driveThemes/id instead.' }),
          ),
        }),
        { description: 'Deprecated - use driveThemes instead.' },
      ),
    ),
    user: Type.Optional(UserSchema),
  },
  {
    ref: 'About',
    description: "Information about the user, the user's Drive, and system capabilities.",
  },
)

export type About = Static<typeof AboutSchema>

export const DriveSchema = Type.Object(
  {
    backgroundImageFile: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(
            Type.String({
              description:
                'The ID of an image file in Google Drive to use for the background image.',
            }),
          ),
          width: Type.Optional(
            Type.Number({
              description:
                'The width of the cropped image in the closed range of 0 to 1. This value represents the width of the cropped image divided by the width of the entire image. The height is computed by applying a width to height aspect ratio of 80 to 9. The resulting image must be at least 1280 pixels wide and 144 pixels high.',
            }),
          ),
          xCoordinate: Type.Optional(
            Type.Number({
              description:
                'The X coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the horizontal distance from the left side of the entire image to the left side of the cropping area divided by the width of the entire image.',
            }),
          ),
          yCoordinate: Type.Optional(
            Type.Number({
              description:
                'The Y coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the vertical distance from the top side of the entire image to the top side of the cropping area divided by the height of the entire image.',
            }),
          ),
        },
        {
          description:
            "An image file and cropping parameters from which a background image for this shared drive is set. This is a write-only field; it can only be set on drive.drives.update requests that don't set themeId. When specified, all fields of the backgroundImageFile must be set.",
        },
      ),
    ),
    backgroundImageLink: Type.Optional(
      Type.String({ description: "A short-lived link to this shared drive's background image." }),
    ),
    capabilities: Type.Optional(
      Type.Object(
        {
          canAddChildren: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can add children to folders in this shared drive.',
            }),
          ),
          canChangeCopyRequiresWriterPermissionRestriction: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can change the copyRequiresWriterPermission restriction of this shared drive.',
            }),
          ),
          canChangeDomainUsersOnlyRestriction: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can change the domainUsersOnly restriction of this shared drive.',
            }),
          ),
          canChangeDriveBackground: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can change the background of this shared drive.',
            }),
          ),
          canChangeDriveMembersOnlyRestriction: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can change the driveMembersOnly restriction of this shared drive.',
            }),
          ),
          canChangeSharingFoldersRequiresOrganizerPermissionRestriction: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can change the sharingFoldersRequiresOrganizerPermission restriction of this shared drive.',
            }),
          ),
          canComment: Type.Optional(
            Type.Boolean({
              description: 'Whether the current user can comment on files in this shared drive.',
            }),
          ),
          canCopy: Type.Optional(
            Type.Boolean({
              description: 'Whether the current user can copy files in this shared drive.',
            }),
          ),
          canDeleteChildren: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can delete children from folders in this shared drive.',
            }),
          ),
          canDeleteDrive: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can delete this shared drive. Attempting to delete the shared drive may still fail if there are untrashed items inside the shared drive.',
            }),
          ),
          canDownload: Type.Optional(
            Type.Boolean({
              description: 'Whether the current user can download files in this shared drive.',
            }),
          ),
          canEdit: Type.Optional(
            Type.Boolean({
              description: 'Whether the current user can edit files in this shared drive',
            }),
          ),
          canListChildren: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can list the children of folders in this shared drive.',
            }),
          ),
          canManageMembers: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can add members to this shared drive or remove them or change their role.',
            }),
          ),
          canReadRevisions: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can read the revisions resource of files in this shared drive.',
            }),
          ),
          canRename: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can rename files or folders in this shared drive.',
            }),
          ),
          canRenameDrive: Type.Optional(
            Type.Boolean({ description: 'Whether the current user can rename this shared drive.' }),
          ),
          canResetDriveRestrictions: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can reset the shared drive restrictions to defaults.',
            }),
          ),
          canShare: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can share files or folders in this shared drive.',
            }),
          ),
          canTrashChildren: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can trash children from folders in this shared drive.',
            }),
          ),
        },
        { description: 'Capabilities the current user has on this shared drive.' },
      ),
    ),
    colorRgb: Type.Optional(
      Type.String({
        description:
          "The color of this shared drive as an RGB hex string. It can only be set on drive.drives.update requests that don't set themeId.",
      }),
    ),
    createdTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time at which the shared drive was created (RFC 3339 date-time).',
      }),
    ),
    hidden: Type.Optional(
      Type.Boolean({ description: 'Whether the shared drive is hidden from default view.' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The ID of this shared drive which is also the ID of the top level folder of this shared drive.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "drive#drive".',
        default: 'drive#drive',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of this shared drive.' })),
    orgUnitId: Type.Optional(
      Type.String({
        description:
          'The organizational unit of this shared drive. This field is only populated on drives.list responses when the useDomainAdminAccess parameter is set to true.',
      }),
    ),
    restrictions: Type.Optional(
      Type.Object(
        {
          adminManagedRestrictions: Type.Optional(
            Type.Boolean({
              description:
                'Whether administrative privileges on this shared drive are required to modify restrictions.',
            }),
          ),
          copyRequiresWriterPermission: Type.Optional(
            Type.Boolean({
              description:
                'Whether the options to copy, print, or download files inside this shared drive, should be disabled for readers and commenters. When this restriction is set to true, it will override the similarly named field to true for any file inside this shared drive.',
            }),
          ),
          domainUsersOnly: Type.Optional(
            Type.Boolean({
              description:
                'Whether access to this shared drive and items inside this shared drive is restricted to users of the domain to which this shared drive belongs. This restriction may be overridden by other sharing policies controlled outside of this shared drive.',
            }),
          ),
          driveMembersOnly: Type.Optional(
            Type.Boolean({
              description:
                'Whether access to items inside this shared drive is restricted to its members.',
            }),
          ),
          sharingFoldersRequiresOrganizerPermission: Type.Optional(
            Type.Boolean({
              description:
                'If true, only users with the organizer role can share folders. If false, users with either the organizer role or the file organizer role can share folders.',
            }),
          ),
        },
        {
          description:
            'A set of restrictions that apply to this shared drive or items inside this shared drive.',
        },
      ),
    ),
    themeId: Type.Optional(
      Type.String({
        description:
          "The ID of the theme from which the background image and color are set. The set of possible driveThemes can be retrieved from a drive.about.get response. When not specified on a drive.drives.create request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set colorRgb or backgroundImageFile.",
      }),
    ),
  },
  { ref: 'Drive', description: 'Representation of a shared drive.' },
)

export type Drive = Static<typeof DriveSchema>

export const ContentRestrictionSchema = Type.Object(
  {
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'Whether the content of the file is read-only. If a file is read-only, a new revision of the file may not be added, comments may not be added or modified, and the title of the file may not be modified.',
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'Reason for why the content of the file is restricted. This is only mutable on requests that also set readOnly=true.',
      }),
    ),
    restrictingUser: Type.Optional(UserSchema),
    restrictionTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time at which the content restriction was set (formatted RFC 3339 timestamp). Only populated if readOnly is true.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of the content restriction. Currently the only possible value is globalContentRestriction.',
      }),
    ),
  },
  {
    ref: 'ContentRestriction',
    description: 'A restriction for accessing the content of the file.',
  },
)

export type ContentRestriction = Static<typeof ContentRestrictionSchema>

export const LabelFieldSchema = Type.Object(
  {
    dateString: Type.Optional(
      Type.Array(Type.String({ format: 'date' }), {
        description:
          'Only present if valueType is dateString. RFC 3339 formatted date: YYYY-MM-DD.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The identifier of this field.' })),
    integer: Type.Optional(
      Type.Array(Type.String(), { description: 'Only present if valueType is integer.' }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'This is always drive#labelField.', default: 'drive#labelField' }),
    ),
    selection: Type.Optional(
      Type.Array(Type.String(), { description: 'Only present if valueType is selection.' }),
    ),
    text: Type.Optional(
      Type.Array(Type.String(), { description: 'Only present if valueType is text.' }),
    ),
    user: Type.Optional(
      Type.Array(UserSchema, { description: 'Only present if valueType is user.' }),
    ),
    valueType: Type.Optional(
      Type.String({
        description:
          'The field type. While new values may be supported in the future, the following are currently allowed:  \n- dateString \n- integer \n- selection \n- text \n- user',
      }),
    ),
  },
  { ref: 'LabelField', description: 'Representation of a label field.' },
)

export type LabelField = Static<typeof LabelFieldSchema>

export const LabelSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.Record(Type.String(), LabelFieldSchema, {
        description: "A map of the label's fields keyed by the field ID.",
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the label.' })),
    kind: Type.Optional(
      Type.String({ description: 'This is always drive#label', default: 'drive#label' }),
    ),
    revisionId: Type.Optional(Type.String({ description: 'The revision ID of the label.' })),
  },
  { ref: 'Label', description: 'Representation of a label and its fields.' },
)

export type Label = Static<typeof LabelSchema>

export const PermissionSchema = Type.Object(
  {
    allowFileDiscovery: Type.Optional(
      Type.Boolean({
        description:
          'Whether the permission allows the file to be discovered through search. This is only applicable for permissions of type domain or anyone.',
      }),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description:
          'Whether the account associated with this permission has been deleted. This field only pertains to user and group permissions.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'The "pretty" name of the value of the permission. The following is a list of examples for each type of permission:  \n- user - User\'s full name, as defined for their Google Account, such as "Joe Smith." \n- group - Name of the Google Group, such as "The Company Administrators." \n- domain - String domain name, such as "your-company.com." \n- anyone - No displayName is present.',
      }),
    ),
    domain: Type.Optional(
      Type.String({
        description:
          'The domain to which this permission refers. The following options are currently allowed:  \n- The entire domain, such as "your-company.com." \n- A target audience, such as "ID.audience.googledomains.com."',
      }),
    ),
    emailAddress: Type.Optional(
      Type.String({
        description: 'The email address of the user or group to which this permission refers.',
      }),
    ),
    expirationTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time at which this permission will expire (RFC 3339 date-time). Expiration times have the following restrictions:  \n- They cannot be set on shared drive items. \n- They can only be set on user and group permissions. \n- The time must be in the future. \n- The time cannot be more than one year in the future.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The ID of this permission. This is a unique identifier for the grantee, and is published in User resources as permissionId. IDs should be treated as opaque values.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "drive#permission".',
        default: 'drive#permission',
      }),
    ),
    pendingOwner: Type.Optional(
      Type.Boolean({
        description:
          "Whether the account associated with this permission is a pending owner. Only populated for user type permissions for files that aren't in a shared drive.",
      }),
    ),
    permissionDetails: Type.Optional(
      Type.Array(
        Type.Object({
          inherited: Type.Optional(
            Type.Boolean({
              description:
                'Whether this permission is inherited. This field is always populated. This is an output-only field.',
            }),
          ),
          inheritedFrom: Type.Optional(
            Type.String({
              description:
                'The ID of the item from which this permission is inherited. This is an output-only field.',
            }),
          ),
          permissionType: Type.Optional(
            Type.String({
              description:
                'The permission type for this user. While new values may be added in future, the following are currently allowed:  \n- file \n- member',
            }),
          ),
          role: Type.Optional(
            Type.String({
              description:
                'The primary role for this user. While new values may be added in the future, the following are currently allowed:  \n- organizer \n- fileOrganizer \n- writer \n- commenter \n- reader',
            }),
          ),
        }),
        {
          description:
            "Details of whether the permissions on this shared drive item are inherited or are directly on this item. This is an output-only field that's present only for shared drive items.",
          readOnly: true,
        },
      ),
    ),
    photoLink: Type.Optional(
      Type.String({ description: "A link to the user's profile photo, if available." }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          'The role granted by this permission. While new values may be supported in the future, the following are currently allowed:  \n- owner \n- organizer \n- fileOrganizer \n- writer \n- commenter \n- reader',
      }),
    ),
    teamDrivePermissionDetails: Type.Optional(
      Type.Array(
        Type.Object({
          inherited: Type.Optional(
            Type.Boolean({ description: 'Deprecated - use permissionDetails/inherited instead.' }),
          ),
          inheritedFrom: Type.Optional(
            Type.String({
              description: 'Deprecated - use permissionDetails/inheritedFrom instead.',
            }),
          ),
          role: Type.Optional(
            Type.String({ description: 'Deprecated - use permissionDetails/role instead.' }),
          ),
          teamDrivePermissionType: Type.Optional(
            Type.String({
              description: 'Deprecated - use permissionDetails/permissionType instead.',
            }),
          ),
        }),
        { description: 'Deprecated - use permissionDetails instead.', readOnly: true },
      ),
    ),
    type: Type.Optional(
      Type.String({
        description:
          "The type of the grantee. Valid values are:  \n- user \n- group \n- domain \n- anyone  When creating a permission, if type is user or group, you must provide an emailAddress for the user or group. When type is domain, you must provide a domain. There isn't extra information required for the anyone type.",
      }),
    ),
    view: Type.Optional(
      Type.String({
        description:
          'Indicates the view for this permission. Only populated for permissions that belong to a view. published is the only supported value.',
      }),
    ),
  },
  {
    ref: 'Permission',
    description:
      'A permission for a file. A permission grants a user, group, domain, or the world access to a file or a folder hierarchy.',
  },
)

export type Permission = Static<typeof PermissionSchema>

export const FileSchema = Type.Object(
  {
    appProperties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A collection of arbitrary key-value pairs that are private to the requesting app.\nEntries with null values are cleared in update and copy requests. These properties can only be retrieved using an authenticated request. An authenticated request uses an access token obtained with an OAuth 2 client ID. You cannot use an API key to retrieve private properties.',
      }),
    ),
    capabilities: Type.Optional(
      Type.Object(
        {
          canAcceptOwnership: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user is the pending owner of the file. Not populated for shared drive files.',
            }),
          ),
          canAddChildren: Type.Optional(
            Type.Boolean({
              description:
                "Whether the current user can add children to this folder. This is always false when the item isn't a folder.",
            }),
          ),
          canAddFolderFromAnotherDrive: Type.Optional(
            Type.Boolean({
              description:
                "Whether the current user can add a folder from another drive (different shared drive or My Drive) to this folder. This is false when the item isn't a folder. Only populated for items in shared drives.",
            }),
          ),
          canAddMyDriveParent: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can add a parent for the item without removing an existing parent in the same request. Not populated for shared drive files.',
            }),
          ),
          canChangeCopyRequiresWriterPermission: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can change the copyRequiresWriterPermission restriction of this file.',
            }),
          ),
          canChangeSecurityUpdateEnabled: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can change the securityUpdateEnabled field on link share metadata.',
            }),
          ),
          canChangeViewersCanCopyContent: Type.Optional(
            Type.Boolean({ description: 'Deprecated' }),
          ),
          canComment: Type.Optional(
            Type.Boolean({ description: 'Whether the current user can comment on this file.' }),
          ),
          canCopy: Type.Optional(
            Type.Boolean({
              description:
                "Whether the current user can copy this file. For an item in a shared drive, whether the current user can copy non-folder descendants of this item, or this item itself if it's not a folder.",
            }),
          ),
          canDelete: Type.Optional(
            Type.Boolean({ description: 'Whether the current user can delete this file.' }),
          ),
          canDeleteChildren: Type.Optional(
            Type.Boolean({
              description:
                "Whether the current user can delete children of this folder. This is false when the item isn't a folder. Only populated for items in shared drives.",
            }),
          ),
          canDownload: Type.Optional(
            Type.Boolean({ description: 'Whether the current user can download this file.' }),
          ),
          canEdit: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can edit this file. Other factors might limit the type of changes a user can make to a file. For example, see canChangeCopyRequiresWriterPermission or canModifyContent.',
            }),
          ),
          canListChildren: Type.Optional(
            Type.Boolean({
              description:
                "Whether the current user can list the children of this folder. This is always false when the item isn't a folder.",
            }),
          ),
          canModifyContent: Type.Optional(
            Type.Boolean({
              description: 'Whether the current user can modify the content of this file.',
            }),
          ),
          canModifyContentRestriction: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can modify restrictions on content of this file.',
            }),
          ),
          canModifyLabels: Type.Optional(
            Type.Boolean({
              description: 'Whether the current user can modify the labels on this file.',
            }),
          ),
          canMoveChildrenOutOfDrive: Type.Optional(
            Type.Boolean({
              description:
                "Whether the current user can move children of this folder outside of the shared drive. This is false when the item isn't a folder. Only populated for items in shared drives.",
            }),
          ),
          canMoveChildrenOutOfTeamDrive: Type.Optional(
            Type.Boolean({ description: 'Deprecated - use canMoveChildrenOutOfDrive instead.' }),
          ),
          canMoveChildrenWithinDrive: Type.Optional(
            Type.Boolean({
              description:
                "Whether the current user can move children of this folder within this shared drive or My Drive. This is false when the item isn't a folder. Note that a request to move the child might still fail depending on the current user's access to the child and to the destination folder.",
            }),
          ),
          canMoveChildrenWithinTeamDrive: Type.Optional(
            Type.Boolean({ description: 'Deprecated - use canMoveChildrenWithinDrive instead.' }),
          ),
          canMoveItemIntoTeamDrive: Type.Optional(
            Type.Boolean({ description: 'Deprecated - use canMoveItemOutOfDrive instead.' }),
          ),
          canMoveItemOutOfDrive: Type.Optional(
            Type.Boolean({
              description:
                "Whether the current user can move this item outside of this shared drive or My Drive by changing its parent. Note that a request to change the parent of the item might still fail depending on the new parent that's being added.",
            }),
          ),
          canMoveItemOutOfTeamDrive: Type.Optional(
            Type.Boolean({ description: 'Deprecated - use canMoveItemOutOfDrive instead.' }),
          ),
          canMoveItemWithinDrive: Type.Optional(
            Type.Boolean({
              description:
                "Whether the current user can move this item within this shared drive or My Drive. Note that a request to change the parent of the item might still fail depending on the new parent that's being added and the parent that's being removed.",
            }),
          ),
          canMoveItemWithinTeamDrive: Type.Optional(
            Type.Boolean({ description: 'Deprecated - use canMoveItemWithinDrive instead.' }),
          ),
          canMoveTeamDriveItem: Type.Optional(
            Type.Boolean({
              description:
                'Deprecated - use canMoveItemWithinDrive or canMoveItemOutOfDrive instead.',
            }),
          ),
          canReadDrive: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can read the shared drive to which this file belongs. Only populated for items in shared drives.',
            }),
          ),
          canReadLabels: Type.Optional(
            Type.Boolean({
              description: 'Whether the current user can read the labels on this file.',
            }),
          ),
          canReadRevisions: Type.Optional(
            Type.Boolean({
              description:
                "Whether the current user can read the revisions resource of this file. For a shared drive item, whether revisions of non-folder descendants of this item, or this item itself if it's not a folder, can be read.",
            }),
          ),
          canReadTeamDrive: Type.Optional(
            Type.Boolean({ description: 'Deprecated - use canReadDrive instead.' }),
          ),
          canRemoveChildren: Type.Optional(
            Type.Boolean({
              description:
                "Whether the current user can remove children from this folder. This is always false when the item isn't a folder. For a folder in a shared drive, use canDeleteChildren or canTrashChildren instead.",
            }),
          ),
          canRemoveMyDriveParent: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can remove a parent from the item without adding another parent in the same request. Not populated for shared drive files.',
            }),
          ),
          canRename: Type.Optional(
            Type.Boolean({ description: 'Whether the current user can rename this file.' }),
          ),
          canShare: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can modify the sharing settings for this file.',
            }),
          ),
          canTrash: Type.Optional(
            Type.Boolean({ description: 'Whether the current user can move this file to trash.' }),
          ),
          canTrashChildren: Type.Optional(
            Type.Boolean({
              description:
                "Whether the current user can trash children of this folder. This is false when the item isn't a folder. Only populated for items in shared drives.",
            }),
          ),
          canUntrash: Type.Optional(
            Type.Boolean({
              description: 'Whether the current user can restore this file from trash.',
            }),
          ),
        },
        {
          description:
            'Capabilities the current user has on this file. Each capability corresponds to a fine-grained action that a user can take.',
        },
      ),
    ),
    contentHints: Type.Optional(
      Type.Object(
        {
          indexableText: Type.Optional(
            Type.String({
              description:
                'Text to be indexed for the file to improve fullText queries. This is limited to 128 KB in length and might contain HTML elements. For more information, see Manage file metadata.',
            }),
          ),
          thumbnail: Type.Optional(
            Type.Object(
              {
                image: Type.Optional(
                  Type.String({
                    description:
                      'The thumbnail data encoded with URL-safe Base64 (RFC 4648 section 5).',
                  }),
                ),
                mimeType: Type.Optional(
                  Type.String({ description: 'The MIME type of the thumbnail.' }),
                ),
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
    contentRestrictions: Type.Optional(
      Type.Array(ContentRestrictionSchema, {
        description:
          'Restrictions for accessing the content of the file. Only populated if such a restriction exists.',
      }),
    ),
    copyRequiresWriterPermission: Type.Optional(
      Type.Boolean({
        description:
          'Whether the options to copy, print, or download this file, should be disabled for readers and commenters.',
      }),
    ),
    createdTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time at which the file was created (RFC 3339 date-time).',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'A short description of the file.' })),
    driveId: Type.Optional(
      Type.String({
        description:
          'ID of the shared drive the file resides in. Only populated for items in shared drives.',
      }),
    ),
    explicitlyTrashed: Type.Optional(
      Type.Boolean({
        description:
          'Whether the file has been explicitly trashed, as opposed to recursively trashed from a parent folder.',
      }),
    ),
    exportLinks: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({ description: 'A mapping from export format to URL' }),
        {
          description: 'Links for exporting Docs Editors files to specific formats.',
          readOnly: true,
        },
      ),
    ),
    fileExtension: Type.Optional(
      Type.String({
        description:
          'The final component of fullFileExtension. This is only available for files with binary content in Google Drive.',
      }),
    ),
    folderColorRgb: Type.Optional(
      Type.String({
        description:
          'The color for a folder or shortcut to a folder as an RGB hex string. The supported colors are published in the folderColorPalette field of the About resource.\nIf an unsupported color is specified, the closest color in the palette will be used instead.',
      }),
    ),
    fullFileExtension: Type.Optional(
      Type.String({
        description:
          'The full file extension extracted from the name field. Can contain multiple concatenated extensions, such as "tar.gz". This is only available for files with binary content in Google Drive.\nThis is automatically updated when the name field changes, however it\'s not cleared if the new name does not contain a valid extension.',
      }),
    ),
    hasAugmentedPermissions: Type.Optional(
      Type.Boolean({
        description:
          'Whether there are permissions directly on this file. This field is only populated for items in shared drives.',
      }),
    ),
    hasThumbnail: Type.Optional(
      Type.Boolean({
        description:
          'Whether this file has a thumbnail. This does not indicate whether the requesting app has access to the thumbnail. To check access, look for the presence of the thumbnailLink field.',
      }),
    ),
    headRevisionId: Type.Optional(
      Type.String({
        description:
          "The ID of the file's head revision. This is only available for files with binary content in Google Drive.",
      }),
    ),
    iconLink: Type.Optional(
      Type.String({ description: "A static, unauthenticated link to the file's icon." }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the file.' })),
    imageMediaMetadata: Type.Optional(
      Type.Object(
        {
          aperture: Type.Optional(
            Type.Number({ description: 'The aperture used to create the photo (f-number).' }),
          ),
          cameraMake: Type.Optional(
            Type.String({ description: 'The make of the camera used to create the photo.' }),
          ),
          cameraModel: Type.Optional(
            Type.String({ description: 'The model of the camera used to create the photo.' }),
          ),
          colorSpace: Type.Optional(Type.String({ description: 'The color space of the photo.' })),
          exposureBias: Type.Optional(
            Type.Number({ description: 'The exposure bias of the photo (APEX value).' }),
          ),
          exposureMode: Type.Optional(
            Type.String({ description: 'The exposure mode used to create the photo.' }),
          ),
          exposureTime: Type.Optional(
            Type.Number({ description: 'The length of the exposure, in seconds.' }),
          ),
          flashUsed: Type.Optional(
            Type.Boolean({ description: 'Whether a flash was used to create the photo.' }),
          ),
          focalLength: Type.Optional(
            Type.Number({
              description: 'The focal length used to create the photo, in millimeters.',
            }),
          ),
          height: Type.Optional(
            Type.Integer({ description: 'The height of the image in pixels.' }),
          ),
          isoSpeed: Type.Optional(
            Type.Integer({ description: 'The ISO speed used to create the photo.' }),
          ),
          lens: Type.Optional(Type.String({ description: 'The lens used to create the photo.' })),
          location: Type.Optional(
            Type.Object(
              {
                altitude: Type.Optional(
                  Type.Number({ description: 'The altitude stored in the image.' }),
                ),
                latitude: Type.Optional(
                  Type.Number({ description: 'The latitude stored in the image.' }),
                ),
                longitude: Type.Optional(
                  Type.Number({ description: 'The longitude stored in the image.' }),
                ),
              },
              { description: 'Geographic location information stored in the image.' },
            ),
          ),
          maxApertureValue: Type.Optional(
            Type.Number({
              description:
                'The smallest f-number of the lens at the focal length used to create the photo (APEX value).',
            }),
          ),
          meteringMode: Type.Optional(
            Type.String({ description: 'The metering mode used to create the photo.' }),
          ),
          rotation: Type.Optional(
            Type.Integer({
              description:
                "The number of clockwise 90-degree rotations applied from the image's original orientation.",
            }),
          ),
          sensor: Type.Optional(
            Type.String({ description: 'The type of sensor used to create the photo.' }),
          ),
          subjectDistance: Type.Optional(
            Type.Integer({ description: 'The distance to the subject of the photo, in meters.' }),
          ),
          time: Type.Optional(
            Type.String({ description: 'The date and time the photo was taken (EXIF DateTime).' }),
          ),
          whiteBalance: Type.Optional(
            Type.String({ description: 'The white balance mode used to create the photo.' }),
          ),
          width: Type.Optional(Type.Integer({ description: 'The width of the image in pixels.' })),
        },
        { description: 'Additional metadata about image media, if available.' },
      ),
    ),
    isAppAuthorized: Type.Optional(
      Type.Boolean({ description: 'Whether the requesting app created or opened the file.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "drive#file".',
        default: 'drive#file',
      }),
    ),
    labelInfo: Type.Optional(
      Type.Object(
        {
          labels: Type.Optional(
            Type.Array(LabelSchema, {
              description:
                'The set of labels on the file as requested by the label IDs in the includeLabels parameter. By default, no labels are returned.',
            }),
          ),
        },
        { description: 'An overview of the labels on the file.' },
      ),
    ),
    lastModifyingUser: Type.Optional(UserSchema),
    linkShareMetadata: Type.Optional(
      Type.Object(
        {
          securityUpdateEligible: Type.Optional(
            Type.Boolean({ description: 'Whether the file is eligible for security update.' }),
          ),
          securityUpdateEnabled: Type.Optional(
            Type.Boolean({ description: 'Whether the security update is enabled for this file.' }),
          ),
        },
        {
          description:
            'Contains details about the link URLs that clients are using to refer to this item.',
        },
      ),
    ),
    md5Checksum: Type.Optional(
      Type.String({
        description:
          'The MD5 checksum for the content of the file. This is only applicable to files with binary content in Google Drive.',
      }),
    ),
    mimeType: Type.Optional(
      Type.String({
        description:
          'The MIME type of the file.\nGoogle Drive will attempt to automatically detect an appropriate value from uploaded content if no value is provided. The value cannot be changed unless a new revision is uploaded.\nIf a file is created with a Google Doc MIME type, the uploaded content will be imported if possible. The supported import formats are published in the About resource.',
      }),
    ),
    modifiedByMe: Type.Optional(
      Type.Boolean({ description: 'Whether this user has modified the file.' }),
    ),
    modifiedByMeTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The last time the user modified the file (RFC 3339 date-time).',
      }),
    ),
    modifiedTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The last time anyone modified the file (RFC 3339 date-time).\nNote that setting modifiedTime will also update modifiedByMeTime for the user.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "The name of the file. This isn't necessarily unique within a folder. Note that for immutable items such as the top-level folders of shared drives, My Drive root folder, and Application Data folder the name is constant.",
      }),
    ),
    originalFilename: Type.Optional(
      Type.String({
        description:
          'The original filename of the uploaded content if available, or else the original value of the name field. This is only available for files with binary content in Google Drive.',
      }),
    ),
    ownedByMe: Type.Optional(
      Type.Boolean({
        description: 'Whether the user owns the file. Not populated for items in shared drives.',
      }),
    ),
    owners: Type.Optional(
      Type.Array(UserSchema, {
        description:
          "The owner of this file. Only certain legacy files might have more than one owner. This field isn't populated for items in shared drives.",
      }),
    ),
    parents: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The IDs of the parent folders that contain the file.\nIf not specified as part of a create request, the file will be placed directly in the user's My Drive folder. If not specified as part of a copy request, the file will inherit any discoverable parents of the source file. Update requests must use the addParents and removeParents parameters to modify the parents list.",
      }),
    ),
    permissionIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of permission IDs for users with access to this file.',
      }),
    ),
    permissions: Type.Optional(
      Type.Array(PermissionSchema, {
        description:
          'The full list of permissions for the file. This is only available if the requesting user can share the file. Not populated for items in shared drives.',
      }),
    ),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A collection of arbitrary key-value pairs that are visible to all apps.\nEntries with null values are cleared in update and copy requests.',
      }),
    ),
    quotaBytesUsed: Type.Optional(
      Type.String({
        description:
          'The number of storage quota bytes used by the file. This includes the head revision as well as previous revisions with keepForever enabled.',
      }),
    ),
    resourceKey: Type.Optional(
      Type.String({ description: 'A key needed to access the item via a shared link.' }),
    ),
    sha1Checksum: Type.Optional(
      Type.String({
        description:
          "The SHA1 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it's not populated for Docs Editors or shortcut files.",
      }),
    ),
    sha256Checksum: Type.Optional(
      Type.String({
        description:
          "The SHA256 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it's not populated for Docs Editors or shortcut files.",
      }),
    ),
    shared: Type.Optional(
      Type.Boolean({
        description: 'Whether the file has been shared. Not populated for items in shared drives.',
      }),
    ),
    sharedWithMeTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time at which the file was shared with the user, if applicable (RFC 3339 date-time).',
      }),
    ),
    sharingUser: Type.Optional(UserSchema),
    shortcutDetails: Type.Optional(
      Type.Object(
        {
          targetId: Type.Optional(
            Type.String({ description: 'The ID of the file that this shortcut points to.' }),
          ),
          targetMimeType: Type.Optional(
            Type.String({
              description:
                "The MIME type of the file that this shortcut points to. The value of this field is a snapshot of the target's MIME type, captured when the shortcut is created.",
            }),
          ),
          targetResourceKey: Type.Optional(
            Type.String({ description: 'The ResourceKey for the target file.' }),
          ),
        },
        {
          description:
            'Shortcut file details. Only populated for shortcut files, which have the mimeType field set to application/vnd.google-apps.shortcut.',
        },
      ),
    ),
    size: Type.Optional(
      Type.String({
        description:
          "The size of the file's content in bytes. This field is populated for files with binary content stored in Google Drive and for Docs Editors files; it's not populated for shortcuts or folders.",
      }),
    ),
    spaces: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The list of spaces that contain the file. The currently supported values are 'drive', 'appDataFolder' and 'photos'.",
      }),
    ),
    starred: Type.Optional(Type.Boolean({ description: 'Whether the user has starred the file.' })),
    teamDriveId: Type.Optional(Type.String({ description: 'Deprecated - use driveId instead.' })),
    thumbnailLink: Type.Optional(
      Type.String({
        description:
          "A short-lived link to the file's thumbnail, if available. Typically lasts on the order of hours. Only populated when the requesting app can access the file's content. If the file isn't shared publicly, the URL returned in Files.thumbnailLink must be fetched using a credentialed request.",
      }),
    ),
    thumbnailVersion: Type.Optional(
      Type.String({
        description: 'The thumbnail version for use in thumbnail cache invalidation.',
      }),
    ),
    trashed: Type.Optional(
      Type.Boolean({
        description:
          'Whether the file has been trashed, either explicitly or from a trashed parent folder. Only the owner can trash a file. The trashed item is excluded from all files.list responses returned for any user who does not own the file. However, all users with access to the file can see the trashed item metadata in an API response. All users with access can copy, download, export, and share the file.',
      }),
    ),
    trashedTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time that the item was trashed (RFC 3339 date-time). Only populated for items in shared drives.',
      }),
    ),
    trashingUser: Type.Optional(UserSchema),
    version: Type.Optional(
      Type.String({
        description:
          'A monotonically increasing version number for the file. This reflects every change made to the file on the server, even those not visible to the user.',
      }),
    ),
    videoMediaMetadata: Type.Optional(
      Type.Object(
        {
          durationMillis: Type.Optional(
            Type.String({ description: 'The duration of the video in milliseconds.' }),
          ),
          height: Type.Optional(
            Type.Integer({ description: 'The height of the video in pixels.' }),
          ),
          width: Type.Optional(Type.Integer({ description: 'The width of the video in pixels.' })),
        },
        {
          description:
            'Additional metadata about video media. This might not be available immediately upon upload.',
        },
      ),
    ),
    viewedByMe: Type.Optional(
      Type.Boolean({ description: 'Whether this user has viewed the file.' }),
    ),
    viewedByMeTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The last time the user viewed the file (RFC 3339 date-time).',
      }),
    ),
    viewersCanCopyContent: Type.Optional(
      Type.Boolean({ description: 'Deprecated - use copyRequiresWriterPermission instead.' }),
    ),
    webContentLink: Type.Optional(
      Type.String({
        description:
          'A link for downloading the content of the file in a browser. This is only available for files with binary content in Google Drive.',
      }),
    ),
    webViewLink: Type.Optional(
      Type.String({
        description:
          'A link for opening the file in a relevant Google editor or viewer in a browser.',
      }),
    ),
    writersCanShare: Type.Optional(
      Type.Boolean({
        description:
          "Whether users with only writer permission can modify the file's permissions. Not populated for items in shared drives.",
      }),
    ),
  },
  { ref: 'File', description: 'The metadata for a file.' },
)

export type File = Static<typeof FileSchema>

export const TeamDriveSchema = Type.Object(
  {
    backgroundImageFile: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(
            Type.String({
              description: 'The ID of an image file in Drive to use for the background image.',
            }),
          ),
          width: Type.Optional(
            Type.Number({
              description:
                'The width of the cropped image in the closed range of 0 to 1. This value represents the width of the cropped image divided by the width of the entire image. The height is computed by applying a width to height aspect ratio of 80 to 9. The resulting image must be at least 1280 pixels wide and 144 pixels high.',
            }),
          ),
          xCoordinate: Type.Optional(
            Type.Number({
              description:
                'The X coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the horizontal distance from the left side of the entire image to the left side of the cropping area divided by the width of the entire image.',
            }),
          ),
          yCoordinate: Type.Optional(
            Type.Number({
              description:
                'The Y coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the vertical distance from the top side of the entire image to the top side of the cropping area divided by the height of the entire image.',
            }),
          ),
        },
        {
          description:
            "An image file and cropping parameters from which a background image for this Team Drive is set. This is a write only field; it can only be set on drive.teamdrives.update requests that don't set themeId. When specified, all fields of the backgroundImageFile must be set.",
        },
      ),
    ),
    backgroundImageLink: Type.Optional(
      Type.String({ description: "A short-lived link to this Team Drive's background image." }),
    ),
    capabilities: Type.Optional(
      Type.Object(
        {
          canAddChildren: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can add children to folders in this Team Drive.',
            }),
          ),
          canChangeCopyRequiresWriterPermissionRestriction: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can change the copyRequiresWriterPermission restriction of this Team Drive.',
            }),
          ),
          canChangeDomainUsersOnlyRestriction: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can change the domainUsersOnly restriction of this Team Drive.',
            }),
          ),
          canChangeSharingFoldersRequiresOrganizerPermissionRestriction: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can change the sharingFoldersRequiresOrganizerPermission restriction of this Team Drive.',
            }),
          ),
          canChangeTeamDriveBackground: Type.Optional(
            Type.Boolean({
              description: 'Whether the current user can change the background of this Team Drive.',
            }),
          ),
          canChangeTeamMembersOnlyRestriction: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can change the teamMembersOnly restriction of this Team Drive.',
            }),
          ),
          canComment: Type.Optional(
            Type.Boolean({
              description: 'Whether the current user can comment on files in this Team Drive.',
            }),
          ),
          canCopy: Type.Optional(
            Type.Boolean({
              description: 'Whether the current user can copy files in this Team Drive.',
            }),
          ),
          canDeleteChildren: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can delete children from folders in this Team Drive.',
            }),
          ),
          canDeleteTeamDrive: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can delete this Team Drive. Attempting to delete the Team Drive may still fail if there are untrashed items inside the Team Drive.',
            }),
          ),
          canDownload: Type.Optional(
            Type.Boolean({
              description: 'Whether the current user can download files in this Team Drive.',
            }),
          ),
          canEdit: Type.Optional(
            Type.Boolean({
              description: 'Whether the current user can edit files in this Team Drive',
            }),
          ),
          canListChildren: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can list the children of folders in this Team Drive.',
            }),
          ),
          canManageMembers: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can add members to this Team Drive or remove them or change their role.',
            }),
          ),
          canReadRevisions: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can read the revisions resource of files in this Team Drive.',
            }),
          ),
          canRemoveChildren: Type.Optional(
            Type.Boolean({
              description: 'Deprecated - use canDeleteChildren or canTrashChildren instead.',
            }),
          ),
          canRename: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can rename files or folders in this Team Drive.',
            }),
          ),
          canRenameTeamDrive: Type.Optional(
            Type.Boolean({ description: 'Whether the current user can rename this Team Drive.' }),
          ),
          canResetTeamDriveRestrictions: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can reset the Team Drive restrictions to defaults.',
            }),
          ),
          canShare: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can share files or folders in this Team Drive.',
            }),
          ),
          canTrashChildren: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can trash children from folders in this Team Drive.',
            }),
          ),
        },
        { description: 'Capabilities the current user has on this Team Drive.' },
      ),
    ),
    colorRgb: Type.Optional(
      Type.String({
        description:
          'The color of this Team Drive as an RGB hex string. It can only be set on a drive.teamdrives.update request that does not set themeId.',
      }),
    ),
    createdTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time at which the Team Drive was created (RFC 3339 date-time).',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The ID of this Team Drive which is also the ID of the top level folder of this Team Drive.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "drive#teamDrive".',
        default: 'drive#teamDrive',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of this Team Drive.' })),
    orgUnitId: Type.Optional(
      Type.String({
        description:
          'The organizational unit of this shared drive. This field is only populated on drives.list responses when the useDomainAdminAccess parameter is set to true.',
      }),
    ),
    restrictions: Type.Optional(
      Type.Object(
        {
          adminManagedRestrictions: Type.Optional(
            Type.Boolean({
              description:
                'Whether administrative privileges on this Team Drive are required to modify restrictions.',
            }),
          ),
          copyRequiresWriterPermission: Type.Optional(
            Type.Boolean({
              description:
                'Whether the options to copy, print, or download files inside this Team Drive, should be disabled for readers and commenters. When this restriction is set to true, it will override the similarly named field to true for any file inside this Team Drive.',
            }),
          ),
          domainUsersOnly: Type.Optional(
            Type.Boolean({
              description:
                'Whether access to this Team Drive and items inside this Team Drive is restricted to users of the domain to which this Team Drive belongs. This restriction may be overridden by other sharing policies controlled outside of this Team Drive.',
            }),
          ),
          sharingFoldersRequiresOrganizerPermission: Type.Optional(
            Type.Boolean({
              description:
                'If true, only users with the organizer role can share folders. If false, users with either the organizer role or the file organizer role can share folders.',
            }),
          ),
          teamMembersOnly: Type.Optional(
            Type.Boolean({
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
    themeId: Type.Optional(
      Type.String({
        description:
          "The ID of the theme from which the background image and color will be set. The set of possible teamDriveThemes can be retrieved from a drive.about.get response. When not specified on a drive.teamdrives.create request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set colorRgb or backgroundImageFile.",
      }),
    ),
  },
  { ref: 'TeamDrive', description: 'Deprecated: use the drive collection instead.' },
)

export type TeamDrive = Static<typeof TeamDriveSchema>

export const ChangeSchema = Type.Object(
  {
    changeType: Type.Optional(
      Type.String({ description: 'The type of the change. Possible values are file and drive.' }),
    ),
    drive: Type.Optional(DriveSchema),
    driveId: Type.Optional(
      Type.String({ description: 'The ID of the shared drive associated with this change.' }),
    ),
    file: Type.Optional(FileSchema),
    fileId: Type.Optional(Type.String({ description: 'The ID of the file which has changed.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "drive#change".',
        default: 'drive#change',
      }),
    ),
    removed: Type.Optional(
      Type.Boolean({
        description:
          'Whether the file or shared drive has been removed from this list of changes, for example by deletion or loss of access.',
      }),
    ),
    teamDrive: Type.Optional(TeamDriveSchema),
    teamDriveId: Type.Optional(Type.String({ description: 'Deprecated - use driveId instead.' })),
    time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time of this change (RFC 3339 date-time).',
      }),
    ),
    type: Type.Optional(Type.String({ description: 'Deprecated - use changeType instead.' })),
  },
  { ref: 'Change', description: 'A change to a file or shared drive.' },
)

export type Change = Static<typeof ChangeSchema>

export const ChangeListSchema = Type.Object(
  {
    changes: Type.Optional(
      Type.Array(ChangeSchema, {
        description:
          'The list of changes. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "drive#changeList".',
        default: 'drive#changeList',
      }),
    ),
    newStartPageToken: Type.Optional(
      Type.String({
        description:
          'The starting page token for future changes. This will be present only if the end of the current changes list has been reached.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The page token for the next page of changes. This will be absent if the end of the changes list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results.',
      }),
    ),
  },
  { ref: 'ChangeList', description: 'A list of changes for a user.' },
)

export type ChangeList = Static<typeof ChangeListSchema>

export const ChannelSchema = Type.Object(
  {
    address: Type.Optional(
      Type.String({
        description: 'The address where notifications are delivered for this channel.',
      }),
    ),
    expiration: Type.Optional(
      Type.String({
        description:
          'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'A UUID or similar unique string that identifies this channel.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies this as a notification channel used to watch for changes to a resource, which is "api#channel".',
        default: 'api#channel',
      }),
    ),
    params: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({ description: 'Declares a new parameter by name.' }),
        { description: 'Additional parameters controlling delivery channel behavior. Optional.' },
      ),
    ),
    payload: Type.Optional(
      Type.Boolean({
        description: 'A Boolean value to indicate whether payload is wanted. Optional.',
      }),
    ),
    resourceId: Type.Optional(
      Type.String({
        description:
          'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
      }),
    ),
    resourceUri: Type.Optional(
      Type.String({ description: 'A version-specific identifier for the watched resource.' }),
    ),
    token: Type.Optional(
      Type.String({
        description:
          'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of delivery mechanism used for this channel. Valid values are "web_hook" (or "webhook"). Both values refer to a channel where Http requests are used to deliver messages.',
      }),
    ),
  },
  { ref: 'Channel', description: 'An notification channel used to watch for resource changes.' },
)

export type Channel = Static<typeof ChannelSchema>

export const ReplySchema = Type.Object(
  {
    action: Type.Optional(
      Type.String({
        description:
          'The action the reply performed to the parent comment. Valid values are:  \n- resolve \n- reopen',
      }),
    ),
    author: Type.Optional(UserSchema),
    content: Type.Optional(
      Type.String({
        description:
          'The plain text content of the reply. This field is used for setting the content, while htmlContent should be displayed. This is required on creates if no action is specified.',
      }),
    ),
    createdTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time at which the reply was created (RFC 3339 date-time).',
      }),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'Whether the reply has been deleted. A deleted reply has no content.',
      }),
    ),
    htmlContent: Type.Optional(
      Type.String({ description: 'The content of the reply with HTML formatting.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the reply.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "drive#reply".',
        default: 'drive#reply',
      }),
    ),
    modifiedTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The last time the reply was modified (RFC 3339 date-time).',
      }),
    ),
  },
  { ref: 'Reply', description: 'A reply to a comment on a file.' },
)

export type Reply = Static<typeof ReplySchema>

export const CommentSchema = Type.Object(
  {
    anchor: Type.Optional(
      Type.String({
        description:
          'A region of the document represented as a JSON string. For details on defining anchor properties, refer to  Add comments and replies.',
      }),
    ),
    author: Type.Optional(UserSchema),
    content: Type.Optional(
      Type.String({
        description:
          'The plain text content of the comment. This field is used for setting the content, while htmlContent should be displayed.',
      }),
    ),
    createdTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time at which the comment was created (RFC 3339 date-time).',
      }),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'Whether the comment has been deleted. A deleted comment has no content.',
      }),
    ),
    htmlContent: Type.Optional(
      Type.String({ description: 'The content of the comment with HTML formatting.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the comment.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "drive#comment".',
        default: 'drive#comment',
      }),
    ),
    modifiedTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The last time the comment or any of its replies was modified (RFC 3339 date-time).',
      }),
    ),
    quotedFileContent: Type.Optional(
      Type.Object(
        {
          mimeType: Type.Optional(
            Type.String({ description: 'The MIME type of the quoted content.' }),
          ),
          value: Type.Optional(
            Type.String({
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
    replies: Type.Optional(
      Type.Array(ReplySchema, {
        description: 'The full list of replies to the comment in chronological order.',
      }),
    ),
    resolved: Type.Optional(
      Type.Boolean({ description: 'Whether the comment has been resolved by one of its replies.' }),
    ),
  },
  { ref: 'Comment', description: 'A comment on a file.' },
)

export type Comment = Static<typeof CommentSchema>

export const CommentListSchema = Type.Object(
  {
    comments: Type.Optional(
      Type.Array(CommentSchema, {
        description:
          'The list of comments. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "drive#commentList".',
        default: 'drive#commentList',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The page token for the next page of comments. This will be absent if the end of the comments list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results.',
      }),
    ),
  },
  { ref: 'CommentList', description: 'A list of comments on a file.' },
)

export type CommentList = Static<typeof CommentListSchema>

export const DriveListSchema = Type.Object(
  {
    drives: Type.Optional(
      Type.Array(DriveSchema, {
        description:
          'The list of shared drives. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "drive#driveList".',
        default: 'drive#driveList',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The page token for the next page of shared drives. This will be absent if the end of the list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results.',
      }),
    ),
  },
  { ref: 'DriveList', description: 'A list of shared drives.' },
)

export type DriveList = Static<typeof DriveListSchema>

export const FileListSchema = Type.Object(
  {
    files: Type.Optional(
      Type.Array(FileSchema, {
        description:
          'The list of files. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
      }),
    ),
    incompleteSearch: Type.Optional(
      Type.Boolean({
        description:
          'Whether the search process was incomplete. If true, then some search results may be missing, since all documents were not searched. This may occur when searching multiple drives with the "allDrives" corpora, but all corpora could not be searched. When this happens, it is suggested that clients narrow their query by choosing a different corpus such as "user" or "drive".',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "drive#fileList".',
        default: 'drive#fileList',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The page token for the next page of files. This will be absent if the end of the files list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results.',
      }),
    ),
  },
  { ref: 'FileList', description: 'A list of files.' },
)

export type FileList = Static<typeof FileListSchema>

export const GeneratedIdsSchema = Type.Object(
  {
    ids: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The IDs generated for the requesting user in the specified space.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "drive#generatedIds".',
        default: 'drive#generatedIds',
      }),
    ),
    space: Type.Optional(
      Type.String({ description: 'The type of file that can be created with these IDs.' }),
    ),
  },
  {
    ref: 'GeneratedIds',
    description: 'A list of generated file IDs which can be provided in create requests.',
  },
)

export type GeneratedIds = Static<typeof GeneratedIdsSchema>

export const LabelFieldModificationSchema = Type.Object(
  {
    fieldId: Type.Optional(Type.String({ description: 'The ID of the Field to be modified.' })),
    kind: Type.Optional(
      Type.String({
        description: 'This is always drive#labelFieldModification.',
        default: 'drive#labelFieldModification',
      }),
    ),
    setDateValues: Type.Optional(
      Type.Array(Type.String({ format: 'date' }), {
        description:
          'Replaces a dateString field with these new values. The values must be strings in the RFC 3339 full-date format: YYYY-MM-DD.',
      }),
    ),
    setIntegerValues: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Replaces an integer field with these new values.',
      }),
    ),
    setSelectionValues: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Replaces a selection field with these new values.',
      }),
    ),
    setTextValues: Type.Optional(
      Type.Array(Type.String(), { description: 'Replaces a text field with these new values.' }),
    ),
    setUserValues: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Replaces a user field with these new values. The values must be valid email addresses.',
      }),
    ),
    unsetValues: Type.Optional(Type.Boolean({ description: 'Unsets the values for this field.' })),
  },
  { ref: 'LabelFieldModification', description: "A modification to a label's field." },
)

export type LabelFieldModification = Static<typeof LabelFieldModificationSchema>

export const LabelListSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({ description: 'This is always drive#labelList', default: 'drive#labelList' }),
    ),
    labels: Type.Optional(Type.Array(LabelSchema, { description: 'The list of labels.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The page token for the next page of labels. This field will be absent if the end of the list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results.',
      }),
    ),
  },
  { ref: 'LabelList', description: 'A list of labels.' },
)

export type LabelList = Static<typeof LabelListSchema>

export const LabelModificationSchema = Type.Object(
  {
    fieldModifications: Type.Optional(
      Type.Array(LabelFieldModificationSchema, {
        description: "The list of modifications to this label's fields.",
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'This is always drive#labelModification.',
        default: 'drive#labelModification',
      }),
    ),
    labelId: Type.Optional(Type.String({ description: 'The ID of the label to modify.' })),
    removeLabel: Type.Optional(
      Type.Boolean({ description: 'If true, the label will be removed from the file.' }),
    ),
  },
  {
    ref: 'LabelModification',
    description:
      'A modification to a label on a file. A LabelModification can be used to apply a label to a file, update an existing label on a file, or remove a label from a file.',
  },
)

export type LabelModification = Static<typeof LabelModificationSchema>

export const ModifyLabelsRequestSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description: 'This is always drive#modifyLabelsRequest',
        default: 'drive#modifyLabelsRequest',
      }),
    ),
    labelModifications: Type.Optional(
      Type.Array(LabelModificationSchema, {
        description: 'The list of modifications to apply to the labels on the file.',
      }),
    ),
  },
  {
    ref: 'ModifyLabelsRequest',
    description:
      'A request to modify the set of labels on a file. This request may contain many modifications that will either all succeed or all fail transactionally.',
  },
)

export type ModifyLabelsRequest = Static<typeof ModifyLabelsRequestSchema>

export const ModifyLabelsResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description: 'This is always drive#modifyLabelsResponse',
        default: 'drive#modifyLabelsResponse',
      }),
    ),
    modifiedLabels: Type.Optional(
      Type.Array(LabelSchema, {
        description: 'The list of labels which were added or updated by the request.',
      }),
    ),
  },
  {
    ref: 'ModifyLabelsResponse',
    description:
      'Response to a ModifyLabels request. This contains only those labels which were added or updated by the request.',
  },
)

export type ModifyLabelsResponse = Static<typeof ModifyLabelsResponseSchema>

export const PermissionListSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "drive#permissionList".',
        default: 'drive#permissionList',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The page token for the next page of permissions. This field will be absent if the end of the permissions list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results.',
      }),
    ),
    permissions: Type.Optional(
      Type.Array(PermissionSchema, {
        description:
          'The list of permissions. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
      }),
    ),
  },
  { ref: 'PermissionList', description: 'A list of permissions for a file.' },
)

export type PermissionList = Static<typeof PermissionListSchema>

export const ReplyListSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "drive#replyList".',
        default: 'drive#replyList',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The page token for the next page of replies. This will be absent if the end of the replies list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results.',
      }),
    ),
    replies: Type.Optional(
      Type.Array(ReplySchema, {
        description:
          'The list of replies. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
      }),
    ),
  },
  { ref: 'ReplyList', description: 'A list of replies to a comment on a file.' },
)

export type ReplyList = Static<typeof ReplyListSchema>

export const RevisionSchema = Type.Object(
  {
    exportLinks: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({ description: 'A mapping from export format to URL' }),
        { description: 'Links for exporting Docs Editors files to specific formats.' },
      ),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the revision.' })),
    keepForever: Type.Optional(
      Type.Boolean({
        description:
          'Whether to keep this revision forever, even if it is no longer the head revision. If not set, the revision will be automatically purged 30 days after newer content is uploaded. This can be set on a maximum of 200 revisions for a file.\nThis field is only applicable to files with binary content in Drive.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "drive#revision".',
        default: 'drive#revision',
      }),
    ),
    lastModifyingUser: Type.Optional(UserSchema),
    md5Checksum: Type.Optional(
      Type.String({
        description:
          "The MD5 checksum of the revision's content. This is only applicable to files with binary content in Drive.",
      }),
    ),
    mimeType: Type.Optional(Type.String({ description: 'The MIME type of the revision.' })),
    modifiedTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The last time the revision was modified (RFC 3339 date-time).',
      }),
    ),
    originalFilename: Type.Optional(
      Type.String({
        description:
          'The original filename used to create this revision. This is only applicable to files with binary content in Drive.',
      }),
    ),
    publishAuto: Type.Optional(
      Type.Boolean({
        description:
          'Whether subsequent revisions will be automatically republished. This is only applicable to Docs Editors files.',
      }),
    ),
    published: Type.Optional(
      Type.Boolean({
        description:
          'Whether this revision is published. This is only applicable to Docs Editors files.',
      }),
    ),
    publishedLink: Type.Optional(
      Type.String({
        description:
          'A link to the published revision. This is only populated for Google Sites files.',
      }),
    ),
    publishedOutsideDomain: Type.Optional(
      Type.Boolean({
        description:
          'Whether this revision is published outside the domain. This is only applicable to Docs Editors files.',
      }),
    ),
    size: Type.Optional(
      Type.String({
        description:
          "The size of the revision's content in bytes. This is only applicable to files with binary content in Drive.",
      }),
    ),
  },
  { ref: 'Revision', description: 'The metadata for a revision to a file.' },
)

export type Revision = Static<typeof RevisionSchema>

export const RevisionListSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "drive#revisionList".',
        default: 'drive#revisionList',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The page token for the next page of revisions. This will be absent if the end of the revisions list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results.',
      }),
    ),
    revisions: Type.Optional(
      Type.Array(RevisionSchema, {
        description:
          'The list of revisions. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
      }),
    ),
  },
  { ref: 'RevisionList', description: 'A list of revisions of a file.' },
)

export type RevisionList = Static<typeof RevisionListSchema>

export const StartPageTokenSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "drive#startPageToken".',
        default: 'drive#startPageToken',
      }),
    ),
    startPageToken: Type.Optional(
      Type.String({ description: 'The starting page token for listing changes.' }),
    ),
  },
  { ref: 'StartPageToken' },
)

export type StartPageToken = Static<typeof StartPageTokenSchema>

export const TeamDriveListSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "drive#teamDriveList".',
        default: 'drive#teamDriveList',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The page token for the next page of Team Drives. This will be absent if the end of the Team Drives list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results.',
      }),
    ),
    teamDrives: Type.Optional(
      Type.Array(TeamDriveSchema, {
        description:
          'The list of Team Drives. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
      }),
    ),
  },
  { ref: 'TeamDriveList', description: 'A list of Team Drives.' },
)

export type TeamDriveList = Static<typeof TeamDriveListSchema>

export const AltParamsSchema = resolver(toStandardSchemaV1(Type.Literal('json')))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserIpParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
