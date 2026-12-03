import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const UserSchema = type({
  'displayName?': type('string').describe('A plain text displayable name for this user.'),
  'emailAddress?': type('string').describe(
    'The email address of the user. This may not be present in certain contexts if the user has not made their email address visible to the requester.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "drive#user".',
  ),
  'me?': type('boolean').describe('Whether this user is the requesting user.'),
  'permissionId?': type('string').describe("The user's ID as visible in Permission resources."),
  'photoLink?': type('string').describe("A link to the user's profile photo, if available."),
}).describe('Information about a Drive user.')

export type User = typeof UserSchema.infer

export const AboutSchema = type({
  'appInstalled?': type('boolean').describe('Whether the user has installed the requesting app.'),
  'canCreateDrives?': type('boolean').describe('Whether the user can create shared drives.'),
  'canCreateTeamDrives?': type('boolean').describe('Deprecated - use canCreateDrives instead.'),
  'driveThemes?': type(
    type({
      'backgroundImageLink?': type('string').describe("A link to this theme's background image."),
      'colorRgb?': type('string').describe('The color of this theme as an RGB hex string.'),
      'id?': type('string').describe('The ID of the theme.'),
    }),
  )
    .array()
    .describe('A list of themes that are supported for shared drives.'),
  'exportFormats?': type({ '[string]': 'string[]' }).describe(
    'A map of source MIME type to possible targets for all supported exports.',
  ),
  'folderColorPalette?': type('string[]').describe(
    'The currently supported folder colors as RGB hex strings.',
  ),
  'importFormats?': type({ '[string]': 'string[]' }).describe(
    'A map of source MIME type to possible targets for all supported imports.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "drive#about".',
  ),
  'maxImportSizes?': type({ '[string]': 'string' }).describe(
    'A map of maximum import sizes by MIME type, in bytes.',
  ),
  'maxUploadSize?': type('string').describe('The maximum upload size in bytes.'),
  'storageQuota?': type({
    'limit?': type('string').describe(
      'The usage limit, if applicable. This will not be present if the user has unlimited storage.',
    ),
    'usage?': type('string').describe('The total usage across all services.'),
    'usageInDrive?': type('string').describe('The usage by all files in Google Drive.'),
    'usageInDriveTrash?': type('string').describe('The usage by trashed files in Google Drive.'),
  }).describe("The user's storage quota limits and usage. All fields are measured in bytes."),
  'teamDriveThemes?': type(
    type({
      'backgroundImageLink?': type('string').describe(
        'Deprecated - use driveThemes/backgroundImageLink instead.',
      ),
      'colorRgb?': type('string').describe('Deprecated - use driveThemes/colorRgb instead.'),
      'id?': type('string').describe('Deprecated - use driveThemes/id instead.'),
    }),
  )
    .array()
    .describe('Deprecated - use driveThemes instead.'),
  'user?': UserSchema.describe('The authenticated user.'),
}).describe("Information about the user, the user's Drive, and system capabilities.")

export type About = typeof AboutSchema.infer

export const DriveSchema = type({
  'backgroundImageFile?': type({
    'id?': type('string').describe(
      'The ID of an image file in Google Drive to use for the background image.',
    ),
    'width?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe(
        'The width of the cropped image in the closed range of 0 to 1. This value represents the width of the cropped image divided by the width of the entire image. The height is computed by applying a width to height aspect ratio of 80 to 9. The resulting image must be at least 1280 pixels wide and 144 pixels high.',
      ),
    'xCoordinate?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe(
        'The X coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the horizontal distance from the left side of the entire image to the left side of the cropping area divided by the width of the entire image.',
      ),
    'yCoordinate?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe(
        'The Y coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the vertical distance from the top side of the entire image to the top side of the cropping area divided by the height of the entire image.',
      ),
  }).describe(
    "An image file and cropping parameters from which a background image for this shared drive is set. This is a write-only field; it can only be set on drive.drives.update requests that don't set themeId. When specified, all fields of the backgroundImageFile must be set.",
  ),
  'backgroundImageLink?': type('string').describe(
    "A short-lived link to this shared drive's background image.",
  ),
  'capabilities?': type({
    'canAddChildren?': type('boolean').describe(
      'Whether the current user can add children to folders in this shared drive.',
    ),
    'canChangeCopyRequiresWriterPermissionRestriction?': type('boolean').describe(
      'Whether the current user can change the copyRequiresWriterPermission restriction of this shared drive.',
    ),
    'canChangeDomainUsersOnlyRestriction?': type('boolean').describe(
      'Whether the current user can change the domainUsersOnly restriction of this shared drive.',
    ),
    'canChangeDriveBackground?': type('boolean').describe(
      'Whether the current user can change the background of this shared drive.',
    ),
    'canChangeDriveMembersOnlyRestriction?': type('boolean').describe(
      'Whether the current user can change the driveMembersOnly restriction of this shared drive.',
    ),
    'canChangeSharingFoldersRequiresOrganizerPermissionRestriction?': type('boolean').describe(
      'Whether the current user can change the sharingFoldersRequiresOrganizerPermission restriction of this shared drive.',
    ),
    'canComment?': type('boolean').describe(
      'Whether the current user can comment on files in this shared drive.',
    ),
    'canCopy?': type('boolean').describe(
      'Whether the current user can copy files in this shared drive.',
    ),
    'canDeleteChildren?': type('boolean').describe(
      'Whether the current user can delete children from folders in this shared drive.',
    ),
    'canDeleteDrive?': type('boolean').describe(
      'Whether the current user can delete this shared drive. Attempting to delete the shared drive may still fail if there are untrashed items inside the shared drive.',
    ),
    'canDownload?': type('boolean').describe(
      'Whether the current user can download files in this shared drive.',
    ),
    'canEdit?': type('boolean').describe(
      'Whether the current user can edit files in this shared drive',
    ),
    'canListChildren?': type('boolean').describe(
      'Whether the current user can list the children of folders in this shared drive.',
    ),
    'canManageMembers?': type('boolean').describe(
      'Whether the current user can add members to this shared drive or remove them or change their role.',
    ),
    'canReadRevisions?': type('boolean').describe(
      'Whether the current user can read the revisions resource of files in this shared drive.',
    ),
    'canRename?': type('boolean').describe(
      'Whether the current user can rename files or folders in this shared drive.',
    ),
    'canRenameDrive?': type('boolean').describe(
      'Whether the current user can rename this shared drive.',
    ),
    'canResetDriveRestrictions?': type('boolean').describe(
      'Whether the current user can reset the shared drive restrictions to defaults.',
    ),
    'canShare?': type('boolean').describe(
      'Whether the current user can share files or folders in this shared drive.',
    ),
    'canTrashChildren?': type('boolean').describe(
      'Whether the current user can trash children from folders in this shared drive.',
    ),
  }).describe('Capabilities the current user has on this shared drive.'),
  'colorRgb?': type('string').describe(
    "The color of this shared drive as an RGB hex string. It can only be set on drive.drives.update requests that don't set themeId.",
  ),
  'createdTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which the shared drive was created (RFC 3339 date-time).'),
  'hidden?': type('boolean').describe('Whether the shared drive is hidden from default view.'),
  'id?': type('string').describe(
    'The ID of this shared drive which is also the ID of the top level folder of this shared drive.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "drive#drive".',
  ),
  'name?': type('string').describe('The name of this shared drive.'),
  'orgUnitId?': type('string').describe(
    'The organizational unit of this shared drive. This field is only populated on drives.list responses when the useDomainAdminAccess parameter is set to true.',
  ),
  'restrictions?': type({
    'adminManagedRestrictions?': type('boolean').describe(
      'Whether administrative privileges on this shared drive are required to modify restrictions.',
    ),
    'copyRequiresWriterPermission?': type('boolean').describe(
      'Whether the options to copy, print, or download files inside this shared drive, should be disabled for readers and commenters. When this restriction is set to true, it will override the similarly named field to true for any file inside this shared drive.',
    ),
    'domainUsersOnly?': type('boolean').describe(
      'Whether access to this shared drive and items inside this shared drive is restricted to users of the domain to which this shared drive belongs. This restriction may be overridden by other sharing policies controlled outside of this shared drive.',
    ),
    'driveMembersOnly?': type('boolean').describe(
      'Whether access to items inside this shared drive is restricted to its members.',
    ),
    'sharingFoldersRequiresOrganizerPermission?': type('boolean').describe(
      'If true, only users with the organizer role can share folders. If false, users with either the organizer role or the file organizer role can share folders.',
    ),
  }).describe(
    'A set of restrictions that apply to this shared drive or items inside this shared drive.',
  ),
  'themeId?': type('string').describe(
    "The ID of the theme from which the background image and color are set. The set of possible driveThemes can be retrieved from a drive.about.get response. When not specified on a drive.drives.create request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set colorRgb or backgroundImageFile.",
  ),
}).describe('Representation of a shared drive.')

