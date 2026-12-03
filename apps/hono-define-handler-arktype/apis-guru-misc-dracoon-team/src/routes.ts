import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const ActiveDirectorySchema = type({
  alias: type('string').describe('Unique name for an Active Directory configuration'),
  id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('ID'),
  isGlobalAvailable: type('boolean').describe('Is available for all customers'),
}).describe('Active Directory information')

export type ActiveDirectory = typeof ActiveDirectorySchema.infer

export const ActiveDirectoryAuthInfoSchema = type({
  items: type(ActiveDirectorySchema).array().describe('List of available Active Directories'),
}).describe('List of Active Directories')

export type ActiveDirectoryAuthInfo = typeof ActiveDirectoryAuthInfoSchema.infer

export const ActiveDirectoryConfigSchema = type({
  adExportGroup: type('string').describe(
    'If `userImport` is set to `true`,\n\nthe user must be member of this Active Directory group to receive a newly created DRACOON account.',
  ),
  alias: type('string').describe('Unique name for an Active Directory configuration'),
  'createHomeFolder?': type('boolean').describe(
    "&#128679; Deprecated since v4.10.0\n\nDEPRECATED, will be ignored\n\nDetermines whether a room is created for each user that is created by automatic import (like a home folder).\n\nRoom's name will equal the user's login name.",
  ),
  'homeFolderParent?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      '&#128679; Deprecated since v4.10.0\n\nDEPRECATED, will be ignored\n\nID of the room in which the individual rooms for users will be created.',
    ),
  id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('ID'),
  ldapUsersDomain: type('string').describe(
    'Search scope of Active Directory; only users below this node can log on.',
  ),
  'sdsImportGroup?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
    ),
  serverAdminName: type('string').describe(
    'Distinguished Name (DN) of Active Directory administrative account',
  ),
  serverIp: type('string').describe('IPv4 or IPv6 address or host name'),
  serverPort: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 65535',
  ).describe('Port'),
  'sslFingerPrint?': type('string').describe(
    'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
  ),
  useLdaps: type('boolean').describe(
    'Determines whether LDAPS should be used instead of plain LDAP.',
  ),
  userFilter: type('string').describe(
    'Name of Active Directory attribute that is used as login name.',
  ),
  userImport: type('boolean').describe(
    'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
  ),
}).describe('Active Directory configuration')

export type ActiveDirectoryConfig = typeof ActiveDirectoryConfigSchema.infer

export const ActiveDirectoryConfigListSchema = type({
  items: type(ActiveDirectoryConfigSchema)
    .array()
    .describe('List of Active Directory configurations'),
}).describe('List of Active Directory configurations')

export type ActiveDirectoryConfigList = typeof ActiveDirectoryConfigListSchema.infer

export const AlgorithmVersionInfoSchema = type({
  description: type('string').describe('Algorithm description'),
  status: type("'REQUIRED' | 'DISCOURAGED'").describe(
    'Algorithm status\n\nDerived from preference value and threshold',
  ),
  version: type('string').describe('Algorithm version'),
}).describe('Algorithm information')

export type AlgorithmVersionInfo = typeof AlgorithmVersionInfoSchema.infer

export const AlgorithmVersionInfoListSchema = type({
  fileKeyAlgorithms: type(AlgorithmVersionInfoSchema)
    .array()
    .describe('List of file key algorithms'),
  keyPairAlgorithms: type(AlgorithmVersionInfoSchema)
    .array()
    .describe('List of key pair algorithms'),
}).describe('Information of all available algorithms')

export type AlgorithmVersionInfoList = typeof AlgorithmVersionInfoListSchema.infer

export const KeyValueEntrySchema = type({
  key: type('string').describe('Entry key'),
  value: type('string').describe('Entry value'),
}).describe('Key-value pair')

export type KeyValueEntry = typeof KeyValueEntrySchema.infer

export const RangeSchema = type({
  limit: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Range limit. Maximum 500.'),
  offset: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Range offset'),
  total: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total items available'),
}).describe('Range information')

export type Range = typeof RangeSchema.infer

export const AttributesResponseSchema = type({
  items: type(KeyValueEntrySchema).array().describe('List of key-value pairs'),
  range: RangeSchema,
}).describe('Ranged list of attributes')

export type AttributesResponse = typeof AttributesResponseSchema.infer

export const AuditNodeInfoSchema = type({
  'countChildren?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of direct children\n\n(no recursion; for rooms only)'),
  nodeId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Node ID'),
  'nodeIsEncrypted?': type('boolean').describe('Encryption state'),
  nodeName: type('string').describe('Node name'),
  'nodeParentId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Parent room ID'),
  nodeParentPath: type('string').describe('Parent node path\n\n`/` if node is a root node (room)'),
}).describe('Audit node info')

export type AuditNodeInfo = typeof AuditNodeInfoSchema.infer

export const AuditNodeInfoResponseSchema = type({
  items: type(AuditNodeInfoSchema).array().describe('List of audit node info items'),
  range: RangeSchema,
})

export type AuditNodeInfoResponse = typeof AuditNodeInfoResponseSchema.infer

export const NodePermissionsSchema = type({
  change: type('boolean').describe(
    'User / Group may update metadata of nodes: rename files and folders, change classification, etc.',
  ),
  create: type('boolean').describe(
    'User / Group may upload files, create folders and copy / move files to this room, overwriting is not possible.',
  ),
  delete: type('boolean').describe(
    'User / Group may overwrite and remove files / folders, move files from this room.',
  ),
  deleteRecycleBin: type('boolean').describe(
    'User / Group may permanently remove files / folders from the recycle bin.',
  ),
  manage: type('boolean').describe(
    'User / Group may grant all of the above permissions to other users and groups independently,\n\nmay update room metadata and create / update / delete subordinary rooms, has all permissions.',
  ),
  manageDownloadShare: type('boolean').describe(
    'User / Group may create Download Shares for files and containers view all previously created Download Shares in this room.',
  ),
  manageUploadShare: type('boolean').describe(
    'User / Group may create Upload Shares for containers, view all previously created Upload Shares in this room.',
  ),
  read: type('boolean').describe(
    'User / Group may see all rooms, files and folders in the room and download everything, copy files from this room.',
  ),
  readRecycleBin: type('boolean').describe(
    'User / Group may look up files / folders in the recycle bin.',
  ),
  restoreRecycleBin: type('boolean').describe(
    'User / Group may restore files / folders from recycle bin - room permissions required.',
  ),
}).describe('Node permissions')

export type NodePermissions = typeof NodePermissionsSchema.infer

export const AuditUserPermissionSchema = type({
  permissions: NodePermissionsSchema,
  userFirstName: type('string').describe('User first name'),
  userId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the user'),
  userLastName: type('string').describe('User last name'),
  userLogin: type('string').describe('User login name'),
}).describe('Audit user permissions report')

export type AuditUserPermission = typeof AuditUserPermissionSchema.infer

export const UserInfoSchema = type({
  avatarUuid: type('string').describe('&#128640; Since v4.11.0\n\nAvatar UUID'),
  'displayName?': type('string').describe(
    '&#128679; Deprecated since v4.11.0\n\nDisplay name\n\nuse other fields from `UserInfo` instead to combine a display name',
  ),
  'email?': type('string').describe('&#128640; Since v4.11.0\n\nEmail '),
  firstName: type('string').describe(
    '&#128640; Since v4.11.0\n\nUser first name (mandatory if `userType` is `internal`)',
  ),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the user'),
  lastName: type('string').describe(
    '&#128640; Since v4.11.0\n\nUser last name (mandatory if `userType` is `internal`)',
  ),
  'title?': type('string').describe('&#128679; Deprecated since v4.18.0\n\nJob title'),
  userName: type('string').describe(
    '&#128640; Since v4.13.0\n\nUsername (only returned for `internal` users)',
  ),
  userType: type("'system' | 'internal' | 'external' | 'deleted'").describe(
    '&#128640; Since v4.11.0\n\nUser type:\n\n* `internal` - ordinary DRACOON user\n\n* `external` - external user without DRACOON account\n\n* `system` - system user (non human &#128125;)\n\n* `deleted` - deleted DRACOON user',
  ),
}).describe('User information')

export type UserInfo = typeof UserInfoSchema.infer

export const AuditNodeResponseSchema = type({
  auditUserPermissionList: type(AuditUserPermissionSchema)
    .array()
    .describe('List of assigned users with permissions'),
  nodeCntChildren: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of direct children\n\n(no recursion; for rooms only)',
  ),
  'nodeCreatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation date'),
  'nodeCreatedBy?': UserInfoSchema,
  'nodeHasActivitiesLog?': type('boolean').describe('Is activities log active (for rooms only)'),
  'nodeHasRecycleBin?': type('boolean').describe(
    '&#128679; Deprecated since v4.10.0\n\nIs recycle bin active (for rooms only)\n\nRecycle bin is always on (disabling is not possible).',
  ),
  nodeId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Node ID'),
  'nodeIsEncrypted?': type('boolean').describe('Encryption state'),
  nodeName: type('string').describe('Node name'),
  'nodeParentId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Parent node ID (room or folder)'),
  nodeParentPath: type('string').describe('Parent node path\n\n`/` if node is a root node (room)'),
  'nodeQuota?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Quota in byte'),
  'nodeRecycleBinRetentionPeriod?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 9999',
  ).describe('Retention period for deleted nodes in days'),
  'nodeSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Node size in byte'),
  'nodeUpdatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Modification date'),
  'nodeUpdatedBy?': UserInfoSchema,
}).describe('Audit node report')

export type AuditNodeResponse = typeof AuditNodeResponseSchema.infer

export const AuthMethodSchema = type({
  isEnabled: type('boolean').describe('Is enabled'),
  name: type('string').describe(
    'Authentication methods:\n\n* `basic`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`',
  ),
  priority: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Priority (smaller values have higher priority)',
  ),
}).describe('Authentication method')

export type AuthMethod = typeof AuthMethodSchema.infer

export const AuthConfigSchema = type({
  authMethods: type(AuthMethodSchema).array().describe('List of authentication methods'),
}).describe('Authentication settings')

export type AuthConfig = typeof AuthConfigSchema.infer

export const AuthTokenRestrictionsSchema = type({
  'accessTokenValidity?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('&#128640; Since v4.13.0\n\nRestricted OAuth access token validity (in seconds)'),
  'refreshTokenValidity?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('&#128640; Since v4.13.0\n\nRestricted OAuth refresh token validity (in seconds)'),
  'restrictionEnabled?': type('boolean').describe(
    '&#128640; Since v4.13.0\n\nDefines if OAuth token restrictions are enabled',
  ),
}).describe('Auth token restrictions')

export type AuthTokenRestrictions = typeof AuthTokenRestrictionsSchema.infer

export const AvatarSchema = type({
  avatarUri: type('string').describe('Avatar URI'),
  avatarUuid: type('string').describe('Avatar UUID'),
  isCustomAvatar: type('boolean').describe(
    'Determines whether user updated his / her avatar with own image',
  ),
}).describe('User avatar information')

export type Avatar = typeof AvatarSchema.infer

export const ChangeGroupMembersRequestSchema = type({
  ids: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('List of user IDs'),
  )
    .array()
    .describe('List of user IDs'),
}).describe('List of user IDs')

export type ChangeGroupMembersRequest = typeof ChangeGroupMembersRequestSchema.infer

export const ChangeNodeCommentRequestSchema = type({
  text: type('string').describe('Comment text'),
}).describe('Request model for updating a node comment')

export type ChangeNodeCommentRequest = typeof ChangeNodeCommentRequestSchema.infer

export const ChangeUserPasswordRequestSchema = type({
  newPassword: type('string').describe('New password'),
  oldPassword: type('string').describe('Old password'),
}).describe("Request model for updating user's password")

export type ChangeUserPasswordRequest = typeof ChangeUserPasswordRequestSchema.infer

export const CharacterRulesSchema = type({
  mustContainCharacters: type(
    "'alpha' | 'uppercase' | 'lowercase' | 'numeric' | 'special' | 'all' | 'none'",
  ).describe(
    'Characters which a password must contain:\n\n* `alpha` - at least one alphabetical character (`uppercase` OR `lowercase`)\n\n* `uppercase` - at least one uppercase character\n\n* `lowercase` - at least one lowercase character\n\n* `numeric` - at least one numeric character\n\n* `special` - at least one special character (letters and digits excluded)\n\n* `all` - combination of `uppercase`, `lowercase`, `numeric` and `special` (available only in request models)\n\n* `none` - none of the above',
  ),
  numberOfCharacteristicsToEnforce: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 4',
  ).describe(
    'Number of characteristics to enforce\n\ne.g. from `["uppercase", "lowercase", "numeric", "special"]`\n\nall 4 character sets can be enforced; but also only 2 of them',
  ),
}).describe('Password character rules')

export type CharacterRules = typeof CharacterRulesSchema.infer

export const ChunkUploadResponseSchema = type({
  'hash?': type('string').describe('Hash value of transferred chunk'),
  size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Chunk size'),
}).describe('Chunk upload response')

export type ChunkUploadResponse = typeof ChunkUploadResponseSchema.infer

export const ShareClassificationPoliciesSchema = type({
  'classificationRequiresSharePassword?': type('0 | 1 | 2 | 3 | 4').describe(
    '&#128640; Since v4.30.0\n\nMinimum classification that causes download shares to require a password. `0` means no password will be enforced.',
  ),
}).describe('Shares classification policies')

export type ShareClassificationPolicies = typeof ShareClassificationPoliciesSchema.infer

export const ClassificationPoliciesConfigSchema = type({
  'shareClassificationPolicies?': ShareClassificationPoliciesSchema,
}).describe('Set of classification policies')

export type ClassificationPoliciesConfig = typeof ClassificationPoliciesConfigSchema.infer

export const CommentSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation date'),
  createdBy: UserInfoSchema,
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Comment ID'),
  isChanged: type('boolean').describe('Determines whether comment was edited or not'),
  isDeleted: type('boolean').describe('Determines whether comment was deleted or not'),
  text: type('string').describe('Comment text'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Modification date'),
  updatedBy: UserInfoSchema,
}).describe('Node comment information')

export type Comment = typeof CommentSchema.infer

export const CommentListSchema = type({
  items: type(CommentSchema).array().describe('List of node comments'),
  range: RangeSchema,
}).describe('List of node comments')

export type CommentList = typeof CommentListSchema.infer

export const FileKeySchema = type({
  iv: type('string').describe('Initial vector'),
  key: type('string').describe('Encryption key'),
  tag: type('string').describe('Authentication tag\n\n(needed with authenticated encryption)'),
  version: type('string').describe('Version'),
}).describe('File key information')

export type FileKey = typeof FileKeySchema.infer

export const S3FileUploadPartSchema = type({
  partEtag: type('string').describe('Corresponding part ETag'),
  partNumber: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Corresponding part number',
  ),
}).describe('S3 file upload part information')

export type S3FileUploadPart = typeof S3FileUploadPartSchema.infer

export const CompleteS3FileUploadRequestSchema = type({
  'fileKey?': FileKeySchema,
  'fileName?': type('string').describe('New file name to store with'),
  'keepShareLinks?': type('boolean').describe(
    'Preserve Download Share Links and point them to the new node.',
  ),
  parts: type(S3FileUploadPartSchema).array().describe('List of S3 file upload parts'),
  'resolutionStrategy?': type("'autorename' | 'overwrite' | 'fail'").describe(
    'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
  ),
}).describe('Request model for completing a S3 file upload')

export type CompleteS3FileUploadRequest = typeof CompleteS3FileUploadRequestSchema.infer

export const UserFileKeySchema = type({
  fileKey: FileKeySchema,
  userId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the user'),
}).describe('User file key')

export type UserFileKey = typeof UserFileKeySchema.infer

export const CompleteS3ShareUploadRequestSchema = type({
  parts: type(S3FileUploadPartSchema).array().describe('List of S3 file upload parts'),
  'userFileKeyList?': type(UserFileKeySchema).array().describe('List of user file keys'),
}).describe('Request model for completing a S3 file upload')

export type CompleteS3ShareUploadRequest = typeof CompleteS3ShareUploadRequestSchema.infer

export const UserFileKeyListSchema = type({
  'items?': type(UserFileKeySchema).array().describe('List of user file keys'),
}).describe('Mandatory for encrypted shares')

export type UserFileKeyList = typeof UserFileKeyListSchema.infer

export const CompleteUploadRequestSchema = type({
  'fileKey?': FileKeySchema,
  'fileName?': type('string').describe('New file name to store with'),
  'keepShareLinks?': type('boolean').describe(
    'Preserve Download Share Links and point them to the new node.',
  ),
  'resolutionStrategy?': type("'autorename' | 'overwrite' | 'fail'").describe(
    'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
  ),
  'userFileKeyList?': UserFileKeyListSchema,
}).describe(
  'The body must be empty if public upload token is used.\n\nThe `resolutionStrategy` in that case will be always `autorename`',
)

export type CompleteUploadRequest = typeof CompleteUploadRequestSchema.infer

export const ConfigOptionListSchema = type({
  items: type(KeyValueEntrySchema).array().describe('List of key-value pairs'),
}).describe('List of key-value pairs')

export type ConfigOptionList = typeof ConfigOptionListSchema.infer

export const ConfigRoomRequestSchema = type({
  'adminGroupIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('List of group ids\n\nA room requires at least one admin (user or group)'),
  )
    .array()
    .describe('List of group ids\n\nA room requires at least one admin (user or group)'),
  'adminIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('List of user ids\n\nA room requires at least one admin (user or group)'),
  )
    .array()
    .describe('List of user ids\n\nA room requires at least one admin (user or group)'),
  'classification?': type('1 | 2 | 3 | 4').describe(
    'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
  ),
  'hasActivitiesLog?': type('boolean').describe('Is activities log active (for rooms only)'),
  'inheritPermissions?': type('boolean').describe(
    'Inherit permissions from parent room\n\n(default: `false` if `parentId` is `0`; otherwise: `true`)',
  ),
  'newGroupMemberAcceptance?': type("'autoallow' | 'pending'").describe(
    'Behaviour when new users are added to the group:\n\n* `autoallow`\n\n* `pending`\n\n\n\nOnly relevant if `adminGroupIds` has items.',
  ),
  'recycleBinRetentionPeriod?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 9999',
  ).describe('Retention period for deleted nodes in days'),
  'takeOverPermissions?': type('boolean').describe('Take over existing permissions'),
}).describe('Request model for configuring a room')

export type ConfigRoomRequest = typeof ConfigRoomRequestSchema.infer

export const CopyNodeSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Source node ID'),
  'name?': type('string').describe('New node name'),
  'timestampCreation?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
  ),
  'timestampModification?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
  ),
}).describe('Copied node information')

export type CopyNode = typeof CopyNodeSchema.infer

export const CopyNodesRequestSchema = type({
  'items?': type(CopyNodeSchema).array().describe('List of nodes to be copied'),
  'keepShareLinks?': type('boolean').describe(
    'Preserve Download Share Links and point them to the new node.',
  ),
  'nodeIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Node IDs\n\nPlease use `items` instead.'),
  )
    .array()
    .describe('&#128679; Deprecated since v4.5.0\n\nNode IDs\n\nPlease use `items` instead.'),
  'resolutionStrategy?': type("'autorename' | 'overwrite' | 'fail'").describe(
    'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
  ),
}).describe('Request model for copying nodes')

export type CopyNodesRequest = typeof CopyNodesRequestSchema.infer

export const CreateActiveDirectoryConfigRequestSchema = type({
  'adExportGroup?': type('string').describe(
    'If `userImport` is set to `true`,\n\nthe user must be member of this Active Directory group to receive a newly created DRACOON account.',
  ),
  alias: type('string').describe('Unique name for an Active Directory configuration'),
  'createHomeFolder?': type('boolean').describe(
    "DEPRECATED, will be ignored\n\nDetermines whether a room is created for each user that is created by automatic import (like a home folder).\n\nRoom's name will equal the user's login name.",
  ),
  'homeFolderParent?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'DEPRECATED, will be ignored\n\nID of the room in which the individual rooms for users will be created.',
    ),
  ldapUsersDomain: type('string').describe(
    'Search scope of Active Directory; only users below this node can log on.',
  ),
  'sdsImportGroup?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
    ),
  serverAdminName: type('string').describe(
    'Distinguished Name (DN) of Active Directory administrative account',
  ),
  serverAdminPassword: type('string').describe(
    'Password of Active Directory administrative account',
  ),
  serverIp: type('string').describe('IPv4 or IPv6 address or host name'),
  serverPort: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Port'),
  'sslFingerPrint?': type('string').describe(
    'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
  ),
  'useLdaps?': type('boolean').describe(
    'Determines whether LDAPS should be used instead of plain LDAP.',
  ),
  userFilter: type('string').describe(
    'Name of Active Directory attribute that is used as login name.',
  ),
  'userImport?': type('boolean').describe(
    'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
  ),
}).describe('Request model for creating an Active Directory configuration')

export type CreateActiveDirectoryConfigRequest =
  typeof CreateActiveDirectoryConfigRequestSchema.infer

export const ObjectExpirationSchema = type({
  enableExpiration: type('boolean').describe('enabled / disabled'),
  'expireAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration date'),
}).describe('Expiration information')

export type ObjectExpiration = typeof ObjectExpirationSchema.infer

export const PrivateKeyContainerSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('&#128640; Since v4.24.0\n\nCreation date'),
  'createdBy?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('&#128640; Since v4.24.0\n\nCreated by user'),
  privateKey: type('string').describe('Private key'),
  version: type('string').describe('Version'),
}).describe('Private key container')

export type PrivateKeyContainer = typeof PrivateKeyContainerSchema.infer

export const PublicKeyContainerSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('&#128640; Since v4.24.0\n\nCreation date'),
  'createdBy?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('&#128640; Since v4.24.0\n\nCreated by user'),
  publicKey: type('string').describe('Public key'),
  version: type('string').describe('Version'),
}).describe('Public key container')

export type PublicKeyContainer = typeof PublicKeyContainerSchema.infer

export const UserKeyPairContainerSchema = type({
  privateKeyContainer: PrivateKeyContainerSchema,
  publicKeyContainer: PublicKeyContainerSchema,
}).describe('Key pair container')

export type UserKeyPairContainer = typeof UserKeyPairContainerSchema.infer

export const CreateDownloadShareRequestSchema = type({
  'creatorLanguage?': type('string').describe(
    '&#128679; Deprecated since v4.20.0\n\nLanguage tag for messages to creator',
  ),
  'expiration?': ObjectExpirationSchema,
  'fileKey?': FileKeySchema,
  'internalNotes?': type('string').describe('&#128640; Since v4.11.0\n\nInternal notes'),
  'keyPair?': UserKeyPairContainerSchema,
  'mailBody?': type('string').describe(
    '&#128679; Deprecated since v4.11.0\n\nNotification email content',
  ),
  'mailRecipients?': type('string').describe(
    '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient email addresses',
  ),
  'mailSubject?': type('string').describe(
    '&#128679; Deprecated since v4.11.0\n\nNotification email subject',
  ),
  'maxDownloads?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Max allowed downloads',
  ),
  'name?': type('string').describe('Alias name\n\n(default: name of the shared node)'),
  nodeId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Source node ID'),
  'notes?': type('string').describe('User notes'),
  'notifyCreator?': type('boolean').describe(
    '&#128679; Deprecated since v4.20.0\n\nNotify creator on every download.',
  ),
  'password?': type('string').describe('Access password, not allowed for encrypted shares'),
  'receiverLanguage?': type('string').describe('Language tag for messages to receiver'),
  'sendMail?': type('boolean').describe(
    '&#128679; Deprecated since v4.11.0\n\nNotify recipients via email\n\nPlease use `POST /shares/downloads/{share_id}/email` API instead.',
  ),
  'sendSms?': type('boolean').describe(
    '&#128679; Deprecated since v4.11.0\n\nSend share password via SMS\n\nPlease use `textMessageRecipients` attribute instead.',
  ),
  'showCreatorName?': type('boolean').describe('Show creator first and last name.'),
  'showCreatorUsername?': type('boolean').describe('Show creator email address.'),
  'smsRecipients?': type('string').describe(
    '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient MSISDNs',
  ),
  'textMessageRecipients?': type(
    type('string').describe('List of recipient FQTNs\n\nE.123 / E.164 Format'),
  )
    .array()
    .describe('&#128640; Since v4.11.0\n\nList of recipient FQTNs\n\nE.123 / E.164 Format'),
}).describe('Request model for creating a Download Share')

export type CreateDownloadShareRequest = typeof CreateDownloadShareRequestSchema.infer

export const CreateFileUploadRequestSchema = type({
  'classification?': type('1 | 2 | 3 | 4').describe(
    'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\n(default: classification from parent room)',
  ),
  'directS3Upload?': type('boolean').describe('&#128640; Since v4.15.0\n\nUpload direct to S3'),
  'expiration?': ObjectExpirationSchema,
  name: type('string').describe('File name'),
  'notes?': type('string').describe('User notes\n\nUse empty string to remove.'),
  parentId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Parent node ID (room or folder)'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('File size in byte'),
  'timestampCreation?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
  ),
  'timestampModification?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
  ),
}).describe('Request model for creating an upload channel')

export type CreateFileUploadRequest = typeof CreateFileUploadRequestSchema.infer

export const CreateFileUploadResponseSchema = type({
  token: type('string').describe('Upload token'),
  uploadId: type('string').describe('Upload (channel) ID'),
  uploadUrl: type('string').describe('(public) Upload URL'),
}).describe('Upload channel information')

export type CreateFileUploadResponse = typeof CreateFileUploadResponseSchema.infer

export const CreateFolderRequestSchema = type({
  'classification?': type('1 | 2 | 3 | 4').describe(
    '&#128640; Since v4.30.0\n\nClassification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
  ),
  name: type('string').describe('Name'),
  'notes?': type('string').describe('User notes\n\nUse empty string to remove.'),
  parentId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Parent node ID (room or folder)'),
  'timestampCreation?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
  ),
  'timestampModification?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
  ),
}).describe('Request model for creating a folder')

export type CreateFolderRequest = typeof CreateFolderRequestSchema.infer

export const CreateGroupRequestSchema = type({
  'expiration?': ObjectExpirationSchema,
  name: type('string').describe('Group name'),
}).describe('Request model for creating a group')

export type CreateGroupRequest = typeof CreateGroupRequestSchema.infer