export type Drive = typeof DriveSchema.infer

export const ContentRestrictionSchema = type({
  'readOnly?': type('boolean').describe(
    'Whether the content of the file is read-only. If a file is read-only, a new revision of the file may not be added, comments may not be added or modified, and the title of the file may not be modified.',
  ),
  'reason?': type('string').describe(
    'Reason for why the content of the file is restricted. This is only mutable on requests that also set readOnly=true.',
  ),
  'restrictingUser?': UserSchema.describe(
    'The user who set the content restriction. Only populated if readOnly is true.',
  ),
  'restrictionTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time at which the content restriction was set (formatted RFC 3339 timestamp). Only populated if readOnly is true.',
  ),
  'type?': type('string').describe(
    'The type of the content restriction. Currently the only possible value is globalContentRestriction.',
  ),
}).describe('A restriction for accessing the content of the file.')

export type ContentRestriction = typeof ContentRestrictionSchema.infer

export const LabelFieldSchema = type({
  'dateString?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .array()
    .describe('Only present if valueType is dateString. RFC 3339 formatted date: YYYY-MM-DD.'),
  'id?': type('string').describe('The identifier of this field.'),
  'integer?': type('string[]').describe('Only present if valueType is integer.'),
  'kind?': type('string').describe('This is always drive#labelField.'),
  'selection?': type('string[]').describe('Only present if valueType is selection.'),
  'text?': type('string[]').describe('Only present if valueType is text.'),
  'user?': type(UserSchema).array().describe('Only present if valueType is user.'),
  'valueType?': type('string').describe(
    'The field type. While new values may be supported in the future, the following are currently allowed:  \n- dateString \n- integer \n- selection \n- text \n- user',
  ),
}).describe('Representation of a label field.')

export type LabelField = typeof LabelFieldSchema.infer

export const LabelSchema = type({
  'fields?': type({ '[string]': LabelFieldSchema }).describe(
    "A map of the label's fields keyed by the field ID.",
  ),
  'id?': type('string').describe('The ID of the label.'),
  'kind?': type('string').describe('This is always drive#label'),
  'revisionId?': type('string').describe('The revision ID of the label.'),
}).describe('Representation of a label and its fields.')

export type Label = typeof LabelSchema.infer

export const PermissionSchema = type({
  'allowFileDiscovery?': type('boolean').describe(
    'Whether the permission allows the file to be discovered through search. This is only applicable for permissions of type domain or anyone.',
  ),
  'deleted?': type('boolean').describe(
    'Whether the account associated with this permission has been deleted. This field only pertains to user and group permissions.',
  ),
  'displayName?': type('string').describe(
    'The "pretty" name of the value of the permission. The following is a list of examples for each type of permission:  \n- user - User\'s full name, as defined for their Google Account, such as "Joe Smith." \n- group - Name of the Google Group, such as "The Company Administrators." \n- domain - String domain name, such as "your-company.com." \n- anyone - No displayName is present.',
  ),
  'domain?': type('string').describe(
    'The domain to which this permission refers. The following options are currently allowed:  \n- The entire domain, such as "your-company.com." \n- A target audience, such as "ID.audience.googledomains.com."',
  ),
  'emailAddress?': type('string').describe(
    'The email address of the user or group to which this permission refers.',
  ),
  'expirationTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time at which this permission will expire (RFC 3339 date-time). Expiration times have the following restrictions:  \n- They cannot be set on shared drive items. \n- They can only be set on user and group permissions. \n- The time must be in the future. \n- The time cannot be more than one year in the future.',
  ),
  'id?': type('string').describe(
    'The ID of this permission. This is a unique identifier for the grantee, and is published in User resources as permissionId. IDs should be treated as opaque values.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "drive#permission".',
  ),
  'pendingOwner?': type('boolean').describe(
    "Whether the account associated with this permission is a pending owner. Only populated for user type permissions for files that aren't in a shared drive.",
  ),
  'permissionDetails?': type(
    type({
      'inherited?': type('boolean').describe(
        'Whether this permission is inherited. This field is always populated. This is an output-only field.',
      ),
      'inheritedFrom?': type('string').describe(
        'The ID of the item from which this permission is inherited. This is an output-only field.',
      ),
      'permissionType?': type('string').describe(
        'The permission type for this user. While new values may be added in future, the following are currently allowed:  \n- file \n- member',
      ),
      'role?': type('string').describe(
        'The primary role for this user. While new values may be added in the future, the following are currently allowed:  \n- organizer \n- fileOrganizer \n- writer \n- commenter \n- reader',
      ),
    }),
  )
    .array()
    .describe(
      "Details of whether the permissions on this shared drive item are inherited or are directly on this item. This is an output-only field that's present only for shared drive items.",
    ),
  'photoLink?': type('string').describe("A link to the user's profile photo, if available."),
  'role?': type('string').describe(
    'The role granted by this permission. While new values may be supported in the future, the following are currently allowed:  \n- owner \n- organizer \n- fileOrganizer \n- writer \n- commenter \n- reader',
  ),
  'teamDrivePermissionDetails?': type(
    type({
      'inherited?': type('boolean').describe(
        'Deprecated - use permissionDetails/inherited instead.',
      ),
      'inheritedFrom?': type('string').describe(
        'Deprecated - use permissionDetails/inheritedFrom instead.',
      ),
      'role?': type('string').describe('Deprecated - use permissionDetails/role instead.'),
      'teamDrivePermissionType?': type('string').describe(
        'Deprecated - use permissionDetails/permissionType instead.',
      ),
    }),
  )
    .array()
    .describe('Deprecated - use permissionDetails instead.'),
  'type?': type('string').describe(
    "The type of the grantee. Valid values are:  \n- user \n- group \n- domain \n- anyone  When creating a permission, if type is user or group, you must provide an emailAddress for the user or group. When type is domain, you must provide a domain. There isn't extra information required for the anyone type.",
  ),
  'view?': type('string').describe(
    'Indicates the view for this permission. Only populated for permissions that belong to a view. published is the only supported value.',
  ),
}).describe(
  'A permission for a file. A permission grants a user, group, domain, or the world access to a file or a folder hierarchy.',
)

export type Permission = typeof PermissionSchema.infer