export const CreateKeyPairRequestSchema = type({
  previousPrivateKey: PrivateKeyContainerSchema,
  privateKeyContainer: PrivateKeyContainerSchema,
  publicKeyContainer: PublicKeyContainerSchema,
}).describe('Request model for creating a key pair')

export type CreateKeyPairRequest = typeof CreateKeyPairRequestSchema.infer

export const CreateNodeCommentRequestSchema = type({
  text: type('string').describe('Comment text'),
}).describe('Request model for creating a node comment')

export type CreateNodeCommentRequest = typeof CreateNodeCommentRequestSchema.infer

export const CreateOAuthClientRequestSchema = type({
  'accessTokenValidity?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Validity of the access token in seconds.'),
  'approvalValidity?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('&#128640; Since v4.22.0\n\nValidity of the approval interval in seconds.'),
  'clientId?': type('string').describe('ID of the OAuth client'),
  clientName: type('string').describe(
    'Name, which is shown at the client configuration and authorization.',
  ),
  'clientSecret?': type('string').describe('Secret, which client uses at authentication.'),
  'clientType?': type("'confidential' | 'public'").describe(
    'Determines whether client is a confidential or public client.',
  ),
  grantTypes: type(
    "'authorization_code' | 'client_credentials' | 'implicit' | 'password' | 'refresh_token'",
  ).describe(
    'Authorized grant types\n\n* `authorization_code`\n\n* `implicit`\n\n* `password`\n\n* `client_credentials`\n\n* `refresh_token`\n\n\n\ncf. [RFC 6749](https://tools.ietf.org/html/rfc6749)',
  ),
  redirectUris: type(
    type('string').describe('URIs, to which a user is redirected after authorization.'),
  )
    .array()
    .describe('URIs, to which a user is redirected after authorization.'),
  'refreshTokenValidity?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Validity of the refresh token in seconds.'),
}).describe('Request model for creating an OAuth client')

export type CreateOAuthClientRequest = typeof CreateOAuthClientRequestSchema.infer

export const CreateOpenIdIdpConfigRequestSchema = type({
  authorizationEndPointUrl: type('string').describe('URL of the authorization endpoint'),
  clientId: type('string').describe('ID of the OpenID client'),
  clientSecret: type('string').describe('Secret, which client uses at authentication.'),
  'fallbackMappingClaim?': type('string').describe(
    'Name of the claim which is used for the user mapping fallback.',
  ),
  'flow?': type("'authorization_code' | 'hybrid'").describe(
    '&#128640; Since v4.11.0\n\nFlow, which is used at authentication',
  ),
  issuer: type('string').describe(
    'Issuer identifier of the IDP\n\nThe value is a case sensitive URL.',
  ),
  jwksEndPointUrl: type('string').describe('URL of the JWKS endpoint'),
  mappingClaim: type('string').describe('Name of the claim which is used for the user mapping.'),
  name: type('string').describe('Name of the IDP'),
  'pkceChallengeMethod?': type('string').describe(
    'PKCE code challenge method.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
  ),
  'pkceEnabled?': type('boolean').describe(
    'Determines whether PKCE is enabled.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
  ),
  redirectUris: type(
    type('string').describe('URIs, to which a user is redirected after authorization.'),
  )
    .array()
    .describe('URIs, to which a user is redirected after authorization.'),
  scopes: type(type('string').describe('List of requested scopes'))
    .array()
    .describe('List of requested scopes'),
  tokenEndPointUrl: type('string').describe('URL of the token endpoint'),
  'userImportEnabled?': type('boolean').describe(
    'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
  ),
  'userImportGroup?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
    ),
  userInfoEndPointUrl: type('string').describe('URL of the user info endpoint'),
  'userInfoSource?': type("'user_info_endpoint' | 'id_token'").describe(
    '&#128640; Since v4.23.0\n\nSource, which is used to get user information at the import or update of a user.',
  ),
  'userManagementUrl?': type('string').describe(
    'URL of the user management UI.\n\nUse empty string to remove.',
  ),
  'userUpdateEnabled?': type('boolean').describe(
    'Determines if the DRACOON account is updated with data from AD / IDP.\n\nFor OpenID Connect, the scopes `email` and `profile` are needed.',
  ),
}).describe('Request model for creating an OpenID Connect IDP configuration')

export type CreateOpenIdIdpConfigRequest = typeof CreateOpenIdIdpConfigRequestSchema.infer

export const CreateRoomRequestSchema = type({
  'adminGroupIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('List of group ids\n\nA room requires at least one admin (user or group)'),
  )
    .array()
    .describe('List of group ids\n\nA room requires at least one admin (user or group)'),
  'adminIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('List of user ids\n\nA room requires at least one admin (user or group)'),
  )
    .array()
    .describe('List of user ids\n\nA room requires at least one admin (user or group)'),
  'classification?': type('1 | 2 | 3 | 4').describe(
    'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
  ),
  'hasActivitiesLog?': type('boolean').describe('Is activities log active (for rooms only)'),
  'hasRecycleBin?': type('boolean').describe(
    '&#128679; Deprecated since v4.10.0\n\nIs recycle bin active (for rooms only)\n\nRecycle bin is always on (disabling is not possible).',
  ),
  'inheritPermissions?': type('boolean').describe(
    'Inherit permissions from parent room\n\n(default: `false` if `parentId` is `0`; otherwise: `true`)',
  ),
  name: type('string').describe('Name'),
  'newGroupMemberAcceptance?': type("'autoallow' | 'pending'").describe(
    'Behaviour when new users are added to the group:\n\n* `autoallow`\n\n* `pending`\n\n\n\nOnly relevant if `adminGroupIds` has items.',
  ),
  'notes?': type('string').describe('User notes\n\nUse empty string to remove.'),
  'parentId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Parent room ID or `null` (not 0) to create a top level room'),
  'quota?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Quota in byte'),
  'recycleBinRetentionPeriod?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 9999',
  ).describe('Retention period for deleted nodes in days'),
  'timestampCreation?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
  ),
  'timestampModification?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
  ),
}).describe('Request model for creating a room')

export type CreateRoomRequest = typeof CreateRoomRequestSchema.infer

export const CreateShareUploadChannelRequestSchema = type({
  'directS3Upload?': type('boolean').describe('&#128640; Since v4.15.0\n\nUpload direct to S3'),
  name: type('string').describe('File name'),
  'password?': type('string').describe('Password'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('File size in byte'),
  'timestampCreation?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
  ),
  'timestampModification?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
  ),
}).describe('Request model for creating an upload channel')

export type CreateShareUploadChannelRequest = typeof CreateShareUploadChannelRequestSchema.infer

export const CreateShareUploadChannelResponseSchema = type({
  uploadId: type('string').describe('Upload (channel) ID'),
  uploadUrl: type('string').describe('(public) Upload URL'),
}).describe('Upload channel information')

export type CreateShareUploadChannelResponse = typeof CreateShareUploadChannelResponseSchema.infer

export const CreateUploadShareRequestSchema = type({
  'creatorLanguage?': type('string').describe(
    '&#128679; Deprecated since v4.20.0\n\nLanguage tag for messages to creator',
  ),
  'expiration?': ObjectExpirationSchema,
  'filesExpiryPeriod?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Number of days after which uploaded files expire'),
  'internalNotes?': type('string').describe('&#128640; Since v4.11.0\n\nInternal notes'),
  'mailBody?': type('string').describe(
    '&#128679; Deprecated since v4.11.0\n\nNotification email content',
  ),
  'mailRecipients?': type('string').describe(
    '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient email addresses',
  ),
  'mailSubject?': type('string').describe(
    '&#128679; Deprecated since v4.11.0\n\nNotification email subject',
  ),
  'maxSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Maximal total size of uploaded files (in bytes)'),
  'maxSlots?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximal amount of files to upload',
  ),
  'name?': type('string').describe('Alias name\n\n(default: name of the shared node)'),
  'notes?': type('string').describe('User notes'),
  'notifyCreator?': type('boolean').describe(
    '&#128679; Deprecated since v4.20.0\n\nNotify creator on every upload.',
  ),
  'password?': type('string').describe('Password'),
  'receiverLanguage?': type('string').describe('Language tag for messages to receiver'),
  'sendMail?': type('boolean').describe(
    '&#128679; Deprecated since v4.11.0\n\nNotify recipients via email\n\nPlease use `POST /shares/uploads/{share_id}/email` API instead.',
  ),
  'sendSms?': type('boolean').describe(
    '&#128679; Deprecated since v4.11.0\n\nSend share password via SMS\n\nPlease use `textMessageRecipients` attribute instead.',
  ),
  'showCreatorName?': type('boolean').describe(
    '&#128640; Since v4.11.0\n\nShow creator first and last name.',
  ),
  'showCreatorUsername?': type('boolean').describe(
    '&#128640; Since v4.11.0\n\nShow creator email address.',
  ),
  'showUploadedFiles?': type('boolean').describe('Allow display of already uploaded files'),
  'smsRecipients?': type('string').describe(
    '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient MSISDNs',
  ),
  targetId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Target room or folder ID'),
  'textMessageRecipients?': type(
    type('string').describe('List of recipient FQTNs\n\nE.123 / E.164 Format'),
  )
    .array()
    .describe('&#128640; Since v4.11.0\n\nList of recipient FQTNs\n\nE.123 / E.164 Format'),
}).describe('Request model for creating an Upload Share')

export type CreateUploadShareRequest = typeof CreateUploadShareRequestSchema.infer

export const UserAuthDataSchema = type({
  'adConfigId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "ID of the user's Active Directory.",
  ),
  'login?': type('string').describe('User login name'),
  method: type('string').describe(
    'Authentication method\n\n\n\nAuthentication methods:\n\n* `basic`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`',
  ),
  'mustChangePassword?': type('boolean').describe(
    'Determines whether user has to change his / her password\n\n* default: `true` for `basic` auth type\n\n* default: `false` for `active_directory`, `openid` and `radius` auth types',
  ),
  'oidConfigId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "ID of the user's OIDC provider.",
  ),
  'password?': type('string').describe(
    'Password (only relevant for `basic` authentication type)\n\n*NOT* your Active Directory, OpenID or RADIUS password!',
  ),
}).describe('User Authentication Data')

export type UserAuthData = typeof UserAuthDataSchema.infer

export const UserAuthMethodSchema = type({
  authId: type('string').describe(
    'Authentication method\n\n\n\nAuthentication methods:\n\n* `basic`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`',
  ),
  isEnabled: type('boolean').describe('Is enabled'),
  'options?': type(KeyValueEntrySchema).array().describe('Authentication method options'),
}).describe('Authentication method')

export type UserAuthMethod = typeof UserAuthMethodSchema.infer

export const MfaConfigSchema = type({ 'mfaEnforced?': 'boolean' }).describe(
  'Multi-factor authentication configuration',
)

export type MfaConfig = typeof MfaConfigSchema.infer

export const CreateUserRequestSchema = type({
  'authData?': UserAuthDataSchema,
  'authMethods?': type(UserAuthMethodSchema)
    .array()
    .describe(
      '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
    ),
  'email?': type('string').describe('Email '),
  'expiration?': ObjectExpirationSchema,
  firstName: type('string').describe('User first name'),
  'gender?': type('string').describe(
    '&#128679; Deprecated since v4.12.0\n\nGender\n\nDo NOT use `gender`! It will be ignored.',
  ),
  'isNonmemberViewer?': type('boolean').describe(
    '&#128640; Since v4.12.0\n\nDetermines whether user has the role NONMEMBER_VIEWER',
  ),
  lastName: type('string').describe('User last name'),
  'login?': type('string').describe('&#128679; Deprecated since v4.13.0\n\nUser login name'),
  'mfaConfig?': MfaConfigSchema,
  'needsToChangePassword?': type('boolean').describe(
    '&#128679; Deprecated since v4.13.0\n\nDetermines whether user has to change his / her initial password.\n\nuse `authDate.mustChangePassword` instead',
  ),
  'notifyUser?': type('boolean').describe(
    '&#128640; Since v4.9.0\n\nNotify user about his new account\n\n* default: `true` for `basic` auth type\n\n* default: `false` for `active_directory`, `openid` and `radius` auth types',
  ),
  'password?': type('string').describe(
    '&#128679; Deprecated since v4.13.0\n\nAn initial password may be preset\n\nuse `authData` instead',
  ),
  'phone?': type('string').describe('Phone number'),
  'receiverLanguage?': type('string').describe('IETF language tag'),
  'title?': type('string').describe('&#128679; Deprecated since v4.18.0\n\nJob title'),
  'userName?': type('string').describe('&#128640; Since v4.13.0\n\nUsername'),
}).describe('Request model for creating an user')

export type CreateUserRequest = typeof CreateUserRequestSchema.infer

export const CreateWebhookRequestSchema = type({
  eventTypeNames: type(type('string').describe('List of names of event types'))
    .array()
    .describe('List of names of event types'),
  'isEnabled?': type('boolean').describe('Is enabled'),
  name: type('string').describe('Name'),
  'secret?': type('string').describe('Secret; used for event message signatures'),
  'triggerExampleEvent?': type('boolean').describe(
    'If set to true, an example event is being created',
  ),
  url: type('string').describe('URL (must begin with the `HTTPS` scheme)'),
}).describe('Request model for creating a webhook')

export type CreateWebhookRequest = typeof CreateWebhookRequestSchema.infer

export const CustomerAttributesSchema = type({
  items: type(KeyValueEntrySchema).array().describe('List of customer attributes'),
}).describe('List of customer attributes')

export type CustomerAttributes = typeof CustomerAttributesSchema.infer

export const CustomerSchema = type({
  'activationCode?': type('string').describe(
    '&#128679; Deprecated since v4.8.0\n\nCustomer activation code string:\n\n* valid only for types `free` and `demo`\n\n* for `pay` customers it is empty',
  ),
  cntGuestUser: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of guest user accounts',
  ),
  cntInternalUser: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of internal user accounts',
  ),
  companyName: type('string').describe('Company name'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation date'),
  'customerAttributes?': CustomerAttributesSchema,
  customerContractType: type("'demo' | 'free' | 'pay'").describe('Customer type'),
  customerUuid: type('string').describe('&#128640; Since v4.21.0\n\nCustomer UUID'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the customer'),
  'isLocked?': type('boolean').describe(
    'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
  ),
  'lastLoginAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of last seen login for the customer'),
  lockStatus: type('boolean').describe(
    '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
  ),
  'providerCustomerId?': type('string').describe('Provider customer ID'),
  quotaMax: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Maximal disc space which can be allocated by customer in bytes. -1 for unlimited'),
  quotaUsed: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Used amount of disc space in bytes'),
  'trialDaysLeft?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of days left for trial period (relevant only for type `demo`)\n\n(not used)',
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Modification date'),
  userMax: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximal number of users',
  ),
  userUsed: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of users which are already allocated.',
  ),
  'webhooksMax?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('&#128640; Since v4.19.0\n\nMaximal number of webhooks'),
}).describe('Customer information')

export type Customer = typeof CustomerSchema.infer

export const CustomerDataSchema = type({
  accountsLimit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'User accounts limit',
  ),
  accountsUsed: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'User accounts used',
  ),
  cntGuestUser: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of guest user accounts',
  ),
  cntInternalUser: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of internal user accounts',
  ),
  customerEncryptionEnabled: type('boolean').describe('Clientside encryption for customer enabled'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the customer'),
  isProviderCustomer: type('boolean').describe('Customer is Provider Customer'),
  name: type('string').describe('Customer name'),
  spaceLimit: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Space limit (in bytes). -1 for unlimited'),
  spaceUsed: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Space used (in bytes)'),
}).describe('Customer information')

export type CustomerData = typeof CustomerDataSchema.infer

export const CustomerListSchema = type({
  items: type(CustomerSchema).array().describe('List of customers'),
  range: RangeSchema,
}).describe('List of customers')

export type CustomerList = typeof CustomerListSchema.infer

export const CustomerSettingsRequestSchema = type({
  'homeRoomParentName?': type('string').describe('Homeroom Parent Name'),
  'homeRoomQuota?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Homeroom Quota in bytes'),
  'homeRoomsActive?': type('boolean').describe('Homerooms active'),
}).describe('Request model for setting the customer settings')

export type CustomerSettingsRequest = typeof CustomerSettingsRequestSchema.infer

export const CustomerSettingsResponseSchema = type({
  'homeRoomParentId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Homeroom Parent ID'),
  'homeRoomParentName?': type('string').describe('Homeroom Parent Name'),
  'homeRoomQuota?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Homeroom Quota in bytes'),
  homeRoomsActive: type('boolean').describe('Homerooms active'),
}).describe('Customer settings')

export type CustomerSettingsResponse = typeof CustomerSettingsResponseSchema.infer

export const DeleteDeletedNodesRequestSchema = type({
  deletedNodeIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('List of deleted node IDs'),
  )
    .array()
    .describe('List of deleted node IDs'),
}).describe('Request model for deleting nodes from recycle bin')

export type DeleteDeletedNodesRequest = typeof DeleteDeletedNodesRequestSchema.infer

export const DeleteDownloadSharesRequestSchema = type({
  shareIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('List of share IDs'),
  )
    .array()
    .describe('List of share IDs'),
}).describe('Request model for deleting Download Shares')

export type DeleteDownloadSharesRequest = typeof DeleteDownloadSharesRequestSchema.infer

export const DeleteNodesRequestSchema = type({
  nodeIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('List of node IDs'),
  )
    .array()
    .describe('List of node IDs'),
}).describe('Request model for deleting nodes')

export type DeleteNodesRequest = typeof DeleteNodesRequestSchema.infer

export const DeleteUploadSharesRequestSchema = type({
  shareIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('List of share IDs'),
  )
    .array()
    .describe('List of share IDs'),
}).describe('Request model for deleting Upload Shares')

export type DeleteUploadSharesRequest = typeof DeleteUploadSharesRequestSchema.infer

export const DeletedNodeSchema = type({
  'accessedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last access date'),
  'classification?': type('1 | 2 | 3 | 4').describe(
    'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\n(default: classification from parent room)',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation date'),
  'createdBy?': UserInfoSchema,
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Deletion date'),
  'deletedBy?': UserInfoSchema,
  'expireAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration date'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Node ID'),
  'isEncrypted?': type('boolean').describe('Encryption state'),
  name: type('string').describe('Node name'),
  'notes?': type('string').describe('User notes'),
  parentId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Parent node ID (room or folder)'),
  parentPath: type('string').describe('Parent node path\n\n`/` if node is a root node (room)'),
  'referenceId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('&#128640; Since v4.37.0\n\nReference ID. Identical across all versions of a file'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Node size in byte'),
  type: type("'folder' | 'file'").describe('Node type'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Modification date'),
  'updatedBy?': UserInfoSchema,
}).describe('Deleted node information (Deleted node can be a folder or file)')

export type DeletedNode = typeof DeletedNodeSchema.infer

export const DeletedNodeSummarySchema = type({
  cntVersions: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of deleted versions of this file',
  ),
  firstDeletedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('First deleted version'),
  lastDeletedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last deleted version'),
  lastDeletedNodeId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Node ID of last deleted version'),
  name: type('string').describe('Node name'),
  parentId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Parent node ID (room or folder)'),
  parentPath: type('string').describe('Parent node path\n\n`/` if node is a root node (room)'),
  'referenceId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('&#128640; Since v4.37.0\n\nReference ID. Identical across all versions of a file'),
  'timestampCreation?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('&#128640; Since v4.22.0\n\nTime the node was created on external file system'),
  'timestampModification?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system',
  ),
  type: type("'folder' | 'file'").describe('Node type'),
}).describe('Deleted node information (Deleted node can be a folder or file)')

export type DeletedNodeSummary = typeof DeletedNodeSummarySchema.infer

export const DeletedNodeSummaryListSchema = type({
  items: type(DeletedNodeSummarySchema).array().describe('List of deleted nodes (summary)'),
  range: RangeSchema,
}).describe('List of deleted nodes')

export type DeletedNodeSummaryList = typeof DeletedNodeSummaryListSchema.infer

export const DeletedNodeVersionsListSchema = type({
  items: type(DeletedNodeSchema).array().describe('List of deleted nodes'),
  range: RangeSchema,
}).describe('List of deleted versions of nodes')

export type DeletedNodeVersionsList = typeof DeletedNodeVersionsListSchema.infer

export const DownloadShareSchema = type({
  accessKey: type('string').describe('Share access key to generate secure link'),
  'classification?': type('1 | 2 | 3 | 4').describe(
    '&#128679; Deprecated since v4.11.0\n\nClassification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\n(default: classification from parent room)',
  ),
  cntDownloads: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Downloads counter (incremented on each download)',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation date'),
  createdBy: UserInfoSchema,
  'dataUrl?': type('string').describe('Path to shared download node'),
  'expireAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration date'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Share ID'),
  'internalNotes?': type('string').describe('&#128640; Since v4.11.0\n\nInternal notes'),
  'isEncrypted?': type('boolean').describe(
    'Encrypted share\n\n(this only applies to shared files, not folders)',
  ),
  'isProtected?': type('boolean').describe('Is share protected by password'),
  'maxDownloads?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Max allowed downloads',
  ),
  name: type('string').describe('Alias name'),
  nodeId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Source node ID'),
  'nodePath?': type('string').describe('Path to shared download node'),
  'nodeType?': type('string').describe('Node type'),
  'notes?': type('string').describe('User notes'),
  notifyCreator: type('boolean').describe(
    '&#128679; Deprecated since v4.20.0\n\nNotify creator on every download.',
  ),
  'recipients?': type('string').describe(
    '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient email addresses',
  ),
  'showCreatorName?': type('boolean').describe('Show creator first and last name.'),
  'showCreatorUsername?': type('boolean').describe('Show creator email address.'),
  'smsRecipients?': type('string').describe(
    '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient MSISDNs',
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Modification date'),
  'updatedBy?': UserInfoSchema,
}).describe('Download Share information')

export type DownloadShare = typeof DownloadShareSchema.infer

export const DownloadShareLinkEmailSchema = type({
  body: type('string').describe('Notification email content'),
  'receiverLanguage?': type('string').describe('Language tag for messages to receiver'),
  recipients: type(type('string').describe('List of recipient email addresses'))
    .array()
    .describe('List of recipient email addresses'),
}).describe('Request model for sending an email of a Download Share link')

export type DownloadShareLinkEmail = typeof DownloadShareLinkEmailSchema.infer

export const DownloadShareListSchema = type({
  items: type(DownloadShareSchema).array().describe('List of Download Shares'),
  range: RangeSchema,
}).describe('List of Download Shares')

export type DownloadShareList = typeof DownloadShareListSchema.infer

export const DownloadTokenGenerateResponseSchema = type({
  downloadUrl: type('string').describe('Download URL'),
}).describe('Download URL')

export type DownloadTokenGenerateResponse = typeof DownloadTokenGenerateResponseSchema.infer

export const EmergencyMfaCodeResponseSchema = type({
  code: type('string').describe(
    'Emergency TOTP code which can be used instead of standard TOTP code',
  ),
}).describe('Emergency TOTP code')

export type EmergencyMfaCodeResponse = typeof EmergencyMfaCodeResponseSchema.infer

export const EnableCustomerEncryptionRequestSchema = type({
  dataSpaceRescueKey: UserKeyPairContainerSchema,
  enableCustomerEncryption: type('boolean').describe(
    'Set `true` to enable encryption for this customer',
  ),
}).describe('Request model for enabling customer encryption')

export type EnableCustomerEncryptionRequest = typeof EnableCustomerEncryptionRequestSchema.infer

export const EncryptRoomRequestSchema = type({
  'dataRoomRescueKey?': UserKeyPairContainerSchema,
  isEncrypted: type('boolean').describe('Encryption state'),
  'useDataSpaceRescueKey?': type('boolean').describe(
    'Use system emergency password (rescue key) for files in this room',
  ),
}).describe('Request model for handling encryption settings for a room')

export type EncryptRoomRequest = typeof EncryptRoomRequestSchema.infer

export const EncryptionInfoSchema = type({
  dataSpaceKeyState: type("'none' | 'available' | 'pending'").describe('DRACOON key state'),
  roomKeyState: type("'none' | 'available' | 'pending'").describe('Room key state'),
  userKeyState: type("'none' | 'available' | 'pending'").describe('User key state'),
}).describe('Encryption states')

export type EncryptionInfo = typeof EncryptionInfoSchema.infer

export const EncryptionPasswordPoliciesSchema = type({
  'characterRules?': CharacterRulesSchema,
  'minLength?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1024',
  ).describe('Minimum number of characters a password must contain'),
  'rejectKeyboardPatterns?': type('boolean').describe(
    'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
  ),
  'rejectUserInfo?': type('boolean').describe(
    'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Modification date'),
  'updatedBy?': UserInfoSchema,
}).describe('Encryption password policies')

export type EncryptionPasswordPolicies = typeof EncryptionPasswordPoliciesSchema.infer

export const ErrorResponseSchema = type({
  code: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'HTTP status code',
  ),
  'debugInfo?': type('string').describe('Debug information'),
  'errorCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Internal error code',
  ),
  message: type('string').describe('HTTP status code description'),
}).describe('Error information')

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const EventTypeSchema = type({
  id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('ID'),
  name: type('string').describe('Name'),
  usableCustomerAdminWebhook: type('boolean').describe('Usable as customer admin webhook'),
  usableNodeWebhook: type('boolean').describe('Usable as node webhook'),
  usablePushNotification: type('boolean').describe('Usable as push notification'),
  usableTenantWebhook: type('boolean').describe('Usable as tenant webhook'),
}).describe('Event type information')

export type EventType = typeof EventTypeSchema.infer

export const EventTypeListSchema = type({
  items: type(EventTypeSchema).array().describe('List of event types'),
}).describe('List of event types')

export type EventTypeList = typeof EventTypeListSchema.infer

export const EventlogConfigSchema = type({
  'enabled?': type('boolean').describe('Is eventlog enabled?'),
  'logIpEnabled?': type('boolean').describe('Determines whether user’s IP address is logged.'),
  'retentionPeriod?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Retention period (in days) of event log entries.\n\nAfter that period, all entries are deleted.\n\nRecommended value: 7',
  ),
}).describe('Eventlog settings')

export type EventlogConfig = typeof EventlogConfigSchema.infer

export const FailoverServerSchema = type({
  failoverEnabled: type('boolean').describe('RADIUS Failover Server is active'),
  failoverIpAddress: type('string').describe(
    'RADIUS Failover Server IP Address\n\nRequired if failover server is enabled.',
  ),
  failoverPort: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'RADIUS Failover Server Port\n\nRequired if failover server is enabled.',
  ),
}).describe('Failover server information')

export type FailoverServer = typeof FailoverServerSchema.infer

export const FeatureSchema = type({
  featureId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('ID'),
  featureName: type('string').describe('Name'),
  isAvailable: type('boolean').describe('Is Available'),
}).describe('Feature')

export type Feature = typeof FeatureSchema.infer

export const FeaturedOAuthClientSchema = type({
  isAvailable: type('boolean').describe('Is Available'),
  'oauthClientName?': 'string',
}).describe('OAuthClientInfo')

export type FeaturedOAuthClient = typeof FeaturedOAuthClientSchema.infer

export const FileKeyContainerSchema = type({
  iv: type('string').describe('Initial vector'),
  key: type('string').describe('Encryption key'),
  'tag?': type('string').describe('Authentication tag\n\n(needed with authenticated encryption)'),
  version: type('string').describe('Version'),
}).describe('File key container')

export type FileKeyContainer = typeof FileKeyContainerSchema.infer

export const FileFileKeysSchema = type({
  'fileKeyContainer?': FileKeyContainerSchema,
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('File ID'),
}).describe('File key information')

export type FileFileKeys = typeof FileFileKeysSchema.infer

export const FileVersionSchema = type({
  'deleted?': 'boolean',
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Node ID'),
  name: type('string').describe('Name'),
  'parentId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Parent node ID (room or folder)'),
  referenceId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Reference ID. Identical across all versions of a file'),
}).describe('List of File Versions')

export type FileVersion = typeof FileVersionSchema.infer

export const FileVersionListSchema = type({
  items: type(FileVersionSchema).array().describe('List of file versions'),
  range: RangeSchema,
}).describe('List of File Versions')

export type FileVersionList = typeof FileVersionListSchema.infer

export const FirstAdminUserSchema = type({
  'authData?': UserAuthDataSchema,
  'authMethods?': type(UserAuthMethodSchema)
    .array()
    .describe(
      '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
    ),
  'email?': type('string').describe('Email '),
  firstName: type('string').describe('User first name'),
  'gender?': type('string').describe('&#128679; Deprecated since v4.12.0\n\nGender'),
  'language?': type('string').describe(
    '&#128679; Deprecated since v4.7.0\n\nLanguage ID or ISO 639-1 code',
  ),
  lastName: type('string').describe('User last name'),
  'login?': type('string').describe('&#128679; Deprecated since v4.13.0\n\nUser login name'),
  'needsToChangePassword?': type('boolean').describe(
    '&#128679; Deprecated since v4.13.0\n\nDetermines whether user has to change his / her initial password.\n\nuse `authDate.mustChangePassword` instead',
  ),
  'needsToChangeUserName?': type('boolean').describe(
    '&#128679; Deprecated since v4.13.0\n\nIf `true`, the user must change the `userName` at the first login.',
  ),
  'notifyUser?': type('boolean').describe(
    'Notify user about his new account\n\n* default: `true` for `basic` auth type\n\n* default: `false` for `active_directory`, `openid` and `radius` auth types',
  ),
  'password?': type('string').describe(
    '&#128679; Deprecated since v4.13.0\n\nAn initial password may be preset\n\nuse `authData` instead',
  ),
  'phone?': type('string').describe('Phone number'),
  'receiverLanguage?': type('string').describe('IETF language tag'),
  'title?': type('string').describe('&#128679; Deprecated since v4.18.0\n\nJob title'),
  'userName?': type('string').describe('&#128640; Since v4.13.0\n\nUsername'),
}).describe('First administrator user')

export type FirstAdminUser = typeof FirstAdminUserSchema.infer

export const GeneralSettingsSchema = type({
  'authTokenRestrictions?': AuthTokenRestrictionsSchema,
  'cryptoEnabled?': type('boolean').describe(
    'Activation status of client-side encryption.\n\nCan only be enabled once; disabling is not possible.',
  ),
  'emailNotificationButtonEnabled?': type('boolean').describe('Enable email notification button'),
  'eulaEnabled?': type('boolean').describe('Each user has to confirm the EULA at first login.'),
  'hideLoginInputFields?': type('boolean').describe(
    '&#128679; Deprecated since v4.42.0\n\nDefines if login fields should be hidden',
  ),
  'mediaServerEnabled?': type('boolean').describe(
    '&#128679; Deprecated since v4.12.0\n\nDetermines if the media server is enabled',
  ),
  's3TagsEnabled?': type('boolean').describe(
    '&#128640; Since v4.9.0\n\nDefines if S3 tags are enabled',
  ),
  'sharePasswordSmsEnabled?': type('boolean').describe('Allow sending of share passwords via SMS'),
  'useS3Storage?': type('boolean').describe('Defines if S3 is used as storage backend'),
  'weakPasswordEnabled?': type('boolean').describe(
    '&#128679; Deprecated since v4.14.0\n\nAllow weak password\n\n* A weak password has to fulfill the following criteria:\n\n   * is at least 8 characters long\n\n   * contains letters and numbers\n\n* A strong password has to fulfill the following criteria in addition:\n\n   * contains at least one special character\n\n   * contains upper and lower case characters\n\nPlease use `GET /system/config/policies/passwords` API to get configured password policies.',
  ),
}).describe('General settings')

export type GeneralSettings = typeof GeneralSettingsSchema.infer

export const GeneralSettingsInfoSchema = type({
  'authTokenRestrictions?': AuthTokenRestrictionsSchema,
  'cryptoEnabled?': type('boolean').describe(
    'Activation status of client-side encryption.\n\nCan only be enabled once; disabling is not possible.',
  ),
  'emailNotificationButtonEnabled?': type('boolean').describe('Enable email notification button'),
  'eulaEnabled?': type('boolean').describe('Each user has to confirm the EULA at first login.'),
  'hideLoginInputFields?': type('boolean').describe(
    '&#128679; Deprecated since v4.42.0\n\nDefines if login fields should be hidden',
  ),
  'homeRoomParentId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('&#128640; Since v4.10.0\n\nHomeroom Parent ID'),
  homeRoomsActive: type('boolean').describe('&#128640; Since v4.10.0\n\nHomerooms active'),
  'mediaServerEnabled?': type('boolean').describe(
    '&#128679; Deprecated since v4.12.0\n\nDetermines if the media server is enabled',
  ),
  's3TagsEnabled?': type('boolean').describe(
    '&#128640; Since v4.9.0\n\nDefines if S3 tags are enabled',
  ),
  'sharePasswordSmsEnabled?': type('boolean').describe('Allow sending of share passwords via SMS'),
  subscriptionPlan: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '&#128640; Since v4.30.0\n\nSubscription Plan',
  ),
  'useS3Storage?': type('boolean').describe('Defines if S3 is used as storage backend'),
  'weakPasswordEnabled?': type('boolean').describe(
    '&#128679; Deprecated since v4.14.0\n\nAllow weak password\n\n* A weak password has to fulfill the following criteria:\n\n   * is at least 8 characters long\n\n   * contains letters and numbers\n\n* A strong password has to fulfill the following criteria in addition:\n\n   * contains at least one special character\n\n   * contains upper and lower case characters\n\nPlease use `GET /system/config/policies/passwords` API to get configured password policies.',
  ),
}).describe('General settings')

export type GeneralSettingsInfo = typeof GeneralSettingsInfoSchema.infer

export const GeneratePresignedUrlsRequestSchema = type({
  firstPartNumber: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'First part number of a range of requested presigned URLs (for S3 it is: `1`)',
  ),
  lastPartNumber: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Last part number of a range of requested presigned URLs',
  ),
  size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      '`Content-Length` header size for each presigned URL (in bytes)\n\n*MUST* be >= 5 MB except the last part.',
    ),
}).describe('Request model for generating presigned URLs')

export type GeneratePresignedUrlsRequest = typeof GeneratePresignedUrlsRequestSchema.infer

export const RightSchema = type({
  description: type('string').describe('Right description'),
  id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Unique identifier for the right',
  ),
  name: type('string').describe('Right (unique) name'),
}).describe('Right information')

export type Right = typeof RightSchema.infer

export const RoleSchema = type({
  description: type('string').describe('Role description'),
  id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Unique identifier for the role',
  ),
  'items?': type(RightSchema).array().describe('List of reachable right over role'),
  name: type('string').describe('Role (unique) name'),
}).describe('Role information')

export type Role = typeof RoleSchema.infer

export const RoleListSchema = type({
  items: type(RoleSchema).array().describe('List of roles'),
}).describe('List of roles')

export type RoleList = typeof RoleListSchema.infer

export const GroupSchema = type({
  cntUsers: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Amount of users',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation date'),
  createdBy: UserInfoSchema,
  'expireAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration date'),
  'groupRoles?': RoleListSchema,
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the group'),
  name: type('string').describe('Group name'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Modification date'),
  'updatedBy?': UserInfoSchema,
}).describe('Group information')

export type Group = typeof GroupSchema.infer

export const GroupIdsSchema = type({
  ids: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('List of group IDs'),
  )
    .array()
    .describe('List of group IDs'),
}).describe('Group IDs')

export type GroupIds = typeof GroupIdsSchema.infer

export const GroupInfoSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the group'),
  name: type('string').describe('Group name'),
}).describe('Group information')

export type GroupInfo = typeof GroupInfoSchema.infer

export const GroupListSchema = type({
  items: type(GroupSchema).array().describe('List of groups'),
  range: RangeSchema,
}).describe('List of groups')

export type GroupList = typeof GroupListSchema.infer

export const GroupUserSchema = type({
  displayName: type('string').describe(
    '&#128679; Deprecated since v4.11.0\n\nDisplay name\n\nuse information from `UserInfo` instead to combine a display name',
  ),
  email: type('string').describe(
    '&#128679; Deprecated since v4.11.0\n\nEmail \n\nuse `email` from `UserInfo` instead',
  ),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      '&#128679; Deprecated since v4.11.0\n\nUnique identifier for the user\n\nuse `id` from `UserInfo` instead',
    ),
  isMember: type('boolean').describe('Determines whether user is a member of the group or not'),
  login: type('string').describe('&#128679; Deprecated since v4.11.0\n\nUser login name'),
  userInfo: UserInfoSchema,
}).describe('User information')

export type GroupUser = typeof GroupUserSchema.infer

export const GroupUserListSchema = type({
  items: type(GroupUserSchema).array().describe('List of group-user mappings'),
  range: RangeSchema,
}).describe('List of users')

export type GroupUserList = typeof GroupUserListSchema.infer

export const GuestUsersPoliciesConfigSchema = type({
  isInviteUsersEnabled: type('boolean').describe(
    'Determines whether the invite of users to rooms is enabled.',
  ),
}).describe('Set of guest user policies')

export type GuestUsersPoliciesConfig = typeof GuestUsersPoliciesConfigSchema.infer

export const InfrastructurePropertiesSchema = type({
  'isDracoonCloud?': type('boolean').describe(
    '&#128640; Since v4.21.0\n\nDetermines if the DRACOON Core is deployed in the cloud environment',
  ),
  'mediaServerConfigEnabled?': type('boolean').describe(
    'Determines if the media server is enabled',
  ),
  's3DefaultRegion?': type('string').describe('Suggested S3 Region'),
  's3EnforceDirectUpload?': type('boolean').describe(
    '&#128640; Since v4.15.0\n\nEnforce direct upload to S3',
  ),
  'smsConfigEnabled?': type('boolean').describe('Allow sending of share passwords via SMS'),
  'tenantUuid?': type('string').describe('&#128640; Since v4.21.0\n\nCurrent tenant UUID'),
}).describe('Infrastructure properties')

export type InfrastructureProperties = typeof InfrastructurePropertiesSchema.infer

export const LastAdminGroupRoomSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Room ID'),
  name: type('string').describe('Room name'),
  'parentId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Parent room ID'),
  parentPath: type('string').describe('Parent node path\n\n`/` if node is a root node (room)'),
}).describe('Room information')

export type LastAdminGroupRoom = typeof LastAdminGroupRoomSchema.infer

export const LastAdminGroupRoomListSchema = type({
  items: type(LastAdminGroupRoomSchema).array().describe('List of last admin rooms'),
}).describe('List of (last admin group) rooms')

export type LastAdminGroupRoomList = typeof LastAdminGroupRoomListSchema.infer

export const LastAdminUserRoomSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Room ID'),
  lastAdminInGroup: type('boolean').describe(
    'Determines whether user is last admin of a room due to being the last member of last admin group',
  ),
  'lastAdminInGroupId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'ID of the last admin group where the user is the only remaining member\n\n(returned only if `lastAdminInGroup` is `true`)',
    ),
  name: type('string').describe('Room name'),
  'parentId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Parent room ID'),
  parentPath: type('string').describe('Parent node path\n\n`/` if node is a root node (room)'),
}).describe('Room information')

export type LastAdminUserRoom = typeof LastAdminUserRoomSchema.infer

export const LastAdminUserRoomListSchema = type({
  items: type(LastAdminUserRoomSchema).array().describe('List of last admin rooms'),
}).describe('List of (last admin user) rooms')

export type LastAdminUserRoomList = typeof LastAdminUserRoomListSchema.infer

export const LogEventSchema = type({
  'attribute1?': type('string').describe('Attribute 1'),
  'attribute2?': type('string').describe('Attribute 2'),
  'attribute3?': type('string').describe('Attribute 3'),
  'authParentSource?': type('string').describe('Auth parent source ID'),
  'authParentTarget?': type('string').describe('Auth parent target ID'),
  'customerId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the customer'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Event ID'),
  message: type('string').describe('Event description'),
  'objectId1?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Object ID 1'),
  'objectId2?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Object ID 2'),
  'objectName1?': type('string').describe('Object name 1'),
  'objectName2?': type('string').describe('Object name 2'),
  'objectType1?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Object type 1',
  ),
  'objectType2?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Object type 2',
  ),
  'operationId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Operation type ID',
  ),
  'operationName?': type('string').describe('Operation name'),
  'status?': type('0 | 2').describe('Operation status:\n\n* `0` - Success\n\n* `2` - Error'),
  time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event timestamp'),
  'userClient?': type('string').describe('Client'),
  userId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the user'),
  'userIp?': type('string').describe('User IP'),
  'userName?': type('string').describe('Username'),
}).describe('Log event information')

export type LogEvent = typeof LogEventSchema.infer

export const LogEventListSchema = type({
  items: type(LogEventSchema).array().describe('List of log events'),
  range: RangeSchema,
}).describe('List of log events')

export type LogEventList = typeof LogEventListSchema.infer

export const LogOperationSchema = type({
  id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Operation type ID',
  ),
  isDeprecated: type('boolean').describe('Determines whether log operation is deprecated or not'),
  name: type('string').describe('Operation name'),
}).describe('Log operation')

export type LogOperation = typeof LogOperationSchema.infer

export const LogOperationListSchema = type({
  operationList: type(LogOperationSchema).array().describe('List of all log operations'),
}).describe('List of log operations')

export type LogOperationList = typeof LogOperationListSchema.infer

export const PasswordExpirationSchema = type({
  enabled: type('boolean').describe('Determines whether password expiration is enabled'),
  'maxPasswordAge?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum allowed password age (in days)',
  ),
}).describe('Password expiration information')

export type PasswordExpiration = typeof PasswordExpirationSchema.infer

export const UserLockoutSchema = type({
  enabled: type('boolean').describe('Determines whether user lockout is enabled'),
  'lockoutPeriod?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Amount of minutes a user has to wait to make another login attempt after `maxNumberOfLoginFailures` has been exceeded',
  ),
  'maxNumberOfLoginFailures?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Maximum allowed number of failed login attempts'),
}).describe('User lockout information')

export type UserLockout = typeof UserLockoutSchema.infer

export const LoginPasswordPoliciesSchema = type({
  characterRules: CharacterRulesSchema,
  minLength: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1024',
  ).describe('Minimum number of characters a password must contain'),
  numberOfArchivedPasswords: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 10',
  ).describe(
    'Number of passwords to archive\n\n(must be between `0` and `10`; `0` means that password history is disabled)',
  ),
  passwordExpiration: PasswordExpirationSchema,
  rejectDictionaryWords: type('boolean').describe(
    'Determines whether a password must NOT contain word(s) from a dictionary',
  ),
  rejectKeyboardPatterns: type('boolean').describe(
    'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
  ),
  rejectUserInfo: type('boolean').describe(
    'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Modification date'),
  updatedBy: UserInfoSchema,
  userLockout: UserLockoutSchema,
}).describe('Login password policies')

export type LoginPasswordPolicies = typeof LoginPasswordPoliciesSchema.infer

export const LoginRequestSchema = type({
  'authType?': type("'basic' | 'active_directory' | 'radius'").describe('Authentication methods'),
  'language?': type('string').describe(
    '&#128679; Deprecated since v4.7.0\n\nLanguage ID or ISO 639-1 code',
  ),
  'login?': type('string').describe('&#128679; Deprecated since v4.7.0\n\nUser login name'),
  password: type('string').describe('Password'),
  'state?': type('string').describe(
    'For RADIUS Access-Challenge\n\nIf a `replyState` is returned, it must be included as `state` in the following request.',
  ),
  'token?': type('string').describe('RADIUS Token'),
  'userName?': type('string').describe('&#128640; Since v4.13.0\n\nUsername'),
}).describe('User credentials')

export type LoginRequest = typeof LoginRequestSchema.infer

export const LoginResponseSchema = type({
  token: type('string').describe('Authentication token'),
}).describe('Authentication token')

export type LoginResponse = typeof LoginResponseSchema.infer

export const MfaPoliciesConfigSchema = type({
  isMfaEnforced: type('boolean').describe(
    'Determines whether multi-factor authentication is enforced',
  ),
}).describe('Set of multi-factor authentication policies')

export type MfaPoliciesConfig = typeof MfaPoliciesConfigSchema.infer

export const MfaSetupStatusSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation date'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID'),
  mfaType: type("'TOTP' | 'EMERGENCY' | 'U2F'").describe('Type of second factor authentication'),
  name: type('string').describe(
    'A name to identify the MFA setup by the user. Default is MFA-type followed by a number',
  ),
}).describe('Contains the save-to-send-out information of a MFA-setup')

export type MfaSetupStatus = typeof MfaSetupStatusSchema.infer

export const MfaTotpConfirmationRequestSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID'),
  otp: type('string').describe('Generated valid OTP'),
})

export type MfaTotpConfirmationRequest = typeof MfaTotpConfirmationRequestSchema.infer

export const UserIdFileIdItemSchema = type({
  'fileId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('File ID'),
  'userId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the user'),
}).describe('User ID and file ID mapping')

export type UserIdFileIdItem = typeof UserIdFileIdItemSchema.infer

export const UserUserPublicKeySchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the user'),
  'publicKeyContainer?': PublicKeyContainerSchema,
}).describe('Public key information')

export type UserUserPublicKey = typeof UserUserPublicKeySchema.infer

export const MissingKeysResponseSchema = type({
  'files?': type(FileFileKeysSchema).array().describe('List of file keys'),
  'items?': type(UserIdFileIdItemSchema).array().describe('List of user ID and file ID mappings'),
  'range?': RangeSchema,
  'users?': type(UserUserPublicKeySchema).array().describe('List of user public keys'),
}).describe('Missing keys information')

export type MissingKeysResponse = typeof MissingKeysResponseSchema.infer

export const MoveNodeSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Source node ID'),
  'name?': type('string').describe('New node name'),
  'timestampCreation?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
  ),
  'timestampModification?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
  ),
}).describe('Moved node information')

export type MoveNode = typeof MoveNodeSchema.infer

export const MoveNodesRequestSchema = type({
  'items?': type(MoveNodeSchema).array().describe('List of nodes to be moved'),
  'keepShareLinks?': type('boolean').describe(
    'Preserve Download Share Links and point them to the new node.',
  ),
  'nodeIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Node IDs\n\nPlease use `items` instead.'),
  )
    .array()
    .describe('&#128679; Deprecated since v4.5.0\n\nNode IDs\n\nPlease use `items` instead.'),
  'resolutionStrategy?': type("'autorename' | 'overwrite' | 'fail'").describe(
    'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
  ),
}).describe('Request model for moving nodes')

export type MoveNodesRequest = typeof MoveNodesRequestSchema.infer

export const NewCustomerRequestSchema = type({
  'activationCode?': type('string').describe(
    '&#128679; Deprecated since v4.8.0\n\nCustomer activation code string:\n\n* valid only for types `free` and `demo`\n\n* for `pay` customers it is empty',
  ),
  'companyName?': type('string').describe('Company name'),
  'customerAttributes?': CustomerAttributesSchema,
  customerContractType: type("'demo' | 'free' | 'pay'").describe('Customer type'),
  firstAdminUser: FirstAdminUserSchema,
  'isLocked?': type('boolean').describe(
    'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
  ),
  'lockStatus?': type('boolean').describe(
    '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
  ),
  'providerCustomerId?': type('string').describe('Provider customer ID'),
  quotaMax: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Maximal disc space which can be allocated by customer in bytes. -1 for unlimited'),
  'trialDays?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of days left for trial period (relevant only for type `demo`)\n\n(not used)',
  ),
  userMax: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximal number of users',
  ),
  'webhooksMax?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('&#128640; Since v4.19.0\n\nMaximal number of webhooks'),
}).describe('Request model for creating a customer')

export type NewCustomerRequest = typeof NewCustomerRequestSchema.infer

export const NewCustomerResponseSchema = type({
  'activationCode?': type('string').describe(
    '&#128679; Deprecated since v4.8.0\n\nCustomer activation code string:\n\n* valid only for types `free` and `demo`\n\n* for `pay` customers it is empty',
  ),
  companyName: type('string').describe('Company name'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation date'),
  'customerAttributes?': CustomerAttributesSchema,
  customerContractType: type("'demo' | 'free' | 'pay'").describe('Customer type'),
  customerUuid: type('string').describe('&#128640; Since v4.21.0\n\nCustomer UUID'),
  firstAdminUser: FirstAdminUserSchema,
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the customer'),
  'isLocked?': type('boolean').describe(
    'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
  ),
  lockStatus: type('boolean').describe(
    '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
  ),
  'providerCustomerId?': type('string').describe('Provider customer ID'),
  quotaMax: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Maximal disc space which can be allocated by customer in bytes. -1 for unlimited'),
  'trialDays?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of days left for trial period (relevant only for type `demo`)\n\n(not used)',
  ),
  userMax: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximal number of users',
  ),
  'webhooksMax?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('&#128640; Since v4.19.0\n\nMaximal number of webhooks'),
}).describe('Customer information')

export type NewCustomerResponse = typeof NewCustomerResponseSchema.infer

export const NodeSchema = scope({
  UserInfoSchema: UserInfoSchema,
  EncryptionInfoSchema: EncryptionInfoSchema,
  NodePermissionsSchema: NodePermissionsSchema,
  NodeSchema: [
    {
      'authParentId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('&#128640; Since v4.15.0\n\nAuth parent room ID'),
      'branchVersion?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Version of last change in this node or a node further down the tree.'),
      'children?': [
        'NodeSchema[]',
        '@',
        '&#128679; Deprecated since v4.10.0\n\nChild nodes list (if requested)\n\n(for rooms / folders only)',
      ],
      'classification?': [
        '1 | 2 | 3 | 4',
        '@',
        'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential',
      ],
      'cntChildren?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        '&#128679; Deprecated since v4.11.0\n\nNumber of direct children\n\n(no recursion; for rooms / folders only)',
      ],
      'cntComments?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Returns the number of comments of this node.',
      ],
      'cntDeletedVersions?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Number of deleted versions of this file / folder\n\n(for rooms / folders only)',
      ],
      'cntDownloadShares?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Returns the number of Download Shares of this node.',
      ],
      'cntFiles?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        '&#128640; Since v4.11.0\n\nAmount of direct child files where this node is the parent node\n\n(no recursion; for rooms / folders only)',
      ],
      'cntFolders?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        '&#128640; Since v4.11.0\n\nAmount of direct child folders where this node is the parent node\n\n(no recursion; for rooms / folders only)',
      ],
      'cntRooms?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        '&#128640; Since v4.11.0\n\nAmount of direct child rooms where this node is the parent node\n\n(no recursion; for rooms only)',
      ],
      'cntUploadShares?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Returns the number of Upload Shares of this node.',
      ],
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Creation date'),
      'createdBy?': 'UserInfoSchema',
      'encryptionInfo?': 'EncryptionInfoSchema',
      'expireAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Expiration date'),
      'fileType?': ['string', '@', 'File type / extension (for files only)'],
      'hasActivitiesLog?': ['boolean', '@', 'Is activities log active (for rooms only)'],
      'hash?': ['string', '@', 'MD5 hash of file'],
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Node ID'),
      'inheritPermissions?': [
        'boolean',
        '@',
        'Inherit permissions from parent room\n\n(default: `false` if `parentId` is `0`; otherwise: `true`)',
      ],
      'isBrowsable?': [
        'boolean',
        '@',
        '&#128640; Since v4.11.0\n\nDetermines whether node is browsable by client (for rooms only)',
      ],
      'isEncrypted?': ['boolean', '@', 'Encryption state'],
      'isFavorite?': ['boolean', '@', 'Node is marked as favorite (for rooms / folders only)'],
      'mediaToken?': ['string', '@', 'Media server media token'],
      'mediaType?': ['string', '@', 'File media type (for files only)'],
      name: ['string', '@', 'Name'],
      'notes?': ['string', '@', 'User notes'],
      'parentId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Parent node ID (room or folder)'),
      'parentPath?': ['string', '@', 'Parent node path\n\n`/` if node is a root node (room)'],
      'permissions?': 'NodePermissionsSchema',
      'quota?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Quota in byte'),
      'recycleBinRetentionPeriod?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 9999',
        '@',
        'Retention period for deleted nodes in days',
      ],
      'referenceId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          '&#128640; Since v4.37.0\n\nReference ID. Identical across all versions of a file',
        ),
      'size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Node size in byte'),
      'timestampCreation?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('&#128640; Since v4.22.0\n\nTime the node was created on external file system'),
      'timestampModification?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system',
      ),
      type: ["'room' | 'folder' | 'file'", '@', 'Node type'],
      'updatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Modification date'),
      'updatedBy?': 'UserInfoSchema',
    },
    '@',
    'Node information (Node can be a room, folder or file)',
  ],
}).export().NodeSchema

export type Node = typeof NodeSchema.infer

export const NodeListSchema = type({
  items: type(NodeSchema).array().describe('List of nodes'),
  range: RangeSchema,
}).describe('List of nodes')