export const FileSchema = type({
  'appProperties?': type({ '[string]': 'string' }).describe(
    'A collection of arbitrary key-value pairs that are private to the requesting app.\nEntries with null values are cleared in update and copy requests. These properties can only be retrieved using an authenticated request. An authenticated request uses an access token obtained with an OAuth 2 client ID. You cannot use an API key to retrieve private properties.',
  ),
  'capabilities?': type({
    'canAcceptOwnership?': type('boolean').describe(
      'Whether the current user is the pending owner of the file. Not populated for shared drive files.',
    ),
    'canAddChildren?': type('boolean').describe(
      "Whether the current user can add children to this folder. This is always false when the item isn't a folder.",
    ),
    'canAddFolderFromAnotherDrive?': type('boolean').describe(
      "Whether the current user can add a folder from another drive (different shared drive or My Drive) to this folder. This is false when the item isn't a folder. Only populated for items in shared drives.",
    ),
    'canAddMyDriveParent?': type('boolean').describe(
      'Whether the current user can add a parent for the item without removing an existing parent in the same request. Not populated for shared drive files.',
    ),
    'canChangeCopyRequiresWriterPermission?': type('boolean').describe(
      'Whether the current user can change the copyRequiresWriterPermission restriction of this file.',
    ),
    'canChangeSecurityUpdateEnabled?': type('boolean').describe(
      'Whether the current user can change the securityUpdateEnabled field on link share metadata.',
    ),
    'canChangeViewersCanCopyContent?': type('boolean').describe('Deprecated'),
    'canComment?': type('boolean').describe('Whether the current user can comment on this file.'),
    'canCopy?': type('boolean').describe(
      "Whether the current user can copy this file. For an item in a shared drive, whether the current user can copy non-folder descendants of this item, or this item itself if it's not a folder.",
    ),
    'canDelete?': type('boolean').describe('Whether the current user can delete this file.'),
    'canDeleteChildren?': type('boolean').describe(
      "Whether the current user can delete children of this folder. This is false when the item isn't a folder. Only populated for items in shared drives.",
    ),
    'canDownload?': type('boolean').describe('Whether the current user can download this file.'),
    'canEdit?': type('boolean').describe(
      'Whether the current user can edit this file. Other factors might limit the type of changes a user can make to a file. For example, see canChangeCopyRequiresWriterPermission or canModifyContent.',
    ),
    'canListChildren?': type('boolean').describe(
      "Whether the current user can list the children of this folder. This is always false when the item isn't a folder.",
    ),
    'canModifyContent?': type('boolean').describe(
      'Whether the current user can modify the content of this file.',
    ),
    'canModifyContentRestriction?': type('boolean').describe(
      'Whether the current user can modify restrictions on content of this file.',
    ),
    'canModifyLabels?': type('boolean').describe(
      'Whether the current user can modify the labels on this file.',
    ),
    'canMoveChildrenOutOfDrive?': type('boolean').describe(
      "Whether the current user can move children of this folder outside of the shared drive. This is false when the item isn't a folder. Only populated for items in shared drives.",
    ),
    'canMoveChildrenOutOfTeamDrive?': type('boolean').describe(
      'Deprecated - use canMoveChildrenOutOfDrive instead.',
    ),
    'canMoveChildrenWithinDrive?': type('boolean').describe(
      "Whether the current user can move children of this folder within this shared drive or My Drive. This is false when the item isn't a folder. Note that a request to move the child might still fail depending on the current user's access to the child and to the destination folder.",
    ),
    'canMoveChildrenWithinTeamDrive?': type('boolean').describe(
      'Deprecated - use canMoveChildrenWithinDrive instead.',
    ),
    'canMoveItemIntoTeamDrive?': type('boolean').describe(
      'Deprecated - use canMoveItemOutOfDrive instead.',
    ),
    'canMoveItemOutOfDrive?': type('boolean').describe(
      "Whether the current user can move this item outside of this shared drive or My Drive by changing its parent. Note that a request to change the parent of the item might still fail depending on the new parent that's being added.",
    ),
    'canMoveItemOutOfTeamDrive?': type('boolean').describe(
      'Deprecated - use canMoveItemOutOfDrive instead.',
    ),
    'canMoveItemWithinDrive?': type('boolean').describe(
      "Whether the current user can move this item within this shared drive or My Drive. Note that a request to change the parent of the item might still fail depending on the new parent that's being added and the parent that's being removed.",
    ),
    'canMoveItemWithinTeamDrive?': type('boolean').describe(
      'Deprecated - use canMoveItemWithinDrive instead.',
    ),
    'canMoveTeamDriveItem?': type('boolean').describe(
      'Deprecated - use canMoveItemWithinDrive or canMoveItemOutOfDrive instead.',
    ),
    'canReadDrive?': type('boolean').describe(
      'Whether the current user can read the shared drive to which this file belongs. Only populated for items in shared drives.',
    ),
    'canReadLabels?': type('boolean').describe(
      'Whether the current user can read the labels on this file.',
    ),
    'canReadRevisions?': type('boolean').describe(
      "Whether the current user can read the revisions resource of this file. For a shared drive item, whether revisions of non-folder descendants of this item, or this item itself if it's not a folder, can be read.",
    ),
    'canReadTeamDrive?': type('boolean').describe('Deprecated - use canReadDrive instead.'),
    'canRemoveChildren?': type('boolean').describe(
      "Whether the current user can remove children from this folder. This is always false when the item isn't a folder. For a folder in a shared drive, use canDeleteChildren or canTrashChildren instead.",
    ),
    'canRemoveMyDriveParent?': type('boolean').describe(
      'Whether the current user can remove a parent from the item without adding another parent in the same request. Not populated for shared drive files.',
    ),
    'canRename?': type('boolean').describe('Whether the current user can rename this file.'),
    'canShare?': type('boolean').describe(
      'Whether the current user can modify the sharing settings for this file.',
    ),
    'canTrash?': type('boolean').describe('Whether the current user can move this file to trash.'),
    'canTrashChildren?': type('boolean').describe(
      "Whether the current user can trash children of this folder. This is false when the item isn't a folder. Only populated for items in shared drives.",
    ),
    'canUntrash?': type('boolean').describe(
      'Whether the current user can restore this file from trash.',
    ),
  }).describe(
    'Capabilities the current user has on this file. Each capability corresponds to a fine-grained action that a user can take.',
  ),
  'contentHints?': type({
    'indexableText?': type('string').describe(
      'Text to be indexed for the file to improve fullText queries. This is limited to 128 KB in length and might contain HTML elements. For more information, see Manage file metadata.',
    ),
    'thumbnail?': type({
      'image?': type('string').describe(
        'The thumbnail data encoded with URL-safe Base64 (RFC 4648 section 5).',
      ),
      'mimeType?': type('string').describe('The MIME type of the thumbnail.'),
    }).describe(
      'A thumbnail for the file. This will only be used if Google Drive cannot generate a standard thumbnail.',
    ),
  }).describe(
    'Additional information about the content of the file. These fields are never populated in responses.',
  ),
  'contentRestrictions?': type(ContentRestrictionSchema)
    .array()
    .describe(
      'Restrictions for accessing the content of the file. Only populated if such a restriction exists.',
    ),
  'copyRequiresWriterPermission?': type('boolean').describe(
    'Whether the options to copy, print, or download this file, should be disabled for readers and commenters.',
  ),
  'createdTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which the file was created (RFC 3339 date-time).'),
  'description?': type('string').describe('A short description of the file.'),
  'driveId?': type('string').describe(
    'ID of the shared drive the file resides in. Only populated for items in shared drives.',
  ),
  'explicitlyTrashed?': type('boolean').describe(
    'Whether the file has been explicitly trashed, as opposed to recursively trashed from a parent folder.',
  ),
  'exportLinks?': type({
    '[string]': type('string').describe('A mapping from export format to URL'),
  }).describe('Links for exporting Docs Editors files to specific formats.'),
  'fileExtension?': type('string').describe(
    'The final component of fullFileExtension. This is only available for files with binary content in Google Drive.',
  ),
  'folderColorRgb?': type('string').describe(
    'The color for a folder or shortcut to a folder as an RGB hex string. The supported colors are published in the folderColorPalette field of the About resource.\nIf an unsupported color is specified, the closest color in the palette will be used instead.',
  ),
  'fullFileExtension?': type('string').describe(
    'The full file extension extracted from the name field. Can contain multiple concatenated extensions, such as "tar.gz". This is only available for files with binary content in Google Drive.\nThis is automatically updated when the name field changes, however it\'s not cleared if the new name does not contain a valid extension.',
  ),
  'hasAugmentedPermissions?': type('boolean').describe(
    'Whether there are permissions directly on this file. This field is only populated for items in shared drives.',
  ),
  'hasThumbnail?': type('boolean').describe(
    'Whether this file has a thumbnail. This does not indicate whether the requesting app has access to the thumbnail. To check access, look for the presence of the thumbnailLink field.',
  ),
  'headRevisionId?': type('string').describe(
    "The ID of the file's head revision. This is only available for files with binary content in Google Drive.",
  ),
  'iconLink?': type('string').describe("A static, unauthenticated link to the file's icon."),
  'id?': type('string').describe('The ID of the file.'),
  'imageMediaMetadata?': type({
    'aperture?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('The aperture used to create the photo (f-number).'),
    'cameraMake?': type('string').describe('The make of the camera used to create the photo.'),
    'cameraModel?': type('string').describe('The model of the camera used to create the photo.'),
    'colorSpace?': type('string').describe('The color space of the photo.'),
    'exposureBias?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('The exposure bias of the photo (APEX value).'),
    'exposureMode?': type('string').describe('The exposure mode used to create the photo.'),
    'exposureTime?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('The length of the exposure, in seconds.'),
    'flashUsed?': type('boolean').describe('Whether a flash was used to create the photo.'),
    'focalLength?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('The focal length used to create the photo, in millimeters.'),
    'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The height of the image in pixels.',
    ),
    'isoSpeed?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The ISO speed used to create the photo.',
    ),
    'lens?': type('string').describe('The lens used to create the photo.'),
    'location?': type({
      'altitude?': type('number').describe('The altitude stored in the image.'),
      'latitude?': type('number').describe('The latitude stored in the image.'),
      'longitude?': type('number').describe('The longitude stored in the image.'),
    }).describe('Geographic location information stored in the image.'),
    'maxApertureValue?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe(
        'The smallest f-number of the lens at the focal length used to create the photo (APEX value).',
      ),
    'meteringMode?': type('string').describe('The metering mode used to create the photo.'),
    'rotation?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The number of clockwise 90-degree rotations applied from the image's original orientation.",
    ),
    'sensor?': type('string').describe('The type of sensor used to create the photo.'),
    'subjectDistance?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('The distance to the subject of the photo, in meters.'),
    'time?': type('string').describe('The date and time the photo was taken (EXIF DateTime).'),
    'whiteBalance?': type('string').describe('The white balance mode used to create the photo.'),
    'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The width of the image in pixels.',
    ),
  }).describe('Additional metadata about image media, if available.'),
  'isAppAuthorized?': type('boolean').describe(
    'Whether the requesting app created or opened the file.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "drive#file".',
  ),
  'labelInfo?': type({
    'labels?': type(LabelSchema)
      .array()
      .describe(
        'The set of labels on the file as requested by the label IDs in the includeLabels parameter. By default, no labels are returned.',
      ),
  }).describe('An overview of the labels on the file.'),
  'lastModifyingUser?': UserSchema.describe('The last user to modify the file.'),
  'linkShareMetadata?': type({
    'securityUpdateEligible?': type('boolean').describe(
      'Whether the file is eligible for security update.',
    ),
    'securityUpdateEnabled?': type('boolean').describe(
      'Whether the security update is enabled for this file.',
    ),
  }).describe('Contains details about the link URLs that clients are using to refer to this item.'),
  'md5Checksum?': type('string').describe(
    'The MD5 checksum for the content of the file. This is only applicable to files with binary content in Google Drive.',
  ),
  'mimeType?': type('string').describe(
    'The MIME type of the file.\nGoogle Drive will attempt to automatically detect an appropriate value from uploaded content if no value is provided. The value cannot be changed unless a new revision is uploaded.\nIf a file is created with a Google Doc MIME type, the uploaded content will be imported if possible. The supported import formats are published in the About resource.',
  ),
  'modifiedByMe?': type('boolean').describe('Whether this user has modified the file.'),
  'modifiedByMeTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last time the user modified the file (RFC 3339 date-time).'),
  'modifiedTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The last time anyone modified the file (RFC 3339 date-time).\nNote that setting modifiedTime will also update modifiedByMeTime for the user.',
  ),
  'name?': type('string').describe(
    "The name of the file. This isn't necessarily unique within a folder. Note that for immutable items such as the top-level folders of shared drives, My Drive root folder, and Application Data folder the name is constant.",
  ),
  'originalFilename?': type('string').describe(
    'The original filename of the uploaded content if available, or else the original value of the name field. This is only available for files with binary content in Google Drive.',
  ),
  'ownedByMe?': type('boolean').describe(
    'Whether the user owns the file. Not populated for items in shared drives.',
  ),
  'owners?': type(UserSchema)
    .array()
    .describe(
      "The owner of this file. Only certain legacy files might have more than one owner. This field isn't populated for items in shared drives.",
    ),
  'parents?': type('string[]').describe(
    "The IDs of the parent folders that contain the file.\nIf not specified as part of a create request, the file will be placed directly in the user's My Drive folder. If not specified as part of a copy request, the file will inherit any discoverable parents of the source file. Update requests must use the addParents and removeParents parameters to modify the parents list.",
  ),
  'permissionIds?': type('string[]').describe(
    'List of permission IDs for users with access to this file.',
  ),
  'permissions?': type(PermissionSchema)
    .array()
    .describe(
      'The full list of permissions for the file. This is only available if the requesting user can share the file. Not populated for items in shared drives.',
    ),
  'properties?': type({ '[string]': 'string' }).describe(
    'A collection of arbitrary key-value pairs that are visible to all apps.\nEntries with null values are cleared in update and copy requests.',
  ),
  'quotaBytesUsed?': type('string').describe(
    'The number of storage quota bytes used by the file. This includes the head revision as well as previous revisions with keepForever enabled.',
  ),
  'resourceKey?': type('string').describe('A key needed to access the item via a shared link.'),
  'sha1Checksum?': type('string').describe(
    "The SHA1 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it's not populated for Docs Editors or shortcut files.",
  ),
  'sha256Checksum?': type('string').describe(
    "The SHA256 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it's not populated for Docs Editors or shortcut files.",
  ),
  'shared?': type('boolean').describe(
    'Whether the file has been shared. Not populated for items in shared drives.',
  ),
  'sharedWithMeTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time at which the file was shared with the user, if applicable (RFC 3339 date-time).',
  ),
  'sharingUser?': UserSchema.describe(
    'The user who shared the file with the requesting user, if applicable.',
  ),
  'shortcutDetails?': type({
    'targetId?': type('string').describe('The ID of the file that this shortcut points to.'),
    'targetMimeType?': type('string').describe(
      "The MIME type of the file that this shortcut points to. The value of this field is a snapshot of the target's MIME type, captured when the shortcut is created.",
    ),
    'targetResourceKey?': type('string').describe('The ResourceKey for the target file.'),
  }).describe(
    'Shortcut file details. Only populated for shortcut files, which have the mimeType field set to application/vnd.google-apps.shortcut.',
  ),
  'size?': type('string').describe(
    "The size of the file's content in bytes. This field is populated for files with binary content stored in Google Drive and for Docs Editors files; it's not populated for shortcuts or folders.",
  ),
  'spaces?': type('string[]').describe(
    "The list of spaces that contain the file. The currently supported values are 'drive', 'appDataFolder' and 'photos'.",
  ),
  'starred?': type('boolean').describe('Whether the user has starred the file.'),
  'teamDriveId?': type('string').describe('Deprecated - use driveId instead.'),
  'thumbnailLink?': type('string').describe(
    "A short-lived link to the file's thumbnail, if available. Typically lasts on the order of hours. Only populated when the requesting app can access the file's content. If the file isn't shared publicly, the URL returned in Files.thumbnailLink must be fetched using a credentialed request.",
  ),
  'thumbnailVersion?': type('string').describe(
    'The thumbnail version for use in thumbnail cache invalidation.',
  ),
  'trashed?': type('boolean').describe(
    'Whether the file has been trashed, either explicitly or from a trashed parent folder. Only the owner can trash a file. The trashed item is excluded from all files.list responses returned for any user who does not own the file. However, all users with access to the file can see the trashed item metadata in an API response. All users with access can copy, download, export, and share the file.',
  ),
  'trashedTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time that the item was trashed (RFC 3339 date-time). Only populated for items in shared drives.',
  ),
  'trashingUser?': UserSchema.describe(
    'If the file has been explicitly trashed, the user who trashed it. Only populated for items in shared drives.',
  ),
  'version?': type('string').describe(
    'A monotonically increasing version number for the file. This reflects every change made to the file on the server, even those not visible to the user.',
  ),
  'videoMediaMetadata?': type({
    'durationMillis?': type('string').describe('The duration of the video in milliseconds.'),
    'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The height of the video in pixels.',
    ),
    'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The width of the video in pixels.',
    ),
  }).describe(
    'Additional metadata about video media. This might not be available immediately upon upload.',
  ),
  'viewedByMe?': type('boolean').describe('Whether this user has viewed the file.'),
  'viewedByMeTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last time the user viewed the file (RFC 3339 date-time).'),
  'viewersCanCopyContent?': type('boolean').describe(
    'Deprecated - use copyRequiresWriterPermission instead.',
  ),
  'webContentLink?': type('string').describe(
    'A link for downloading the content of the file in a browser. This is only available for files with binary content in Google Drive.',
  ),
  'webViewLink?': type('string').describe(
    'A link for opening the file in a relevant Google editor or viewer in a browser.',
  ),
  'writersCanShare?': type('boolean').describe(
    "Whether users with only writer permission can modify the file's permissions. Not populated for items in shared drives.",
  ),
}).describe('The metadata for a file.')