export type NodeList = typeof NodeListSchema.infer

export const NodeParentSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Node ID'),
  name: type('string').describe('Node name'),
  'parentId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Parent node ID (room or folder)'),
  type: type('string').describe('Node type'),
}).describe('Parent node')

export type NodeParent = typeof NodeParentSchema.infer

export const NodeParentListSchema = type({
  'items?': type(NodeParentSchema).array().describe('List of node parents'),
}).describe('List of parent nodes')

export type NodeParentList = typeof NodeParentListSchema.infer

export const NotificationChannelSchema = type({
  frequency: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Channel frequency (aggregation window size in minutes)'),
  id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Channel ID'),
  isEnabled: type('boolean').describe('Determines whether channel is enabled'),
  name: type('string').describe('Name'),
  type: type('string').describe('Channel type (only `EMAIL` available at the moment)'),
}).describe('Notification channel information')

export type NotificationChannel = typeof NotificationChannelSchema.infer

export const NotificationChannelActivationRequestSchema = type({
  channelId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Channel ID',
  ),
  isEnabled: type('boolean').describe('Determines whether channel is enabled'),
}).describe('Request model for switching notification channel status')

export type NotificationChannelActivationRequest =
  typeof NotificationChannelActivationRequestSchema.infer

export const NotificationChannelListSchema = type({
  items: type(NotificationChannelSchema).array().describe('List of notification channels'),
}).describe('List of notification channels')

export type NotificationChannelList = typeof NotificationChannelListSchema.infer

export const NotificationConfigSchema = type({
  channelIds: type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'List of notification channel IDs',
    ),
  )
    .array()
    .describe('List of notification channel IDs'),
  eventTypeName: type('string').describe('Event type name'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Notification configuration ID'),
  scopeId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Scope ID',
  ),
}).describe('Notification configuration information')

export type NotificationConfig = typeof NotificationConfigSchema.infer

export const NotificationConfigChangeRequestSchema = type({
  channelIds: type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'List of notification channel IDs.\n\nLeave empty to disable notifications.',
    ),
  )
    .array()
    .describe('List of notification channel IDs.\n\nLeave empty to disable notifications.'),
}).describe('Request model for updating notification configuration')

export type NotificationConfigChangeRequest = typeof NotificationConfigChangeRequestSchema.infer

export const NotificationConfigListSchema = type({
  items: type(NotificationConfigSchema).array().describe('List of notification configurations'),
}).describe('List of notification configurations')

export type NotificationConfigList = typeof NotificationConfigListSchema.infer

export const NotificationScopeSchema = type({
  id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Scope ID'),
  name: type('string').describe('Name'),
}).describe('Notification scope information')

export type NotificationScope = typeof NotificationScopeSchema.infer

export const NotificationScopeListSchema = type({
  items: type(NotificationScopeSchema).array().describe('List of notification scopes'),
}).describe('List of notification scopes')

export type NotificationScopeList = typeof NotificationScopeListSchema.infer

export const OAuthApprovalSchema = type({
  clientId: type('string').describe('ID of the OAuth client'),
  clientName: type('string').describe(
    'Name, which is shown at the client configuration and authorization.',
  ),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration date of the approval'),
}).describe('OAuth client approval information')

export type OAuthApproval = typeof OAuthApprovalSchema.infer

export const OAuthAuthorizationSchema = type({
  clientId: type('string').describe('ID of the OAuth client'),
  clientName: type('string').describe(
    'Name, which is shown at the client configuration and authorization.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('&#128640; Since v4.13.0\n\nCreation date of the authorization'),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration date of the authorization'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('&#128640; Since v4.12.0\n\nID of the OAuth authorization'),
  'isCurrentAuthorization?': type('boolean').describe(
    '&#128640; Since v4.25.0\n\nDetermines whether authorization matches the one from Authorization Header',
  ),
  'isStandard?': type('boolean').describe(
    '&#128640; Since v4.12.0\n\nDetermines whether client is a standard client.',
  ),
  'usedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('&#128640; Since v4.13.0\n\nUsage date of the authorization\n\n(Time of last usage.)'),
  userAgentCategory: type("'browser' | 'native' | 'unknown'").describe(
    '&#128640; Since v4.12.0\n\nUser agent category.',
  ),
  'userAgentInfo?': type('string').describe('&#128640; Since v4.12.0\n\nUser agent info.'),
  'userAgentOs?': type('string').describe('&#128640; Since v4.12.0\n\nUser agent OS.'),
  'userAgentType?': type('string').describe('&#128640; Since v4.12.0\n\nUser agent type.'),
}).describe('OAuth authorization')

export type OAuthAuthorization = typeof OAuthAuthorizationSchema.infer

export const OAuthClientSchema = type({
  'accessTokenValidity?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Validity of the access token in seconds.'),
  'approvalValidity?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('&#128640; Since v4.22.0\n\nValidity of the approval interval in seconds.'),
  clientId: type('string').describe('ID of the OAuth client'),
  'clientName?': type('string').describe(
    'Name, which is shown at the client configuration and authorization.',
  ),
  'clientSecret?': type('string').describe('Secret, which client uses at authentication.'),
  'clientType?': type("'confidential' | 'public'").describe(
    'Determines whether client is a confidential or public client.',
  ),
  grantTypes: type(
    "'authorization_code' | 'client_credentials' | 'implicit' | 'password' | 'refresh_token'",
  ).describe(
    'Authorized grant types\n\n* `authorization_code`\n\n* `implicit`\n\n* `password`\n\n* `client_credentials`\n\n* `refresh_token`\n\n\n\ncf. [RFC 6749](https://tools.ietf.org/html/rfc6749)',
  ),
  'isEnabled?': type('boolean').describe('Determines whether client is enabled.'),
  'isExternal?': type('boolean').describe('Determines whether client is an external client.'),
  'isStandard?': type('boolean').describe('Determines whether client is a standard client.'),
  'redirectUris?': type(
    type('string').describe('URIs, to which a user is redirected after authorization.'),
  )
    .array()
    .describe('URIs, to which a user is redirected after authorization.'),
  'refreshTokenValidity?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Validity of the refresh token in seconds.'),
}).describe('OAuth client information')

export type OAuthClient = typeof OAuthClientSchema.infer

export const OpenIdProviderSchema = type({
  id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('ID'),
  isGlobalAvailable: type('boolean').describe('Is available for all customers'),
  issuer: type('string').describe(
    'Issuer identifier of the IDP\n\nThe value is a case sensitive URL.',
  ),
  mappingClaim: type('string').describe('Name of the claim which is used for the user mapping.'),
  name: type('string').describe('Name of the IDP'),
  'userManagementUrl?': type('string').describe(
    'URL of the user management UI.\n\nUse empty string to remove.',
  ),
}).describe('OpenID Connect provider information')

export type OpenIdProvider = typeof OpenIdProviderSchema.infer

export const OpenIdAuthInfoSchema = type({
  items: type(OpenIdProviderSchema)
    .array()
    .describe('List of available OpenID Connect identity providers'),
}).describe('List of OpenID Connect providers')

export type OpenIdAuthInfo = typeof OpenIdAuthInfoSchema.infer

export const OpenIdIdpConfigSchema = type({
  'authorizationEndPointUrl?': type('string').describe('URL of the authorization endpoint'),
  'clientId?': type('string').describe('ID of the OpenID client'),
  'clientSecret?': type('string').describe('Secret, which client uses at authentication.'),
  'fallbackMappingClaim?': type('string').describe(
    'Name of the claim which is used for the user mapping fallback.',
  ),
  'flow?': type("'authorization_code' | 'hybrid'").describe(
    '&#128640; Since v4.11.0\n\nFlow, which is used at authentication',
  ),
  id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('ID'),
  'issuer?': type('string').describe(
    'Issuer identifier of the IDP\n\nThe value is a case sensitive URL.',
  ),
  'jwksEndPointUrl?': type('string').describe('URL of the JWKS endpoint'),
  'mappingClaim?': type('string').describe('Name of the claim which is used for the user mapping.'),
  'name?': type('string').describe('Name of the IDP'),
  'pkceChallengeMethod?': type('string').describe(
    'PKCE code challenge method.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
  ),
  'pkceEnabled?': type('boolean').describe(
    'Determines whether PKCE is enabled.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
  ),
  'redirectUris?': type(
    type('string').describe('URIs, to which a user is redirected after authorization.'),
  )
    .array()
    .describe('URIs, to which a user is redirected after authorization.'),
  'scopes?': type(
    type('string').describe(
      'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
    ),
  )
    .array()
    .describe(
      'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
    ),
  'tokenEndPointUrl?': type('string').describe('URL of the token endpoint'),
  'userImportEnabled?': type('boolean').describe(
    'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
  ),
  'userImportGroup?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
    ),
  'userInfoEndPointUrl?': type('string').describe('URL of the user info endpoint'),
  'userInfoSource?': type("'user_info_endpoint' | 'id_token'").describe(
    '&#128640; Since v4.23.0\n\nSource, which is used to get user information at the import or update of a user.',
  ),
  'userManagementUrl?': type('string').describe(
    'URL of the user management UI.\n\nUse empty string to remove.',
  ),
  'userUpdateEnabled?': type('boolean').describe(
    'Determines if the DRACOON account is updated with data from AD / IDP.\n\nFor OpenID Connect, the scopes `email` and `profile` are needed.',
  ),
}).describe('OpenID Connect IDP configuration')

export type OpenIdIdpConfig = typeof OpenIdIdpConfigSchema.infer

export const SharesPasswordPoliciesSchema = type({
  'characterRules?': CharacterRulesSchema,
  'minLength?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1024',
  ).describe('Minimum number of characters a password must contain'),
  'rejectDictionaryWords?': type('boolean').describe(
    'Determines whether a password must NOT contain word(s) from a dictionary',
  ),
  'rejectKeyboardPatterns?': type('boolean').describe(
    'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
  ),
  'rejectUserInfo?': type('boolean').describe(
    'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Modification date'),
  'updatedBy?': UserInfoSchema,
}).describe('Shares password policies')

export type SharesPasswordPolicies = typeof SharesPasswordPoliciesSchema.infer

export const PasswordPoliciesConfigSchema = type({
  'encryptionPasswordPolicies?': EncryptionPasswordPoliciesSchema,
  'loginPasswordPolicies?': LoginPasswordPoliciesSchema,
  'sharesPasswordPolicies?': SharesPasswordPoliciesSchema,
}).describe('Set of password policies')

export type PasswordPoliciesConfig = typeof PasswordPoliciesConfigSchema.infer

export const ViolatedPasswordPolicySchema = type({
  'message?': type('string').describe('Message from password validator'),
  'name?': type('string').describe('Name of the violated password policy'),
}).describe('Violated password policy information')

export type ViolatedPasswordPolicy = typeof ViolatedPasswordPolicySchema.infer

export const PasswordPolicyViolationResponseSchema = type({
  code: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'HTTP status code',
  ),
  'debugInfo?': type('string').describe('Debug information'),
  'errorCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Internal error code',
  ),
  message: type('string').describe('HTTP status code description'),
  'violatedPasswordPolicies?': type(ViolatedPasswordPolicySchema)
    .array()
    .describe('List of violated password policies'),
}).describe('List of violated password policies')

export type PasswordPolicyViolationResponse = typeof PasswordPolicyViolationResponseSchema.infer

export const PendingAssignmentSchema = type({
  groupId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the group'),
  roomId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Room ID'),
  roomName: type('string').describe('Room name'),
  state: type("'ACCEPTED' | 'DENIED' | 'WAITING'").describe(
    'Acceptance state:\n\n* `ACCEPTED`\n\n* `WAITING`\n\n* `DENIED`',
  ),
  userId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the user'),
}).describe('Pending assignment information')

export type PendingAssignment = typeof PendingAssignmentSchema.infer

export const PendingGroupDataSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the group\n\nuse `id` from `GroupInfo` instead'),
  name: type('string').describe('Group name\n\nuse `name` from `GroupInfo` instead'),
}).describe('Pending group information')

export type PendingGroupData = typeof PendingGroupDataSchema.infer

export const PendingUserDataSchema = type({
  displayName: type('string').describe(
    'Display name\n\nuse information from `UserInfo` instead to combine a display name',
  ),
  email: type('string').describe('Email \n\nuse `email` from `UserInfo` instead'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the user'),
  login: type('string').describe('User login name'),
}).describe('Pending user information')

export type PendingUserData = typeof PendingUserDataSchema.infer

export const PendingAssignmentDataSchema = type({
  groupInfo: GroupInfoSchema,
  pendingGroupData: PendingGroupDataSchema,
  pendingUserData: PendingUserDataSchema,
  roomId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Room ID'),
  roomName: type('string').describe('Room name'),
  state: type("'ACCEPTED' | 'DENIED' | 'WAITING'").describe(
    'Acceptance state:\n\n* `ACCEPTED`\n\n* `WAITING`\n\n* `DENIED`',
  ),
  userInfo: UserInfoSchema,
}).describe('Pending assignment information')

export type PendingAssignmentData = typeof PendingAssignmentDataSchema.infer

export const PendingAssignmentListSchema = type({
  items: type(PendingAssignmentDataSchema)
    .array()
    .describe('List of pending assignment information'),
  'range?': RangeSchema,
}).describe('List of pending assignments')

export type PendingAssignmentList = typeof PendingAssignmentListSchema.infer

export const PendingAssignmentsRequestSchema = type({
  items: type(PendingAssignmentSchema).array().describe('List of pending assignments'),
}).describe('Request model for handling pending assignments')

export type PendingAssignmentsRequest = typeof PendingAssignmentsRequestSchema.infer

export const PresignedUrlSchema = type({
  partNumber: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Corresponding part number',
  ),
  url: type('string').describe('S3 presigned URL'),
}).describe('Presigned URL information')

export type PresignedUrl = typeof PresignedUrlSchema.infer

export const PresignedUrlListSchema = type({
  urls: type(PresignedUrlSchema).array().describe('List of S3 presigned URLs'),
}).describe('List of generated presigned URLs')

export type PresignedUrlList = typeof PresignedUrlListSchema.infer

export const ProductPackageResponseSchema = type({
  clients: type(FeaturedOAuthClientSchema).array().describe('OAuth Client Information'),
  features: type(FeatureSchema).array().describe('Features'),
  productPackageId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID'),
  productPackageName: type('string').describe('Name'),
}).describe('ProductPackageResponse')

export type ProductPackageResponse = typeof ProductPackageResponseSchema.infer

export const ProductPackageResponseListSchema = type({
  packages: type(ProductPackageResponseSchema).array().describe('Packages'),
}).describe('ProductPackageResponseList')

export type ProductPackageResponseList = typeof ProductPackageResponseListSchema.infer

export const ProfileAttributesSchema = type({
  items: type(KeyValueEntrySchema).array().describe('List of key-value pairs'),
  range: RangeSchema,
}).describe('User profile attributes')

export type ProfileAttributes = typeof ProfileAttributesSchema.infer

export const ProfileAttributesRequestSchema = type({
  items: type(KeyValueEntrySchema).array().describe('List of key-value pairs'),
}).describe('Request model for setting user profile attributes')

export type ProfileAttributesRequest = typeof ProfileAttributesRequestSchema.infer

export const PublicDownloadShareSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation date'),
  creatorName: type('string').describe('Creator name'),
  'creatorUsername?': type('string').describe('Creator username'),
  'expireAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration date'),
  'fileKey?': FileKeySchema,
  fileName: type('string').describe('File name'),
  hasDownloadLimit: type('boolean').describe(
    '&#128640; Since v4.11.0\n\nDetermines whether Download Share has a limit for amount of downloads',
  ),
  'isEncrypted?': type('boolean').describe('Encryption state'),
  isProtected: type('boolean').describe('Is share protected by password'),
  limitReached: type('boolean').describe('Downloads limit reached'),
  mediaType: type('string').describe(
    '&#128640; Since v4.11.0\n\n* `application/zip` (for folders and rooms)\n\n* actual file media type (for files only)',
  ),
  'name?': type('string').describe('Share display name (alias name)'),
  'notes?': type('string').describe('User notes'),
  'privateKeyContainer?': PrivateKeyContainerSchema,
  size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('File size or container size not compressed (in bytes)'),
}).describe('Download Share information')

export type PublicDownloadShare = typeof PublicDownloadShareSchema.infer

export const PublicDownloadTokenGenerateRequestSchema = type({
  'password?': type('string').describe('Password (only for password-protected shares)'),
}).describe('Request model for generating download URL')

export type PublicDownloadTokenGenerateRequest =
  typeof PublicDownloadTokenGenerateRequestSchema.infer

export const PublicDownloadTokenGenerateResponseSchema = type({
  'downloadUrl?': type('string').describe('Download URL'),
}).describe('Download URL')

export type PublicDownloadTokenGenerateResponse =
  typeof PublicDownloadTokenGenerateResponseSchema.infer

export const PublicUploadedFileDataSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation date'),
  'hash?': type('string').describe('Hash value of transferred file'),
  name: type('string').describe('Name'),
  size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('File size in byte'),
}).describe('File information')

export type PublicUploadedFileData = typeof PublicUploadedFileDataSchema.infer

export const UserUserPublicKeyListSchema = type({
  items: type(UserUserPublicKeySchema).array().describe('List of user public keys'),
}).describe('List of user public keys')

export type UserUserPublicKeyList = typeof UserUserPublicKeyListSchema.infer

export const PublicUploadShareSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation date'),
  creatorName: type('string').describe('&#128640; Since v4.11.0\n\nCreator name'),
  'creatorUsername?': type('string').describe('&#128640; Since v4.11.0\n\nCreator username'),
  'expireAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration date'),
  'isEncrypted?': type('boolean').describe('Encryption state'),
  isProtected: type('boolean').describe('Is share protected by password'),
  'name?': type('string').describe('Share display name (alias name)'),
  'notes?': type('string').describe('User notes'),
  'remainingSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Remaining size'),
  'remainingSlots?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Remaining slots',
  ),
  'showUploadedFiles?': type('boolean').describe('Allow display of already uploaded files'),
  'uploadedFiles?': type(PublicUploadedFileDataSchema)
    .array()
    .describe('List of (public) uploaded files'),
  'userUserPublicKeyList?': UserUserPublicKeyListSchema,
}).describe('Upload Share information')

export type PublicUploadShare = typeof PublicUploadShareSchema.infer

export const RadiusChallengeResponseSchema = type({
  code: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'HTTP status code',
  ),
  'debugInfo?': type('string').describe('Debug information'),
  'errorCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Internal error code',
  ),
  message: type('string').describe('HTTP status code description'),
  replyMessage: type('string').describe(
    'RADIUS Reply-Message\n\nInstruction how to handle the situation.',
  ),
  replyState: type('string').describe(
    'For RADIUS Access-Challenge\n\nIf a `replyState` is returned, it must be included as `state` in the following request.',
  ),
}).describe('RADIUS challenge reply')

export type RadiusChallengeResponse = typeof RadiusChallengeResponseSchema.infer

export const RadiusConfigSchema = type({
  'failoverServer?': FailoverServerSchema,
  ipAddress: type('string').describe('RADIUS Server IP Address'),
  otpPinFirst: type('boolean').describe('Sequence order of concatenated PIN and one-time token'),
  port: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'RADIUS Server Port',
  ),
  sharedSecret: type('string').describe('Shared Secret to access the RADIUS server'),
}).describe('RADIUS configuration')

export type RadiusConfig = typeof RadiusConfigSchema.infer

export const RadiusConfigCreateRequestSchema = type({
  'failoverServer?': FailoverServerSchema,
  ipAddress: type('string').describe('RADIUS Server IP Address'),
  'otpPinFirst?': type('boolean').describe('Sequence order of concatenated PIN and one-time token'),
  port: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'RADIUS Server Port',
  ),
  sharedSecret: type('string').describe('Shared Secret to access the RADIUS server'),
}).describe('Request model for creating a RADIUS configuration')

export type RadiusConfigCreateRequest = typeof RadiusConfigCreateRequestSchema.infer

export const RadiusConfigUpdateRequestSchema = type({
  'failoverServer?': FailoverServerSchema,
  'ipAddress?': type('string').describe('RADIUS Server IP Address'),
  'otpPinFirst?': type('boolean').describe('Sequence order of concatenated PIN and one-time token'),
  'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'RADIUS Server Port',
  ),
  'sharedSecret?': type('string').describe('Shared Secret to access the RADIUS server'),
}).describe('Request model for updating a RADIUS configuration')

export type RadiusConfigUpdateRequest = typeof RadiusConfigUpdateRequestSchema.infer

export const RecoverUserNameRequestSchema = type({
  'creatorLanguage?': type('string').describe('IETF language tag'),
  email: type('string').describe('Email '),
}).describe('Recover usernames for email')

export type RecoverUserNameRequest = typeof RecoverUserNameRequestSchema.infer

export const ResetPasswordRequestSchema = type({
  'creatorLanguage?': type('string').describe('IETF language tag'),
  'language?': type('string').describe(
    '&#128679; Deprecated since v4.7.0\n\nLanguage ID or ISO 639-1 code',
  ),
  'login?': type('string').describe('&#128679; Deprecated since v4.13.0\n\nUser login name'),
  'userName?': type('string').describe('&#128640; Since v4.13.0\n\nUsername'),
}).describe("Request model for reseting user's login password")

export type ResetPasswordRequest = typeof ResetPasswordRequestSchema.infer

export const ResetPasswordTokenValidateResponseSchema = type({
  'allowSystemGlobalWeakPassword?': type('boolean').describe(
    '&#128679; Deprecated since v4.14.0\n\nAllow weak password\n\nPlease use `loginPasswordPolicies` instead',
  ),
  firstName: type('string').describe('User first name'),
  'gender?': type('string').describe('&#128679; Deprecated since v4.12.0\n\nGender'),
  lastName: type('string').describe('User last name'),
  'loginPasswordPolicies?': LoginPasswordPoliciesSchema,
  'title?': type('string').describe('&#128679; Deprecated since v4.18.0\n\nJob title'),
}).describe('Password reset information')

export type ResetPasswordTokenValidateResponse =
  typeof ResetPasswordTokenValidateResponseSchema.infer

export const ResetPasswordWithTokenRequestSchema = type({
  password: type('string').describe('New password'),
}).describe('New password')

export type ResetPasswordWithTokenRequest = typeof ResetPasswordWithTokenRequestSchema.infer

export const RestoreDeletedNodesRequestSchema = type({
  deletedNodeIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('List of deleted node IDs'),
  )
    .array()
    .describe('List of deleted node IDs'),
  'keepShareLinks?': type('boolean').describe(
    'Preserve Download Share Links and point them to the new node.',
  ),
  'parentId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Node parent ID\n\n(default: previous parent ID)'),
  'resolutionStrategy?': type("'autorename' | 'overwrite' | 'fail'").describe(
    'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
  ),
}).describe('Request model for restoring deleted nodes')

export type RestoreDeletedNodesRequest = typeof RestoreDeletedNodesRequestSchema.infer

export const RoleGroupSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the group'),
  isMember: type('boolean').describe('Is group member of the role'),
  name: type('string').describe('Group name'),
}).describe('Group information')

export type RoleGroup = typeof RoleGroupSchema.infer

export const RoleGroupListSchema = type({
  items: type(RoleGroupSchema).array().describe('List of role-group mappings'),
  range: RangeSchema,
}).describe('List of groups with assigned role')

export type RoleGroupList = typeof RoleGroupListSchema.infer

export const RoleUserSchema = type({
  displayName: type('string').describe(
    '&#128679; Deprecated since v4.11.0\n\nDisplay name\n\nuse information from `UserInfo` instead to combine a display name',
  ),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      '&#128679; Deprecated since v4.11.0\n\nUnique identifier for the user\n\nuse `id` from `UserInfo` instead',
    ),
  isMember: type('boolean').describe('Is user member of the role'),
  userInfo: UserInfoSchema,
}).describe('User information')

export type RoleUser = typeof RoleUserSchema.infer

export const RoleUserListSchema = type({
  items: type(RoleUserSchema).array().describe('List of role-user mappings'),
  range: RangeSchema,
}).describe('List of users with assigned role')

export type RoleUserList = typeof RoleUserListSchema.infer

export const RoomDataSchema = scope({
  UserInfoSchema: UserInfoSchema,
  NodePermissionsSchema: NodePermissionsSchema,
  RoomDataSchema: [
    {
      'children?': [
        'RoomDataSchema[]',
        '@',
        '&#128679; Deprecated since v4.10.0\n\nList of rooms, where this room is a parent (if exist)',
      ],
      'cntDownloadShares?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Returns the number of Download Shares of this node.',
      ],
      'cntUploadShares?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Returns the number of Upload Shares of this node.',
      ],
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Expiration date'),
      'createdBy?': 'UserInfoSchema',
      hasRecycleBin: [
        'boolean',
        '@',
        '&#128679; Deprecated since v4.10.0\n\nIs recycle bin active (for rooms only)\n\nRecycle bin is always on (disabling is not possible).',
      ],
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Room ID'),
      isEncrypted: ['boolean', '@', 'Encryption state'],
      'isFavorite?': ['boolean', '@', 'Node is marked as favorite (for rooms / folders only)'],
      isGranted: ['boolean', '@', 'Is user granted room permissions'],
      name: ['string', '@', 'Name'],
      'parentId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Parent node ID (room or folder)'),
      'permissions?': 'NodePermissionsSchema',
      'quota?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Quota in byte'),
      recycleBinRetentionPeriod: [
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 9999',
        '@',
        'Retention period for deleted nodes in days',
      ],
      'size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Room size'),
      'type?': ["'room'", '@', 'Node type'],
      'updatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Modification date'),
      'updatedBy?': 'UserInfoSchema',
    },
    '@',
    'Room information',
  ],
}).export().RoomDataSchema

export type RoomData = typeof RoomDataSchema.infer

export const RoomGroupSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the group'),
  isGranted: type('boolean').describe('Is user granted room permissions'),
  name: type('string').describe('Group name'),
  'newGroupMemberAcceptance?': type("'autoallow' | 'pending'").describe(
    'Behaviour when new users are added to the group:\n\n* `autoallow`\n\n* `pending`\n\n\n\nOnly relevant if `adminGroupIds` has items.',
  ),
  'permissions?': NodePermissionsSchema,
}).describe('Group information')

export type RoomGroup = typeof RoomGroupSchema.infer

export const RoomGroupListSchema = type({
  items: type(RoomGroupSchema).array().describe('List of room-group mappings'),
  range: RangeSchema,
}).describe('List of groups')

export type RoomGroupList = typeof RoomGroupListSchema.infer

export const RoomGroupsAddBatchRequestItemSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the group'),
  'newGroupMemberAcceptance?': type("'autoallow' | 'pending'").describe(
    'Behaviour when new users are added to the group:\n\n* `autoallow`\n\n* `pending`\n\n\n\nOnly relevant if `adminGroupIds` has items.',
  ),
  permissions: NodePermissionsSchema,
}).describe('Request item model for granting group to the room')

export type RoomGroupsAddBatchRequestItem = typeof RoomGroupsAddBatchRequestItemSchema.infer

export const RoomGroupsAddBatchRequestSchema = type({
  items: type(RoomGroupsAddBatchRequestItemSchema).array().describe('List of room-group mappings'),
}).describe('Request model for granting group(s) to the room')

export type RoomGroupsAddBatchRequest = typeof RoomGroupsAddBatchRequestSchema.infer

export const RoomGroupsDeleteBatchRequestSchema = type({
  ids: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('List of group IDs'),
  )
    .array()
    .describe('List of group IDs'),
}).describe('Request model for revoking group(s) from the room')

export type RoomGroupsDeleteBatchRequest = typeof RoomGroupsDeleteBatchRequestSchema.infer

export const RoomGuestUserInvitationSchema = type({
  email: type('string').describe('Email '),
  firstName: type('string').describe('User first name'),
  lastName: type('string').describe('User last name'),
}).describe('Request item model for inviting a guest user to a room')

export type RoomGuestUserInvitation = typeof RoomGuestUserInvitationSchema.infer

export const RoomGuestUserAddRequestSchema = type({
  roomGuestInvitations: type(RoomGuestUserInvitationSchema)
    .array()
    .describe('List of room-user mappings'),
}).describe('Request model for adding a guest user to the room')

export type RoomGuestUserAddRequest = typeof RoomGuestUserAddRequestSchema.infer

export const RoomPoliciesSchema = type({
  defaultExpirationPeriod: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Default policy room expiration period in seconds.\n\nAll files in a room will have their expiration date set to this period after their respective upload. \n\n0 means no default expiration policy is set.',
  ),
}).describe('Room Polices')

export type RoomPolicies = typeof RoomPoliciesSchema.infer

export const RoomPoliciesRequestSchema = type({
  'defaultExpirationPeriod?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Default policy room expiration period in seconds.\n\nAll files in a room will have their expiration date set to this period after their respective upload. \n\n0 means no default expiration policy is set.',
  ),
}).describe('Room Policies')

export type RoomPoliciesRequest = typeof RoomPoliciesRequestSchema.infer

export const RoomTreeDataListSchema = type({
  items: type(RoomDataSchema).array().describe('List of room data information'),
  range: RangeSchema,
}).describe('List of rooms')

export type RoomTreeDataList = typeof RoomTreeDataListSchema.infer

export const RoomUserSchema = type({
  displayName: type('string').describe(
    '&#128679; Deprecated since v4.11.0\n\nDisplay name\n\nuse information from `UserInfo` instead to combine a display name',
  ),
  email: type('string').describe(
    '&#128679; Deprecated since v4.11.0\n\nEmail \n\nuse `email` from `UserInfo` instead',
  ),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      '&#128679; Deprecated since v4.11.0\n\nUnique identifier for the user\n\nuse `id` from `UserInfo` instead',
    ),
  isGranted: type('boolean').describe('Is user granted room permissions'),
  login: type('string').describe('&#128679; Deprecated since v4.11.0\n\nUser login name'),
  'permissions?': NodePermissionsSchema,
  'publicKeyContainer?': PublicKeyContainerSchema,
  userInfo: UserInfoSchema,
}).describe('User information')

export type RoomUser = typeof RoomUserSchema.infer

export const RoomUserListSchema = type({
  items: type(RoomUserSchema).array().describe('List of room-user mappings'),
  range: RangeSchema,
}).describe('List of users')

export type RoomUserList = typeof RoomUserListSchema.infer

export const RoomUsersAddBatchRequestItemSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the user'),
  permissions: NodePermissionsSchema,
}).describe('Request item model for granting user to the room')

export type RoomUsersAddBatchRequestItem = typeof RoomUsersAddBatchRequestItemSchema.infer

export const RoomUsersAddBatchRequestSchema = type({
  items: type(RoomUsersAddBatchRequestItemSchema).array().describe('List of room-user mappings'),
}).describe('Request model for granting user(s) to the room')

export type RoomUsersAddBatchRequest = typeof RoomUsersAddBatchRequestSchema.infer

export const RoomUsersDeleteBatchRequestSchema = type({
  ids: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('List of user IDs'),
  )
    .array()
    .describe('List of user IDs'),
}).describe('Request model for revoking user(s) from the room')

export type RoomUsersDeleteBatchRequest = typeof RoomUsersDeleteBatchRequestSchema.infer

export const WebhookSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation date'),
  'createdBy?': UserInfoSchema,
  eventTypeNames: type(type('string').describe('List of names of event types'))
    .array()
    .describe('List of names of event types'),
  expireAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration date / time'),
  'failStatus?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Last HTTP status code when a webhook is disabled due to delivery failures',
  ),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID'),
  isEnabled: type('boolean').describe('Is enabled'),
  name: type('string').describe('Name'),
  'secret?': type('string').describe('Secret; used for event message signatures'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Modification date'),
  'updatedBy?': UserInfoSchema,
  url: type('string').describe('URL'),
}).describe('Webhook information')

export type Webhook = typeof WebhookSchema.infer

export const RoomWebhookSchema = type({
  isAssigned: type('boolean').describe('Determines whether webhook is assigned to the room.'),
  webhook: WebhookSchema,
}).describe('Webhook information')

export type RoomWebhook = typeof RoomWebhookSchema.infer

export const RoomWebhookAssignmentSchema = type({
  isAssigned: type('boolean').describe('Determines whether webhook is assigned to the room.'),
  webhookId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Webhook ID'),
}).describe('Request model for handling webhook assignments')

export type RoomWebhookAssignment = typeof RoomWebhookAssignmentSchema.infer

export const RoomWebhookListSchema = type({
  items: type(RoomWebhookSchema).array().describe('List of webhooks'),
  range: RangeSchema,
}).describe('List of webhooks')

export type RoomWebhookList = typeof RoomWebhookListSchema.infer

export const S3ConfigSchema = type({
  accessKeyDefined: type('boolean').describe('Determines whether Access Key ID is defined'),
  'bucketName?': type('string').describe(
    '&#128679; Deprecated since v4.24.0\n\nS3 bucket name\n\nuse `bucketUrl` instead',
  ),
  bucketUrl: type('string').describe('S3 object storage bucket URL'),
  'endpointUrl?': type('string').describe(
    '&#128679; Deprecated since v4.24.0\n\nS3 object storage endpoint URL\n\nuse `bucketUrl` instead',
  ),
  'region?': type('string').describe('S3 region'),
  secretKeyDefined: type('boolean').describe('Determines whether Access Secret Key is defined'),
}).describe('S3 configuration')

export type S3Config = typeof S3ConfigSchema.infer

export const S3ConfigCreateRequestSchema = type({
  accessKey: type('string').describe('Access Key ID'),
  'bucketName?': type('string').describe(
    '&#128679; Deprecated since v4.24.0\n\nS3 bucket name\n\nuse `bucketUrl` instead',
  ),
  'bucketUrl?': type('string').describe('S3 object storage bucket URL'),
  'endpointUrl?': type('string').describe(
    '&#128679; Deprecated since v4.24.0\n\nS3 object storage endpoint URL\n\nuse `bucketUrl` instead',
  ),
  'region?': type('string').describe('S3 region'),
  secretKey: type('string').describe('Secret Access Key'),
}).describe('Request model for creating a S3 configuration')

export type S3ConfigCreateRequest = typeof S3ConfigCreateRequestSchema.infer

export const S3ConfigUpdateRequestSchema = type({
  'accessKey?': type('string').describe('Access Key ID'),
  'bucketName?': type('string').describe(
    '&#128679; Deprecated since v4.24.0\n\nS3 bucket name\n\nuse `bucketUrl` instead',
  ),
  'bucketUrl?': type('string').describe('S3 object storage bucket URL'),
  'endpointUrl?': type('string').describe(
    '&#128679; Deprecated since v4.24.0\n\nS3 object storage endpoint URL\n\nuse `bucketUrl` instead',
  ),
  'region?': type('string').describe('S3 region'),
  'secretKey?': type('string').describe('Secret Access Key'),
}).describe('Request model for updating a S3 configuration')

export type S3ConfigUpdateRequest = typeof S3ConfigUpdateRequestSchema.infer

export const S3FileUploadStatusSchema = type({
  'errorDetails?': ErrorResponseSchema,
  'node?': NodeSchema,
  status: type('string').describe(
    'S3 file upload status:\n\n* `transfer` - upload in progress\n\n* `finishing` - completing file upload\n\n* `done` - file upload successully done\n\n* `error` - an error occurred while file upload',
  ),
}).describe('S3 file upload status information')

export type S3FileUploadStatus = typeof S3FileUploadStatusSchema.infer

export const S3ShareUploadStatusSchema = type({
  'errorDetails?': ErrorResponseSchema,
  fileName: type('string').describe('File name'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('File size in byte'),
  status: type('string').describe(
    'S3 file upload status:\n\n* `transfer` - upload in progress\n\n* `finishing` - completing file upload\n\n* `done` - file upload successully done\n\n* `error` - an error occurred while file upload',
  ),
}).describe('S3 file upload status information')

export type S3ShareUploadStatus = typeof S3ShareUploadStatusSchema.infer

export const S3TagSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('S3 tag ID'),
  'isMandatory?': type('boolean').describe('Determines whether S3 is mandatory or not'),
  'key?': type('string').describe('S3 tag key'),
  'value?': type('string').describe('S3 tag value'),
}).describe('S3 tag information')

export type S3Tag = typeof S3TagSchema.infer

export const S3TagCreateRequestSchema = type({
  'isMandatory?': type('boolean').describe('Determines whether S3 is mandatory or not'),
  key: type('string').describe('S3 tag key'),
  value: type('string').describe('S3 tag value'),
}).describe('Request model for creating a S3 tag')

export type S3TagCreateRequest = typeof S3TagCreateRequestSchema.infer

export const S3TagIdsSchema = type({
  ids: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('List of S3 tag IDs'),
  )
    .array()
    .describe('List of S3 tag IDs'),
}).describe('List of S3 tag IDs')

export type S3TagIds = typeof S3TagIdsSchema.infer

export const S3TagListSchema = type({
  'items?': type(S3TagSchema).array().describe('List of configured S3 tags'),
}).describe('List of S3 tags')

export type S3TagList = typeof S3TagListSchema.infer

export const SdsServerTimeSchema = type({
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('DRACOON server time'),
}).describe('DRACOON server time')

export type SdsServerTime = typeof SdsServerTimeSchema.infer

export const SoftwareVersionDataSchema = type({
  buildDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Build date'),
  'isDracoonCloud?': type('boolean').describe(
    '&#128640; Since v4.24.0\n\nDetermines if the DRACOON Core is deployed in the cloud environment',
  ),
  restApiVersion: type('string').describe('REST API version'),
  scmRevisionNumber: type('string').describe('Revision number'),
  sdsServerVersion: type('string').describe('DRACOON server version'),
}).describe('Software version information')

export type SoftwareVersionData = typeof SoftwareVersionDataSchema.infer

export const SubscribedDownloadShareSchema = type({
  'authParentId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Auth parent room ID'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Share ID'),
}).describe('Subscribed download share information')

export type SubscribedDownloadShare = typeof SubscribedDownloadShareSchema.infer

export const SubscribedDownloadShareListSchema = type({
  items: type(SubscribedDownloadShareSchema).array().describe('List of subscribed download shares'),
  range: RangeSchema,
}).describe('List of subscribed download shares')

export type SubscribedDownloadShareList = typeof SubscribedDownloadShareListSchema.infer

export const SubscribedNodeSchema = type({
  'authParentId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Auth parent room ID'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Node ID'),
  'type?': type("'room' | 'folder' | 'file'").describe('Node type'),
}).describe('Subscribed node information')

export type SubscribedNode = typeof SubscribedNodeSchema.infer

export const SubscribedNodeListSchema = type({
  items: type(SubscribedNodeSchema).array().describe('List of subscribed nodes'),
  range: RangeSchema,
}).describe('List of subscribed nodes')

export type SubscribedNodeList = typeof SubscribedNodeListSchema.infer

export const SubscribedUploadShareSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Share ID'),
  'targetNodeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Target room or folder ID'),
}).describe('Subscribed upload share information')

export type SubscribedUploadShare = typeof SubscribedUploadShareSchema.infer

export const SubscribedUploadShareListSchema = type({
  items: type(SubscribedUploadShareSchema).array().describe('List of subscribed upload shares'),
  range: RangeSchema,
}).describe('List of subscribed upload shares')

export type SubscribedUploadShareList = typeof SubscribedUploadShareListSchema.infer

export const SubscriptionPlanRequestSchema = type({
  subscriptionPlanId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'subscription plan id',
  ),
})

export type SubscriptionPlanRequest = typeof SubscriptionPlanRequestSchema.infer

export const SubscriptionPlanResponseSchema = type({
  subscriptionPlanId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'subscription plan id',
  ),
})

export type SubscriptionPlanResponse = typeof SubscriptionPlanResponseSchema.infer

export const SyslogConfigSchema = type({
  'enabled?': type('boolean').describe('Is syslog enabled?'),
  'host?': type('string').describe('Syslog server (IP or FQDN)'),
  'logIpEnabled?': type('boolean').describe('Determines whether user’s IP address is logged.'),
  'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Syslog server port',
  ),
  'protocol?': type("'TCP' | 'UDP'").describe('Protocol to connect to syslog server'),
}).describe('Syslog settings')

export type SyslogConfig = typeof SyslogConfigSchema.infer

export const SystemDefaultsSchema = type({
  'downloadShareDefaultExpirationPeriod?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Default expiration period for Download Shares in days.'),
  'fileDefaultExpirationPeriod?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Default expiration period for all uploaded files in days.'),
  'hideLoginInputFields?': type('boolean').describe(
    '&#128679; Deprecated since v4.42.0\n\nDefines if login fields should be hidden',
  ),
  'languageDefault?': type('string').describe('Define which language should be default.'),
  'nonmemberViewerDefault?': type('boolean').describe(
    '&#128640; Since v4.12.0\n\nDefines if new users get the role Non Member Viewer by default',
  ),
  'uploadShareDefaultExpirationPeriod?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Default expiration period for Upload Shares in days.'),
}).describe('System defaults')

export type SystemDefaults = typeof SystemDefaultsSchema.infer

export const SystemInfoSchema = type({
  authMethods: type(AuthMethodSchema)
    .array()
    .describe(
      '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
    ),
  hideLoginInputFields: type('boolean').describe(
    '&#128679; Deprecated since v4.42.0\n\nDefines if login fields should be hidden',
  ),
  languageDefault: type('string').describe(
    'System default language\n\ncf. [RFC 5646](https://tools.ietf.org/html/rfc5646)',
  ),
  s3EnforceDirectUpload: type('boolean').describe(
    '&#128640; Since v4.15.0\n\nDetermines whether S3 direct upload is enforced or not',
  ),
  s3Hosts: type(type('string').describe('List of S3 Hosts for CSP header'))
    .array()
    .describe('&#128640; Since v4.14.0\n\nList of S3 Hosts for CSP header'),
  useS3Storage: type('boolean').describe(
    '&#128640; Since v4.21.0\n\nDefines if S3 is used as storage backend',
  ),
}).describe('System information (default language and authentication methods)')

export type SystemInfo = typeof SystemInfoSchema.infer

export const TestActiveDirectoryConfigRequestSchema = type({
  ldapUsersDomain: type('string').describe(
    'Search scope of Active Directory; only users below this node can log on.',
  ),
  serverAdminName: type('string').describe(
    'Distinguished Name (DN) of Active Directory administrative account',
  ),
  serverAdminPassword: type('string').describe(
    'Password of Active Directory administrative account',
  ),
  serverIp: type('string').describe('IPv4 or IPv6 address or host name'),
  serverPort: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Port'),
  'sslFingerPrint?': type('string').describe(
    'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
  ),
  'useLdaps?': type('boolean').describe(
    'Determines whether LDAPS should be used instead of plain LDAP.',
  ),
}).describe('Request model for testing connection for Active Directory configuration')

export type TestActiveDirectoryConfigRequest = typeof TestActiveDirectoryConfigRequestSchema.infer

export const TestActiveDirectoryConfigResponseSchema = type({
  ldapUsersDomain: type('string').describe(
    'Search scope of Active Directory; only users below this node can log on.',
  ),
  serverAdminName: type('string').describe(
    'Distinguished Name (DN) of Active Directory administrative account',
  ),
  serverAdminPassword: type('string').describe(
    'Password of Active Directory administrative account',
  ),
  serverIp: type('string').describe('IPv4 or IPv6 address or host name'),
  serverPort: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Port'),
  'sslFingerPrint?': type('string').describe(
    'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
  ),
  useLdaps: type('boolean').describe(
    'Determines whether LDAPS should be used instead of plain LDAP.',
  ),
}).describe('Response model for testing connection for Active Directory configuration')

export type TestActiveDirectoryConfigResponse = typeof TestActiveDirectoryConfigResponseSchema.infer

export const ThirdPartyDependenciesDataSchema = type({
  artifactId: type('string').describe('Third party dependencies artifactId'),
  description: type('string').describe('Third party dependencies description'),
  groupId: type('string').describe('Third party dependencies groupId'),
  id: type('string').describe('Third party dependencies id'),
  licenses: type(type('string').describe('Third party dependencies licenses type'))
    .array()
    .describe('Third party dependencies licenses type'),
  name: type('string').describe('Third party dependencies name'),
  type: type('string').describe('Third party dependencies type'),
  url: type('string').describe('Third party dependencies url'),
  version: type('string').describe('Third party dependencies version'),
}).describe('Third-party dependency information')

export type ThirdPartyDependenciesData = typeof ThirdPartyDependenciesDataSchema.infer

export const TotpSetupResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID'),
  otpUri: type('string').describe('URI containing secret key, issuer and account information'),
  qrCode: type('string').describe('TOTP data URL (QR Code)'),
  secret: type('string').describe('Secret key used for setup of TOTP authentication'),
}).describe('Contains QR code URL and OTP URI for TOTP setup')

export type TotpSetupResponse = typeof TotpSetupResponseSchema.infer

export const UpdateActiveDirectoryConfigRequestSchema = type({
  'adExportGroup?': type('string').describe(
    'If `userImport` is set to `true`,\n\nthe user must be member of this Active Directory group to receive a newly created DRACOON account.',
  ),
  'alias?': type('string').describe('Unique name for an Active Directory configuration'),
  'createHomeFolder?': type('boolean').describe(
    "DEPRECATED, will be ignored\n\nDetermines whether a room is created for each user that is created by automatic import (like a home folder).\n\nRoom's name will equal the user's login name.",
  ),
  'homeFolderParent?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'DEPRECATED, will be ignored\n\nID of the room in which the individual rooms for users will be created.',
    ),
  'ldapUsersDomain?': type('string').describe(
    'Search scope of Active Directory; only users below this node can log on.',
  ),
  'sdsImportGroup?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
    ),
  'serverAdminName?': type('string').describe(
    'Distinguished Name (DN) of Active Directory administrative account',
  ),
  'serverAdminPassword?': type('string').describe(
    'Password of Active Directory administrative account',
  ),
  'serverIp?': type('string').describe('IPv4 or IPv6 address or host name'),
  'serverPort?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Port',
  ),
  'sslFingerPrint?': type('string').describe(
    'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
  ),
  'useLdaps?': type('boolean').describe(
    'Determines whether LDAPS should be used instead of plain LDAP.',
  ),
  'userFilter?': type('string').describe(
    'Name of Active Directory attribute that is used as login name.',
  ),
  'userImport?': type('boolean').describe(
    'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
  ),
}).describe('Request model for updating an Active Directory configuration')

export type UpdateActiveDirectoryConfigRequest =
  typeof UpdateActiveDirectoryConfigRequestSchema.infer

export const UpdateAuthTokenRestrictionsSchema = type({
  'accessTokenValidity?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('&#128640; Since v4.13.0\n\nRestricted OAuth access token validity (in seconds)'),
  overwriteEnabled: type('boolean').describe(
    '&#128640; Since v4.13.0\n\nDefines if OAuth token restrictions are enabled',
  ),
  'refreshTokenValidity?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('&#128640; Since v4.13.0\n\nRestricted OAuth refresh token validity (in seconds)'),
}).describe('Request model for updating auth token settings')

export type UpdateAuthTokenRestrictions = typeof UpdateAuthTokenRestrictionsSchema.infer

export const UpdateClassificationPoliciesConfigSchema = type({
  'shareClassificationPolicies?': ShareClassificationPoliciesSchema,
}).describe('Set of classification policies')

export type UpdateClassificationPoliciesConfig =
  typeof UpdateClassificationPoliciesConfigSchema.infer

export const UpdateCustomerRequestSchema = type({
  'companyName?': type('string').describe('Company name'),
  customerContractType: type("'demo' | 'free' | 'pay'").describe('Customer type'),
  'isLocked?': type('boolean').describe(
    'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
  ),
  'lockStatus?': type('boolean').describe(
    '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
  ),
  'providerCustomerId?': type('string').describe('Provider customer ID'),
  'quotaMax?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Maximal disc space which can be allocated by customer in bytes. -1 for unlimited'),
  'userMax?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximal number of users',
  ),
  'webhooksMax?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('&#128640; Since v4.19.0\n\nMaximal number of webhooks'),
}).describe('Request model for updating a customer')

export type UpdateCustomerRequest = typeof UpdateCustomerRequestSchema.infer

export const UpdateCustomerResponseSchema = type({
  'activationCode?': type('string').describe(
    '&#128679; Deprecated since v4.8.0\n\nCustomer activation code string:\n\n* valid only for types `free` and `demo`\n\n* for `pay` customers it is empty',
  ),
  companyName: type('string').describe('Company name'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation date'),
  'customerAttributes?': CustomerAttributesSchema,
  customerContractType: type("'demo' | 'free' | 'pay'").describe('Customer type'),
  customerUuid: type('string').describe('&#128640; Since v4.21.0\n\nCustomer UUID'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the customer'),
  'isLocked?': type('boolean').describe(
    'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
  ),
  lockStatus: type('boolean').describe(
    '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
  ),
  'providerCustomerId?': type('string').describe('Provider customer ID'),
  quotaMax: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Maximal disc space which can be allocated by customer in bytes. -1 for unlimited'),
  'trialDays?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of days left for trial period (relevant only for type `demo`)\n\n(not used)',
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Modification date'),
  userMax: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximal number of users',
  ),
  'webhooksMax?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('&#128640; Since v4.19.0\n\nMaximal number of webhooks'),
}).describe('Customer information')

export type UpdateCustomerResponse = typeof UpdateCustomerResponseSchema.infer

export const UpdateDownloadShareRequestSchema = type({
  'defaultCountry?': type('string').describe('Country shorthand symbol (cf. ISO 3166-2)'),
  'expiration?': ObjectExpirationSchema,
  'internalNotes?': type('string').describe('&#128640; Since v4.11.0\n\nInternal notes'),
  'maxDownloads?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Max allowed downloads',
  ),
  'name?': type('string').describe('Alias name'),
  'notes?': type('string').describe('User notes'),
  'notifyCreator?': type('boolean').describe(
    '&#128679; Deprecated since v4.20.0\n\nNotify creator on every download.',
  ),
  'password?': type('string').describe('Access password, not allowed for encrypted shares'),
  'receiverLanguage?': type('string').describe('Language tag for messages to receiver'),
  'resetMaxDownloads?': type('boolean').describe(
    "Set 'true' to reset 'maxDownloads' for Download Share.",
  ),
  'resetPassword?': type('boolean').describe("Set 'true' to reset 'password' for Download Share."),
  'showCreatorName?': type('boolean').describe('Show creator first and last name.'),
  'showCreatorUsername?': type('boolean').describe('Show creator email address.'),
  'textMessageRecipients?': type(
    type('string').describe('List of recipient FQTNs\n\nE.123 / E.164 Format'),
  )
    .array()
    .describe('List of recipient FQTNs\n\nE.123 / E.164 Format'),
}).describe('Request model for updating a Download Share')

export type UpdateDownloadShareRequest = typeof UpdateDownloadShareRequestSchema.infer

export const UpdateDownloadSharesBulkRequestSchema = type({
  'expiration?': ObjectExpirationSchema,
  'maxDownloads?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Max allowed downloads',
  ),
  objectIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('List of ids'),
  )
    .array()
    .describe('List of ids'),
  'resetMaxDownloads?': type('boolean').describe(
    "Set 'true' to reset 'maxDownloads' for Download Share.",
  ),
  'showCreatorName?': type('boolean').describe('Show creator first and last name.'),
  'showCreatorUsername?': type('boolean').describe('Show creator email address.'),
}).describe('Request model for updating a list of Download Shares')

export type UpdateDownloadSharesBulkRequest = typeof UpdateDownloadSharesBulkRequestSchema.infer

export const UpdateEncryptionPasswordPoliciesSchema = type({
  'characterRules?': CharacterRulesSchema,
  'minLength?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1024',
  ).describe('Minimum number of characters a password must contain'),
  'rejectKeyboardPatterns?': type('boolean').describe(
    'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
  ),
  'rejectUserInfo?': type('boolean').describe(
    'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
  ),
}).describe('Request model for updating encryption password policies')

export type UpdateEncryptionPasswordPolicies = typeof UpdateEncryptionPasswordPoliciesSchema.infer

export const UpdateEventlogConfigSchema = type({
  'enabled?': type('boolean').describe('Is eventlog enabled?'),
  'logIpEnabled?': type('boolean').describe('Determines whether user’s IP address is logged.'),
  'retentionPeriod?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Retention period (in days) of event log entries.\n\nAfter that period, all entries are deleted.\n\nRecommended value: 7',
  ),
}).describe('Request model for updating eventlog settings')

export type UpdateEventlogConfig = typeof UpdateEventlogConfigSchema.infer