export type File = typeof FileSchema.infer

export const TeamDriveSchema = type({
  'backgroundImageFile?': type({
    'id?': type('string').describe(
      'The ID of an image file in Drive to use for the background image.',
    ),
    'width?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe(
        'The width of the cropped image in the closed range of 0 to 1. This value represents the width of the cropped image divided by the width of the entire image. The height is computed by applying a width to height aspect ratio of 80 to 9. The resulting image must be at least 1280 pixels wide and 144 pixels high.',
      ),
    'xCoordinate?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe(
        'The X coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the horizontal distance from the left side of the entire image to the left side of the cropping area divided by the width of the entire image.',
      ),
    'yCoordinate?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe(
        'The Y coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the vertical distance from the top side of the entire image to the top side of the cropping area divided by the height of the entire image.',
      ),
  }).describe(
    "An image file and cropping parameters from which a background image for this Team Drive is set. This is a write only field; it can only be set on drive.teamdrives.update requests that don't set themeId. When specified, all fields of the backgroundImageFile must be set.",
  ),
  'backgroundImageLink?': type('string').describe(
    "A short-lived link to this Team Drive's background image.",
  ),
  'capabilities?': type({
    'canAddChildren?': type('boolean').describe(
      'Whether the current user can add children to folders in this Team Drive.',
    ),
    'canChangeCopyRequiresWriterPermissionRestriction?': type('boolean').describe(
      'Whether the current user can change the copyRequiresWriterPermission restriction of this Team Drive.',
    ),
    'canChangeDomainUsersOnlyRestriction?': type('boolean').describe(
      'Whether the current user can change the domainUsersOnly restriction of this Team Drive.',
    ),
    'canChangeSharingFoldersRequiresOrganizerPermissionRestriction?': type('boolean').describe(
      'Whether the current user can change the sharingFoldersRequiresOrganizerPermission restriction of this Team Drive.',
    ),
    'canChangeTeamDriveBackground?': type('boolean').describe(
      'Whether the current user can change the background of this Team Drive.',
    ),
    'canChangeTeamMembersOnlyRestriction?': type('boolean').describe(
      'Whether the current user can change the teamMembersOnly restriction of this Team Drive.',
    ),
    'canComment?': type('boolean').describe(
      'Whether the current user can comment on files in this Team Drive.',
    ),
    'canCopy?': type('boolean').describe(
      'Whether the current user can copy files in this Team Drive.',
    ),
    'canDeleteChildren?': type('boolean').describe(
      'Whether the current user can delete children from folders in this Team Drive.',
    ),
    'canDeleteTeamDrive?': type('boolean').describe(
      'Whether the current user can delete this Team Drive. Attempting to delete the Team Drive may still fail if there are untrashed items inside the Team Drive.',
    ),
    'canDownload?': type('boolean').describe(
      'Whether the current user can download files in this Team Drive.',
    ),
    'canEdit?': type('boolean').describe(
      'Whether the current user can edit files in this Team Drive',
    ),
    'canListChildren?': type('boolean').describe(
      'Whether the current user can list the children of folders in this Team Drive.',
    ),
    'canManageMembers?': type('boolean').describe(
      'Whether the current user can add members to this Team Drive or remove them or change their role.',
    ),
    'canReadRevisions?': type('boolean').describe(
      'Whether the current user can read the revisions resource of files in this Team Drive.',
    ),
    'canRemoveChildren?': type('boolean').describe(
      'Deprecated - use canDeleteChildren or canTrashChildren instead.',
    ),
    'canRename?': type('boolean').describe(
      'Whether the current user can rename files or folders in this Team Drive.',
    ),
    'canRenameTeamDrive?': type('boolean').describe(
      'Whether the current user can rename this Team Drive.',
    ),
    'canResetTeamDriveRestrictions?': type('boolean').describe(
      'Whether the current user can reset the Team Drive restrictions to defaults.',
    ),
    'canShare?': type('boolean').describe(
      'Whether the current user can share files or folders in this Team Drive.',
    ),
    'canTrashChildren?': type('boolean').describe(
      'Whether the current user can trash children from folders in this Team Drive.',
    ),
  }).describe('Capabilities the current user has on this Team Drive.'),
  'colorRgb?': type('string').describe(
    'The color of this Team Drive as an RGB hex string. It can only be set on a drive.teamdrives.update request that does not set themeId.',
  ),
  'createdTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which the Team Drive was created (RFC 3339 date-time).'),
  'id?': type('string').describe(
    'The ID of this Team Drive which is also the ID of the top level folder of this Team Drive.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "drive#teamDrive".',
  ),
  'name?': type('string').describe('The name of this Team Drive.'),
  'orgUnitId?': type('string').describe(
    'The organizational unit of this shared drive. This field is only populated on drives.list responses when the useDomainAdminAccess parameter is set to true.',
  ),
  'restrictions?': type({
    'adminManagedRestrictions?': type('boolean').describe(
      'Whether administrative privileges on this Team Drive are required to modify restrictions.',
    ),
    'copyRequiresWriterPermission?': type('boolean').describe(
      'Whether the options to copy, print, or download files inside this Team Drive, should be disabled for readers and commenters. When this restriction is set to true, it will override the similarly named field to true for any file inside this Team Drive.',
    ),
    'domainUsersOnly?': type('boolean').describe(
      'Whether access to this Team Drive and items inside this Team Drive is restricted to users of the domain to which this Team Drive belongs. This restriction may be overridden by other sharing policies controlled outside of this Team Drive.',
    ),
    'sharingFoldersRequiresOrganizerPermission?': type('boolean').describe(
      'If true, only users with the organizer role can share folders. If false, users with either the organizer role or the file organizer role can share folders.',
    ),
    'teamMembersOnly?': type('boolean').describe(
      'Whether access to items inside this Team Drive is restricted to members of this Team Drive.',
    ),
  }).describe(
    'A set of restrictions that apply to this Team Drive or items inside this Team Drive.',
  ),
  'themeId?': type('string').describe(
    "The ID of the theme from which the background image and color will be set. The set of possible teamDriveThemes can be retrieved from a drive.about.get response. When not specified on a drive.teamdrives.create request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set colorRgb or backgroundImageFile.",
  ),
}).describe('Deprecated: use the drive collection instead.')