export const UpdateFavoritesBulkRequestSchema = type({
  isFavorite: type('boolean').describe(
    'Sets the favorite attribute to true or false on each file in an array of nodes.',
  ),
  objectIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('List of ids'),
  )
    .array()
    .describe('List of ids'),
}).describe('Request model for updating favorites')

export type UpdateFavoritesBulkRequest = typeof UpdateFavoritesBulkRequestSchema.infer

export const UpdateFileRequestSchema = type({
  'classification?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential',
  ),
  'expiration?': ObjectExpirationSchema,
  'name?': type('string').describe('File name'),
  'notes?': type('string').describe('User notes\n\nUse empty string to remove.'),
  'timestampCreation?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
  ),
  'timestampModification?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
  ),
}).describe("Request model for updating file's metadata")

export type UpdateFileRequest = typeof UpdateFileRequestSchema.infer

export const UpdateFilesBulkRequestSchema = type({
  'classification?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential',
  ),
  'expiration?': ObjectExpirationSchema,
  objectIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('List of ids'),
  )
    .array()
    .describe('List of ids'),
}).describe('Request model for updating files')

export type UpdateFilesBulkRequest = typeof UpdateFilesBulkRequestSchema.infer

export const UpdateFolderRequestSchema = type({
  'classification?': type('1 | 2 | 3 | 4').describe(
    '&#128640; Since v4.30.0\n\nClassification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
  ),
  'name?': type('string').describe('Folder name'),
  'notes?': type('string').describe('User notes\n\nUse empty string to remove.'),
  'timestampCreation?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
  ),
  'timestampModification?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
  ),
}).describe("Request model for updating folder's metadata")

export type UpdateFolderRequest = typeof UpdateFolderRequestSchema.infer

export const UpdateGeneralSettingsSchema = type({
  'authTokenRestrictions?': UpdateAuthTokenRestrictionsSchema,
  'cryptoEnabled?': type('boolean').describe(
    'Activation status of client-side encryption.\n\nCan only be enabled once; disabling is not possible.',
  ),
  'emailNotificationButtonEnabled?': type('boolean').describe('Enable email notification button'),
  'eulaEnabled?': type('boolean').describe('Each user has to confirm the EULA at first login.'),
  'hideLoginInputFields?': type('boolean').describe(
    '&#128679; Deprecated since v4.13.0\n\nDefines if login fields should be hidden',
  ),
  'mediaServerEnabled?': type('boolean').describe(
    '&#128679; Deprecated since v4.12.0\n\nDetermines if the media server is enabled',
  ),
  's3TagsEnabled?': type('boolean').describe(
    '&#128640; Since v4.9.0\n\nDefines if S3 tags are enabled',
  ),
  'sharePasswordSmsEnabled?': type('boolean').describe('Allow sending of share passwords via SMS'),
  'weakPasswordEnabled?': type('boolean').describe(
    '&#128679; Deprecated since v4.14.0\n\nAllow weak password\n\n* A weak password has to fulfill the following criteria:\n\n   * is at least 8 characters long\n\n   * contains letters and numbers\n\n* A strong password has to fulfill the following criteria in addition:\n\n   * contains at least one special character\n\n   * contains upper and lower case characters\n\nPlease use `PUT /system/config/policies/passwords` API to change configured password policies.',
  ),
}).describe('Request model for updating general settings')

export type UpdateGeneralSettings = typeof UpdateGeneralSettingsSchema.infer

export const UpdateGroupRequestSchema = type({
  'expiration?': ObjectExpirationSchema,
  'name?': type('string').describe('Group name'),
}).describe("Request model for updating group's metadata")

export type UpdateGroupRequest = typeof UpdateGroupRequestSchema.infer

export const UpdateGuestUsersPoliciesConfigSchema = type({
  isInviteUsersEnabled: type('boolean').describe(
    'Determines whether the invite of users to rooms is enabled.',
  ),
}).describe('Set of guest user policies')

export type UpdateGuestUsersPoliciesConfig = typeof UpdateGuestUsersPoliciesConfigSchema.infer

export const UpdateLoginPasswordPoliciesSchema = type({
  'characterRules?': CharacterRulesSchema,
  'enforceLoginPasswordChange?': type('boolean').describe(
    '&#128679; Deprecated since v4.24.0\n\nDetermines whether a login password change should be enforced for all users\n\nOnly takes effect, if login password policies get stricter',
  ),
  'minLength?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1024',
  ).describe('Minimum number of characters a password must contain'),
  'numberOfArchivedPasswords?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 10',
  ).describe(
    'Number of passwords to archive\n\n(must be between `0` and `10`; `0` means that password history is disabled)',
  ),
  'passwordExpiration?': PasswordExpirationSchema,
  'rejectDictionaryWords?': type('boolean').describe(
    'Determines whether a password must NOT contain word(s) from a dictionary',
  ),
  'rejectKeyboardPatterns?': type('boolean').describe(
    'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
  ),
  'rejectUserInfo?': type('boolean').describe(
    'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
  ),
  'userLockout?': UserLockoutSchema,
}).describe('Request model for updating login password policies')

export type UpdateLoginPasswordPolicies = typeof UpdateLoginPasswordPoliciesSchema.infer

export const UpdateMfaPoliciesConfigSchema = type({
  isMfaEnforced: type('boolean').describe(
    'Determines whether multi-factor authentication is enforced',
  ),
}).describe('Set of multi-factor authentication policies')

export type UpdateMfaPoliciesConfig = typeof UpdateMfaPoliciesConfigSchema.infer

export const UpdateOAuthClientRequestSchema = type({
  'accessTokenValidity?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Validity of the access token in seconds.'),
  'approvalValidity?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('&#128640; Since v4.22.0\n\nValidity of the approval interval in seconds.'),
  'clientName?': type('string').describe(
    'Name, which is shown at the client configuration and authorization.',
  ),
  'clientSecret?': type('string').describe('Secret, which client uses at authentication.'),
  'clientType?': type("'confidential' | 'public'").describe(
    'Determines whether client is a confidential or public client.',
  ),
  grantTypes: type(
    "'authorization_code' | 'client_credentials' | 'implicit' | 'password' | 'refresh_token'",
  ).describe(
    'Authorized grant types\n\n* `authorization_code`\n\n* `implicit`\n\n* `password`\n\n* `client_credentials`\n\n* `refresh_token`\n\n\n\ncf. [RFC 6749](https://tools.ietf.org/html/rfc6749)',
  ),
  'isEnabled?': type('boolean').describe('Determines whether client is enabled.'),
  'redirectUris?': type(
    type('string').describe('URIs, to which a user is redirected after authorization.'),
  )
    .array()
    .describe('URIs, to which a user is redirected after authorization.'),
  'refreshTokenValidity?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Validity of the refresh token in seconds.'),
}).describe('Request model for updating an OAuth client')

export type UpdateOAuthClientRequest = typeof UpdateOAuthClientRequestSchema.infer

export const UpdateOpenIdIdpConfigRequestSchema = type({
  'authorizationEndPointUrl?': type('string').describe('URL of the authorization endpoint'),
  'clientId?': type('string').describe('ID of the OpenID client'),
  'clientSecret?': type('string').describe('Secret, which client uses at authentication.'),
  'fallbackMappingClaim?': type('string').describe(
    'Name of the claim which is used for the user mapping fallback.',
  ),
  'flow?': type("'authorization_code' | 'hybrid'").describe(
    '&#128640; Since v4.11.0\n\nFlow, which is used at authentication',
  ),
  'issuer?': type('string').describe(
    'Issuer identifier of the IDP\n\nThe value is a case sensitive URL.',
  ),
  'jwksEndPointUrl?': type('string').describe('URL of the JWKS endpoint'),
  'mappingClaim?': type('string').describe('Name of the claim which is used for the user mapping.'),
  'name?': type('string').describe('Name of the IDP'),
  'pkceChallengeMethod?': type('string').describe(
    'PKCE code challenge method.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
  ),
  'pkceEnabled?': type('boolean').describe(
    'Determines whether PKCE is enabled.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
  ),
  'redirectUris?': type(
    type('string').describe('URIs, to which a user is redirected after authorization.'),
  )
    .array()
    .describe('URIs, to which a user is redirected after authorization.'),
  'resetFallbackMappingClaim?': type('boolean').describe(
    'Set `true` to reset `fallbackMappingClaim`.',
  ),
  'scopes?': type(
    type('string').describe(
      'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
    ),
  )
    .array()
    .describe(
      'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
    ),
  'tokenEndPointUrl?': type('string').describe('URL of the token endpoint'),
  'userImportEnabled?': type('boolean').describe(
    'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
  ),
  'userImportGroup?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
    ),
  'userInfoEndPointUrl?': type('string').describe('URL of the user info endpoint'),
  'userInfoSource?': type("'user_info_endpoint' | 'id_token'").describe(
    '&#128640; Since v4.23.0\n\nSource, which is used to get user information at the import or update of a user.',
  ),
  'userManagementUrl?': type('string').describe(
    'URL of the user management UI.\n\nUse empty string to remove.',
  ),
  'userUpdateEnabled?': type('boolean').describe(
    'Determines if the DRACOON account is updated with data from AD / IDP.\n\nFor OpenID Connect, the scopes `email` and `profile` are needed.',
  ),
}).describe('Request model for updating an OpenID Connect IDP configuration')

export type UpdateOpenIdIdpConfigRequest = typeof UpdateOpenIdIdpConfigRequestSchema.infer

export const UpdateSharesPasswordPoliciesSchema = type({
  'characterRules?': CharacterRulesSchema,
  'minLength?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1024',
  ).describe('Minimum number of characters a password must contain'),
  'rejectDictionaryWords?': type('boolean').describe(
    'Determines whether a password must NOT contain word(s) from a dictionary',
  ),
  'rejectKeyboardPatterns?': type('boolean').describe(
    'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
  ),
  'rejectUserInfo?': type('boolean').describe(
    'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
  ),
}).describe('Request model for updating shares password policies')

export type UpdateSharesPasswordPolicies = typeof UpdateSharesPasswordPoliciesSchema.infer

export const UpdatePasswordPoliciesConfigSchema = type({
  'encryptionPasswordPolicies?': UpdateEncryptionPasswordPoliciesSchema,
  'loginPasswordPolicies?': UpdateLoginPasswordPoliciesSchema,
  'sharesPasswordPolicies?': UpdateSharesPasswordPoliciesSchema,
}).describe('Request model for updating a set of password policies')

export type UpdatePasswordPoliciesConfig = typeof UpdatePasswordPoliciesConfigSchema.infer

export const UpdateRoomRequestSchema = type({
  'name?': type('string').describe('Name'),
  'notes?': type('string').describe('User notes\n\nUse empty string to remove.'),
  'quota?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Quota in byte'),
  'timestampCreation?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('&#128640; Since v4.22.0\n\nTime the node was created on external file system'),
  'timestampModification?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system',
  ),
}).describe("Request model for updating room's metadata")

export type UpdateRoomRequest = typeof UpdateRoomRequestSchema.infer

export const UpdateRoomWebhookRequestSchema = type({
  items: type(RoomWebhookAssignmentSchema)
    .array()
    .describe('Assign a webhook to a room to use it for node actions within the room '),
}).describe('Request model for handling webhook assignments')

export type UpdateRoomWebhookRequest = typeof UpdateRoomWebhookRequestSchema.infer

export const UpdateSubscriptionsBulkRequestSchema = type({
  isSubscribed: type('boolean').describe(
    'Creates or deletes a subscription on each item in an array of objects.',
  ),
  objectIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('List of ids'),
  )
    .array()
    .describe('List of ids'),
}).describe('Request model for updating subscriptions')

export type UpdateSubscriptionsBulkRequest = typeof UpdateSubscriptionsBulkRequestSchema.infer

export const UpdateSyslogConfigSchema = type({
  'enabled?': type('boolean').describe('Is syslog enabled?'),
  'host?': type('string').describe('Syslog server (IP or FQDN)'),
  'logIpEnabled?': type('boolean').describe('Determines whether user’s IP address is logged.'),
  'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Syslog server port',
  ),
  'protocol?': type("'TCP' | 'UDP'").describe('Protocol to connect to syslog server'),
}).describe('Request model for updating syslog settings')

export type UpdateSyslogConfig = typeof UpdateSyslogConfigSchema.infer

export const UpdateSystemDefaultsSchema = type({
  'downloadShareDefaultExpirationPeriod?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Default expiration period for Download Shares in days.'),
  'fileDefaultExpirationPeriod?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Default expiration period for all uploaded files in days.'),
  'languageDefault?': type('string').describe('Define which language should be default.'),
  'nonmemberViewerDefault?': type('boolean').describe(
    '&#128640; Since v4.12.0\n\nDefines if new users get the role Non Member Viewer by default',
  ),
  'uploadShareDefaultExpirationPeriod?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Default expiration period for Upload Shares in days.'),
}).describe('Request model for updating system defaults')

export type UpdateSystemDefaults = typeof UpdateSystemDefaultsSchema.infer

export const UpdateUploadShareRequestSchema = type({
  'defaultCountry?': type('string').describe('Country shorthand symbol (cf. ISO 3166-2)'),
  'expiration?': ObjectExpirationSchema,
  'filesExpiryPeriod?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Number of days after which uploaded files expire'),
  'internalNotes?': type('string').describe('&#128640; Since v4.11.0\n\nInternal notes'),
  'maxSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Maximal total size of uploaded files (in bytes)'),
  'maxSlots?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximal amount of files to upload',
  ),
  'name?': type('string').describe('Alias name'),
  'notes?': type('string').describe('User notes'),
  'notifyCreator?': type('boolean').describe(
    '&#128679; Deprecated since v4.20.0\n\nNotify creator on every upload.',
  ),
  'password?': type('string').describe('Password'),
  'receiverLanguage?': type('string').describe('Language tag for messages to receiver'),
  'resetFilesExpiryPeriod?': type('boolean').describe(
    "Set 'true' to reset 'filesExpiryPeriod' for Upload Share",
  ),
  'resetMaxSize?': type('boolean').describe("Set 'true' to reset 'maxSize' for Upload Share"),
  'resetMaxSlots?': type('boolean').describe("Set 'true' to reset 'maxSlots' for Upload Share"),
  'resetPassword?': type('boolean').describe("Set 'true' to reset 'password' for Upload Share."),
  'showCreatorName?': type('boolean').describe('Show creator first and last name.'),
  'showCreatorUsername?': type('boolean').describe('Show creator email address.'),
  'showUploadedFiles?': type('boolean').describe('Allow display of already uploaded files'),
  'textMessageRecipients?': type(
    type('string').describe('List of recipient FQTNs\n\nE.123 / E.164 Format'),
  )
    .array()
    .describe('List of recipient FQTNs\n\nE.123 / E.164 Format'),
}).describe('Request model for updating an Upload Share')

export type UpdateUploadShareRequest = typeof UpdateUploadShareRequestSchema.infer

export const UpdateUploadSharesBulkRequestSchema = type({
  'expiration?': ObjectExpirationSchema,
  'filesExpiryPeriod?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Number of days after which uploaded files expire'),
  'maxSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Maximal total size of uploaded files (in bytes)'),
  'maxSlots?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximal amount of files to upload',
  ),
  objectIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('List of ids'),
  )
    .array()
    .describe('List of ids'),
  'resetFilesExpiryPeriod?': type('boolean').describe(
    "Set 'true' to reset 'filesExpiryPeriod' for Upload Share",
  ),
  'resetMaxSize?': type('boolean').describe("Set 'true' to reset 'maxSize' for Upload Share"),
  'resetMaxSlots?': type('boolean').describe("Set 'true' to reset 'maxSlots' for Upload Share"),
  'showCreatorName?': type('boolean').describe('Show creator first and last name.'),
  'showCreatorUsername?': type('boolean').describe('Show creator email address.'),
  'showUploadedFiles?': type('boolean').describe('Allow display of already uploaded files'),
}).describe('Request model for updating a list of Download Shares')

export type UpdateUploadSharesBulkRequest = typeof UpdateUploadSharesBulkRequestSchema.infer

export const UpdateUserAccountRequestSchema = type({
  'acceptEULA?': type('boolean').describe(
    'Accept EULA\n\nPresent, if EULA is system global active.\n\ncf. `GET system/config/settings/general` - `eulaEnabled`\n\nIf accepted can not be undone.',
  ),
  'email?': type('string').describe('Email '),
  'firstName?': type('string').describe('User first name'),
  'gender?': type('string').describe(
    '&#128679; Deprecated since v4.12.0\n\nGender\n\nDo NOT use `gender`! It will be ignored.',
  ),
  'language?': type('string').describe('&#128640; Since v4.20.0\n\nIETF language tag'),
  'lastName?': type('string').describe('User last name'),
  'login?': type('string').describe('&#128679; Deprecated since v4.13.0\n\nUser login name'),
  'phone?': type('string').describe('Phone number'),
  'title?': type('string').describe('&#128679; Deprecated since v4.18.0\n\nJob title'),
  'userName?': type('string').describe('&#128640; Since v4.13.0\n\nUsername'),
}).describe('Request model for updating user account information')

export type UpdateUserAccountRequest = typeof UpdateUserAccountRequestSchema.infer

export const UserAuthDataUpdateRequestSchema = type({
  'adConfigId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "ID of the user's Active Directory.",
  ),
  'login?': type('string').describe('User login name'),
  'method?': type('string').describe(
    'Authentication method\n\n\n\nAuthentication methods:\n\n* `basic`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`',
  ),
  'oidConfigId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "ID of the user's OIDC provider.",
  ),
}).describe('User Authentication Data Update Request')

export type UserAuthDataUpdateRequest = typeof UserAuthDataUpdateRequestSchema.infer

export const UpdateUserRequestSchema = type({
  'authData?': UserAuthDataUpdateRequestSchema,
  'authMethods?': type(UserAuthMethodSchema)
    .array()
    .describe(
      '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
    ),
  'email?': type('string').describe('Email '),
  'expiration?': ObjectExpirationSchema,
  'firstName?': type('string').describe('User first name'),
  'gender?': type('string').describe(
    '&#128679; Deprecated since v4.12.0\n\nGender\n\nDo NOT use `gender`! It will be ignored.',
  ),
  'isLocked?': type('boolean').describe(
    'User is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nUser is locked and can not login anymore.',
  ),
  'lastName?': type('string').describe('User last name'),
  'lockStatus?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '&#128679; Deprecated since v4.7.0\n\nUser lock status:\n\n* `0` - locked\n\n* `1` - Web access allowed\n\n* `2` - Web and mobile access allowed\n\n\n\nPlease use `isLocked` instead.',
  ),
  'mfaConfig?': MfaConfigSchema,
  'phone?': type('string').describe('Phone number'),
  'receiverLanguage?': type('string').describe('IETF language tag'),
  'title?': type('string').describe('&#128679; Deprecated since v4.18.0\n\nJob title'),
  'userName?': type('string').describe('&#128640; Since v4.13.0\n\nUsername'),
}).describe("Request model for updating user's metadata")

export type UpdateUserRequest = typeof UpdateUserRequestSchema.infer

export const UpdateWebhookRequestSchema = type({
  'eventTypeNames?': type(type('string').describe('List of names of event types'))
    .array()
    .describe('List of names of event types'),
  'isEnabled?': type('boolean').describe('Is enabled'),
  'name?': type('string').describe('Name'),
  'secret?': type('string').describe('Secret; used for event message signatures'),
  'triggerExampleEvent?': type('boolean').describe(
    'If set to true, an example event is being created',
  ),
  'url?': type('string').describe('URL (must begin with the `HTTPS` scheme)'),
}).describe('Request model for updating a webhook')

export type UpdateWebhookRequest = typeof UpdateWebhookRequestSchema.infer

export const UploadShareSchema = type({
  accessKey: type('string').describe('Share access key to generate secure link'),
  'cntFiles?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total amount of existing files uploaded with this share.',
  ),
  'cntUploads?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total amount of uploads conducted with this share.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation date'),
  createdBy: UserInfoSchema,
  'dataUrl?': type('string').describe('Upload Share URL'),
  'expireAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration date'),
  'filesExpiryPeriod?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Number of days after which uploaded files expire'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Share ID'),
  'internalNotes?': type('string').describe('&#128640; Since v4.11.0\n\nInternal notes'),
  'isEncrypted?': type('boolean').describe('Encryption state'),
  isProtected: type('boolean').describe('Is share protected by password'),
  'maxSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Maximal total size of uploaded files (in bytes)'),
  'maxSlots?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximal amount of files to upload',
  ),
  name: type('string').describe('Alias name'),
  'notes?': type('string').describe('User notes'),
  notifyCreator: type('boolean').describe(
    '&#128679; Deprecated since v4.20.0\n\nNotify creator on every upload.',
  ),
  'recipients?': type('string').describe(
    '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient email addresses',
  ),
  'showCreatorName?': type('boolean').describe(
    '&#128640; Since v4.11.0\n\nShow creator first and last name.',
  ),
  'showCreatorUsername?': type('boolean').describe(
    '&#128640; Since v4.11.0\n\nShow creator email address.',
  ),
  'showUploadedFiles?': type('boolean').describe('Allow display of already uploaded files'),
  'smsRecipients?': type('string').describe(
    '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient MSISDNs',
  ),
  targetId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Target room or folder ID'),
  'targetPath?': type('string').describe('Path to shared upload node'),
  'targetType?': type('string').describe('Node type'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Modification date'),
  'updatedBy?': UserInfoSchema,
}).describe('Upload Share information')

export type UploadShare = typeof UploadShareSchema.infer

export const UploadShareLinkEmailSchema = type({
  body: type('string').describe('Notification email content'),
  'receiverLanguage?': type('string').describe('Language tag for messages to receiver'),
  recipients: type(type('string').describe('List of recipient email addresses'))
    .array()
    .describe('List of recipient email addresses'),
}).describe('Request model for sending an email of an Upload Share link')

export type UploadShareLinkEmail = typeof UploadShareLinkEmailSchema.infer

export const UploadShareListSchema = type({
  items: type(UploadShareSchema).array().describe('List of Upload Shares'),
  range: RangeSchema,
}).describe('List of Upload Shares')

export type UploadShareList = typeof UploadShareListSchema.infer

export const UserAttributesSchema = type({
  items: type(KeyValueEntrySchema).array().describe('List of key-value pairs'),
}).describe('User custom attributes (list of key-value pairs)')

export type UserAttributes = typeof UserAttributesSchema.infer

export const UserGroupSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the group'),
  isMember: type('boolean').describe('Determines whether user is a member of the group or not'),
  name: type('string').describe('Group name'),
}).describe('Group information')

export type UserGroup = typeof UserGroupSchema.infer

export const UserAccountSchema = type({
  authData: UserAuthDataSchema,
  'authMethods?': type(UserAuthMethodSchema)
    .array()
    .describe(
      '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
    ),
  'email?': type('string').describe('Email '),
  'expireAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration date'),
  firstName: type('string').describe('User first name'),
  'gender?': type('string').describe('&#128679; Deprecated since v4.12.0\n\nGender'),
  hasManageableRooms: type('boolean').describe('User has manageable rooms'),
  'homeRoomId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Homeroom ID'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the user'),
  'isEncryptionEnabled?': type('boolean').describe(
    'User has generated private key.\n\nPossible if client-side encryption is active for this customer',
  ),
  isLocked: type('boolean').describe(
    'User is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nUser is locked and can not login anymore.',
  ),
  language: type('string').describe('&#128640; Since v4.20.0\n\nIETF language tag'),
  'lastLoginFailAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last failed logon date'),
  'lastLoginFailIp?': type('string').describe(
    '&#128679; Deprecated since v4.6.0\n\nLast failed logon IP address',
  ),
  'lastLoginSuccessAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last successful logon date'),
  'lastLoginSuccessIp?': type('string').describe(
    '&#128679; Deprecated since v4.6.0\n\nLast successful logon IP address',
  ),
  lastName: type('string').describe('User last name'),
  lockStatus: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '&#128679; Deprecated since v4.7.0\n\nUser lock status:\n\n* `0` - locked\n\n* `1` - Web access allowed\n\n* `2` - Web and mobile access allowed\n\n\n\nPlease use `isLocked` instead.',
  ),
  'login?': type('string').describe('&#128679; Deprecated since v4.13.0\n\nUser login name'),
  'mustSetEmail?': type('boolean').describe(
    '&#128640; Since v4.13.0\n\nIf `true`, the user must set the `email` at the first login.',
  ),
  'needsToAcceptEULA?': type('boolean').describe(
    'User has accepted EULA.\n\nPresent, if EULA is system global active.\n\ncf. `GET system/config/settings/general` - `eulaEnabled`',
  ),
  needsToChangePassword: type('boolean').describe(
    '&#128679; Deprecated since v4.13.0\n\nDetermines whether user has to change his / her password',
  ),
  'needsToChangeUserName?': type('boolean').describe(
    '&#128679; Deprecated since v4.13.0\n\nIf `true`, the user must change the `userName` at the first login.',
  ),
  'phone?': type('string').describe('Phone number'),
  'title?': type('string').describe('&#128679; Deprecated since v4.18.0\n\nJob title'),
  'userAttributes?': UserAttributesSchema,
  'userGroups?': type(UserGroupSchema).array().describe('All groups the user is member of'),
  userName: type('string').describe('&#128640; Since v4.13.0\n\nUsername'),
  userRoles: RoleListSchema,
}).describe('User information')

export type UserAccount = typeof UserAccountSchema.infer

export const UserDataSchema = type({
  authData: UserAuthDataSchema,
  'authMethods?': type(UserAuthMethodSchema)
    .array()
    .describe(
      '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
    ),
  avatarUuid: type('string').describe('&#128640; Since v4.11.0\n\nAvatar UUID'),
  'email?': type('string').describe('Email '),
  'expireAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration date'),
  firstName: type('string').describe('User first name'),
  'gender?': type('string').describe('&#128679; Deprecated since v4.12.0\n\nGender'),
  'hasManageableRooms?': type('boolean').describe('User has manageable rooms'),
  'homeRoomId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Homeroom ID'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the user'),
  'isEncryptionEnabled?': type('boolean').describe(
    'User has generated private key.\n\nPossible if client-side encryption is active for this customer',
  ),
  isLocked: type('boolean').describe(
    'User is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nUser is locked and can not login anymore.',
  ),
  'isMfaEnabled?': type('boolean').describe(
    'Determines whether multi-factor authentication is enabled',
  ),
  'isMfaEnforced?': type('boolean').describe(
    'Determines whether multi-factor authentication is enforced',
  ),
  'lastLoginSuccessAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last successful logon date'),
  lastName: type('string').describe('User last name'),
  lockStatus: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '&#128679; Deprecated since v4.7.0\n\nUser lock status:\n\n* `0` - locked\n\n* `1` - Web access allowed\n\n* `2` - Web and mobile access allowed\n\n\n\nPlease use `isLocked` instead.',
  ),
  'login?': type('string').describe('&#128679; Deprecated since v4.13.0\n\nUser login name'),
  'phone?': type('string').describe('Phone number'),
  'publicKeyContainer?': PublicKeyContainerSchema,
  'title?': type('string').describe('&#128679; Deprecated since v4.18.0\n\nJob title'),
  'userAttributes?': UserAttributesSchema,
  userName: type('string').describe('&#128640; Since v4.13.0\n\nUsername'),
  'userRoles?': RoleListSchema,
}).describe('User information')