export type TeamDrive = typeof TeamDriveSchema.infer

export const ChangeSchema = type({
  'changeType?': type('string').describe(
    'The type of the change. Possible values are file and drive.',
  ),
  'drive?': DriveSchema.describe(
    'The updated state of the shared drive. Present if the changeType is drive, the user is still a member of the shared drive, and the shared drive has not been deleted.',
  ),
  'driveId?': type('string').describe('The ID of the shared drive associated with this change.'),
  'file?': FileSchema.describe(
    'The updated state of the file. Present if the type is file and the file has not been removed from this list of changes.',
  ),
  'fileId?': type('string').describe('The ID of the file which has changed.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "drive#change".',
  ),
  'removed?': type('boolean').describe(
    'Whether the file or shared drive has been removed from this list of changes, for example by deletion or loss of access.',
  ),
  'teamDrive?': TeamDriveSchema.describe('Deprecated - use drive instead.'),
  'teamDriveId?': type('string').describe('Deprecated - use driveId instead.'),
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of this change (RFC 3339 date-time).'),
  'type?': type('string').describe('Deprecated - use changeType instead.'),
}).describe('A change to a file or shared drive.')

export type Change = typeof ChangeSchema.infer

export const ChangeListSchema = type({
  'changes?': type(ChangeSchema)
    .array()
    .describe(
      'The list of changes. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
    ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "drive#changeList".',
  ),
  'newStartPageToken?': type('string').describe(
    'The starting page token for future changes. This will be present only if the end of the current changes list has been reached.',
  ),
  'nextPageToken?': type('string').describe(
    'The page token for the next page of changes. This will be absent if the end of the changes list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results.',
  ),
}).describe('A list of changes for a user.')

export type ChangeList = typeof ChangeListSchema.infer

export const ChannelSchema = type({
  'address?': type('string').describe(
    'The address where notifications are delivered for this channel.',
  ),
  'expiration?': type('string').describe(
    'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
  ),
  'id?': type('string').describe('A UUID or similar unique string that identifies this channel.'),
  'kind?': type('string').describe(
    'Identifies this as a notification channel used to watch for changes to a resource, which is "api#channel".',
  ),
  'params?': type({
    '[string]': type('string').describe('Declares a new parameter by name.'),
  }).describe('Additional parameters controlling delivery channel behavior. Optional.'),
  'payload?': type('boolean').describe(
    'A Boolean value to indicate whether payload is wanted. Optional.',
  ),
  'resourceId?': type('string').describe(
    'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
  ),
  'resourceUri?': type('string').describe(
    'A version-specific identifier for the watched resource.',
  ),
  'token?': type('string').describe(
    'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
  ),
  'type?': type('string').describe(
    'The type of delivery mechanism used for this channel. Valid values are "web_hook" (or "webhook"). Both values refer to a channel where Http requests are used to deliver messages.',
  ),
}).describe('An notification channel used to watch for resource changes.')

export type Channel = typeof ChannelSchema.infer

export const ReplySchema = type({
  'action?': type('string').describe(
    'The action the reply performed to the parent comment. Valid values are:  \n- resolve \n- reopen',
  ),
  'author?': UserSchema.describe(
    "The author of the reply. The author's email address and permission ID will not be populated.",
  ),
  'content?': type('string').describe(
    'The plain text content of the reply. This field is used for setting the content, while htmlContent should be displayed. This is required on creates if no action is specified.',
  ),
  'createdTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which the reply was created (RFC 3339 date-time).'),
  'deleted?': type('boolean').describe(
    'Whether the reply has been deleted. A deleted reply has no content.',
  ),
  'htmlContent?': type('string').describe('The content of the reply with HTML formatting.'),
  'id?': type('string').describe('The ID of the reply.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "drive#reply".',
  ),
  'modifiedTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last time the reply was modified (RFC 3339 date-time).'),
}).describe('A reply to a comment on a file.')

export type Reply = typeof ReplySchema.infer

export const CommentSchema = type({
  'anchor?': type('string').describe(
    'A region of the document represented as a JSON string. For details on defining anchor properties, refer to  Add comments and replies.',
  ),
  'author?': UserSchema.describe(
    "The author of the comment. The author's email address and permission ID will not be populated.",
  ),
  'content?': type('string').describe(
    'The plain text content of the comment. This field is used for setting the content, while htmlContent should be displayed.',
  ),
  'createdTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which the comment was created (RFC 3339 date-time).'),
  'deleted?': type('boolean').describe(
    'Whether the comment has been deleted. A deleted comment has no content.',
  ),
  'htmlContent?': type('string').describe('The content of the comment with HTML formatting.'),
  'id?': type('string').describe('The ID of the comment.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "drive#comment".',
  ),
  'modifiedTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last time the comment or any of its replies was modified (RFC 3339 date-time).'),
  'quotedFileContent?': type({
    'mimeType?': type('string').describe('The MIME type of the quoted content.'),
    'value?': type('string').describe(
      'The quoted content itself. This is interpreted as plain text if set through the API.',
    ),
  }).describe(
    'The file content to which the comment refers, typically within the anchor region. For a text file, for example, this would be the text at the location of the comment.',
  ),
  'replies?': type(ReplySchema)
    .array()
    .describe('The full list of replies to the comment in chronological order.'),
  'resolved?': type('boolean').describe(
    'Whether the comment has been resolved by one of its replies.',
  ),
}).describe('A comment on a file.')

export type Comment = typeof CommentSchema.infer

export const CommentListSchema = type({
  'comments?': type(CommentSchema)
    .array()
    .describe(
      'The list of comments. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
    ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "drive#commentList".',
  ),
  'nextPageToken?': type('string').describe(
    'The page token for the next page of comments. This will be absent if the end of the comments list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results.',
  ),
}).describe('A list of comments on a file.')

export type CommentList = typeof CommentListSchema.infer

export const DriveListSchema = type({
  'drives?': type(DriveSchema)
    .array()
    .describe(
      'The list of shared drives. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
    ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "drive#driveList".',
  ),
  'nextPageToken?': type('string').describe(
    'The page token for the next page of shared drives. This will be absent if the end of the list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results.',
  ),
}).describe('A list of shared drives.')

export type DriveList = typeof DriveListSchema.infer

export const FileListSchema = type({
  'files?': type(FileSchema)
    .array()
    .describe(
      'The list of files. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
    ),
  'incompleteSearch?': type('boolean').describe(
    'Whether the search process was incomplete. If true, then some search results may be missing, since all documents were not searched. This may occur when searching multiple drives with the "allDrives" corpora, but all corpora could not be searched. When this happens, it is suggested that clients narrow their query by choosing a different corpus such as "user" or "drive".',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "drive#fileList".',
  ),
  'nextPageToken?': type('string').describe(
    'The page token for the next page of files. This will be absent if the end of the files list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results.',
  ),
}).describe('A list of files.')

export type FileList = typeof FileListSchema.infer

export const GeneratedIdsSchema = type({
  'ids?': type('string[]').describe(
    'The IDs generated for the requesting user in the specified space.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "drive#generatedIds".',
  ),
  'space?': type('string').describe('The type of file that can be created with these IDs.'),
}).describe('A list of generated file IDs which can be provided in create requests.')

export type GeneratedIds = typeof GeneratedIdsSchema.infer

export const LabelFieldModificationSchema = type({
  'fieldId?': type('string').describe('The ID of the Field to be modified.'),
  'kind?': type('string').describe('This is always drive#labelFieldModification.'),
  'setDateValues?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .array()
    .describe(
      'Replaces a dateString field with these new values. The values must be strings in the RFC 3339 full-date format: YYYY-MM-DD.',
    ),
  'setIntegerValues?': type('string[]').describe(
    'Replaces an integer field with these new values.',
  ),
  'setSelectionValues?': type('string[]').describe(
    'Replaces a selection field with these new values.',
  ),
  'setTextValues?': type('string[]').describe('Replaces a text field with these new values.'),
  'setUserValues?': type('string[]').describe(
    'Replaces a user field with these new values. The values must be valid email addresses.',
  ),
  'unsetValues?': type('boolean').describe('Unsets the values for this field.'),
}).describe("A modification to a label's field.")

export type LabelFieldModification = typeof LabelFieldModificationSchema.infer

export const LabelListSchema = type({
  'kind?': type('string').describe('This is always drive#labelList'),
  'labels?': type(LabelSchema).array().describe('The list of labels.'),
  'nextPageToken?': type('string').describe(
    'The page token for the next page of labels. This field will be absent if the end of the list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results.',
  ),
}).describe('A list of labels.')

export type LabelList = typeof LabelListSchema.infer