export type UserData = typeof UserDataSchema.infer

export const UserFileKeySetRequestSchema = type({
  fileId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('File ID'),
  fileKey: FileKeySchema,
  userId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the user'),
}).describe('Request model for setting a user file key')

export type UserFileKeySetRequest = typeof UserFileKeySetRequestSchema.infer

export const UserFileKeySetBatchRequestSchema = type({
  items: type(UserFileKeySetRequestSchema).array().describe('List of user file keys'),
}).describe('List of request models for setting a user file key(s)')

export type UserFileKeySetBatchRequest = typeof UserFileKeySetBatchRequestSchema.infer

export const UserGroupListSchema = type({
  items: type(UserGroupSchema).array().describe('List of user-group mappings'),
  range: RangeSchema,
}).describe('List of groups')

export type UserGroupList = typeof UserGroupListSchema.infer

export const UserIdsSchema = type({
  ids: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('List of user IDs'),
  )
    .array()
    .describe('List of user IDs'),
}).describe('User IDs')

export type UserIds = typeof UserIdsSchema.infer

export const UserItemSchema = type({
  avatarUuid: type('string').describe('&#128640; Since v4.11.0\n\nAvatar UUID'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation date'),
  'email?': type('string').describe('Email '),
  'expireAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration date'),
  firstName: type('string').describe('User first name'),
  'gender?': type('string').describe('&#128679; Deprecated since v4.12.0\n\nGender'),
  'hasManageableRooms?': type('boolean').describe(
    '&#128679; Deprecated since v4.27.0\n\nUser has manageable rooms',
  ),
  'homeRoomId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Homeroom ID'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the user'),
  'isEncryptionEnabled?': type('boolean').describe(
    'User has generated private key.\n\nPossible if client-side encryption is active for this customer',
  ),
  isLocked: type('boolean').describe(
    'User is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nUser is locked and can not login anymore.',
  ),
  'lastLoginSuccessAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last successful logon date'),
  lastName: type('string').describe('User last name'),
  lockStatus: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '&#128679; Deprecated since v4.7.0\n\nUser lock status:\n\n* `0` - locked\n\n* `1` - Web access allowed\n\n* `2` - Web and mobile access allowed\n\n\n\nPlease use `isLocked` instead.',
  ),
  login: type('string').describe('&#128679; Deprecated since v4.13.0\n\nUser login name'),
  'phone?': type('string').describe('Phone number'),
  'title?': type('string').describe('&#128679; Deprecated since v4.18.0\n\nJob title'),
  'userAttributes?': UserAttributesSchema,
  userName: type('string').describe('&#128640; Since v4.13.0\n\nUsername'),
  'userRoles?': RoleListSchema,
}).describe('User information')

export type UserItem = typeof UserItemSchema.infer

export const UserListSchema = type({
  items: type(UserItemSchema).array().describe('List of users'),
  range: RangeSchema,
}).describe('List of users')

export type UserList = typeof UserListSchema.infer

export const UserMfaStatusResponseSchema = type({
  mfaEnforced: type('boolean').describe(
    'Determines whether multi-factor authentication is enforced',
  ),
  mfaSetups: type(MfaSetupStatusSchema)
    .array()
    .describe('Information about the second factor authentication method setup by the user'),
}).describe("Contains information about the user's MFA status")

export type UserMfaStatusResponse = typeof UserMfaStatusResponseSchema.infer

export const WebhookListSchema = type({
  items: type(WebhookSchema).array().describe('List of webhooks'),
  range: RangeSchema,
}).describe('List of webhooks')

export type WebhookList = typeof WebhookListSchema.infer

export const ZipDownloadRequestSchema = type({
  nodeIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('List of node IDs'),
  )
    .array()
    .describe('List of node IDs'),
}).describe('Request model for ZIP download')

export type ZipDownloadRequest = typeof ZipDownloadRequestSchema.infer

export const Oauth2SecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: '/oauth/authorize',
      scopes: { all: 'every operation is allowed' },
      tokenUrl: '/oauth/token',
    },
  },
  type: 'oauth2',
}

export const postV4AuthLoginHandler = defineHandler({
  json: { '~standard': LoginRequestSchema['~standard'] },
  response: { '~standard': LoginResponseSchema['~standard'] },
})

export const getV4AuthOpenidLoginHandler = defineHandler({
  query: {
    '~standard': type({
      issuer: 'string',
      redirect_uri: 'string',
      language: 'string',
      test: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postV4AuthOpenidLoginHandler = defineHandler({
  query: {
    '~standard': type({ code: 'string', 'id_token?': 'string', state: 'string' })['~standard'],
  },
  response: { '~standard': LoginResponseSchema['~standard'] },
})

export const getV4AuthPingHandler = defineHandler({})

export const postV4AuthRecoverUsernameHandler = defineHandler({
  json: { '~standard': RecoverUserNameRequestSchema['~standard'] },
})

export const postV4AuthResetPasswordHandler = defineHandler({
  json: { '~standard': ResetPasswordRequestSchema['~standard'] },
})

export const getV4AuthResetPasswordTokenHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  response: { '~standard': ResetPasswordTokenValidateResponseSchema['~standard'] },
})

export const putV4AuthResetPasswordTokenHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  json: { '~standard': ResetPasswordWithTokenRequestSchema['~standard'] },
})

export const getV4ConfigInfoDefaultsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': SystemDefaultsSchema['~standard'] },
})

export const getV4ConfigInfoGeneralHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': GeneralSettingsInfoSchema['~standard'] },
})

export const getV4ConfigInfoInfrastructureHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': InfrastructurePropertiesSchema['~standard'] },
})

export const getV4ConfigInfoNotificationsChannelsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': NotificationChannelListSchema['~standard'] },
})

export const getV4ConfigInfoPoliciesAlgorithmsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': AlgorithmVersionInfoListSchema['~standard'] },
})

export const getV4ConfigInfoPoliciesClassificationsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': ClassificationPoliciesConfigSchema['~standard'] },
})

export const getV4ConfigInfoPoliciesGuestUsersHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': GuestUsersPoliciesConfigSchema['~standard'] },
})

export const getV4ConfigInfoPoliciesPasswordsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': PasswordPoliciesConfigSchema['~standard'] },
})

export const getV4ConfigInfoProductPackagesHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': ProductPackageResponseListSchema['~standard'] },
})

export const getV4ConfigInfoProductPackagesCurrentHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': ProductPackageResponseListSchema['~standard'] },
})

export const getV4ConfigInfoS3TagsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': S3TagListSchema['~standard'] },
})

export const getV4ConfigSettingsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': ConfigOptionListSchema['~standard'] },
})

export const putV4ConfigSettingsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': ConfigOptionListSchema['~standard'] },
})

export const getV4DownloadsAvatarUserIdUuidHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      uuid: 'string',
    })['~standard'],
  },
})

export const getV4DownloadsZipTokenHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
})

export const getV4DownloadsTokenHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'generic_mimetype?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'inline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'range?': 'string' })['~standard'] },
})

export const headV4DownloadsTokenHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'generic_mimetype?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'inline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'range?': 'string' })['~standard'] },
})

export const getV4EventlogAuditsNodeInfoHandler = defineHandler({
  query: {
    '~standard': type({
      'parent_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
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
      'sort?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': AuditNodeInfoResponseSchema['~standard'] },
})

export const getV4EventlogAuditsNodesHandler = defineHandler({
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
      'sort?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(AuditNodeResponseSchema).array()['~standard'] },
})

export const getV4EventlogEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'sort?': 'string',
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
      'date_start?': 'string',
      'date_end?': 'string',
      'type?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'user_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'status?': "'0' | '2'",
      'user_client?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': LogEventListSchema['~standard'] },
})

export const getV4EventlogOperationsHandler = defineHandler({
  query: {
    '~standard': type({
      'is_deprecated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': LogOperationListSchema['~standard'] },
})

export const getV4GroupsHandler = defineHandler({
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
      'sort?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': GroupListSchema['~standard'] },
})

export const postV4GroupsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateGroupRequestSchema['~standard'] },
  response: { '~standard': GroupSchema['~standard'] },
})