export const LabelModificationSchema = type({
  'fieldModifications?': type(LabelFieldModificationSchema)
    .array()
    .describe("The list of modifications to this label's fields."),
  'kind?': type('string').describe('This is always drive#labelModification.'),
  'labelId?': type('string').describe('The ID of the label to modify.'),
  'removeLabel?': type('boolean').describe('If true, the label will be removed from the file.'),
}).describe(
  'A modification to a label on a file. A LabelModification can be used to apply a label to a file, update an existing label on a file, or remove a label from a file.',
)

export type LabelModification = typeof LabelModificationSchema.infer

export const ModifyLabelsRequestSchema = type({
  'kind?': type('string').describe('This is always drive#modifyLabelsRequest'),
  'labelModifications?': type(LabelModificationSchema)
    .array()
    .describe('The list of modifications to apply to the labels on the file.'),
}).describe(
  'A request to modify the set of labels on a file. This request may contain many modifications that will either all succeed or all fail transactionally.',
)

export type ModifyLabelsRequest = typeof ModifyLabelsRequestSchema.infer

export const ModifyLabelsResponseSchema = type({
  'kind?': type('string').describe('This is always drive#modifyLabelsResponse'),
  'modifiedLabels?': type(LabelSchema)
    .array()
    .describe('The list of labels which were added or updated by the request.'),
}).describe(
  'Response to a ModifyLabels request. This contains only those labels which were added or updated by the request.',
)

export type ModifyLabelsResponse = typeof ModifyLabelsResponseSchema.infer

export const PermissionListSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "drive#permissionList".',
  ),
  'nextPageToken?': type('string').describe(
    'The page token for the next page of permissions. This field will be absent if the end of the permissions list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results.',
  ),
  'permissions?': type(PermissionSchema)
    .array()
    .describe(
      'The list of permissions. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
    ),
}).describe('A list of permissions for a file.')

export type PermissionList = typeof PermissionListSchema.infer

export const ReplyListSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "drive#replyList".',
  ),
  'nextPageToken?': type('string').describe(
    'The page token for the next page of replies. This will be absent if the end of the replies list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results.',
  ),
  'replies?': type(ReplySchema)
    .array()
    .describe(
      'The list of replies. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
    ),
}).describe('A list of replies to a comment on a file.')

export type ReplyList = typeof ReplyListSchema.infer

export const RevisionSchema = type({
  'exportLinks?': type({
    '[string]': type('string').describe('A mapping from export format to URL'),
  }).describe('Links for exporting Docs Editors files to specific formats.'),
  'id?': type('string').describe('The ID of the revision.'),
  'keepForever?': type('boolean').describe(
    'Whether to keep this revision forever, even if it is no longer the head revision. If not set, the revision will be automatically purged 30 days after newer content is uploaded. This can be set on a maximum of 200 revisions for a file.\nThis field is only applicable to files with binary content in Drive.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "drive#revision".',
  ),
  'lastModifyingUser?': UserSchema.describe('The last user to modify this revision.'),
  'md5Checksum?': type('string').describe(
    "The MD5 checksum of the revision's content. This is only applicable to files with binary content in Drive.",
  ),
  'mimeType?': type('string').describe('The MIME type of the revision.'),
  'modifiedTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last time the revision was modified (RFC 3339 date-time).'),
  'originalFilename?': type('string').describe(
    'The original filename used to create this revision. This is only applicable to files with binary content in Drive.',
  ),
  'publishAuto?': type('boolean').describe(
    'Whether subsequent revisions will be automatically republished. This is only applicable to Docs Editors files.',
  ),
  'published?': type('boolean').describe(
    'Whether this revision is published. This is only applicable to Docs Editors files.',
  ),
  'publishedLink?': type('string').describe(
    'A link to the published revision. This is only populated for Google Sites files.',
  ),
  'publishedOutsideDomain?': type('boolean').describe(
    'Whether this revision is published outside the domain. This is only applicable to Docs Editors files.',
  ),
  'size?': type('string').describe(
    "The size of the revision's content in bytes. This is only applicable to files with binary content in Drive.",
  ),
}).describe('The metadata for a revision to a file.')

export type Revision = typeof RevisionSchema.infer

export const RevisionListSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "drive#revisionList".',
  ),
  'nextPageToken?': type('string').describe(
    'The page token for the next page of revisions. This will be absent if the end of the revisions list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results.',
  ),
  'revisions?': type(RevisionSchema)
    .array()
    .describe(
      'The list of revisions. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
    ),
}).describe('A list of revisions of a file.')

export type RevisionList = typeof RevisionListSchema.infer

export const StartPageTokenSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "drive#startPageToken".',
  ),
  'startPageToken?': type('string').describe('The starting page token for listing changes.'),
})

export type StartPageToken = typeof StartPageTokenSchema.infer

export const TeamDriveListSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "drive#teamDriveList".',
  ),
  'nextPageToken?': type('string').describe(
    'The page token for the next page of Team Drives. This will be absent if the end of the Team Drives list has been reached. If the token is rejected for any reason, it should be discarded, and pagination should be restarted from the first page of results.',
  ),
  'teamDrives?': type(TeamDriveSchema)
    .array()
    .describe(
      'The list of Team Drives. If nextPageToken is populated, then this list may be incomplete and an additional page of results should be fetched.',
    ),
}).describe('A list of Team Drives.')

export type TeamDriveList = typeof TeamDriveListSchema.infer

export const AltParamsSchema = type("'json'")
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UserIpParamsSchema = type('string')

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

export const getAboutHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': AboutSchema['~standard'] },
})

export const getChangesHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      pageToken: 'string',
      'driveId?': 'string',
      'includeCorpusRemovals?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeItemsFromAllDrives?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeLabels?': 'string',
      'includePermissionsForView?': 'string',
      'includeRemoved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeTeamDriveItems?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'restrictToMyDrive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'spaces?': 'string',
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'teamDriveId?': 'string',
    })['~standard'],
  },
  response: { '~standard': ChangeListSchema['~standard'] },
})

export const getChangesStartPageTokenHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'driveId?': 'string',
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'teamDriveId?': 'string',
    })['~standard'],
  },
  response: { '~standard': StartPageTokenSchema['~standard'] },
})

export const postChangesWatchHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      pageToken: 'string',
      'driveId?': 'string',
      'includeCorpusRemovals?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeItemsFromAllDrives?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeLabels?': 'string',
      'includePermissionsForView?': 'string',
      'includeRemoved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeTeamDriveItems?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'restrictToMyDrive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'spaces?': 'string',
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'teamDriveId?': 'string',
    })['~standard'],
  },
  json: { '~standard': ChannelSchema['~standard'] },
  response: { '~standard': ChannelSchema['~standard'] },
})

export const postChannelsStopHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': ChannelSchema['~standard'] },
})

export const getDrivesHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'pageToken?': 'string',
      'q?': 'string',
      'useDomainAdminAccess?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': DriveListSchema['~standard'] },
})

export const postDrivesHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      requestId: 'string',
    })['~standard'],
  },
  json: { '~standard': DriveSchema['~standard'] },
  response: { '~standard': DriveSchema['~standard'] },
})