export const getV4GroupsGroupIdHandler = defineHandler({
  param: {
    '~standard': type({
      group_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': GroupSchema['~standard'] },
})

export const putV4GroupsGroupIdHandler = defineHandler({
  param: {
    '~standard': type({
      group_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateGroupRequestSchema['~standard'] },
  response: { '~standard': GroupSchema['~standard'] },
})

export const deleteV4GroupsGroupIdHandler = defineHandler({
  param: {
    '~standard': type({
      group_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const getV4GroupsGroupIdLastAdminRoomsHandler = defineHandler({
  param: {
    '~standard': type({
      group_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': LastAdminGroupRoomListSchema['~standard'] },
})

export const getV4GroupsGroupIdRolesHandler = defineHandler({
  param: {
    '~standard': type({
      group_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': RoleListSchema['~standard'] },
})

export const getV4GroupsGroupIdRoomsHandler = defineHandler({
  param: {
    '~standard': type({
      group_id: type('string')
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
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': RoomTreeDataListSchema['~standard'] },
})

export const getV4GroupsGroupIdUsersHandler = defineHandler({
  param: {
    '~standard': type({
      group_id: type('string')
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
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': GroupUserListSchema['~standard'] },
})

export const postV4GroupsGroupIdUsersHandler = defineHandler({
  param: {
    '~standard': type({
      group_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': ChangeGroupMembersRequestSchema['~standard'] },
  response: { '~standard': GroupSchema['~standard'] },
})

export const deleteV4GroupsGroupIdUsersHandler = defineHandler({
  param: {
    '~standard': type({
      group_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': ChangeGroupMembersRequestSchema['~standard'] },
  response: { '~standard': GroupSchema['~standard'] },
})

export const getV4InternalTenantSubscriptionPlanHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-service-token': 'string' })['~standard'] },
  response: { '~standard': SubscriptionPlanResponseSchema['~standard'] },
})

export const putV4InternalTenantSubscriptionPlanHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-service-token': 'string' })['~standard'] },
  json: { '~standard': SubscriptionPlanRequestSchema['~standard'] },
  response: { '~standard': SubscriptionPlanResponseSchema['~standard'] },
})

export const getV4NodesHandler = defineHandler({
  query: {
    '~standard': type({
      'depth_level?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'parent_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'room_manager?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter?': 'string',
      'sort?': 'string',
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
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': NodeListSchema['~standard'] },
})

export const deleteV4NodesHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': DeleteNodesRequestSchema['~standard'] },
})

export const putV4NodesCommentsCommentIdHandler = defineHandler({
  param: {
    '~standard': type({
      comment_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': ChangeNodeCommentRequestSchema['~standard'] },
  response: { '~standard': CommentSchema['~standard'] },
})

export const deleteV4NodesCommentsCommentIdHandler = defineHandler({
  param: {
    '~standard': type({
      comment_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const deleteV4NodesDeletedNodesHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': DeleteDeletedNodesRequestSchema['~standard'] },
})

export const postV4NodesDeletedNodesActionsRestoreHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': RestoreDeletedNodesRequestSchema['~standard'] },
})

export const getV4NodesDeletedNodesDeletedNodeIdHandler = defineHandler({
  param: {
    '~standard': type({
      deleted_node_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeletedNodeSchema['~standard'] },
})

export const putV4NodesFavoritesHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': UpdateFavoritesBulkRequestSchema['~standard'] },
})

export const putV4NodesFilesHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': UpdateFilesBulkRequestSchema['~standard'] },
})

export const postV4NodesFilesKeysHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': UserFileKeySetBatchRequestSchema['~standard'] },
})

export const postV4NodesFilesUploadsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': CreateFileUploadRequestSchema['~standard'] },
  response: { '~standard': CreateFileUploadResponseSchema['~standard'] },
})

export const getV4NodesFilesUploadsUploadIdHandler = defineHandler({
  param: { '~standard': type({ upload_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': S3FileUploadStatusSchema['~standard'] },
})

export const putV4NodesFilesUploadsUploadIdHandler = defineHandler({
  param: { '~standard': type({ upload_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': CompleteUploadRequestSchema['~standard'] },
  response: { '~standard': NodeSchema['~standard'] },
})

export const postV4NodesFilesUploadsUploadIdHandler = defineHandler({
  param: { '~standard': type({ upload_id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'content-range?': 'string', 'x-sds-auth-token?': 'string' })['~standard'],
  },
  form: { '~standard': type({ file: type('File').describe('File') })['~standard'] },
  response: { '~standard': ChunkUploadResponseSchema['~standard'] },
})

export const deleteV4NodesFilesUploadsUploadIdHandler = defineHandler({
  param: { '~standard': type({ upload_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const putV4NodesFilesUploadsUploadIdS3Handler = defineHandler({
  param: { '~standard': type({ upload_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': CompleteS3FileUploadRequestSchema['~standard'] },
})

export const postV4NodesFilesUploadsUploadIdS3UrlsHandler = defineHandler({
  param: { '~standard': type({ upload_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': GeneratePresignedUrlsRequestSchema['~standard'] },
  response: { '~standard': PresignedUrlListSchema['~standard'] },
})

export const getV4NodesFilesVersionsReferenceIdHandler = defineHandler({
  param: {
    '~standard': type({
      reference_id: type('string')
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
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': FileVersionListSchema['~standard'] },
})

export const putV4NodesFilesFileIdHandler = defineHandler({
  param: {
    '~standard': type({
      file_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateFileRequestSchema['~standard'] },
  response: { '~standard': NodeSchema['~standard'] },
})

export const getV4NodesFilesFileIdDataRoomFileKeyHandler = defineHandler({
  param: {
    '~standard': type({
      file_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'version?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': FileKeySchema['~standard'] },
})

export const getV4NodesFilesFileIdDataSpaceFileKeyHandler = defineHandler({
  param: {
    '~standard': type({
      file_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'version?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': FileKeySchema['~standard'] },
})

export const postV4NodesFilesFileIdDownloadsHandler = defineHandler({
  param: {
    '~standard': type({
      file_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': DownloadTokenGenerateResponseSchema['~standard'] },
})

export const getV4NodesFilesFileIdUserFileKeyHandler = defineHandler({
  param: {
    '~standard': type({
      file_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'version?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': FileKeySchema['~standard'] },
})

export const postV4NodesFoldersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateFolderRequestSchema['~standard'] },
  response: { '~standard': NodeSchema['~standard'] },
})

export const putV4NodesFoldersFolderIdHandler = defineHandler({
  param: {
    '~standard': type({
      folder_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateFolderRequestSchema['~standard'] },
  response: { '~standard': NodeSchema['~standard'] },
})

export const getV4NodesMissingFileKeysHandler = defineHandler({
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
      'room_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'file_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'user_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'use_key?':
        "'room_rescue_key' | 'system_rescue_key' | 'previous_user_key' | 'previous_room_rescue_key' | 'previous_system_rescue_key'",
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': MissingKeysResponseSchema['~standard'] },
})

export const postV4NodesRoomsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateRoomRequestSchema['~standard'] },
  response: { '~standard': NodeSchema['~standard'] },
})

export const getV4NodesRoomsPendingHandler = defineHandler({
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
      'sort?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': PendingAssignmentListSchema['~standard'] },
})

export const putV4NodesRoomsPendingHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': PendingAssignmentsRequestSchema['~standard'] },
})

export const putV4NodesRoomsRoomIdHandler = defineHandler({
  param: {
    '~standard': type({
      room_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateRoomRequestSchema['~standard'] },
  response: { '~standard': NodeSchema['~standard'] },
})

export const putV4NodesRoomsRoomIdConfigHandler = defineHandler({
  param: {
    '~standard': type({
      room_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': ConfigRoomRequestSchema['~standard'] },
  response: { '~standard': NodeSchema['~standard'] },
})

export const putV4NodesRoomsRoomIdEncryptHandler = defineHandler({
  param: {
    '~standard': type({
      room_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': EncryptRoomRequestSchema['~standard'] },
  response: { '~standard': NodeSchema['~standard'] },
})

export const getV4NodesRoomsRoomIdEventsHandler = defineHandler({
  param: {
    '~standard': type({
      room_id: type('string')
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
      'sort?': 'string',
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
      'date_start?': 'string',
      'date_end?': 'string',
      'type?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'user_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'status?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': LogEventListSchema['~standard'] },
})

export const getV4NodesRoomsRoomIdGroupsHandler = defineHandler({
  param: {
    '~standard': type({
      room_id: type('string')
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
      'sort?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': RoomGroupListSchema['~standard'] },
})

export const putV4NodesRoomsRoomIdGroupsHandler = defineHandler({
  param: {
    '~standard': type({
      room_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': RoomGroupsAddBatchRequestSchema['~standard'] },
})

export const deleteV4NodesRoomsRoomIdGroupsHandler = defineHandler({
  param: {
    '~standard': type({
      room_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': RoomGroupsDeleteBatchRequestSchema['~standard'] },
})

export const putV4NodesRoomsRoomIdGuestUsersHandler = defineHandler({
  param: {
    '~standard': type({
      room_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': RoomGuestUserAddRequestSchema['~standard'] },
})

export const getV4NodesRoomsRoomIdKeypairHandler = defineHandler({
  param: {
    '~standard': type({
      room_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'version?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': UserKeyPairContainerSchema['~standard'] },
})

export const postV4NodesRoomsRoomIdKeypairHandler = defineHandler({
  param: {
    '~standard': type({
      room_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': UserKeyPairContainerSchema['~standard'] },
})

export const deleteV4NodesRoomsRoomIdKeypairHandler = defineHandler({
  param: {
    '~standard': type({
      room_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'version?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const getV4NodesRoomsRoomIdKeypairsHandler = defineHandler({
  param: {
    '~standard': type({
      room_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(UserKeyPairContainerSchema).array()['~standard'] },
})

export const postV4NodesRoomsRoomIdKeypairsHandler = defineHandler({
  param: {
    '~standard': type({
      room_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': CreateKeyPairRequestSchema['~standard'] },
})

export const getV4NodesRoomsRoomIdPoliciesHandler = defineHandler({
  param: {
    '~standard': type({
      room_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': RoomPoliciesSchema['~standard'] },
})

export const putV4NodesRoomsRoomIdPoliciesHandler = defineHandler({
  param: {
    '~standard': type({
      room_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': RoomPoliciesRequestSchema['~standard'] },
})

export const getV4NodesRoomsRoomIdS3TagsHandler = defineHandler({
  param: {
    '~standard': type({
      room_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': S3TagListSchema['~standard'] },
})

export const postV4NodesRoomsRoomIdS3TagsHandler = defineHandler({
  param: {
    '~standard': type({
      room_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': S3TagIdsSchema['~standard'] },
  response: { '~standard': S3TagListSchema['~standard'] },
})

export const getV4NodesRoomsRoomIdUsersHandler = defineHandler({
  param: {
    '~standard': type({
      room_id: type('string')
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
      'sort?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': RoomUserListSchema['~standard'] },
})

export const putV4NodesRoomsRoomIdUsersHandler = defineHandler({
  param: {
    '~standard': type({
      room_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': RoomUsersAddBatchRequestSchema['~standard'] },
})

export const deleteV4NodesRoomsRoomIdUsersHandler = defineHandler({
  param: {
    '~standard': type({
      room_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': RoomUsersDeleteBatchRequestSchema['~standard'] },
})

export const getV4NodesRoomsRoomIdWebhooksHandler = defineHandler({
  param: {
    '~standard': type({
      room_id: type('string')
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
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': RoomWebhookListSchema['~standard'] },
})

export const putV4NodesRoomsRoomIdWebhooksHandler = defineHandler({
  param: {
    '~standard': type({
      room_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateRoomWebhookRequestSchema['~standard'] },
  response: { '~standard': RoomWebhookListSchema['~standard'] },
})

export const getV4NodesSearchHandler = defineHandler({
  query: {
    '~standard': type({
      search_string: 'string',
      'depth_level?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'parent_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'filter?': 'string',
      'sort?': 'string',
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
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': NodeListSchema['~standard'] },
})

export const postV4NodesZipHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': ZipDownloadRequestSchema['~standard'] },
  response: { '~standard': DownloadTokenGenerateResponseSchema['~standard'] },
})

export const postV4NodesZipDownloadHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': ZipDownloadRequestSchema['~standard'] },
})

export const getV4NodesNodeIdHandler = defineHandler({
  param: {
    '~standard': type({
      node_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': NodeSchema['~standard'] },
})

export const deleteV4NodesNodeIdHandler = defineHandler({
  param: {
    '~standard': type({
      node_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const getV4NodesNodeIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      node_id: type('string')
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
      'hide_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': CommentListSchema['~standard'] },
})

export const postV4NodesNodeIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      node_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateNodeCommentRequestSchema['~standard'] },
  response: { '~standard': CommentSchema['~standard'] },
})

export const postV4NodesNodeIdCopyToHandler = defineHandler({
  param: {
    '~standard': type({
      node_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': CopyNodesRequestSchema['~standard'] },
  response: { '~standard': type(NodeSchema).or('string')['~standard'] },
})

export const getV4NodesNodeIdDeletedNodesHandler = defineHandler({
  param: {
    '~standard': type({
      node_id: type('string')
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
      'filter?': 'string',
      'sort?': 'string',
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
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeletedNodeSummaryListSchema['~standard'] },
})

export const deleteV4NodesNodeIdDeletedNodesHandler = defineHandler({
  param: {
    '~standard': type({
      node_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const getV4NodesNodeIdDeletedNodesVersionsHandler = defineHandler({
  param: {
    '~standard': type({
      node_id: type('string')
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
      type: 'string',
      name: 'string',
      'sort?': 'string',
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
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeletedNodeVersionsListSchema['~standard'] },
})

export const postV4NodesNodeIdFavoriteHandler = defineHandler({
  param: {
    '~standard': type({
      node_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': NodeSchema['~standard'] },
})

export const deleteV4NodesNodeIdFavoriteHandler = defineHandler({
  param: {
    '~standard': type({
      node_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const postV4NodesNodeIdMoveToHandler = defineHandler({
  param: {
    '~standard': type({
      node_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': MoveNodesRequestSchema['~standard'] },
  response: { '~standard': type(NodeSchema).or('string')['~standard'] },
})

export const getV4NodesNodeIdParentsHandler = defineHandler({
  param: {
    '~standard': type({
      node_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': NodeParentListSchema['~standard'] },
})

export const getV4ProvisioningCustomersHandler = defineHandler({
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
      'sort?': 'string',
      'include_attributes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-service-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': CustomerListSchema['~standard'] },
})

export const postV4ProvisioningCustomersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-service-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': NewCustomerRequestSchema['~standard'] },
  response: { '~standard': NewCustomerResponseSchema['~standard'] },
})

export const getV4ProvisioningCustomersCustomerIdHandler = defineHandler({
  param: {
    '~standard': type({
      customer_id: type('string')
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
      'include_attributes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-service-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': CustomerSchema['~standard'] },
})

export const putV4ProvisioningCustomersCustomerIdHandler = defineHandler({
  param: {
    '~standard': type({
      customer_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-service-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateCustomerRequestSchema['~standard'] },
  response: { '~standard': UpdateCustomerResponseSchema['~standard'] },
})

export const deleteV4ProvisioningCustomersCustomerIdHandler = defineHandler({
  param: {
    '~standard': type({
      customer_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-service-token?': 'string' })['~standard'] },
})

export const getV4ProvisioningCustomersCustomerIdCustomerAttributesHandler = defineHandler({
  param: {
    '~standard': type({
      customer_id: type('string')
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
      'sort?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-service-token?': 'string' })['~standard'] },
  response: { '~standard': AttributesResponseSchema['~standard'] },
})

export const putV4ProvisioningCustomersCustomerIdCustomerAttributesHandler = defineHandler({
  param: {
    '~standard': type({
      customer_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-service-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': CustomerAttributesSchema['~standard'] },
  response: { '~standard': CustomerSchema['~standard'] },
})

export const postV4ProvisioningCustomersCustomerIdCustomerAttributesHandler = defineHandler({
  param: {
    '~standard': type({
      customer_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-service-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': CustomerAttributesSchema['~standard'] },
  response: { '~standard': CustomerSchema['~standard'] },
})

export const deleteV4ProvisioningCustomersCustomerIdCustomerAttributesKeyHandler = defineHandler({
  param: {
    '~standard': type({
      customer_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      key: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-service-token?': 'string' })['~standard'] },
})

export const getV4ProvisioningCustomersCustomerIdUsersHandler = defineHandler({
  param: {
    '~standard': type({
      customer_id: type('string')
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
      'sort?': 'string',
      'include_attributes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_roles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_manageable_rooms?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-service-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': UserListSchema['~standard'] },
})

export const getV4ProvisioningWebhooksHandler = defineHandler({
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
      'sort?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-service-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': WebhookListSchema['~standard'] },
})

export const postV4ProvisioningWebhooksHandler = defineHandler({
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-service-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateWebhookRequestSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const getV4ProvisioningWebhooksEventTypesHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-service-token?': 'string' })['~standard'] },
  response: { '~standard': EventTypeListSchema['~standard'] },
})

export const getV4ProvisioningWebhooksWebhookIdHandler = defineHandler({
  param: {
    '~standard': type({
      webhook_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-service-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const putV4ProvisioningWebhooksWebhookIdHandler = defineHandler({
  param: {
    '~standard': type({
      webhook_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-service-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateWebhookRequestSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const deleteV4ProvisioningWebhooksWebhookIdHandler = defineHandler({
  param: {
    '~standard': type({
      webhook_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-service-token?': 'string' })['~standard'] },
})

export const postV4ProvisioningWebhooksWebhookIdResetLifetimeHandler = defineHandler({
  param: {
    '~standard': type({
      webhook_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-service-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const getV4PublicSharesDownloadsAccessKeyHandler = defineHandler({
  param: { '~standard': type({ access_key: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'" })[
      '~standard'
    ],
  },
  response: { '~standard': PublicDownloadShareSchema['~standard'] },
})

export const postV4PublicSharesDownloadsAccessKeyHandler = defineHandler({
  param: { '~standard': type({ access_key: 'string' })['~standard'] },
  json: { '~standard': PublicDownloadTokenGenerateRequestSchema['~standard'] },
  response: { '~standard': PublicDownloadTokenGenerateResponseSchema['~standard'] },
})

export const headV4PublicSharesDownloadsAccessKeyHandler = defineHandler({
  param: { '~standard': type({ access_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'password?': 'string' })['~standard'] },
})

export const getV4PublicSharesDownloadsAccessKeyTokenHandler = defineHandler({
  param: { '~standard': type({ access_key: 'string', token: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'generic_mimetype?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'inline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'range?': 'string' })['~standard'] },
})

export const headV4PublicSharesDownloadsAccessKeyTokenHandler = defineHandler({
  param: { '~standard': type({ access_key: 'string', token: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'generic_mimetype?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'inline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'range?': 'string' })['~standard'] },
})

export const getV4PublicSharesUploadsAccessKeyHandler = defineHandler({
  param: { '~standard': type({ access_key: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-sds-share-password?': 'string',
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
    })['~standard'],
  },
  response: { '~standard': PublicUploadShareSchema['~standard'] },
})

export const postV4PublicSharesUploadsAccessKeyHandler = defineHandler({
  param: { '~standard': type({ access_key: 'string' })['~standard'] },
  json: { '~standard': CreateShareUploadChannelRequestSchema['~standard'] },
  response: { '~standard': CreateShareUploadChannelResponseSchema['~standard'] },
})

export const getV4PublicSharesUploadsAccessKeyUploadIdHandler = defineHandler({
  param: { '~standard': type({ access_key: 'string', upload_id: 'string' })['~standard'] },
  response: { '~standard': S3ShareUploadStatusSchema['~standard'] },
})

export const putV4PublicSharesUploadsAccessKeyUploadIdHandler = defineHandler({
  param: { '~standard': type({ access_key: 'string', upload_id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'" })[
      '~standard'
    ],
  },
  json: { '~standard': UserFileKeyListSchema['~standard'] },
  response: { '~standard': PublicUploadedFileDataSchema['~standard'] },
})

export const postV4PublicSharesUploadsAccessKeyUploadIdHandler = defineHandler({
  param: { '~standard': type({ access_key: 'string', upload_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'content-range?': 'string',
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
    })['~standard'],
  },
  form: { '~standard': type({ file: type('File').describe('File') })['~standard'] },
  response: { '~standard': ChunkUploadResponseSchema['~standard'] },
})

export const deleteV4PublicSharesUploadsAccessKeyUploadIdHandler = defineHandler({
  param: { '~standard': type({ access_key: 'string', upload_id: 'string' })['~standard'] },
})

export const putV4PublicSharesUploadsAccessKeyUploadIdS3Handler = defineHandler({
  param: { '~standard': type({ access_key: 'string', upload_id: 'string' })['~standard'] },
  json: { '~standard': CompleteS3ShareUploadRequestSchema['~standard'] },
})

export const postV4PublicSharesUploadsAccessKeyUploadIdS3UrlsHandler = defineHandler({
  param: { '~standard': type({ access_key: 'string', upload_id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'" })[
      '~standard'
    ],
  },
  json: { '~standard': GeneratePresignedUrlsRequestSchema['~standard'] },
  response: { '~standard': PresignedUrlListSchema['~standard'] },
})

export const getV4PublicSoftwareThirdPartyDependenciesHandler = defineHandler({
  response: { '~standard': type(ThirdPartyDependenciesDataSchema).array()['~standard'] },
})

export const getV4PublicSoftwareVersionHandler = defineHandler({
  header: {
    '~standard': type({ 'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'" })[
      '~standard'
    ],
  },
  response: { '~standard': SoftwareVersionDataSchema['~standard'] },
})

export const getV4PublicSystemInfoHandler = defineHandler({
  query: {
    '~standard': type({
      'is_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': SystemInfoSchema['~standard'] },
})

export const getV4PublicSystemInfoAuthAdHandler = defineHandler({
  query: {
    '~standard': type({
      'is_global_available?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ActiveDirectoryAuthInfoSchema['~standard'] },
})

export const getV4PublicSystemInfoAuthOpenidHandler = defineHandler({
  query: {
    '~standard': type({
      'is_global_available?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': OpenIdAuthInfoSchema['~standard'] },
})

export const getV4PublicTimeHandler = defineHandler({
  header: {
    '~standard': type({ 'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'" })[
      '~standard'
    ],
  },
  response: { '~standard': SdsServerTimeSchema['~standard'] },
})

export const getV4ResourcesUserNotificationsScopesHandler = defineHandler({
  response: { '~standard': NotificationScopeListSchema['~standard'] },
})

export const getV4ResourcesUsersUserIdAvatarUuidHandler = defineHandler({
  param: {
    '~standard': type({
      uuid: 'string',
      user_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': AvatarSchema['~standard'] },
})

export const getV4RolesHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': RoleListSchema['~standard'] },
})

export const getV4RolesRoleIdGroupsHandler = defineHandler({
  param: {
    '~standard': type({
      role_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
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
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': RoleGroupListSchema['~standard'] },
})

export const postV4RolesRoleIdGroupsHandler = defineHandler({
  param: {
    '~standard': type({
      role_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': GroupIdsSchema['~standard'] },
  response: { '~standard': RoleGroupListSchema['~standard'] },
})

export const deleteV4RolesRoleIdGroupsHandler = defineHandler({
  param: {
    '~standard': type({
      role_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': GroupIdsSchema['~standard'] },
  response: { '~standard': RoleGroupListSchema['~standard'] },
})

export const getV4RolesRoleIdUsersHandler = defineHandler({
  param: {
    '~standard': type({
      role_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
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
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': RoleUserListSchema['~standard'] },
})

export const postV4RolesRoleIdUsersHandler = defineHandler({
  param: {
    '~standard': type({
      role_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': UserIdsSchema['~standard'] },
  response: { '~standard': RoleUserListSchema['~standard'] },
})

export const deleteV4RolesRoleIdUsersHandler = defineHandler({
  param: {
    '~standard': type({
      role_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': UserIdsSchema['~standard'] },
  response: { '~standard': RoleUserListSchema['~standard'] },
})

export const getV4SettingsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': CustomerSettingsResponseSchema['~standard'] },
})

export const putV4SettingsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': CustomerSettingsRequestSchema['~standard'] },
  response: { '~standard': CustomerSettingsResponseSchema['~standard'] },
})

export const getV4SettingsKeypairHandler = defineHandler({
  query: { '~standard': type({ 'version?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': UserKeyPairContainerSchema['~standard'] },
})

export const postV4SettingsKeypairHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': UserKeyPairContainerSchema['~standard'] },
})

export const deleteV4SettingsKeypairHandler = defineHandler({
  query: { '~standard': type({ 'version?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const getV4SettingsKeypairsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(UserKeyPairContainerSchema).array()['~standard'] },
})

export const postV4SettingsKeypairsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': CreateKeyPairRequestSchema['~standard'] },
})

export const getV4SettingsNotificationsChannelsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': NotificationChannelListSchema['~standard'] },
})

export const putV4SettingsNotificationsChannelsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': NotificationChannelActivationRequestSchema['~standard'] },
  response: { '~standard': NotificationChannelListSchema['~standard'] },
})

export const getV4SettingsWebhooksHandler = defineHandler({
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
      'sort?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': WebhookListSchema['~standard'] },
})

export const postV4SettingsWebhooksHandler = defineHandler({
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateWebhookRequestSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const getV4SettingsWebhooksEventTypesHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': EventTypeListSchema['~standard'] },
})

export const getV4SettingsWebhooksWebhookIdHandler = defineHandler({
  param: {
    '~standard': type({
      webhook_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const putV4SettingsWebhooksWebhookIdHandler = defineHandler({
  param: {
    '~standard': type({
      webhook_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateWebhookRequestSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const deleteV4SettingsWebhooksWebhookIdHandler = defineHandler({
  param: {
    '~standard': type({
      webhook_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const postV4SettingsWebhooksWebhookIdResetLifetimeHandler = defineHandler({
  param: {
    '~standard': type({
      webhook_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const getV4SharesDownloadsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'sort?': 'string',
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
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': DownloadShareListSchema['~standard'] },
})

export const putV4SharesDownloadsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': UpdateDownloadSharesBulkRequestSchema['~standard'] },
})

export const postV4SharesDownloadsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateDownloadShareRequestSchema['~standard'] },
  response: { '~standard': DownloadShareSchema['~standard'] },
})

export const deleteV4SharesDownloadsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': DeleteDownloadSharesRequestSchema['~standard'] },
})

export const getV4SharesDownloadsShareIdHandler = defineHandler({
  param: {
    '~standard': type({
      share_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': DownloadShareSchema['~standard'] },
})

export const putV4SharesDownloadsShareIdHandler = defineHandler({
  param: {
    '~standard': type({
      share_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateDownloadShareRequestSchema['~standard'] },
  response: { '~standard': DownloadShareSchema['~standard'] },
})

export const deleteV4SharesDownloadsShareIdHandler = defineHandler({
  param: {
    '~standard': type({
      share_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const postV4SharesDownloadsShareIdEmailHandler = defineHandler({
  param: {
    '~standard': type({
      share_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': DownloadShareLinkEmailSchema['~standard'] },
})

export const getV4SharesDownloadsShareIdQrHandler = defineHandler({
  param: {
    '~standard': type({
      share_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': DownloadShareSchema['~standard'] },
})

export const getV4SharesUploadsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'sort?': 'string',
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
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': UploadShareListSchema['~standard'] },
})

export const putV4SharesUploadsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateUploadSharesBulkRequestSchema['~standard'] },
})

export const postV4SharesUploadsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateUploadShareRequestSchema['~standard'] },
  response: { '~standard': UploadShareSchema['~standard'] },
})

export const deleteV4SharesUploadsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': DeleteUploadSharesRequestSchema['~standard'] },
})

export const getV4SharesUploadsShareIdHandler = defineHandler({
  param: {
    '~standard': type({
      share_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': UploadShareSchema['~standard'] },
})

export const putV4SharesUploadsShareIdHandler = defineHandler({
  param: {
    '~standard': type({
      share_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateUploadShareRequestSchema['~standard'] },
  response: { '~standard': UploadShareSchema['~standard'] },
})

export const deleteV4SharesUploadsShareIdHandler = defineHandler({
  param: {
    '~standard': type({
      share_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const postV4SharesUploadsShareIdEmailHandler = defineHandler({
  param: {
    '~standard': type({
      share_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': UploadShareLinkEmailSchema['~standard'] },
})

export const getV4SharesUploadsShareIdQrHandler = defineHandler({
  param: {
    '~standard': type({
      share_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': UploadShareSchema['~standard'] },
})

export const postV4SystemConfigActionsTestAdHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': TestActiveDirectoryConfigRequestSchema['~standard'] },
  response: { '~standard': TestActiveDirectoryConfigResponseSchema['~standard'] },
})

export const postV4SystemConfigActionsTestRadiusHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const getV4SystemConfigAuthAdsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': ActiveDirectoryConfigListSchema['~standard'] },
})

export const postV4SystemConfigAuthAdsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': CreateActiveDirectoryConfigRequestSchema['~standard'] },
  response: { '~standard': ActiveDirectoryConfigSchema['~standard'] },
})

export const getV4SystemConfigAuthAdsAdIdHandler = defineHandler({
  param: {
    '~standard': type({
      ad_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': ActiveDirectoryConfigSchema['~standard'] },
})

export const putV4SystemConfigAuthAdsAdIdHandler = defineHandler({
  param: {
    '~standard': type({
      ad_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': UpdateActiveDirectoryConfigRequestSchema['~standard'] },
  response: { '~standard': ActiveDirectoryConfigSchema['~standard'] },
})

export const deleteV4SystemConfigAuthAdsAdIdHandler = defineHandler({
  param: {
    '~standard': type({
      ad_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const getV4SystemConfigAuthOpenidIdpsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': type(OpenIdIdpConfigSchema).array()['~standard'] },
})

export const postV4SystemConfigAuthOpenidIdpsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': CreateOpenIdIdpConfigRequestSchema['~standard'] },
  response: { '~standard': OpenIdIdpConfigSchema['~standard'] },
})

export const getV4SystemConfigAuthOpenidIdpsIdpIdHandler = defineHandler({
  param: {
    '~standard': type({
      idp_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': OpenIdIdpConfigSchema['~standard'] },
})

export const putV4SystemConfigAuthOpenidIdpsIdpIdHandler = defineHandler({
  param: {
    '~standard': type({
      idp_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': UpdateOpenIdIdpConfigRequestSchema['~standard'] },
  response: { '~standard': OpenIdIdpConfigSchema['~standard'] },
})

export const deleteV4SystemConfigAuthOpenidIdpsIdpIdHandler = defineHandler({
  param: {
    '~standard': type({
      idp_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const getV4SystemConfigAuthRadiusHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': RadiusConfigSchema['~standard'] },
})

export const putV4SystemConfigAuthRadiusHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': RadiusConfigUpdateRequestSchema['~standard'] },
  response: { '~standard': RadiusConfigSchema['~standard'] },
})

export const postV4SystemConfigAuthRadiusHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': RadiusConfigCreateRequestSchema['~standard'] },
  response: { '~standard': RadiusConfigSchema['~standard'] },
})

export const deleteV4SystemConfigAuthRadiusHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const getV4SystemConfigOauthClientsHandler = defineHandler({
  query: { '~standard': type({ 'filter?': 'string', 'sort?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': type(OAuthClientSchema).array()['~standard'] },
})

export const postV4SystemConfigOauthClientsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': CreateOAuthClientRequestSchema['~standard'] },
  response: { '~standard': OAuthClientSchema['~standard'] },
})

export const getV4SystemConfigOauthClientsClientIdHandler = defineHandler({
  param: { '~standard': type({ client_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': OAuthClientSchema['~standard'] },
})

export const putV4SystemConfigOauthClientsClientIdHandler = defineHandler({
  param: { '~standard': type({ client_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': UpdateOAuthClientRequestSchema['~standard'] },
  response: { '~standard': OAuthClientSchema['~standard'] },
})

export const deleteV4SystemConfigOauthClientsClientIdHandler = defineHandler({
  param: { '~standard': type({ client_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const getV4SystemConfigPoliciesClassificationsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': ClassificationPoliciesConfigSchema['~standard'] },
})

export const putV4SystemConfigPoliciesClassificationsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': UpdateClassificationPoliciesConfigSchema['~standard'] },
  response: { '~standard': ClassificationPoliciesConfigSchema['~standard'] },
})

export const getV4SystemConfigPoliciesGuestUsersHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': GuestUsersPoliciesConfigSchema['~standard'] },
})

export const putV4SystemConfigPoliciesGuestUsersHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': UpdateGuestUsersPoliciesConfigSchema['~standard'] },
  response: { '~standard': GuestUsersPoliciesConfigSchema['~standard'] },
})

export const getV4SystemConfigPoliciesMfaHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': MfaPoliciesConfigSchema['~standard'] },
})

export const putV4SystemConfigPoliciesMfaHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': UpdateMfaPoliciesConfigSchema['~standard'] },
  response: { '~standard': MfaPoliciesConfigSchema['~standard'] },
})

export const getV4SystemConfigPoliciesPasswordsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': PasswordPoliciesConfigSchema['~standard'] },
})

export const putV4SystemConfigPoliciesPasswordsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': UpdatePasswordPoliciesConfigSchema['~standard'] },
  response: { '~standard': PasswordPoliciesConfigSchema['~standard'] },
})

export const postV4SystemConfigPoliciesPasswordsEnforceChangeHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const getV4SystemConfigPoliciesPasswordsPasswordTypeHandler = defineHandler({
  param: { '~standard': type({ password_type: "'login' | 'encryption' | 'shares'" })['~standard'] },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': PasswordPoliciesConfigSchema['~standard'] },
})

export const getV4SystemConfigSettingsAuthHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': AuthConfigSchema['~standard'] },
})

export const putV4SystemConfigSettingsAuthHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': AuthConfigSchema['~standard'] },
  response: { '~standard': AuthConfigSchema['~standard'] },
})

export const getV4SystemConfigSettingsDefaultsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': SystemDefaultsSchema['~standard'] },
})

export const putV4SystemConfigSettingsDefaultsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': UpdateSystemDefaultsSchema['~standard'] },
  response: { '~standard': SystemDefaultsSchema['~standard'] },
})

export const getV4SystemConfigSettingsEventlogHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': EventlogConfigSchema['~standard'] },
})

export const putV4SystemConfigSettingsEventlogHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': UpdateEventlogConfigSchema['~standard'] },
  response: { '~standard': EventlogConfigSchema['~standard'] },
})

export const getV4SystemConfigSettingsGeneralHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': GeneralSettingsSchema['~standard'] },
})

export const putV4SystemConfigSettingsGeneralHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': UpdateGeneralSettingsSchema['~standard'] },
  response: { '~standard': GeneralSettingsSchema['~standard'] },
})

export const getV4SystemConfigSettingsInfrastructureHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': InfrastructurePropertiesSchema['~standard'] },
})

export const getV4SystemConfigSettingsSyslogHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': SyslogConfigSchema['~standard'] },
})

export const putV4SystemConfigSettingsSyslogHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': UpdateSyslogConfigSchema['~standard'] },
  response: { '~standard': SyslogConfigSchema['~standard'] },
})

export const getV4SystemConfigStorageS3Handler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': S3ConfigSchema['~standard'] },
})

export const putV4SystemConfigStorageS3Handler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': S3ConfigUpdateRequestSchema['~standard'] },
  response: { '~standard': S3ConfigSchema['~standard'] },
})

export const postV4SystemConfigStorageS3Handler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': S3ConfigCreateRequestSchema['~standard'] },
  response: { '~standard': S3ConfigSchema['~standard'] },
})

export const getV4SystemConfigStorageS3TagsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': S3TagListSchema['~standard'] },
})

export const postV4SystemConfigStorageS3TagsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': S3TagCreateRequestSchema['~standard'] },
  response: { '~standard': S3TagSchema['~standard'] },
})

export const getV4SystemConfigStorageS3TagsIdHandler = defineHandler({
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
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': S3TagSchema['~standard'] },
})

export const deleteV4SystemConfigStorageS3TagsIdHandler = defineHandler({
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
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const putV4UploadsTokenHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'" })[
      '~standard'
    ],
  },
  json: { '~standard': CompleteUploadRequestSchema['~standard'] },
  response: { '~standard': NodeSchema['~standard'] },
})

export const postV4UploadsTokenHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-range?': 'string' })['~standard'] },
  form: { '~standard': type({ file: type('File').describe('File') })['~standard'] },
  response: { '~standard': ChunkUploadResponseSchema['~standard'] },
})

export const deleteV4UploadsTokenHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
})

export const getV4UserAccountHandler = defineHandler({
  query: {
    '~standard': type({
      'more_info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': UserAccountSchema['~standard'] },
})

export const putV4UserAccountHandler = defineHandler({
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateUserAccountRequestSchema['~standard'] },
  response: { '~standard': UserAccountSchema['~standard'] },
})

export const getV4UserAccountAvatarHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': AvatarSchema['~standard'] },
})

export const postV4UserAccountAvatarHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  form: { '~standard': type({ file: type('File').describe('File') })['~standard'] },
  response: { '~standard': AvatarSchema['~standard'] },
})

export const deleteV4UserAccountAvatarHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': AvatarSchema['~standard'] },
})

export const getV4UserAccountCustomerHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': CustomerDataSchema['~standard'] },
})

export const putV4UserAccountCustomerHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': EnableCustomerEncryptionRequestSchema['~standard'] },
  response: { '~standard': CustomerDataSchema['~standard'] },
})

export const getV4UserAccountCustomerKeypairHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': UserKeyPairContainerSchema['~standard'] },
})

export const getV4UserAccountKeypairHandler = defineHandler({
  query: { '~standard': type({ 'version?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': UserKeyPairContainerSchema['~standard'] },
})

export const postV4UserAccountKeypairHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': UserKeyPairContainerSchema['~standard'] },
})

export const deleteV4UserAccountKeypairHandler = defineHandler({
  query: { '~standard': type({ 'version?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const getV4UserAccountKeypairsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(UserKeyPairContainerSchema).array()['~standard'] },
})

export const postV4UserAccountKeypairsHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': CreateKeyPairRequestSchema['~standard'] },
})

export const getV4UserAccountMfaHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': UserMfaStatusResponseSchema['~standard'] },
})

export const deleteV4UserAccountMfaHandler = defineHandler({
  query: { '~standard': type({ emergency_code: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const getV4UserAccountMfaTotpHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': TotpSetupResponseSchema['~standard'] },
})

export const postV4UserAccountMfaTotpHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': MfaTotpConfirmationRequestSchema['~standard'] },
})

export const deleteV4UserAccountMfaTotpIdHandler = defineHandler({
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
  query: { '~standard': type({ valid_otp: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const putV4UserAccountPasswordHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': ChangeUserPasswordRequestSchema['~standard'] },
})

export const postV4UserLogoutHandler = defineHandler({
  query: {
    '~standard': type({
      'everywhere?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const getV4UserNotificationsConfigHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': NotificationConfigListSchema['~standard'] },
})

export const putV4UserNotificationsConfigIdHandler = defineHandler({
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
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': NotificationConfigChangeRequestSchema['~standard'] },
  response: { '~standard': NotificationConfigSchema['~standard'] },
})

export const getV4UserOauthApprovalsHandler = defineHandler({
  query: { '~standard': type({ 'sort?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(OAuthApprovalSchema).array()['~standard'] },
})

export const deleteV4UserOauthApprovalsClientIdHandler = defineHandler({
  param: { '~standard': type({ client_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const getV4UserOauthAuthorizationsHandler = defineHandler({
  query: { '~standard': type({ 'filter?': 'string', 'sort?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(OAuthAuthorizationSchema).array()['~standard'] },
})

export const deleteV4UserOauthAuthorizationsClientIdHandler = defineHandler({
  param: { '~standard': type({ client_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const deleteV4UserOauthAuthorizationsClientIdAuthorizationIdHandler = defineHandler({
  param: {
    '~standard': type({
      client_id: 'string',
      authorization_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const getV4UserPingHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const getV4UserProfileAttributesHandler = defineHandler({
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
      'sort?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': AttributesResponseSchema['~standard'] },
})

export const putV4UserProfileAttributesHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': ProfileAttributesRequestSchema['~standard'] },
  response: { '~standard': ProfileAttributesSchema['~standard'] },
})

export const postV4UserProfileAttributesHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': ProfileAttributesRequestSchema['~standard'] },
  response: { '~standard': ProfileAttributesSchema['~standard'] },
})

export const deleteV4UserProfileAttributesKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const getV4UserSubscriptionsDownloadSharesHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': SubscribedDownloadShareListSchema['~standard'] },
})

export const putV4UserSubscriptionsDownloadSharesHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': UpdateSubscriptionsBulkRequestSchema['~standard'] },
})

export const postV4UserSubscriptionsDownloadSharesShareIdHandler = defineHandler({
  param: {
    '~standard': type({
      share_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': SubscribedDownloadShareSchema['~standard'] },
})

export const deleteV4UserSubscriptionsDownloadSharesShareIdHandler = defineHandler({
  param: {
    '~standard': type({
      share_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const getV4UserSubscriptionsNodesHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': SubscribedNodeListSchema['~standard'] },
})

export const putV4UserSubscriptionsNodesHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': UpdateSubscriptionsBulkRequestSchema['~standard'] },
})

export const postV4UserSubscriptionsNodesNodeIdHandler = defineHandler({
  param: {
    '~standard': type({
      node_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': SubscribedNodeSchema['~standard'] },
})

export const deleteV4UserSubscriptionsNodesNodeIdHandler = defineHandler({
  param: {
    '~standard': type({
      node_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const getV4UserSubscriptionsUploadSharesHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': SubscribedUploadShareListSchema['~standard'] },
})

export const putV4UserSubscriptionsUploadSharesHandler = defineHandler({
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  json: { '~standard': UpdateSubscriptionsBulkRequestSchema['~standard'] },
})

export const postV4UserSubscriptionsUploadSharesShareIdHandler = defineHandler({
  param: {
    '~standard': type({
      share_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': SubscribedUploadShareSchema['~standard'] },
})

export const deleteV4UserSubscriptionsUploadSharesShareIdHandler = defineHandler({
  param: {
    '~standard': type({
      share_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const getV4UsersHandler = defineHandler({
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
      'sort?': 'string',
      'include_attributes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_roles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_manageable_rooms?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': UserListSchema['~standard'] },
})

export const postV4UsersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateUserRequestSchema['~standard'] },
  response: { '~standard': UserDataSchema['~standard'] },
})

export const getV4UsersUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string')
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
      'effective_roles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': UserDataSchema['~standard'] },
})

export const putV4UsersUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateUserRequestSchema['~standard'] },
  response: { '~standard': UserDataSchema['~standard'] },
})

export const deleteV4UsersUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})

export const getV4UsersUserIdGroupsHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string')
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
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': UserGroupListSchema['~standard'] },
})

export const getV4UsersUserIdLastAdminRoomsHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': LastAdminUserRoomListSchema['~standard'] },
})

export const postV4UsersUserIdMfaEmergencyCodeHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': EmergencyMfaCodeResponseSchema['~standard'] },
})

export const getV4UsersUserIdRolesHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': RoleListSchema['~standard'] },
})

export const getV4UsersUserIdRoomsHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string')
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
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': RoomTreeDataListSchema['~standard'] },
})

export const getV4UsersUserIdUserAttributesHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string')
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
      'sort?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
  response: { '~standard': AttributesResponseSchema['~standard'] },
})

export const putV4UsersUserIdUserAttributesHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': UserAttributesSchema['~standard'] },
  response: { '~standard': UserDataSchema['~standard'] },
})

export const postV4UsersUserIdUserAttributesHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      'x-sds-auth-token?': 'string',
    })['~standard'],
  },
  json: { '~standard': UserAttributesSchema['~standard'] },
  response: { '~standard': UserDataSchema['~standard'] },
})

export const deleteV4UsersUserIdUserAttributesKeyHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      key: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-sds-auth-token?': 'string' })['~standard'] },
})