export const getDrivesDriveIdHandler = defineHandler({
  param: { '~standard': type({ driveId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'useDomainAdminAccess?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': DriveSchema['~standard'] },
})

export const deleteDrivesDriveIdHandler = defineHandler({
  param: { '~standard': type({ driveId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'allowItemDeletion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'useDomainAdminAccess?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
})

export const patchDrivesDriveIdHandler = defineHandler({
  param: { '~standard': type({ driveId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'useDomainAdminAccess?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  json: { '~standard': DriveSchema['~standard'] },
  response: { '~standard': DriveSchema['~standard'] },
})

export const postDrivesDriveIdHideHandler = defineHandler({
  param: { '~standard': type({ driveId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': DriveSchema['~standard'] },
})

export const postDrivesDriveIdUnhideHandler = defineHandler({
  param: { '~standard': type({ driveId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': DriveSchema['~standard'] },
})

export const getFilesHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'corpora?': 'string',
      'corpus?': "'domain' | 'user'",
      'driveId?': 'string',
      'includeItemsFromAllDrives?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeLabels?': 'string',
      'includePermissionsForView?': 'string',
      'includeTeamDriveItems?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'orderBy?': 'string',
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'pageToken?': 'string',
      'q?': 'string',
      'spaces?': 'string',
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'teamDriveId?': 'string',
    })['~standard'],
  },
  response: { '~standard': FileListSchema['~standard'] },
})

export const postFilesHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'enforceSingleParent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ignoreDefaultVisibility?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeLabels?': 'string',
      'includePermissionsForView?': 'string',
      'keepRevisionForever?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ocrLanguage?': 'string',
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'useContentAsIndexableText?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': FileSchema['~standard'] },
})

export const getFilesGenerateIdsHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'space?': 'string',
      'type?': 'string',
    })['~standard'],
  },
  response: { '~standard': GeneratedIdsSchema['~standard'] },
})

export const deleteFilesTrashHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'driveId?': 'string',
      'enforceSingleParent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getFilesFileIdHandler = defineHandler({
  param: { '~standard': type({ fileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'acknowledgeAbuse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeLabels?': 'string',
      'includePermissionsForView?': 'string',
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': FileSchema['~standard'] },
})

export const deleteFilesFileIdHandler = defineHandler({
  param: { '~standard': type({ fileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'enforceSingleParent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const patchFilesFileIdHandler = defineHandler({
  param: { '~standard': type({ fileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'addParents?': 'string',
      'enforceSingleParent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeLabels?': 'string',
      'includePermissionsForView?': 'string',
      'keepRevisionForever?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ocrLanguage?': 'string',
      'removeParents?': 'string',
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'useContentAsIndexableText?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': FileSchema['~standard'] },
})

export const getFilesFileIdCommentsHandler = defineHandler({
  param: { '~standard': type({ fileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'pageToken?': 'string',
      'startModifiedTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': CommentListSchema['~standard'] },
})

export const postFilesFileIdCommentsHandler = defineHandler({
  param: { '~standard': type({ fileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': CommentSchema['~standard'] },
  response: { '~standard': CommentSchema['~standard'] },
})

export const getFilesFileIdCommentsCommentIdHandler = defineHandler({
  param: { '~standard': type({ fileId: 'string', commentId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': CommentSchema['~standard'] },
})

export const deleteFilesFileIdCommentsCommentIdHandler = defineHandler({
  param: { '~standard': type({ fileId: 'string', commentId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
})

export const patchFilesFileIdCommentsCommentIdHandler = defineHandler({
  param: { '~standard': type({ fileId: 'string', commentId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': CommentSchema['~standard'] },
  response: { '~standard': CommentSchema['~standard'] },
})

export const getFilesFileIdCommentsCommentIdRepliesHandler = defineHandler({
  param: { '~standard': type({ fileId: 'string', commentId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ReplyListSchema['~standard'] },
})

export const postFilesFileIdCommentsCommentIdRepliesHandler = defineHandler({
  param: { '~standard': type({ fileId: 'string', commentId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReplySchema['~standard'] },
  response: { '~standard': ReplySchema['~standard'] },
})

export const getFilesFileIdCommentsCommentIdRepliesReplyIdHandler = defineHandler({
  param: {
    '~standard': type({ fileId: 'string', commentId: 'string', replyId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ReplySchema['~standard'] },
})

export const deleteFilesFileIdCommentsCommentIdRepliesReplyIdHandler = defineHandler({
  param: {
    '~standard': type({ fileId: 'string', commentId: 'string', replyId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
})

export const patchFilesFileIdCommentsCommentIdRepliesReplyIdHandler = defineHandler({
  param: {
    '~standard': type({ fileId: 'string', commentId: 'string', replyId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReplySchema['~standard'] },
  response: { '~standard': ReplySchema['~standard'] },
})

export const postFilesFileIdCopyHandler = defineHandler({
  param: { '~standard': type({ fileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'enforceSingleParent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ignoreDefaultVisibility?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeLabels?': 'string',
      'includePermissionsForView?': 'string',
      'keepRevisionForever?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ocrLanguage?': 'string',
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': FileSchema['~standard'] },
  response: { '~standard': FileSchema['~standard'] },
})

export const getFilesFileIdExportHandler = defineHandler({
  param: { '~standard': type({ fileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      mimeType: 'string',
    })['~standard'],
  },
})

export const getFilesFileIdListLabelsHandler = defineHandler({
  param: { '~standard': type({ fileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': LabelListSchema['~standard'] },
})

export const postFilesFileIdModifyLabelsHandler = defineHandler({
  param: { '~standard': type({ fileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': ModifyLabelsRequestSchema['~standard'] },
  response: { '~standard': ModifyLabelsResponseSchema['~standard'] },
})

export const getFilesFileIdPermissionsHandler = defineHandler({
  param: { '~standard': type({ fileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'includePermissionsForView?': 'string',
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'pageToken?': 'string',
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'useDomainAdminAccess?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': PermissionListSchema['~standard'] },
})

export const postFilesFileIdPermissionsHandler = defineHandler({
  param: { '~standard': type({ fileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'emailMessage?': 'string',
      'enforceSingleParent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'moveToNewOwnersRoot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sendNotificationEmail?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'transferOwnership?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'useDomainAdminAccess?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  json: { '~standard': PermissionSchema['~standard'] },
  response: { '~standard': PermissionSchema['~standard'] },
})

export const getFilesFileIdPermissionsPermissionIdHandler = defineHandler({
  param: { '~standard': type({ fileId: 'string', permissionId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'useDomainAdminAccess?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': PermissionSchema['~standard'] },
})

export const deleteFilesFileIdPermissionsPermissionIdHandler = defineHandler({
  param: { '~standard': type({ fileId: 'string', permissionId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'useDomainAdminAccess?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
})

export const patchFilesFileIdPermissionsPermissionIdHandler = defineHandler({
  param: { '~standard': type({ fileId: 'string', permissionId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'removeExpiration?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'transferOwnership?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'useDomainAdminAccess?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  json: { '~standard': PermissionSchema['~standard'] },
  response: { '~standard': PermissionSchema['~standard'] },
})

export const getFilesFileIdRevisionsHandler = defineHandler({
  param: { '~standard': type({ fileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': RevisionListSchema['~standard'] },
})

export const getFilesFileIdRevisionsRevisionIdHandler = defineHandler({
  param: { '~standard': type({ fileId: 'string', revisionId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'acknowledgeAbuse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': RevisionSchema['~standard'] },
})

export const deleteFilesFileIdRevisionsRevisionIdHandler = defineHandler({
  param: { '~standard': type({ fileId: 'string', revisionId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
})

export const patchFilesFileIdRevisionsRevisionIdHandler = defineHandler({
  param: { '~standard': type({ fileId: 'string', revisionId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': RevisionSchema['~standard'] },
  response: { '~standard': RevisionSchema['~standard'] },
})

export const postFilesFileIdWatchHandler = defineHandler({
  param: { '~standard': type({ fileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'acknowledgeAbuse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeLabels?': 'string',
      'includePermissionsForView?': 'string',
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': ChannelSchema['~standard'] },
  response: { '~standard': ChannelSchema['~standard'] },
})

export const getTeamdrivesHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'pageToken?': 'string',
      'q?': 'string',
      'useDomainAdminAccess?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': TeamDriveListSchema['~standard'] },
})

export const postTeamdrivesHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      requestId: 'string',
    })['~standard'],
  },
  json: { '~standard': TeamDriveSchema['~standard'] },
  response: { '~standard': TeamDriveSchema['~standard'] },
})

export const getTeamdrivesTeamDriveIdHandler = defineHandler({
  param: { '~standard': type({ teamDriveId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'useDomainAdminAccess?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': TeamDriveSchema['~standard'] },
})

export const deleteTeamdrivesTeamDriveIdHandler = defineHandler({
  param: { '~standard': type({ teamDriveId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
})

export const patchTeamdrivesTeamDriveIdHandler = defineHandler({
  param: { '~standard': type({ teamDriveId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'useDomainAdminAccess?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  json: { '~standard': TeamDriveSchema['~standard'] },
  response: { '~standard': TeamDriveSchema['~standard'] },
})
