import { Type, type Static } from 'typebox'

export const ActiveDirectorySchema = Type.Object(
  {
    alias: Type.String({ description: 'Unique name for an Active Directory configuration' }),
    id: Type.Integer({ description: 'ID' }),
    isGlobalAvailable: Type.Boolean({ description: 'Is available for all customers' }),
  },
  { ref: 'ActiveDirectory', description: 'Active Directory information' },
)

export type ActiveDirectory = Static<typeof ActiveDirectorySchema>

export const ActiveDirectoryAuthInfoSchema = Type.Object(
  {
    items: Type.Array(ActiveDirectorySchema, {
      description: 'List of available Active Directories',
    }),
  },
  { ref: 'ActiveDirectoryAuthInfo', description: 'List of Active Directories' },
)

export type ActiveDirectoryAuthInfo = Static<typeof ActiveDirectoryAuthInfoSchema>

export const ActiveDirectoryConfigSchema = Type.Object(
  {
    adExportGroup: Type.String({
      description:
        'If `userImport` is set to `true`,\n\nthe user must be member of this Active Directory group to receive a newly created DRACOON account.',
    }),
    alias: Type.String({ description: 'Unique name for an Active Directory configuration' }),
    createHomeFolder: Type.Optional(
      Type.Boolean({
        description:
          "&#128679; Deprecated since v4.10.0\n\nDEPRECATED, will be ignored\n\nDetermines whether a room is created for each user that is created by automatic import (like a home folder).\n\nRoom's name will equal the user's login name.",
        deprecated: true,
        default: false,
      }),
    ),
    homeFolderParent: Type.Optional(
      Type.Integer({
        description:
          '&#128679; Deprecated since v4.10.0\n\nDEPRECATED, will be ignored\n\nID of the room in which the individual rooms for users will be created.',
        deprecated: true,
      }),
    ),
    id: Type.Integer({ description: 'ID' }),
    ldapUsersDomain: Type.String({
      description: 'Search scope of Active Directory; only users below this node can log on.',
    }),
    sdsImportGroup: Type.Optional(
      Type.Integer({
        description:
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
      }),
    ),
    serverAdminName: Type.String({
      description: 'Distinguished Name (DN) of Active Directory administrative account',
    }),
    serverIp: Type.String({ description: 'IPv4 or IPv6 address or host name' }),
    serverPort: Type.Integer({ minimum: 0, maximum: 65535, description: 'Port' }),
    sslFingerPrint: Type.Optional(
      Type.String({
        description:
          'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
      }),
    ),
    useLdaps: Type.Boolean({
      description: 'Determines whether LDAPS should be used instead of plain LDAP.',
    }),
    userFilter: Type.String({
      description: 'Name of Active Directory attribute that is used as login name.',
    }),
    userImport: Type.Boolean({
      description:
        'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
    }),
  },
  { ref: 'ActiveDirectoryConfig', description: 'Active Directory configuration' },
)

export type ActiveDirectoryConfig = Static<typeof ActiveDirectoryConfigSchema>

export const ActiveDirectoryConfigListSchema = Type.Object(
  {
    items: Type.Array(ActiveDirectoryConfigSchema, {
      description: 'List of Active Directory configurations',
    }),
  },
  { ref: 'ActiveDirectoryConfigList', description: 'List of Active Directory configurations' },
)

export type ActiveDirectoryConfigList = Static<typeof ActiveDirectoryConfigListSchema>

export const AlgorithmVersionInfoSchema = Type.Object(
  {
    description: Type.String({ description: 'Algorithm description' }),
    status: Type.Union([Type.Literal('REQUIRED'), Type.Literal('DISCOURAGED')], {
      description: 'Algorithm status\n\nDerived from preference value and threshold',
    }),
    version: Type.String({ description: 'Algorithm version' }),
  },
  { ref: 'AlgorithmVersionInfo', description: 'Algorithm information' },
)

export type AlgorithmVersionInfo = Static<typeof AlgorithmVersionInfoSchema>

export const AlgorithmVersionInfoListSchema = Type.Object(
  {
    fileKeyAlgorithms: Type.Array(AlgorithmVersionInfoSchema, {
      description: 'List of file key algorithms',
    }),
    keyPairAlgorithms: Type.Array(AlgorithmVersionInfoSchema, {
      description: 'List of key pair algorithms',
    }),
  },
  { ref: 'AlgorithmVersionInfoList', description: 'Information of all available algorithms' },
)

export type AlgorithmVersionInfoList = Static<typeof AlgorithmVersionInfoListSchema>

export const KeyValueEntrySchema = Type.Object(
  {
    key: Type.String({ description: 'Entry key' }),
    value: Type.String({ description: 'Entry value' }),
  },
  { ref: 'KeyValueEntry', description: 'Key-value pair' },
)

export type KeyValueEntry = Static<typeof KeyValueEntrySchema>

export const RangeSchema = Type.Object(
  {
    limit: Type.Integer({ description: 'Range limit. Maximum 500.' }),
    offset: Type.Integer({ description: 'Range offset' }),
    total: Type.Integer({ description: 'Total items available' }),
  },
  { ref: 'Range', description: 'Range information' },
)

export type Range = Static<typeof RangeSchema>

export const AttributesResponseSchema = Type.Object(
  {
    items: Type.Array(KeyValueEntrySchema, { description: 'List of key-value pairs' }),
    range: RangeSchema,
  },
  { ref: 'AttributesResponse', description: 'Ranged list of attributes' },
)

export type AttributesResponse = Static<typeof AttributesResponseSchema>

export const AuditNodeInfoSchema = Type.Object(
  {
    countChildren: Type.Optional(
      Type.Integer({ description: 'Number of direct children\n\n(no recursion; for rooms only)' }),
    ),
    nodeId: Type.Integer({ description: 'Node ID' }),
    nodeIsEncrypted: Type.Optional(Type.Boolean({ description: 'Encryption state' })),
    nodeName: Type.String({ description: 'Node name' }),
    nodeParentId: Type.Optional(Type.Integer({ description: 'Parent room ID' })),
    nodeParentPath: Type.String({
      description: 'Parent node path\n\n`/` if node is a root node (room)',
    }),
  },
  { ref: 'AuditNodeInfo', description: 'Audit node info' },
)

export type AuditNodeInfo = Static<typeof AuditNodeInfoSchema>

export const AuditNodeInfoResponseSchema = Type.Object(
  {
    items: Type.Array(AuditNodeInfoSchema, { description: 'List of audit node info items' }),
    range: RangeSchema,
  },
  { ref: 'AuditNodeInfoResponse' },
)

export type AuditNodeInfoResponse = Static<typeof AuditNodeInfoResponseSchema>

export const NodePermissionsSchema = Type.Object(
  {
    change: Type.Boolean({
      description:
        'User / Group may update metadata of nodes: rename files and folders, change classification, etc.',
    }),
    create: Type.Boolean({
      description:
        'User / Group may upload files, create folders and copy / move files to this room, overwriting is not possible.',
    }),
    delete: Type.Boolean({
      description:
        'User / Group may overwrite and remove files / folders, move files from this room.',
    }),
    deleteRecycleBin: Type.Boolean({
      description: 'User / Group may permanently remove files / folders from the recycle bin.',
    }),
    manage: Type.Boolean({
      description:
        'User / Group may grant all of the above permissions to other users and groups independently,\n\nmay update room metadata and create / update / delete subordinary rooms, has all permissions.',
    }),
    manageDownloadShare: Type.Boolean({
      description:
        'User / Group may create Download Shares for files and containers view all previously created Download Shares in this room.',
    }),
    manageUploadShare: Type.Boolean({
      description:
        'User / Group may create Upload Shares for containers, view all previously created Upload Shares in this room.',
    }),
    read: Type.Boolean({
      description:
        'User / Group may see all rooms, files and folders in the room and download everything, copy files from this room.',
    }),
    readRecycleBin: Type.Boolean({
      description: 'User / Group may look up files / folders in the recycle bin.',
    }),
    restoreRecycleBin: Type.Boolean({
      description:
        'User / Group may restore files / folders from recycle bin - room permissions required.',
    }),
  },
  { ref: 'NodePermissions', description: 'Node permissions' },
)

export type NodePermissions = Static<typeof NodePermissionsSchema>

export const AuditUserPermissionSchema = Type.Object(
  {
    permissions: NodePermissionsSchema,
    userFirstName: Type.String({ description: 'User first name' }),
    userId: Type.Integer({ description: 'Unique identifier for the user' }),
    userLastName: Type.String({ description: 'User last name' }),
    userLogin: Type.String({ description: 'User login name' }),
  },
  { ref: 'AuditUserPermission', description: 'Audit user permissions report' },
)

export type AuditUserPermission = Static<typeof AuditUserPermissionSchema>

export const UserInfoSchema = Type.Object(
  {
    avatarUuid: Type.String({ description: '&#128640; Since v4.11.0\n\nAvatar UUID' }),
    displayName: Type.Optional(
      Type.String({
        description:
          '&#128679; Deprecated since v4.11.0\n\nDisplay name\n\nuse other fields from `UserInfo` instead to combine a display name',
        deprecated: true,
      }),
    ),
    email: Type.Optional(Type.String({ description: '&#128640; Since v4.11.0\n\nEmail ' })),
    firstName: Type.String({
      description:
        '&#128640; Since v4.11.0\n\nUser first name (mandatory if `userType` is `internal`)',
    }),
    id: Type.Integer({ description: 'Unique identifier for the user' }),
    lastName: Type.String({
      description:
        '&#128640; Since v4.11.0\n\nUser last name (mandatory if `userType` is `internal`)',
    }),
    title: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.18.0\n\nJob title',
        deprecated: true,
      }),
    ),
    userName: Type.String({
      description: '&#128640; Since v4.13.0\n\nUsername (only returned for `internal` users)',
    }),
    userType: Type.Union(
      [
        Type.Literal('system'),
        Type.Literal('internal'),
        Type.Literal('external'),
        Type.Literal('deleted'),
      ],
      {
        description:
          '&#128640; Since v4.11.0\n\nUser type:\n\n* `internal` - ordinary DRACOON user\n\n* `external` - external user without DRACOON account\n\n* `system` - system user (non human &#128125;)\n\n* `deleted` - deleted DRACOON user',
      },
    ),
  },
  { ref: 'UserInfo', description: 'User information' },
)

export type UserInfo = Static<typeof UserInfoSchema>

export const AuditNodeResponseSchema = Type.Object(
  {
    auditUserPermissionList: Type.Array(AuditUserPermissionSchema, {
      description: 'List of assigned users with permissions',
    }),
    nodeCntChildren: Type.Integer({
      description: 'Number of direct children\n\n(no recursion; for rooms only)',
    }),
    nodeCreatedAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Creation date' }),
    ),
    nodeCreatedBy: Type.Optional(UserInfoSchema),
    nodeHasActivitiesLog: Type.Optional(
      Type.Boolean({ description: 'Is activities log active (for rooms only)', default: true }),
    ),
    nodeHasRecycleBin: Type.Optional(
      Type.Boolean({
        description:
          '&#128679; Deprecated since v4.10.0\n\nIs recycle bin active (for rooms only)\n\nRecycle bin is always on (disabling is not possible).',
        deprecated: true,
      }),
    ),
    nodeId: Type.Integer({ description: 'Node ID' }),
    nodeIsEncrypted: Type.Optional(Type.Boolean({ description: 'Encryption state' })),
    nodeName: Type.String({ description: 'Node name' }),
    nodeParentId: Type.Optional(Type.Integer({ description: 'Parent node ID (room or folder)' })),
    nodeParentPath: Type.String({
      description: 'Parent node path\n\n`/` if node is a root node (room)',
    }),
    nodeQuota: Type.Optional(Type.Integer({ description: 'Quota in byte' })),
    nodeRecycleBinRetentionPeriod: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 9999,
        description: 'Retention period for deleted nodes in days',
      }),
    ),
    nodeSize: Type.Optional(Type.Integer({ description: 'Node size in byte' })),
    nodeUpdatedAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Modification date' }),
    ),
    nodeUpdatedBy: Type.Optional(UserInfoSchema),
  },
  { ref: 'AuditNodeResponse', description: 'Audit node report' },
)

export type AuditNodeResponse = Static<typeof AuditNodeResponseSchema>

export const AuthMethodSchema = Type.Object(
  {
    isEnabled: Type.Boolean({ description: 'Is enabled' }),
    name: Type.String({
      description:
        'Authentication methods:\n\n* `basic`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`',
    }),
    priority: Type.Integer({ description: 'Priority (smaller values have higher priority)' }),
  },
  { ref: 'AuthMethod', description: 'Authentication method' },
)

export type AuthMethod = Static<typeof AuthMethodSchema>

export const AuthConfigSchema = Type.Object(
  { authMethods: Type.Array(AuthMethodSchema, { description: 'List of authentication methods' }) },
  { ref: 'AuthConfig', description: 'Authentication settings' },
)

export type AuthConfig = Static<typeof AuthConfigSchema>

export const AuthTokenRestrictionsSchema = Type.Object(
  {
    accessTokenValidity: Type.Optional(
      Type.Integer({
        description:
          '&#128640; Since v4.13.0\n\nRestricted OAuth access token validity (in seconds)',
      }),
    ),
    refreshTokenValidity: Type.Optional(
      Type.Integer({
        description:
          '&#128640; Since v4.13.0\n\nRestricted OAuth refresh token validity (in seconds)',
      }),
    ),
    restrictionEnabled: Type.Optional(
      Type.Boolean({
        description: '&#128640; Since v4.13.0\n\nDefines if OAuth token restrictions are enabled',
      }),
    ),
  },
  { ref: 'AuthTokenRestrictions', description: 'Auth token restrictions' },
)

export type AuthTokenRestrictions = Static<typeof AuthTokenRestrictionsSchema>

export const AvatarSchema = Type.Object(
  {
    avatarUri: Type.String({ description: 'Avatar URI' }),
    avatarUuid: Type.String({ description: 'Avatar UUID' }),
    isCustomAvatar: Type.Boolean({
      description: 'Determines whether user updated his / her avatar with own image',
    }),
  },
  { ref: 'Avatar', description: 'User avatar information' },
)

export type Avatar = Static<typeof AvatarSchema>

export const ChangeGroupMembersRequestSchema = Type.Object(
  {
    ids: Type.Array(Type.Integer({ description: 'List of user IDs' }), {
      description: 'List of user IDs',
    }),
  },
  { ref: 'ChangeGroupMembersRequest', description: 'List of user IDs' },
)

export type ChangeGroupMembersRequest = Static<typeof ChangeGroupMembersRequestSchema>

export const ChangeNodeCommentRequestSchema = Type.Object(
  { text: Type.String({ description: 'Comment text' }) },
  { ref: 'ChangeNodeCommentRequest', description: 'Request model for updating a node comment' },
)

export type ChangeNodeCommentRequest = Static<typeof ChangeNodeCommentRequestSchema>

export const ChangeUserPasswordRequestSchema = Type.Object(
  {
    newPassword: Type.String({ description: 'New password' }),
    oldPassword: Type.String({ description: 'Old password' }),
  },
  { ref: 'ChangeUserPasswordRequest', description: "Request model for updating user's password" },
)

export type ChangeUserPasswordRequest = Static<typeof ChangeUserPasswordRequestSchema>

export const CharacterRulesSchema = Type.Object(
  {
    mustContainCharacters: Type.Union(
      [
        Type.Literal('alpha'),
        Type.Literal('uppercase'),
        Type.Literal('lowercase'),
        Type.Literal('numeric'),
        Type.Literal('special'),
        Type.Literal('all'),
        Type.Literal('none'),
      ],
      {
        description:
          'Characters which a password must contain:\n\n* `alpha` - at least one alphabetical character (`uppercase` OR `lowercase`)\n\n* `uppercase` - at least one uppercase character\n\n* `lowercase` - at least one lowercase character\n\n* `numeric` - at least one numeric character\n\n* `special` - at least one special character (letters and digits excluded)\n\n* `all` - combination of `uppercase`, `lowercase`, `numeric` and `special` (available only in request models)\n\n* `none` - none of the above',
      },
    ),
    numberOfCharacteristicsToEnforce: Type.Integer({
      minimum: 0,
      maximum: 4,
      description:
        'Number of characteristics to enforce\n\ne.g. from `["uppercase", "lowercase", "numeric", "special"]`\n\nall 4 character sets can be enforced; but also only 2 of them',
    }),
  },
  { ref: 'CharacterRules', description: 'Password character rules' },
)

export type CharacterRules = Static<typeof CharacterRulesSchema>

export const ChunkUploadResponseSchema = Type.Object(
  {
    hash: Type.Optional(Type.String({ description: 'Hash value of transferred chunk' })),
    size: Type.Integer({ description: 'Chunk size' }),
  },
  { ref: 'ChunkUploadResponse', description: 'Chunk upload response' },
)

export type ChunkUploadResponse = Static<typeof ChunkUploadResponseSchema>

export const ShareClassificationPoliciesSchema = Type.Object(
  {
    classificationRequiresSharePassword: Type.Optional(
      Type.Union(
        [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
        {
          description:
            '&#128640; Since v4.30.0\n\nMinimum classification that causes download shares to require a password. `0` means no password will be enforced.',
        },
      ),
    ),
  },
  { ref: 'ShareClassificationPolicies', description: 'Shares classification policies' },
)

export type ShareClassificationPolicies = Static<typeof ShareClassificationPoliciesSchema>

export const ClassificationPoliciesConfigSchema = Type.Object(
  { shareClassificationPolicies: Type.Optional(ShareClassificationPoliciesSchema) },
  { ref: 'ClassificationPoliciesConfig', description: 'Set of classification policies' },
)

export type ClassificationPoliciesConfig = Static<typeof ClassificationPoliciesConfigSchema>

export const CommentSchema = Type.Object(
  {
    createdAt: Type.String({ format: 'date-time', description: 'Creation date' }),
    createdBy: UserInfoSchema,
    id: Type.Integer({ description: 'Comment ID' }),
    isChanged: Type.Boolean({ description: 'Determines whether comment was edited or not' }),
    isDeleted: Type.Boolean({ description: 'Determines whether comment was deleted or not' }),
    text: Type.String({ description: 'Comment text' }),
    updatedAt: Type.String({ format: 'date-time', description: 'Modification date' }),
    updatedBy: UserInfoSchema,
  },
  { ref: 'Comment', description: 'Node comment information' },
)

export type Comment = Static<typeof CommentSchema>

export const CommentListSchema = Type.Object(
  {
    items: Type.Array(CommentSchema, { description: 'List of node comments' }),
    range: RangeSchema,
  },
  { ref: 'CommentList', description: 'List of node comments' },
)

export type CommentList = Static<typeof CommentListSchema>

export const FileKeySchema = Type.Object(
  {
    iv: Type.String({ description: 'Initial vector' }),
    key: Type.String({ description: 'Encryption key' }),
    tag: Type.String({
      description: 'Authentication tag\n\n(needed with authenticated encryption)',
    }),
    version: Type.String({ description: 'Version' }),
  },
  { ref: 'FileKey', description: 'File key information' },
)

export type FileKey = Static<typeof FileKeySchema>

export const S3FileUploadPartSchema = Type.Object(
  {
    partEtag: Type.String({ description: 'Corresponding part ETag' }),
    partNumber: Type.Integer({ description: 'Corresponding part number' }),
  },
  { ref: 'S3FileUploadPart', description: 'S3 file upload part information' },
)

export type S3FileUploadPart = Static<typeof S3FileUploadPartSchema>

export const CompleteS3FileUploadRequestSchema = Type.Object(
  {
    fileKey: Type.Optional(FileKeySchema),
    fileName: Type.Optional(Type.String({ description: 'New file name to store with' })),
    keepShareLinks: Type.Optional(
      Type.Boolean({
        description: 'Preserve Download Share Links and point them to the new node.',
        default: false,
      }),
    ),
    parts: Type.Array(S3FileUploadPartSchema, { description: 'List of S3 file upload parts' }),
    resolutionStrategy: Type.Optional(
      Type.Union([Type.Literal('autorename'), Type.Literal('overwrite'), Type.Literal('fail')], {
        description:
          'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
        default: 'autorename',
      }),
    ),
  },
  {
    ref: 'CompleteS3FileUploadRequest',
    description: 'Request model for completing a S3 file upload',
  },
)

export type CompleteS3FileUploadRequest = Static<typeof CompleteS3FileUploadRequestSchema>

export const UserFileKeySchema = Type.Object(
  {
    fileKey: FileKeySchema,
    userId: Type.Integer({ description: 'Unique identifier for the user' }),
  },
  { ref: 'UserFileKey', description: 'User file key' },
)

export type UserFileKey = Static<typeof UserFileKeySchema>

export const CompleteS3ShareUploadRequestSchema = Type.Object(
  {
    parts: Type.Array(S3FileUploadPartSchema, { description: 'List of S3 file upload parts' }),
    userFileKeyList: Type.Optional(
      Type.Array(UserFileKeySchema, { description: 'List of user file keys' }),
    ),
  },
  {
    ref: 'CompleteS3ShareUploadRequest',
    description: 'Request model for completing a S3 file upload',
  },
)

export type CompleteS3ShareUploadRequest = Static<typeof CompleteS3ShareUploadRequestSchema>

export const UserFileKeyListSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(UserFileKeySchema, { description: 'List of user file keys' })),
  },
  { ref: 'UserFileKeyList', description: 'Mandatory for encrypted shares', deprecated: true },
)

export type UserFileKeyList = Static<typeof UserFileKeyListSchema>

export const CompleteUploadRequestSchema = Type.Object(
  {
    fileKey: Type.Optional(FileKeySchema),
    fileName: Type.Optional(Type.String({ description: 'New file name to store with' })),
    keepShareLinks: Type.Optional(
      Type.Boolean({
        description: 'Preserve Download Share Links and point them to the new node.',
        default: false,
      }),
    ),
    resolutionStrategy: Type.Optional(
      Type.Union([Type.Literal('autorename'), Type.Literal('overwrite'), Type.Literal('fail')], {
        description:
          'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
        default: 'autorename',
      }),
    ),
    userFileKeyList: Type.Optional(UserFileKeyListSchema),
  },
  {
    ref: 'CompleteUploadRequest',
    description:
      'The body must be empty if public upload token is used.\n\nThe `resolutionStrategy` in that case will be always `autorename`',
  },
)

export type CompleteUploadRequest = Static<typeof CompleteUploadRequestSchema>

export const ConfigOptionListSchema = Type.Object(
  { items: Type.Array(KeyValueEntrySchema, { description: 'List of key-value pairs' }) },
  { ref: 'ConfigOptionList', description: 'List of key-value pairs' },
)

export type ConfigOptionList = Static<typeof ConfigOptionListSchema>

export const ConfigRoomRequestSchema = Type.Object(
  {
    adminGroupIds: Type.Optional(
      Type.Array(
        Type.Integer({
          description: 'List of group ids\n\nA room requires at least one admin (user or group)',
        }),
        { description: 'List of group ids\n\nA room requires at least one admin (user or group)' },
      ),
    ),
    adminIds: Type.Optional(
      Type.Array(
        Type.Integer({
          description: 'List of user ids\n\nA room requires at least one admin (user or group)',
        }),
        { description: 'List of user ids\n\nA room requires at least one admin (user or group)' },
      ),
    ),
    classification: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)], {
        description:
          'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
        default: 2,
      }),
    ),
    hasActivitiesLog: Type.Optional(
      Type.Boolean({ description: 'Is activities log active (for rooms only)', default: true }),
    ),
    inheritPermissions: Type.Optional(
      Type.Boolean({
        description:
          'Inherit permissions from parent room\n\n(default: `false` if `parentId` is `0`; otherwise: `true`)',
      }),
    ),
    newGroupMemberAcceptance: Type.Optional(
      Type.Union([Type.Literal('autoallow'), Type.Literal('pending')], {
        description:
          'Behaviour when new users are added to the group:\n\n* `autoallow`\n\n* `pending`\n\n\n\nOnly relevant if `adminGroupIds` has items.',
        default: 'autoallow',
      }),
    ),
    recycleBinRetentionPeriod: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 9999,
        description: 'Retention period for deleted nodes in days',
      }),
    ),
    takeOverPermissions: Type.Optional(
      Type.Boolean({ description: 'Take over existing permissions' }),
    ),
  },
  { ref: 'ConfigRoomRequest', description: 'Request model for configuring a room' },
)

export type ConfigRoomRequest = Static<typeof ConfigRoomRequestSchema>

export const CopyNodeSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Source node ID' }),
    name: Type.Optional(Type.String({ description: 'New node name' })),
    timestampCreation: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
    timestampModification: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
  },
  { ref: 'CopyNode', description: 'Copied node information' },
)

export type CopyNode = Static<typeof CopyNodeSchema>

export const CopyNodesRequestSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(CopyNodeSchema, { description: 'List of nodes to be copied' })),
    keepShareLinks: Type.Optional(
      Type.Boolean({
        description: 'Preserve Download Share Links and point them to the new node.',
        default: false,
      }),
    ),
    nodeIds: Type.Optional(
      Type.Array(
        Type.Integer({ description: 'Node IDs\n\nPlease use `items` instead.', deprecated: true }),
        {
          description:
            '&#128679; Deprecated since v4.5.0\n\nNode IDs\n\nPlease use `items` instead.',
          deprecated: true,
        },
      ),
    ),
    resolutionStrategy: Type.Optional(
      Type.Union([Type.Literal('autorename'), Type.Literal('overwrite'), Type.Literal('fail')], {
        description:
          'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
        default: 'autorename',
      }),
    ),
  },
  { ref: 'CopyNodesRequest', description: 'Request model for copying nodes' },
)

export type CopyNodesRequest = Static<typeof CopyNodesRequestSchema>

export const CreateActiveDirectoryConfigRequestSchema = Type.Object(
  {
    adExportGroup: Type.Optional(
      Type.String({
        description:
          'If `userImport` is set to `true`,\n\nthe user must be member of this Active Directory group to receive a newly created DRACOON account.',
      }),
    ),
    alias: Type.String({ description: 'Unique name for an Active Directory configuration' }),
    createHomeFolder: Type.Optional(
      Type.Boolean({
        description:
          "DEPRECATED, will be ignored\n\nDetermines whether a room is created for each user that is created by automatic import (like a home folder).\n\nRoom's name will equal the user's login name.",
        default: false,
      }),
    ),
    homeFolderParent: Type.Optional(
      Type.Integer({
        description:
          'DEPRECATED, will be ignored\n\nID of the room in which the individual rooms for users will be created.',
      }),
    ),
    ldapUsersDomain: Type.String({
      description: 'Search scope of Active Directory; only users below this node can log on.',
    }),
    sdsImportGroup: Type.Optional(
      Type.Integer({
        description:
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
      }),
    ),
    serverAdminName: Type.String({
      description: 'Distinguished Name (DN) of Active Directory administrative account',
    }),
    serverAdminPassword: Type.String({
      description: 'Password of Active Directory administrative account',
    }),
    serverIp: Type.String({ description: 'IPv4 or IPv6 address or host name' }),
    serverPort: Type.Integer({ description: 'Port' }),
    sslFingerPrint: Type.Optional(
      Type.String({
        description:
          'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
      }),
    ),
    useLdaps: Type.Optional(
      Type.Boolean({
        description: 'Determines whether LDAPS should be used instead of plain LDAP.',
        default: false,
      }),
    ),
    userFilter: Type.String({
      description: 'Name of Active Directory attribute that is used as login name.',
    }),
    userImport: Type.Optional(
      Type.Boolean({
        description:
          'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
        default: false,
      }),
    ),
  },
  {
    ref: 'CreateActiveDirectoryConfigRequest',
    description: 'Request model for creating an Active Directory configuration',
  },
)

export type CreateActiveDirectoryConfigRequest = Static<
  typeof CreateActiveDirectoryConfigRequestSchema
>

export const ObjectExpirationSchema = Type.Object(
  {
    enableExpiration: Type.Boolean({ description: 'enabled / disabled' }),
    expireAt: Type.Optional(Type.String({ format: 'date-time', description: 'Expiration date' })),
  },
  { ref: 'ObjectExpiration', description: 'Expiration information' },
)

export type ObjectExpiration = Static<typeof ObjectExpirationSchema>

export const PrivateKeyContainerSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({ format: 'date-time', description: '&#128640; Since v4.24.0\n\nCreation date' }),
    ),
    createdBy: Type.Optional(
      Type.Integer({ description: '&#128640; Since v4.24.0\n\nCreated by user' }),
    ),
    privateKey: Type.String({ description: 'Private key' }),
    version: Type.String({ description: 'Version' }),
  },
  { ref: 'PrivateKeyContainer', description: 'Private key container' },
)

export type PrivateKeyContainer = Static<typeof PrivateKeyContainerSchema>

export const PublicKeyContainerSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({ format: 'date-time', description: '&#128640; Since v4.24.0\n\nCreation date' }),
    ),
    createdBy: Type.Optional(
      Type.Integer({ description: '&#128640; Since v4.24.0\n\nCreated by user' }),
    ),
    publicKey: Type.String({ description: 'Public key' }),
    version: Type.String({ description: 'Version' }),
  },
  { ref: 'PublicKeyContainer', description: 'Public key container' },
)

export type PublicKeyContainer = Static<typeof PublicKeyContainerSchema>

export const UserKeyPairContainerSchema = Type.Object(
  { privateKeyContainer: PrivateKeyContainerSchema, publicKeyContainer: PublicKeyContainerSchema },
  { ref: 'UserKeyPairContainer', description: 'Key pair container' },
)

export type UserKeyPairContainer = Static<typeof UserKeyPairContainerSchema>

export const CreateDownloadShareRequestSchema = Type.Object(
  {
    creatorLanguage: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.20.0\n\nLanguage tag for messages to creator',
        deprecated: true,
      }),
    ),
    expiration: Type.Optional(ObjectExpirationSchema),
    fileKey: Type.Optional(FileKeySchema),
    internalNotes: Type.Optional(
      Type.String({ description: '&#128640; Since v4.11.0\n\nInternal notes' }),
    ),
    keyPair: Type.Optional(UserKeyPairContainerSchema),
    mailBody: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.11.0\n\nNotification email content',
        deprecated: true,
      }),
    ),
    mailRecipients: Type.Optional(
      Type.String({
        description:
          '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient email addresses',
        deprecated: true,
      }),
    ),
    mailSubject: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.11.0\n\nNotification email subject',
        deprecated: true,
      }),
    ),
    maxDownloads: Type.Optional(Type.Integer({ description: 'Max allowed downloads' })),
    name: Type.Optional(
      Type.String({ description: 'Alias name\n\n(default: name of the shared node)' }),
    ),
    nodeId: Type.Integer({ description: 'Source node ID' }),
    notes: Type.Optional(Type.String({ description: 'User notes' })),
    notifyCreator: Type.Optional(
      Type.Boolean({
        description: '&#128679; Deprecated since v4.20.0\n\nNotify creator on every download.',
        deprecated: true,
        default: false,
      }),
    ),
    password: Type.Optional(
      Type.String({ description: 'Access password, not allowed for encrypted shares' }),
    ),
    receiverLanguage: Type.Optional(
      Type.String({ description: 'Language tag for messages to receiver' }),
    ),
    sendMail: Type.Optional(
      Type.Boolean({
        description:
          '&#128679; Deprecated since v4.11.0\n\nNotify recipients via email\n\nPlease use `POST /shares/downloads/{share_id}/email` API instead.',
        deprecated: true,
        default: false,
      }),
    ),
    sendSms: Type.Optional(
      Type.Boolean({
        description:
          '&#128679; Deprecated since v4.11.0\n\nSend share password via SMS\n\nPlease use `textMessageRecipients` attribute instead.',
        deprecated: true,
        default: false,
      }),
    ),
    showCreatorName: Type.Optional(
      Type.Boolean({ description: 'Show creator first and last name.', default: false }),
    ),
    showCreatorUsername: Type.Optional(
      Type.Boolean({ description: 'Show creator email address.', default: false }),
    ),
    smsRecipients: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient MSISDNs',
        deprecated: true,
      }),
    ),
    textMessageRecipients: Type.Optional(
      Type.Array(Type.String({ description: 'List of recipient FQTNs\n\nE.123 / E.164 Format' }), {
        description: '&#128640; Since v4.11.0\n\nList of recipient FQTNs\n\nE.123 / E.164 Format',
      }),
    ),
  },
  { ref: 'CreateDownloadShareRequest', description: 'Request model for creating a Download Share' },
)

export type CreateDownloadShareRequest = Static<typeof CreateDownloadShareRequestSchema>

export const CreateFileUploadRequestSchema = Type.Object(
  {
    classification: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)], {
        description:
          'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\n(default: classification from parent room)',
      }),
    ),
    directS3Upload: Type.Optional(
      Type.Boolean({
        description: '&#128640; Since v4.15.0\n\nUpload direct to S3',
        default: false,
      }),
    ),
    expiration: Type.Optional(ObjectExpirationSchema),
    name: Type.String({ description: 'File name' }),
    notes: Type.Optional(Type.String({ description: 'User notes\n\nUse empty string to remove.' })),
    parentId: Type.Integer({ description: 'Parent node ID (room or folder)' }),
    size: Type.Optional(Type.Integer({ description: 'File size in byte' })),
    timestampCreation: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
    timestampModification: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
  },
  { ref: 'CreateFileUploadRequest', description: 'Request model for creating an upload channel' },
)

export type CreateFileUploadRequest = Static<typeof CreateFileUploadRequestSchema>

export const CreateFileUploadResponseSchema = Type.Object(
  {
    token: Type.String({ description: 'Upload token' }),
    uploadId: Type.String({ description: 'Upload (channel) ID' }),
    uploadUrl: Type.String({ description: '(public) Upload URL' }),
  },
  { ref: 'CreateFileUploadResponse', description: 'Upload channel information' },
)

export type CreateFileUploadResponse = Static<typeof CreateFileUploadResponseSchema>

export const CreateFolderRequestSchema = Type.Object(
  {
    classification: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)], {
        description:
          '&#128640; Since v4.30.0\n\nClassification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
      }),
    ),
    name: Type.String({ description: 'Name' }),
    notes: Type.Optional(Type.String({ description: 'User notes\n\nUse empty string to remove.' })),
    parentId: Type.Integer({ description: 'Parent node ID (room or folder)' }),
    timestampCreation: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
    timestampModification: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
  },
  { ref: 'CreateFolderRequest', description: 'Request model for creating a folder' },
)

export type CreateFolderRequest = Static<typeof CreateFolderRequestSchema>

export const CreateGroupRequestSchema = Type.Object(
  {
    expiration: Type.Optional(ObjectExpirationSchema),
    name: Type.String({ description: 'Group name' }),
  },
  { ref: 'CreateGroupRequest', description: 'Request model for creating a group' },
)

export type CreateGroupRequest = Static<typeof CreateGroupRequestSchema>

export const CreateKeyPairRequestSchema = Type.Object(
  {
    previousPrivateKey: PrivateKeyContainerSchema,
    privateKeyContainer: PrivateKeyContainerSchema,
    publicKeyContainer: PublicKeyContainerSchema,
  },
  { ref: 'CreateKeyPairRequest', description: 'Request model for creating a key pair' },
)

export type CreateKeyPairRequest = Static<typeof CreateKeyPairRequestSchema>

export const CreateNodeCommentRequestSchema = Type.Object(
  { text: Type.String({ description: 'Comment text' }) },
  { ref: 'CreateNodeCommentRequest', description: 'Request model for creating a node comment' },
)

export type CreateNodeCommentRequest = Static<typeof CreateNodeCommentRequestSchema>

export const CreateOAuthClientRequestSchema = Type.Object(
  {
    accessTokenValidity: Type.Optional(
      Type.Integer({ description: 'Validity of the access token in seconds.' }),
    ),
    approvalValidity: Type.Optional(
      Type.Integer({
        description: '&#128640; Since v4.22.0\n\nValidity of the approval interval in seconds.',
      }),
    ),
    clientId: Type.Optional(Type.String({ description: 'ID of the OAuth client' })),
    clientName: Type.String({
      description: 'Name, which is shown at the client configuration and authorization.',
    }),
    clientSecret: Type.Optional(
      Type.String({ description: 'Secret, which client uses at authentication.' }),
    ),
    clientType: Type.Optional(
      Type.Union([Type.Literal('confidential'), Type.Literal('public')], {
        description: 'Determines whether client is a confidential or public client.',
      }),
    ),
    grantTypes: Type.Union(
      [
        Type.Literal('authorization_code'),
        Type.Literal('client_credentials'),
        Type.Literal('implicit'),
        Type.Literal('password'),
        Type.Literal('refresh_token'),
      ],
      {
        description:
          'Authorized grant types\n\n* `authorization_code`\n\n* `implicit`\n\n* `password`\n\n* `client_credentials`\n\n* `refresh_token`\n\n\n\ncf. [RFC 6749](https://tools.ietf.org/html/rfc6749)',
      },
    ),
    redirectUris: Type.Array(
      Type.String({ description: 'URIs, to which a user is redirected after authorization.' }),
      { description: 'URIs, to which a user is redirected after authorization.' },
    ),
    refreshTokenValidity: Type.Optional(
      Type.Integer({ description: 'Validity of the refresh token in seconds.' }),
    ),
  },
  { ref: 'CreateOAuthClientRequest', description: 'Request model for creating an OAuth client' },
)

export type CreateOAuthClientRequest = Static<typeof CreateOAuthClientRequestSchema>

export const CreateOpenIdIdpConfigRequestSchema = Type.Object(
  {
    authorizationEndPointUrl: Type.String({ description: 'URL of the authorization endpoint' }),
    clientId: Type.String({ description: 'ID of the OpenID client' }),
    clientSecret: Type.String({ description: 'Secret, which client uses at authentication.' }),
    fallbackMappingClaim: Type.Optional(
      Type.String({
        description: 'Name of the claim which is used for the user mapping fallback.',
      }),
    ),
    flow: Type.Optional(
      Type.Union([Type.Literal('authorization_code'), Type.Literal('hybrid')], {
        description: '&#128640; Since v4.11.0\n\nFlow, which is used at authentication',
      }),
    ),
    issuer: Type.String({
      description: 'Issuer identifier of the IDP\n\nThe value is a case sensitive URL.',
    }),
    jwksEndPointUrl: Type.String({ description: 'URL of the JWKS endpoint' }),
    mappingClaim: Type.String({
      description: 'Name of the claim which is used for the user mapping.',
    }),
    name: Type.String({ description: 'Name of the IDP' }),
    pkceChallengeMethod: Type.Optional(
      Type.String({
        description:
          'PKCE code challenge method.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
        default: 'plain',
      }),
    ),
    pkceEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether PKCE is enabled.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
        default: false,
      }),
    ),
    redirectUris: Type.Array(
      Type.String({ description: 'URIs, to which a user is redirected after authorization.' }),
      { description: 'URIs, to which a user is redirected after authorization.' },
    ),
    scopes: Type.Array(Type.String({ description: 'List of requested scopes' }), {
      description: 'List of requested scopes',
    }),
    tokenEndPointUrl: Type.String({ description: 'URL of the token endpoint' }),
    userImportEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
        default: false,
      }),
    ),
    userImportGroup: Type.Optional(
      Type.Integer({
        description:
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
      }),
    ),
    userInfoEndPointUrl: Type.String({ description: 'URL of the user info endpoint' }),
    userInfoSource: Type.Optional(
      Type.Union([Type.Literal('user_info_endpoint'), Type.Literal('id_token')], {
        description:
          '&#128640; Since v4.23.0\n\nSource, which is used to get user information at the import or update of a user.',
      }),
    ),
    userManagementUrl: Type.Optional(
      Type.String({ description: 'URL of the user management UI.\n\nUse empty string to remove.' }),
    ),
    userUpdateEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Determines if the DRACOON account is updated with data from AD / IDP.\n\nFor OpenID Connect, the scopes `email` and `profile` are needed.',
        default: false,
      }),
    ),
  },
  {
    ref: 'CreateOpenIdIdpConfigRequest',
    description: 'Request model for creating an OpenID Connect IDP configuration',
  },
)

export type CreateOpenIdIdpConfigRequest = Static<typeof CreateOpenIdIdpConfigRequestSchema>

export const CreateRoomRequestSchema = Type.Object(
  {
    adminGroupIds: Type.Optional(
      Type.Array(
        Type.Integer({
          description: 'List of group ids\n\nA room requires at least one admin (user or group)',
        }),
        { description: 'List of group ids\n\nA room requires at least one admin (user or group)' },
      ),
    ),
    adminIds: Type.Optional(
      Type.Array(
        Type.Integer({
          description: 'List of user ids\n\nA room requires at least one admin (user or group)',
        }),
        { description: 'List of user ids\n\nA room requires at least one admin (user or group)' },
      ),
    ),
    classification: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)], {
        description:
          'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
        default: 2,
      }),
    ),
    hasActivitiesLog: Type.Optional(
      Type.Boolean({ description: 'Is activities log active (for rooms only)', default: true }),
    ),
    hasRecycleBin: Type.Optional(
      Type.Boolean({
        description:
          '&#128679; Deprecated since v4.10.0\n\nIs recycle bin active (for rooms only)\n\nRecycle bin is always on (disabling is not possible).',
        deprecated: true,
      }),
    ),
    inheritPermissions: Type.Optional(
      Type.Boolean({
        description:
          'Inherit permissions from parent room\n\n(default: `false` if `parentId` is `0`; otherwise: `true`)',
      }),
    ),
    name: Type.String({ description: 'Name' }),
    newGroupMemberAcceptance: Type.Optional(
      Type.Union([Type.Literal('autoallow'), Type.Literal('pending')], {
        description:
          'Behaviour when new users are added to the group:\n\n* `autoallow`\n\n* `pending`\n\n\n\nOnly relevant if `adminGroupIds` has items.',
        default: 'autoallow',
      }),
    ),
    notes: Type.Optional(Type.String({ description: 'User notes\n\nUse empty string to remove.' })),
    parentId: Type.Optional(
      Type.Integer({ description: 'Parent room ID or `null` (not 0) to create a top level room' }),
    ),
    quota: Type.Optional(Type.Integer({ description: 'Quota in byte' })),
    recycleBinRetentionPeriod: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 9999,
        description: 'Retention period for deleted nodes in days',
      }),
    ),
    timestampCreation: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
    timestampModification: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
  },
  { ref: 'CreateRoomRequest', description: 'Request model for creating a room' },
)

export type CreateRoomRequest = Static<typeof CreateRoomRequestSchema>

export const CreateShareUploadChannelRequestSchema = Type.Object(
  {
    directS3Upload: Type.Optional(
      Type.Boolean({
        description: '&#128640; Since v4.15.0\n\nUpload direct to S3',
        default: false,
      }),
    ),
    name: Type.String({ description: 'File name' }),
    password: Type.Optional(Type.String({ description: 'Password' })),
    size: Type.Optional(Type.Integer({ description: 'File size in byte' })),
    timestampCreation: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
    timestampModification: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
  },
  {
    ref: 'CreateShareUploadChannelRequest',
    description: 'Request model for creating an upload channel',
  },
)

export type CreateShareUploadChannelRequest = Static<typeof CreateShareUploadChannelRequestSchema>

export const CreateShareUploadChannelResponseSchema = Type.Object(
  {
    uploadId: Type.String({ description: 'Upload (channel) ID' }),
    uploadUrl: Type.String({ description: '(public) Upload URL' }),
  },
  { ref: 'CreateShareUploadChannelResponse', description: 'Upload channel information' },
)

export type CreateShareUploadChannelResponse = Static<typeof CreateShareUploadChannelResponseSchema>

export const CreateUploadShareRequestSchema = Type.Object(
  {
    creatorLanguage: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.20.0\n\nLanguage tag for messages to creator',
        deprecated: true,
      }),
    ),
    expiration: Type.Optional(ObjectExpirationSchema),
    filesExpiryPeriod: Type.Optional(
      Type.Integer({ description: 'Number of days after which uploaded files expire' }),
    ),
    internalNotes: Type.Optional(
      Type.String({ description: '&#128640; Since v4.11.0\n\nInternal notes' }),
    ),
    mailBody: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.11.0\n\nNotification email content',
        deprecated: true,
      }),
    ),
    mailRecipients: Type.Optional(
      Type.String({
        description:
          '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient email addresses',
        deprecated: true,
      }),
    ),
    mailSubject: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.11.0\n\nNotification email subject',
        deprecated: true,
      }),
    ),
    maxSize: Type.Optional(
      Type.Integer({ description: 'Maximal total size of uploaded files (in bytes)' }),
    ),
    maxSlots: Type.Optional(Type.Integer({ description: 'Maximal amount of files to upload' })),
    name: Type.Optional(
      Type.String({ description: 'Alias name\n\n(default: name of the shared node)' }),
    ),
    notes: Type.Optional(Type.String({ description: 'User notes' })),
    notifyCreator: Type.Optional(
      Type.Boolean({
        description: '&#128679; Deprecated since v4.20.0\n\nNotify creator on every upload.',
        deprecated: true,
        default: false,
      }),
    ),
    password: Type.Optional(Type.String({ description: 'Password' })),
    receiverLanguage: Type.Optional(
      Type.String({ description: 'Language tag for messages to receiver' }),
    ),
    sendMail: Type.Optional(
      Type.Boolean({
        description:
          '&#128679; Deprecated since v4.11.0\n\nNotify recipients via email\n\nPlease use `POST /shares/uploads/{share_id}/email` API instead.',
        deprecated: true,
        default: false,
      }),
    ),
    sendSms: Type.Optional(
      Type.Boolean({
        description:
          '&#128679; Deprecated since v4.11.0\n\nSend share password via SMS\n\nPlease use `textMessageRecipients` attribute instead.',
        deprecated: true,
        default: false,
      }),
    ),
    showCreatorName: Type.Optional(
      Type.Boolean({
        description: '&#128640; Since v4.11.0\n\nShow creator first and last name.',
        default: false,
      }),
    ),
    showCreatorUsername: Type.Optional(
      Type.Boolean({
        description: '&#128640; Since v4.11.0\n\nShow creator email address.',
        default: false,
      }),
    ),
    showUploadedFiles: Type.Optional(
      Type.Boolean({ description: 'Allow display of already uploaded files', default: false }),
    ),
    smsRecipients: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient MSISDNs',
        deprecated: true,
      }),
    ),
    targetId: Type.Integer({ description: 'Target room or folder ID' }),
    textMessageRecipients: Type.Optional(
      Type.Array(Type.String({ description: 'List of recipient FQTNs\n\nE.123 / E.164 Format' }), {
        description: '&#128640; Since v4.11.0\n\nList of recipient FQTNs\n\nE.123 / E.164 Format',
      }),
    ),
  },
  { ref: 'CreateUploadShareRequest', description: 'Request model for creating an Upload Share' },
)

export type CreateUploadShareRequest = Static<typeof CreateUploadShareRequestSchema>

export const UserAuthDataSchema = Type.Object(
  {
    adConfigId: Type.Optional(Type.Integer({ description: "ID of the user's Active Directory." })),
    login: Type.Optional(Type.String({ description: 'User login name' })),
    method: Type.String({
      description:
        'Authentication method\n\n\n\nAuthentication methods:\n\n* `basic`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`',
    }),
    mustChangePassword: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether user has to change his / her password\n\n* default: `true` for `basic` auth type\n\n* default: `false` for `active_directory`, `openid` and `radius` auth types',
      }),
    ),
    oidConfigId: Type.Optional(Type.Integer({ description: "ID of the user's OIDC provider." })),
    password: Type.Optional(
      Type.String({
        description:
          'Password (only relevant for `basic` authentication type)\n\n*NOT* your Active Directory, OpenID or RADIUS password!',
      }),
    ),
  },
  { ref: 'UserAuthData', description: 'User Authentication Data' },
)

export type UserAuthData = Static<typeof UserAuthDataSchema>

export const UserAuthMethodSchema = Type.Object(
  {
    authId: Type.String({
      description:
        'Authentication method\n\n\n\nAuthentication methods:\n\n* `basic`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`',
    }),
    isEnabled: Type.Boolean({ description: 'Is enabled' }),
    options: Type.Optional(
      Type.Array(KeyValueEntrySchema, { description: 'Authentication method options' }),
    ),
  },
  { ref: 'UserAuthMethod', description: 'Authentication method', deprecated: true },
)

export type UserAuthMethod = Static<typeof UserAuthMethodSchema>

export const MfaConfigSchema = Type.Object(
  { mfaEnforced: Type.Optional(Type.Boolean()) },
  { ref: 'MfaConfig', description: 'Multi-factor authentication configuration' },
)

export type MfaConfig = Static<typeof MfaConfigSchema>

export const CreateUserRequestSchema = Type.Object(
  {
    authData: Type.Optional(UserAuthDataSchema),
    authMethods: Type.Optional(
      Type.Array(UserAuthMethodSchema, {
        description:
          '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
        deprecated: true,
      }),
    ),
    email: Type.Optional(Type.String({ description: 'Email ' })),
    expiration: Type.Optional(ObjectExpirationSchema),
    firstName: Type.String({ description: 'User first name' }),
    gender: Type.Optional(
      Type.String({
        description:
          '&#128679; Deprecated since v4.12.0\n\nGender\n\nDo NOT use `gender`! It will be ignored.',
        deprecated: true,
        default: 'n',
      }),
    ),
    isNonmemberViewer: Type.Optional(
      Type.Boolean({
        description:
          '&#128640; Since v4.12.0\n\nDetermines whether user has the role NONMEMBER_VIEWER',
      }),
    ),
    lastName: Type.String({ description: 'User last name' }),
    login: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.13.0\n\nUser login name',
        deprecated: true,
      }),
    ),
    mfaConfig: Type.Optional(MfaConfigSchema),
    needsToChangePassword: Type.Optional(
      Type.Boolean({
        description:
          '&#128679; Deprecated since v4.13.0\n\nDetermines whether user has to change his / her initial password.\n\nuse `authDate.mustChangePassword` instead',
        deprecated: true,
      }),
    ),
    notifyUser: Type.Optional(
      Type.Boolean({
        description:
          '&#128640; Since v4.9.0\n\nNotify user about his new account\n\n* default: `true` for `basic` auth type\n\n* default: `false` for `active_directory`, `openid` and `radius` auth types',
      }),
    ),
    password: Type.Optional(
      Type.String({
        description:
          '&#128679; Deprecated since v4.13.0\n\nAn initial password may be preset\n\nuse `authData` instead',
        deprecated: true,
      }),
    ),
    phone: Type.Optional(Type.String({ description: 'Phone number' })),
    receiverLanguage: Type.Optional(Type.String({ description: 'IETF language tag' })),
    title: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.18.0\n\nJob title',
        deprecated: true,
      }),
    ),
    userName: Type.Optional(Type.String({ description: '&#128640; Since v4.13.0\n\nUsername' })),
  },
  { ref: 'CreateUserRequest', description: 'Request model for creating an user' },
)

export type CreateUserRequest = Static<typeof CreateUserRequestSchema>

export const CreateWebhookRequestSchema = Type.Object(
  {
    eventTypeNames: Type.Array(Type.String({ description: 'List of names of event types' }), {
      description: 'List of names of event types',
    }),
    isEnabled: Type.Optional(Type.Boolean({ description: 'Is enabled' })),
    name: Type.String({ description: 'Name' }),
    secret: Type.Optional(
      Type.String({ description: 'Secret; used for event message signatures' }),
    ),
    triggerExampleEvent: Type.Optional(
      Type.Boolean({ description: 'If set to true, an example event is being created' }),
    ),
    url: Type.String({ description: 'URL (must begin with the `HTTPS` scheme)' }),
  },
  { ref: 'CreateWebhookRequest', description: 'Request model for creating a webhook' },
)

export type CreateWebhookRequest = Static<typeof CreateWebhookRequestSchema>

export const CustomerAttributesSchema = Type.Object(
  { items: Type.Array(KeyValueEntrySchema, { description: 'List of customer attributes' }) },
  { ref: 'CustomerAttributes', description: 'List of customer attributes' },
)

export type CustomerAttributes = Static<typeof CustomerAttributesSchema>

export const CustomerSchema = Type.Object(
  {
    activationCode: Type.Optional(
      Type.String({
        description:
          '&#128679; Deprecated since v4.8.0\n\nCustomer activation code string:\n\n* valid only for types `free` and `demo`\n\n* for `pay` customers it is empty',
        deprecated: true,
      }),
    ),
    cntGuestUser: Type.Integer({ description: 'Number of guest user accounts' }),
    cntInternalUser: Type.Integer({ description: 'Number of internal user accounts' }),
    companyName: Type.String({ description: 'Company name' }),
    createdAt: Type.String({ format: 'date-time', description: 'Creation date' }),
    customerAttributes: Type.Optional(CustomerAttributesSchema),
    customerContractType: Type.Union(
      [Type.Literal('demo'), Type.Literal('free'), Type.Literal('pay')],
      { description: 'Customer type' },
    ),
    customerUuid: Type.String({ description: '&#128640; Since v4.21.0\n\nCustomer UUID' }),
    id: Type.Integer({ description: 'Unique identifier for the customer' }),
    isLocked: Type.Optional(
      Type.Boolean({
        description:
          'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
        default: false,
      }),
    ),
    lastLoginAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date of last seen login for the customer' }),
    ),
    lockStatus: Type.Optional(
      Type.Boolean({
        description:
          '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
        deprecated: true,
        default: false,
      }),
    ),
    providerCustomerId: Type.Optional(Type.String({ description: 'Provider customer ID' })),
    quotaMax: Type.Integer({
      description:
        'Maximal disc space which can be allocated by customer in bytes. -1 for unlimited',
    }),
    quotaUsed: Type.Integer({ description: 'Used amount of disc space in bytes' }),
    trialDaysLeft: Type.Optional(
      Type.Integer({
        description:
          'Number of days left for trial period (relevant only for type `demo`)\n\n(not used)',
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Modification date' }),
    ),
    userMax: Type.Integer({ description: 'Maximal number of users' }),
    userUsed: Type.Integer({ description: 'Number of users which are already allocated.' }),
    webhooksMax: Type.Optional(
      Type.Integer({ description: '&#128640; Since v4.19.0\n\nMaximal number of webhooks' }),
    ),
  },
  { ref: 'Customer', description: 'Customer information' },
)

export type Customer = Static<typeof CustomerSchema>

export const CustomerDataSchema = Type.Object(
  {
    accountsLimit: Type.Integer({ description: 'User accounts limit' }),
    accountsUsed: Type.Integer({ description: 'User accounts used' }),
    cntGuestUser: Type.Integer({ description: 'Number of guest user accounts' }),
    cntInternalUser: Type.Integer({ description: 'Number of internal user accounts' }),
    customerEncryptionEnabled: Type.Boolean({
      description: 'Clientside encryption for customer enabled',
    }),
    id: Type.Integer({ description: 'Unique identifier for the customer' }),
    isProviderCustomer: Type.Boolean({ description: 'Customer is Provider Customer' }),
    name: Type.String({ description: 'Customer name' }),
    spaceLimit: Type.Integer({ description: 'Space limit (in bytes). -1 for unlimited' }),
    spaceUsed: Type.Integer({ description: 'Space used (in bytes)' }),
  },
  { ref: 'CustomerData', description: 'Customer information' },
)

export type CustomerData = Static<typeof CustomerDataSchema>

export const CustomerListSchema = Type.Object(
  { items: Type.Array(CustomerSchema, { description: 'List of customers' }), range: RangeSchema },
  { ref: 'CustomerList', description: 'List of customers' },
)

export type CustomerList = Static<typeof CustomerListSchema>

export const CustomerSettingsRequestSchema = Type.Object(
  {
    homeRoomParentName: Type.Optional(Type.String({ description: 'Homeroom Parent Name' })),
    homeRoomQuota: Type.Optional(Type.Integer({ description: 'Homeroom Quota in bytes' })),
    homeRoomsActive: Type.Optional(Type.Boolean({ description: 'Homerooms active' })),
  },
  {
    ref: 'CustomerSettingsRequest',
    description: 'Request model for setting the customer settings',
  },
)

export type CustomerSettingsRequest = Static<typeof CustomerSettingsRequestSchema>

export const CustomerSettingsResponseSchema = Type.Object(
  {
    homeRoomParentId: Type.Optional(Type.Integer({ description: 'Homeroom Parent ID' })),
    homeRoomParentName: Type.Optional(Type.String({ description: 'Homeroom Parent Name' })),
    homeRoomQuota: Type.Optional(Type.Integer({ description: 'Homeroom Quota in bytes' })),
    homeRoomsActive: Type.Boolean({ description: 'Homerooms active' }),
  },
  { ref: 'CustomerSettingsResponse', description: 'Customer settings' },
)

export type CustomerSettingsResponse = Static<typeof CustomerSettingsResponseSchema>

export const DeleteDeletedNodesRequestSchema = Type.Object(
  {
    deletedNodeIds: Type.Array(Type.Integer({ description: 'List of deleted node IDs' }), {
      description: 'List of deleted node IDs',
    }),
  },
  {
    ref: 'DeleteDeletedNodesRequest',
    description: 'Request model for deleting nodes from recycle bin',
  },
)

export type DeleteDeletedNodesRequest = Static<typeof DeleteDeletedNodesRequestSchema>

export const DeleteDownloadSharesRequestSchema = Type.Object(
  {
    shareIds: Type.Array(Type.Integer({ description: 'List of share IDs' }), {
      description: 'List of share IDs',
    }),
  },
  { ref: 'DeleteDownloadSharesRequest', description: 'Request model for deleting Download Shares' },
)

export type DeleteDownloadSharesRequest = Static<typeof DeleteDownloadSharesRequestSchema>

export const DeleteNodesRequestSchema = Type.Object(
  {
    nodeIds: Type.Array(Type.Integer({ description: 'List of node IDs' }), {
      description: 'List of node IDs',
    }),
  },
  { ref: 'DeleteNodesRequest', description: 'Request model for deleting nodes' },
)

export type DeleteNodesRequest = Static<typeof DeleteNodesRequestSchema>

export const DeleteUploadSharesRequestSchema = Type.Object(
  {
    shareIds: Type.Array(Type.Integer({ description: 'List of share IDs' }), {
      description: 'List of share IDs',
    }),
  },
  { ref: 'DeleteUploadSharesRequest', description: 'Request model for deleting Upload Shares' },
)

export type DeleteUploadSharesRequest = Static<typeof DeleteUploadSharesRequestSchema>

export const DeletedNodeSchema = Type.Object(
  {
    accessedAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Last access date' }),
    ),
    classification: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)], {
        description:
          'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\n(default: classification from parent room)',
      }),
    ),
    createdAt: Type.Optional(Type.String({ format: 'date-time', description: 'Creation date' })),
    createdBy: Type.Optional(UserInfoSchema),
    deletedAt: Type.Optional(Type.String({ format: 'date-time', description: 'Deletion date' })),
    deletedBy: Type.Optional(UserInfoSchema),
    expireAt: Type.Optional(Type.String({ format: 'date-time', description: 'Expiration date' })),
    id: Type.Optional(Type.Integer({ description: 'Node ID' })),
    isEncrypted: Type.Optional(Type.Boolean({ description: 'Encryption state' })),
    name: Type.String({ description: 'Node name' }),
    notes: Type.Optional(Type.String({ description: 'User notes' })),
    parentId: Type.Integer({ description: 'Parent node ID (room or folder)' }),
    parentPath: Type.String({
      description: 'Parent node path\n\n`/` if node is a root node (room)',
    }),
    referenceId: Type.Optional(
      Type.Integer({
        description:
          '&#128640; Since v4.37.0\n\nReference ID. Identical across all versions of a file',
      }),
    ),
    size: Type.Optional(Type.Integer({ description: 'Node size in byte' })),
    type: Type.Union([Type.Literal('folder'), Type.Literal('file')], { description: 'Node type' }),
    updatedAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Modification date' }),
    ),
    updatedBy: Type.Optional(UserInfoSchema),
  },
  {
    ref: 'DeletedNode',
    description: 'Deleted node information (Deleted node can be a folder or file)',
  },
)

export type DeletedNode = Static<typeof DeletedNodeSchema>

export const DeletedNodeSummarySchema = Type.Object(
  {
    cntVersions: Type.Integer({ description: 'Number of deleted versions of this file' }),
    firstDeletedAt: Type.String({ format: 'date-time', description: 'First deleted version' }),
    lastDeletedAt: Type.String({ format: 'date-time', description: 'Last deleted version' }),
    lastDeletedNodeId: Type.Integer({ description: 'Node ID of last deleted version' }),
    name: Type.String({ description: 'Node name' }),
    parentId: Type.Integer({ description: 'Parent node ID (room or folder)' }),
    parentPath: Type.String({
      description: 'Parent node path\n\n`/` if node is a root node (room)',
    }),
    referenceId: Type.Optional(
      Type.Integer({
        description:
          '&#128640; Since v4.37.0\n\nReference ID. Identical across all versions of a file',
      }),
    ),
    timestampCreation: Type.Optional(
      Type.String({
        format: 'date-time',
        description: '&#128640; Since v4.22.0\n\nTime the node was created on external file system',
      }),
    ),
    timestampModification: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system',
      }),
    ),
    type: Type.Union([Type.Literal('folder'), Type.Literal('file')], { description: 'Node type' }),
  },
  {
    ref: 'DeletedNodeSummary',
    description: 'Deleted node information (Deleted node can be a folder or file)',
  },
)

export type DeletedNodeSummary = Static<typeof DeletedNodeSummarySchema>

export const DeletedNodeSummaryListSchema = Type.Object(
  {
    items: Type.Array(DeletedNodeSummarySchema, { description: 'List of deleted nodes (summary)' }),
    range: RangeSchema,
  },
  { ref: 'DeletedNodeSummaryList', description: 'List of deleted nodes' },
)

export type DeletedNodeSummaryList = Static<typeof DeletedNodeSummaryListSchema>

export const DeletedNodeVersionsListSchema = Type.Object(
  {
    items: Type.Array(DeletedNodeSchema, { description: 'List of deleted nodes' }),
    range: RangeSchema,
  },
  { ref: 'DeletedNodeVersionsList', description: 'List of deleted versions of nodes' },
)

export type DeletedNodeVersionsList = Static<typeof DeletedNodeVersionsListSchema>

export const DownloadShareSchema = Type.Object(
  {
    accessKey: Type.String({ description: 'Share access key to generate secure link' }),
    classification: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)], {
        description:
          '&#128679; Deprecated since v4.11.0\n\nClassification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\n(default: classification from parent room)',
      }),
    ),
    cntDownloads: Type.Integer({ description: 'Downloads counter (incremented on each download)' }),
    createdAt: Type.String({ format: 'date-time', description: 'Creation date' }),
    createdBy: UserInfoSchema,
    dataUrl: Type.Optional(Type.String({ description: 'Path to shared download node' })),
    expireAt: Type.Optional(Type.String({ format: 'date-time', description: 'Expiration date' })),
    id: Type.Integer({ description: 'Share ID' }),
    internalNotes: Type.Optional(
      Type.String({ description: '&#128640; Since v4.11.0\n\nInternal notes' }),
    ),
    isEncrypted: Type.Optional(
      Type.Boolean({
        description: 'Encrypted share\n\n(this only applies to shared files, not folders)',
      }),
    ),
    isProtected: Type.Optional(Type.Boolean({ description: 'Is share protected by password' })),
    maxDownloads: Type.Optional(Type.Integer({ description: 'Max allowed downloads' })),
    name: Type.String({ description: 'Alias name' }),
    nodeId: Type.Integer({ description: 'Source node ID' }),
    nodePath: Type.Optional(Type.String({ description: 'Path to shared download node' })),
    nodeType: Type.Optional(Type.String({ description: 'Node type' })),
    notes: Type.Optional(Type.String({ description: 'User notes' })),
    notifyCreator: Type.Boolean({
      description: '&#128679; Deprecated since v4.20.0\n\nNotify creator on every download.',
      deprecated: true,
    }),
    recipients: Type.Optional(
      Type.String({
        description:
          '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient email addresses',
        deprecated: true,
      }),
    ),
    showCreatorName: Type.Optional(
      Type.Boolean({ description: 'Show creator first and last name.' }),
    ),
    showCreatorUsername: Type.Optional(
      Type.Boolean({ description: 'Show creator email address.' }),
    ),
    smsRecipients: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient MSISDNs',
        deprecated: true,
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Modification date' }),
    ),
    updatedBy: Type.Optional(UserInfoSchema),
  },
  { ref: 'DownloadShare', description: 'Download Share information' },
)

export type DownloadShare = Static<typeof DownloadShareSchema>

export const DownloadShareLinkEmailSchema = Type.Object(
  {
    body: Type.String({ description: 'Notification email content' }),
    receiverLanguage: Type.Optional(
      Type.String({ description: 'Language tag for messages to receiver' }),
    ),
    recipients: Type.Array(Type.String({ description: 'List of recipient email addresses' }), {
      description: 'List of recipient email addresses',
    }),
  },
  {
    ref: 'DownloadShareLinkEmail',
    description: 'Request model for sending an email of a Download Share link',
  },
)

export type DownloadShareLinkEmail = Static<typeof DownloadShareLinkEmailSchema>

export const DownloadShareListSchema = Type.Object(
  {
    items: Type.Array(DownloadShareSchema, { description: 'List of Download Shares' }),
    range: RangeSchema,
  },
  { ref: 'DownloadShareList', description: 'List of Download Shares' },
)

export type DownloadShareList = Static<typeof DownloadShareListSchema>

export const DownloadTokenGenerateResponseSchema = Type.Object(
  { downloadUrl: Type.String({ description: 'Download URL' }) },
  { ref: 'DownloadTokenGenerateResponse', description: 'Download URL' },
)

export type DownloadTokenGenerateResponse = Static<typeof DownloadTokenGenerateResponseSchema>

export const EmergencyMfaCodeResponseSchema = Type.Object(
  {
    code: Type.String({
      description: 'Emergency TOTP code which can be used instead of standard TOTP code',
    }),
  },
  { ref: 'EmergencyMfaCodeResponse', description: 'Emergency TOTP code' },
)

export type EmergencyMfaCodeResponse = Static<typeof EmergencyMfaCodeResponseSchema>

export const EnableCustomerEncryptionRequestSchema = Type.Object(
  {
    dataSpaceRescueKey: UserKeyPairContainerSchema,
    enableCustomerEncryption: Type.Boolean({
      description: 'Set `true` to enable encryption for this customer',
    }),
  },
  {
    ref: 'EnableCustomerEncryptionRequest',
    description: 'Request model for enabling customer encryption',
  },
)

export type EnableCustomerEncryptionRequest = Static<typeof EnableCustomerEncryptionRequestSchema>

export const EncryptRoomRequestSchema = Type.Object(
  {
    dataRoomRescueKey: Type.Optional(UserKeyPairContainerSchema),
    isEncrypted: Type.Boolean({ description: 'Encryption state' }),
    useDataSpaceRescueKey: Type.Optional(
      Type.Boolean({
        description: 'Use system emergency password (rescue key) for files in this room',
      }),
    ),
  },
  {
    ref: 'EncryptRoomRequest',
    description: 'Request model for handling encryption settings for a room',
  },
)

export type EncryptRoomRequest = Static<typeof EncryptRoomRequestSchema>

export const EncryptionInfoSchema = Type.Object(
  {
    dataSpaceKeyState: Type.Union(
      [Type.Literal('none'), Type.Literal('available'), Type.Literal('pending')],
      { description: 'DRACOON key state' },
    ),
    roomKeyState: Type.Union(
      [Type.Literal('none'), Type.Literal('available'), Type.Literal('pending')],
      { description: 'Room key state' },
    ),
    userKeyState: Type.Union(
      [Type.Literal('none'), Type.Literal('available'), Type.Literal('pending')],
      { description: 'User key state' },
    ),
  },
  { ref: 'EncryptionInfo', description: 'Encryption states' },
)

export type EncryptionInfo = Static<typeof EncryptionInfoSchema>

export const EncryptionPasswordPoliciesSchema = Type.Object(
  {
    characterRules: Type.Optional(CharacterRulesSchema),
    minLength: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 1024,
        description: 'Minimum number of characters a password must contain',
      }),
    ),
    rejectKeyboardPatterns: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
      }),
    ),
    rejectUserInfo: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Modification date' }),
    ),
    updatedBy: Type.Optional(UserInfoSchema),
  },
  { ref: 'EncryptionPasswordPolicies', description: 'Encryption password policies' },
)

export type EncryptionPasswordPolicies = Static<typeof EncryptionPasswordPoliciesSchema>

export const ErrorResponseSchema = Type.Object(
  {
    code: Type.Integer({ description: 'HTTP status code' }),
    debugInfo: Type.Optional(Type.String({ description: 'Debug information' })),
    errorCode: Type.Optional(Type.Integer({ description: 'Internal error code' })),
    message: Type.String({ description: 'HTTP status code description' }),
  },
  { ref: 'ErrorResponse', description: 'Error information' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const EventTypeSchema = Type.Object(
  {
    id: Type.Integer({ description: 'ID' }),
    name: Type.String({ description: 'Name' }),
    usableCustomerAdminWebhook: Type.Boolean({ description: 'Usable as customer admin webhook' }),
    usableNodeWebhook: Type.Boolean({ description: 'Usable as node webhook' }),
    usablePushNotification: Type.Boolean({ description: 'Usable as push notification' }),
    usableTenantWebhook: Type.Boolean({ description: 'Usable as tenant webhook' }),
  },
  { ref: 'EventType', description: 'Event type information' },
)

export type EventType = Static<typeof EventTypeSchema>

export const EventTypeListSchema = Type.Object(
  { items: Type.Array(EventTypeSchema, { description: 'List of event types' }) },
  { ref: 'EventTypeList', description: 'List of event types' },
)

export type EventTypeList = Static<typeof EventTypeListSchema>

export const EventlogConfigSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ description: 'Is eventlog enabled?' })),
    logIpEnabled: Type.Optional(
      Type.Boolean({ description: 'Determines whether user’s IP address is logged.' }),
    ),
    retentionPeriod: Type.Optional(
      Type.Integer({
        description:
          'Retention period (in days) of event log entries.\n\nAfter that period, all entries are deleted.\n\nRecommended value: 7',
      }),
    ),
  },
  { ref: 'EventlogConfig', description: 'Eventlog settings' },
)

export type EventlogConfig = Static<typeof EventlogConfigSchema>

export const FailoverServerSchema = Type.Object(
  {
    failoverEnabled: Type.Boolean({ description: 'RADIUS Failover Server is active' }),
    failoverIpAddress: Type.String({
      description: 'RADIUS Failover Server IP Address\n\nRequired if failover server is enabled.',
    }),
    failoverPort: Type.Integer({
      description: 'RADIUS Failover Server Port\n\nRequired if failover server is enabled.',
    }),
  },
  { ref: 'FailoverServer', description: 'Failover server information' },
)

export type FailoverServer = Static<typeof FailoverServerSchema>

export const FeatureSchema = Type.Object(
  {
    featureId: Type.Integer({ description: 'ID' }),
    featureName: Type.String({ description: 'Name' }),
    isAvailable: Type.Boolean({ description: 'Is Available' }),
  },
  { ref: 'Feature', description: 'Feature' },
)

export type Feature = Static<typeof FeatureSchema>

export const FeaturedOAuthClientSchema = Type.Object(
  {
    isAvailable: Type.Boolean({ description: 'Is Available' }),
    oauthClientName: Type.Optional(Type.String()),
  },
  { ref: 'FeaturedOAuthClient', description: 'OAuthClientInfo' },
)

export type FeaturedOAuthClient = Static<typeof FeaturedOAuthClientSchema>

export const FileKeyContainerSchema = Type.Object(
  {
    iv: Type.String({ description: 'Initial vector' }),
    key: Type.String({ description: 'Encryption key' }),
    tag: Type.Optional(
      Type.String({ description: 'Authentication tag\n\n(needed with authenticated encryption)' }),
    ),
    version: Type.String({ description: 'Version' }),
  },
  { ref: 'FileKeyContainer', description: 'File key container' },
)

export type FileKeyContainer = Static<typeof FileKeyContainerSchema>

export const FileFileKeysSchema = Type.Object(
  {
    fileKeyContainer: Type.Optional(FileKeyContainerSchema),
    id: Type.Optional(Type.Integer({ description: 'File ID' })),
  },
  { ref: 'FileFileKeys', description: 'File key information' },
)

export type FileFileKeys = Static<typeof FileFileKeysSchema>

export const FileVersionSchema = Type.Object(
  {
    deleted: Type.Optional(Type.Boolean()),
    id: Type.Integer({ description: 'Node ID' }),
    name: Type.String({ description: 'Name' }),
    parentId: Type.Optional(Type.Integer({ description: 'Parent node ID (room or folder)' })),
    referenceId: Type.Integer({
      description: 'Reference ID. Identical across all versions of a file',
    }),
  },
  { ref: 'FileVersion', description: 'List of File Versions' },
)

export type FileVersion = Static<typeof FileVersionSchema>

export const FileVersionListSchema = Type.Object(
  {
    items: Type.Array(FileVersionSchema, { description: 'List of file versions' }),
    range: RangeSchema,
  },
  { ref: 'FileVersionList', description: 'List of File Versions' },
)

export type FileVersionList = Static<typeof FileVersionListSchema>

export const FirstAdminUserSchema = Type.Object(
  {
    authData: Type.Optional(UserAuthDataSchema),
    authMethods: Type.Optional(
      Type.Array(UserAuthMethodSchema, {
        description:
          '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
        deprecated: true,
      }),
    ),
    email: Type.Optional(Type.String({ description: 'Email ' })),
    firstName: Type.String({ description: 'User first name' }),
    gender: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.12.0\n\nGender',
        deprecated: true,
        default: 'n',
      }),
    ),
    language: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.7.0\n\nLanguage ID or ISO 639-1 code',
        deprecated: true,
      }),
    ),
    lastName: Type.String({ description: 'User last name' }),
    login: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.13.0\n\nUser login name',
        deprecated: true,
      }),
    ),
    needsToChangePassword: Type.Optional(
      Type.Boolean({
        description:
          '&#128679; Deprecated since v4.13.0\n\nDetermines whether user has to change his / her initial password.\n\nuse `authDate.mustChangePassword` instead',
        deprecated: true,
      }),
    ),
    needsToChangeUserName: Type.Optional(
      Type.Boolean({
        description:
          '&#128679; Deprecated since v4.13.0\n\nIf `true`, the user must change the `userName` at the first login.',
        deprecated: true,
        default: false,
      }),
    ),
    notifyUser: Type.Optional(
      Type.Boolean({
        description:
          'Notify user about his new account\n\n* default: `true` for `basic` auth type\n\n* default: `false` for `active_directory`, `openid` and `radius` auth types',
      }),
    ),
    password: Type.Optional(
      Type.String({
        description:
          '&#128679; Deprecated since v4.13.0\n\nAn initial password may be preset\n\nuse `authData` instead',
        deprecated: true,
      }),
    ),
    phone: Type.Optional(Type.String({ description: 'Phone number' })),
    receiverLanguage: Type.Optional(Type.String({ description: 'IETF language tag' })),
    title: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.18.0\n\nJob title',
        deprecated: true,
      }),
    ),
    userName: Type.Optional(Type.String({ description: '&#128640; Since v4.13.0\n\nUsername' })),
  },
  { ref: 'FirstAdminUser', description: 'First administrator user' },
)

export type FirstAdminUser = Static<typeof FirstAdminUserSchema>

export const GeneralSettingsSchema = Type.Object(
  {
    authTokenRestrictions: Type.Optional(AuthTokenRestrictionsSchema),
    cryptoEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Activation status of client-side encryption.\n\nCan only be enabled once; disabling is not possible.',
      }),
    ),
    emailNotificationButtonEnabled: Type.Optional(
      Type.Boolean({ description: 'Enable email notification button' }),
    ),
    eulaEnabled: Type.Optional(
      Type.Boolean({ description: 'Each user has to confirm the EULA at first login.' }),
    ),
    hideLoginInputFields: Type.Optional(
      Type.Boolean({
        description:
          '&#128679; Deprecated since v4.42.0\n\nDefines if login fields should be hidden',
        deprecated: true,
      }),
    ),
    mediaServerEnabled: Type.Optional(
      Type.Boolean({
        description:
          '&#128679; Deprecated since v4.12.0\n\nDetermines if the media server is enabled',
        deprecated: true,
      }),
    ),
    s3TagsEnabled: Type.Optional(
      Type.Boolean({ description: '&#128640; Since v4.9.0\n\nDefines if S3 tags are enabled' }),
    ),
    sharePasswordSmsEnabled: Type.Optional(
      Type.Boolean({ description: 'Allow sending of share passwords via SMS' }),
    ),
    useS3Storage: Type.Optional(
      Type.Boolean({ description: 'Defines if S3 is used as storage backend' }),
    ),
    weakPasswordEnabled: Type.Optional(
      Type.Boolean({
        description:
          '&#128679; Deprecated since v4.14.0\n\nAllow weak password\n\n* A weak password has to fulfill the following criteria:\n\n   * is at least 8 characters long\n\n   * contains letters and numbers\n\n* A strong password has to fulfill the following criteria in addition:\n\n   * contains at least one special character\n\n   * contains upper and lower case characters\n\nPlease use `GET /system/config/policies/passwords` API to get configured password policies.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'GeneralSettings', description: 'General settings' },
)

export type GeneralSettings = Static<typeof GeneralSettingsSchema>

export const GeneralSettingsInfoSchema = Type.Object(
  {
    authTokenRestrictions: Type.Optional(AuthTokenRestrictionsSchema),
    cryptoEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Activation status of client-side encryption.\n\nCan only be enabled once; disabling is not possible.',
      }),
    ),
    emailNotificationButtonEnabled: Type.Optional(
      Type.Boolean({ description: 'Enable email notification button' }),
    ),
    eulaEnabled: Type.Optional(
      Type.Boolean({ description: 'Each user has to confirm the EULA at first login.' }),
    ),
    hideLoginInputFields: Type.Optional(
      Type.Boolean({
        description:
          '&#128679; Deprecated since v4.42.0\n\nDefines if login fields should be hidden',
        deprecated: true,
      }),
    ),
    homeRoomParentId: Type.Optional(
      Type.Integer({
        description: '&#128640; Since v4.10.0\n\nHomeroom Parent ID',
        readOnly: true,
      }),
    ),
    homeRoomsActive: Type.Boolean({
      description: '&#128640; Since v4.10.0\n\nHomerooms active',
      readOnly: true,
    }),
    mediaServerEnabled: Type.Optional(
      Type.Boolean({
        description:
          '&#128679; Deprecated since v4.12.0\n\nDetermines if the media server is enabled',
        deprecated: true,
      }),
    ),
    s3TagsEnabled: Type.Optional(
      Type.Boolean({ description: '&#128640; Since v4.9.0\n\nDefines if S3 tags are enabled' }),
    ),
    sharePasswordSmsEnabled: Type.Optional(
      Type.Boolean({ description: 'Allow sending of share passwords via SMS' }),
    ),
    subscriptionPlan: Type.Integer({
      description: '&#128640; Since v4.30.0\n\nSubscription Plan',
      readOnly: true,
    }),
    useS3Storage: Type.Optional(
      Type.Boolean({ description: 'Defines if S3 is used as storage backend' }),
    ),
    weakPasswordEnabled: Type.Optional(
      Type.Boolean({
        description:
          '&#128679; Deprecated since v4.14.0\n\nAllow weak password\n\n* A weak password has to fulfill the following criteria:\n\n   * is at least 8 characters long\n\n   * contains letters and numbers\n\n* A strong password has to fulfill the following criteria in addition:\n\n   * contains at least one special character\n\n   * contains upper and lower case characters\n\nPlease use `GET /system/config/policies/passwords` API to get configured password policies.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'GeneralSettingsInfo', description: 'General settings' },
)

export type GeneralSettingsInfo = Static<typeof GeneralSettingsInfoSchema>

export const GeneratePresignedUrlsRequestSchema = Type.Object(
  {
    firstPartNumber: Type.Integer({
      description: 'First part number of a range of requested presigned URLs (for S3 it is: `1`)',
    }),
    lastPartNumber: Type.Integer({
      description: 'Last part number of a range of requested presigned URLs',
    }),
    size: Type.Integer({
      description:
        '`Content-Length` header size for each presigned URL (in bytes)\n\n*MUST* be >= 5 MB except the last part.',
    }),
  },
  {
    ref: 'GeneratePresignedUrlsRequest',
    description: 'Request model for generating presigned URLs',
  },
)

export type GeneratePresignedUrlsRequest = Static<typeof GeneratePresignedUrlsRequestSchema>

export const RightSchema = Type.Object(
  {
    description: Type.String({ description: 'Right description' }),
    id: Type.Integer({ description: 'Unique identifier for the right' }),
    name: Type.String({ description: 'Right (unique) name' }),
  },
  { ref: 'Right', description: 'Right information' },
)

export type Right = Static<typeof RightSchema>

export const RoleSchema = Type.Object(
  {
    description: Type.String({ description: 'Role description' }),
    id: Type.Integer({ description: 'Unique identifier for the role' }),
    items: Type.Optional(
      Type.Array(RightSchema, { description: 'List of reachable right over role' }),
    ),
    name: Type.String({ description: 'Role (unique) name' }),
  },
  { ref: 'Role', description: 'Role information' },
)

export type Role = Static<typeof RoleSchema>

export const RoleListSchema = Type.Object(
  { items: Type.Array(RoleSchema, { description: 'List of roles' }) },
  { ref: 'RoleList', description: 'List of roles' },
)

export type RoleList = Static<typeof RoleListSchema>

export const GroupSchema = Type.Object(
  {
    cntUsers: Type.Integer({ description: 'Amount of users' }),
    createdAt: Type.String({ format: 'date-time', description: 'Creation date' }),
    createdBy: UserInfoSchema,
    expireAt: Type.Optional(Type.String({ format: 'date-time', description: 'Expiration date' })),
    groupRoles: Type.Optional(RoleListSchema),
    id: Type.Integer({ description: 'Unique identifier for the group' }),
    name: Type.String({ description: 'Group name' }),
    updatedAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Modification date' }),
    ),
    updatedBy: Type.Optional(UserInfoSchema),
  },
  { ref: 'Group', description: 'Group information' },
)

export type Group = Static<typeof GroupSchema>

export const GroupIdsSchema = Type.Object(
  {
    ids: Type.Array(Type.Integer({ description: 'List of group IDs' }), {
      description: 'List of group IDs',
    }),
  },
  { ref: 'GroupIds', description: 'Group IDs' },
)

export type GroupIds = Static<typeof GroupIdsSchema>

export const GroupInfoSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Unique identifier for the group' }),
    name: Type.String({ description: 'Group name' }),
  },
  { ref: 'GroupInfo', description: 'Group information' },
)

export type GroupInfo = Static<typeof GroupInfoSchema>

export const GroupListSchema = Type.Object(
  { items: Type.Array(GroupSchema, { description: 'List of groups' }), range: RangeSchema },
  { ref: 'GroupList', description: 'List of groups' },
)

export type GroupList = Static<typeof GroupListSchema>

export const GroupUserSchema = Type.Object(
  {
    displayName: Type.String({
      description:
        '&#128679; Deprecated since v4.11.0\n\nDisplay name\n\nuse information from `UserInfo` instead to combine a display name',
      deprecated: true,
    }),
    email: Type.String({
      description:
        '&#128679; Deprecated since v4.11.0\n\nEmail \n\nuse `email` from `UserInfo` instead',
      deprecated: true,
    }),
    id: Type.Integer({
      description:
        '&#128679; Deprecated since v4.11.0\n\nUnique identifier for the user\n\nuse `id` from `UserInfo` instead',
      deprecated: true,
    }),
    isMember: Type.Boolean({
      description: 'Determines whether user is a member of the group or not',
    }),
    login: Type.String({
      description: '&#128679; Deprecated since v4.11.0\n\nUser login name',
      deprecated: true,
    }),
    userInfo: UserInfoSchema,
  },
  { ref: 'GroupUser', description: 'User information' },
)

export type GroupUser = Static<typeof GroupUserSchema>

export const GroupUserListSchema = Type.Object(
  {
    items: Type.Array(GroupUserSchema, { description: 'List of group-user mappings' }),
    range: RangeSchema,
  },
  { ref: 'GroupUserList', description: 'List of users' },
)

export type GroupUserList = Static<typeof GroupUserListSchema>

export const GuestUsersPoliciesConfigSchema = Type.Object(
  {
    isInviteUsersEnabled: Type.Boolean({
      description: 'Determines whether the invite of users to rooms is enabled.',
    }),
  },
  { ref: 'GuestUsersPoliciesConfig', description: 'Set of guest user policies' },
)

export type GuestUsersPoliciesConfig = Static<typeof GuestUsersPoliciesConfigSchema>

export const InfrastructurePropertiesSchema = Type.Object(
  {
    isDracoonCloud: Type.Optional(
      Type.Boolean({
        description:
          '&#128640; Since v4.21.0\n\nDetermines if the DRACOON Core is deployed in the cloud environment',
      }),
    ),
    mediaServerConfigEnabled: Type.Optional(
      Type.Boolean({ description: 'Determines if the media server is enabled' }),
    ),
    s3DefaultRegion: Type.Optional(Type.String({ description: 'Suggested S3 Region' })),
    s3EnforceDirectUpload: Type.Optional(
      Type.Boolean({ description: '&#128640; Since v4.15.0\n\nEnforce direct upload to S3' }),
    ),
    smsConfigEnabled: Type.Optional(
      Type.Boolean({ description: 'Allow sending of share passwords via SMS' }),
    ),
    tenantUuid: Type.Optional(
      Type.String({ description: '&#128640; Since v4.21.0\n\nCurrent tenant UUID' }),
    ),
  },
  { ref: 'InfrastructureProperties', description: 'Infrastructure properties' },
)

export type InfrastructureProperties = Static<typeof InfrastructurePropertiesSchema>

export const LastAdminGroupRoomSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Room ID' }),
    name: Type.String({ description: 'Room name' }),
    parentId: Type.Optional(Type.Integer({ description: 'Parent room ID' })),
    parentPath: Type.String({
      description: 'Parent node path\n\n`/` if node is a root node (room)',
    }),
  },
  { ref: 'LastAdminGroupRoom', description: 'Room information' },
)

export type LastAdminGroupRoom = Static<typeof LastAdminGroupRoomSchema>

export const LastAdminGroupRoomListSchema = Type.Object(
  { items: Type.Array(LastAdminGroupRoomSchema, { description: 'List of last admin rooms' }) },
  { ref: 'LastAdminGroupRoomList', description: 'List of (last admin group) rooms' },
)

export type LastAdminGroupRoomList = Static<typeof LastAdminGroupRoomListSchema>

export const LastAdminUserRoomSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Room ID' }),
    lastAdminInGroup: Type.Boolean({
      description:
        'Determines whether user is last admin of a room due to being the last member of last admin group',
    }),
    lastAdminInGroupId: Type.Optional(
      Type.Integer({
        description:
          'ID of the last admin group where the user is the only remaining member\n\n(returned only if `lastAdminInGroup` is `true`)',
      }),
    ),
    name: Type.String({ description: 'Room name' }),
    parentId: Type.Optional(Type.Integer({ description: 'Parent room ID' })),
    parentPath: Type.String({
      description: 'Parent node path\n\n`/` if node is a root node (room)',
    }),
  },
  { ref: 'LastAdminUserRoom', description: 'Room information' },
)

export type LastAdminUserRoom = Static<typeof LastAdminUserRoomSchema>

export const LastAdminUserRoomListSchema = Type.Object(
  { items: Type.Array(LastAdminUserRoomSchema, { description: 'List of last admin rooms' }) },
  { ref: 'LastAdminUserRoomList', description: 'List of (last admin user) rooms' },
)

export type LastAdminUserRoomList = Static<typeof LastAdminUserRoomListSchema>

export const LogEventSchema = Type.Object(
  {
    attribute1: Type.Optional(Type.String({ description: 'Attribute 1' })),
    attribute2: Type.Optional(Type.String({ description: 'Attribute 2' })),
    attribute3: Type.Optional(Type.String({ description: 'Attribute 3' })),
    authParentSource: Type.Optional(Type.String({ description: 'Auth parent source ID' })),
    authParentTarget: Type.Optional(Type.String({ description: 'Auth parent target ID' })),
    customerId: Type.Optional(Type.Integer({ description: 'Unique identifier for the customer' })),
    id: Type.Integer({ description: 'Event ID' }),
    message: Type.String({ description: 'Event description' }),
    objectId1: Type.Optional(Type.Integer({ description: 'Object ID 1' })),
    objectId2: Type.Optional(Type.Integer({ description: 'Object ID 2' })),
    objectName1: Type.Optional(Type.String({ description: 'Object name 1' })),
    objectName2: Type.Optional(Type.String({ description: 'Object name 2' })),
    objectType1: Type.Optional(Type.Integer({ description: 'Object type 1' })),
    objectType2: Type.Optional(Type.Integer({ description: 'Object type 2' })),
    operationId: Type.Optional(Type.Integer({ description: 'Operation type ID' })),
    operationName: Type.Optional(Type.String({ description: 'Operation name' })),
    status: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(2)], {
        description: 'Operation status:\n\n* `0` - Success\n\n* `2` - Error',
      }),
    ),
    time: Type.String({ format: 'date-time', description: 'Event timestamp' }),
    userClient: Type.Optional(Type.String({ description: 'Client' })),
    userId: Type.Integer({ description: 'Unique identifier for the user' }),
    userIp: Type.Optional(Type.String({ description: 'User IP' })),
    userName: Type.Optional(Type.String({ description: 'Username' })),
  },
  { ref: 'LogEvent', description: 'Log event information' },
)

export type LogEvent = Static<typeof LogEventSchema>

export const LogEventListSchema = Type.Object(
  { items: Type.Array(LogEventSchema, { description: 'List of log events' }), range: RangeSchema },
  { ref: 'LogEventList', description: 'List of log events' },
)

export type LogEventList = Static<typeof LogEventListSchema>

export const LogOperationSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Operation type ID' }),
    isDeprecated: Type.Boolean({
      description: 'Determines whether log operation is deprecated or not',
    }),
    name: Type.String({ description: 'Operation name' }),
  },
  { ref: 'LogOperation', description: 'Log operation' },
)

export type LogOperation = Static<typeof LogOperationSchema>

export const LogOperationListSchema = Type.Object(
  { operationList: Type.Array(LogOperationSchema, { description: 'List of all log operations' }) },
  { ref: 'LogOperationList', description: 'List of log operations' },
)

export type LogOperationList = Static<typeof LogOperationListSchema>

export const PasswordExpirationSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Determines whether password expiration is enabled' }),
    maxPasswordAge: Type.Optional(
      Type.Integer({ description: 'Maximum allowed password age (in days)' }),
    ),
  },
  { ref: 'PasswordExpiration', description: 'Password expiration information' },
)

export type PasswordExpiration = Static<typeof PasswordExpirationSchema>

export const UserLockoutSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Determines whether user lockout is enabled' }),
    lockoutPeriod: Type.Optional(
      Type.Integer({
        description:
          'Amount of minutes a user has to wait to make another login attempt after `maxNumberOfLoginFailures` has been exceeded',
      }),
    ),
    maxNumberOfLoginFailures: Type.Optional(
      Type.Integer({ description: 'Maximum allowed number of failed login attempts' }),
    ),
  },
  { ref: 'UserLockout', description: 'User lockout information' },
)

export type UserLockout = Static<typeof UserLockoutSchema>

export const LoginPasswordPoliciesSchema = Type.Object(
  {
    characterRules: CharacterRulesSchema,
    minLength: Type.Integer({
      minimum: 1,
      maximum: 1024,
      description: 'Minimum number of characters a password must contain',
    }),
    numberOfArchivedPasswords: Type.Integer({
      minimum: 1,
      maximum: 10,
      description:
        'Number of passwords to archive\n\n(must be between `0` and `10`; `0` means that password history is disabled)',
    }),
    passwordExpiration: PasswordExpirationSchema,
    rejectDictionaryWords: Type.Boolean({
      description: 'Determines whether a password must NOT contain word(s) from a dictionary',
    }),
    rejectKeyboardPatterns: Type.Boolean({
      description:
        'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
    }),
    rejectUserInfo: Type.Boolean({
      description:
        'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
    }),
    updatedAt: Type.String({ format: 'date-time', description: 'Modification date' }),
    updatedBy: UserInfoSchema,
    userLockout: UserLockoutSchema,
  },
  { ref: 'LoginPasswordPolicies', description: 'Login password policies' },
)

export type LoginPasswordPolicies = Static<typeof LoginPasswordPoliciesSchema>

export const LoginRequestSchema = Type.Object(
  {
    authType: Type.Optional(
      Type.Union(
        [Type.Literal('basic'), Type.Literal('active_directory'), Type.Literal('radius')],
        { description: 'Authentication methods' },
      ),
    ),
    language: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.7.0\n\nLanguage ID or ISO 639-1 code',
        deprecated: true,
      }),
    ),
    login: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.7.0\n\nUser login name',
        deprecated: true,
      }),
    ),
    password: Type.String({ description: 'Password' }),
    state: Type.Optional(
      Type.String({
        description:
          'For RADIUS Access-Challenge\n\nIf a `replyState` is returned, it must be included as `state` in the following request.',
      }),
    ),
    token: Type.Optional(Type.String({ description: 'RADIUS Token' })),
    userName: Type.Optional(Type.String({ description: '&#128640; Since v4.13.0\n\nUsername' })),
  },
  { ref: 'LoginRequest', description: 'User credentials' },
)

export type LoginRequest = Static<typeof LoginRequestSchema>

export const LoginResponseSchema = Type.Object(
  { token: Type.String({ description: 'Authentication token' }) },
  { ref: 'LoginResponse', description: 'Authentication token' },
)

export type LoginResponse = Static<typeof LoginResponseSchema>

export const MfaPoliciesConfigSchema = Type.Object(
  {
    isMfaEnforced: Type.Boolean({
      description: 'Determines whether multi-factor authentication is enforced',
    }),
  },
  { ref: 'MfaPoliciesConfig', description: 'Set of multi-factor authentication policies' },
)

export type MfaPoliciesConfig = Static<typeof MfaPoliciesConfigSchema>

export const MfaSetupStatusSchema = Type.Object(
  {
    createdAt: Type.String({ format: 'date-time', description: 'Creation date' }),
    id: Type.Integer({ description: 'ID' }),
    mfaType: Type.Union([Type.Literal('TOTP'), Type.Literal('EMERGENCY'), Type.Literal('U2F')], {
      description: 'Type of second factor authentication',
    }),
    name: Type.String({
      description:
        'A name to identify the MFA setup by the user. Default is MFA-type followed by a number',
    }),
  },
  {
    ref: 'MfaSetupStatus',
    description: 'Contains the save-to-send-out information of a MFA-setup',
  },
)

export type MfaSetupStatus = Static<typeof MfaSetupStatusSchema>

export const MfaTotpConfirmationRequestSchema = Type.Object(
  {
    id: Type.Integer({ description: 'ID' }),
    otp: Type.String({ description: 'Generated valid OTP' }),
  },
  { ref: 'MfaTotpConfirmationRequest' },
)

export type MfaTotpConfirmationRequest = Static<typeof MfaTotpConfirmationRequestSchema>

export const UserIdFileIdItemSchema = Type.Object(
  {
    fileId: Type.Optional(Type.Integer({ description: 'File ID' })),
    userId: Type.Optional(Type.Integer({ description: 'Unique identifier for the user' })),
  },
  { ref: 'UserIdFileIdItem', description: 'User ID and file ID mapping' },
)

export type UserIdFileIdItem = Static<typeof UserIdFileIdItemSchema>

export const UserUserPublicKeySchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'Unique identifier for the user' })),
    publicKeyContainer: Type.Optional(PublicKeyContainerSchema),
  },
  { ref: 'UserUserPublicKey', description: 'Public key information' },
)

export type UserUserPublicKey = Static<typeof UserUserPublicKeySchema>

export const MissingKeysResponseSchema = Type.Object(
  {
    files: Type.Optional(Type.Array(FileFileKeysSchema, { description: 'List of file keys' })),
    items: Type.Optional(
      Type.Array(UserIdFileIdItemSchema, { description: 'List of user ID and file ID mappings' }),
    ),
    range: Type.Optional(RangeSchema),
    users: Type.Optional(
      Type.Array(UserUserPublicKeySchema, { description: 'List of user public keys' }),
    ),
  },
  { ref: 'MissingKeysResponse', description: 'Missing keys information' },
)

export type MissingKeysResponse = Static<typeof MissingKeysResponseSchema>

export const MoveNodeSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Source node ID' }),
    name: Type.Optional(Type.String({ description: 'New node name' })),
    timestampCreation: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
    timestampModification: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
  },
  { ref: 'MoveNode', description: 'Moved node information' },
)

export type MoveNode = Static<typeof MoveNodeSchema>

export const MoveNodesRequestSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(MoveNodeSchema, { description: 'List of nodes to be moved' })),
    keepShareLinks: Type.Optional(
      Type.Boolean({
        description: 'Preserve Download Share Links and point them to the new node.',
        default: false,
      }),
    ),
    nodeIds: Type.Optional(
      Type.Array(
        Type.Integer({ description: 'Node IDs\n\nPlease use `items` instead.', deprecated: true }),
        {
          description:
            '&#128679; Deprecated since v4.5.0\n\nNode IDs\n\nPlease use `items` instead.',
          deprecated: true,
        },
      ),
    ),
    resolutionStrategy: Type.Optional(
      Type.Union([Type.Literal('autorename'), Type.Literal('overwrite'), Type.Literal('fail')], {
        description:
          'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
        default: 'autorename',
      }),
    ),
  },
  { ref: 'MoveNodesRequest', description: 'Request model for moving nodes' },
)

export type MoveNodesRequest = Static<typeof MoveNodesRequestSchema>

export const NewCustomerRequestSchema = Type.Object(
  {
    activationCode: Type.Optional(
      Type.String({
        description:
          '&#128679; Deprecated since v4.8.0\n\nCustomer activation code string:\n\n* valid only for types `free` and `demo`\n\n* for `pay` customers it is empty',
        deprecated: true,
      }),
    ),
    companyName: Type.Optional(Type.String({ description: 'Company name' })),
    customerAttributes: Type.Optional(CustomerAttributesSchema),
    customerContractType: Type.Union(
      [Type.Literal('demo'), Type.Literal('free'), Type.Literal('pay')],
      { description: 'Customer type' },
    ),
    firstAdminUser: FirstAdminUserSchema,
    isLocked: Type.Optional(
      Type.Boolean({
        description:
          'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
        default: false,
      }),
    ),
    lockStatus: Type.Optional(
      Type.Boolean({
        description:
          '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
        deprecated: true,
        default: false,
      }),
    ),
    providerCustomerId: Type.Optional(Type.String({ description: 'Provider customer ID' })),
    quotaMax: Type.Integer({
      description:
        'Maximal disc space which can be allocated by customer in bytes. -1 for unlimited',
    }),
    trialDays: Type.Optional(
      Type.Integer({
        description:
          'Number of days left for trial period (relevant only for type `demo`)\n\n(not used)',
      }),
    ),
    userMax: Type.Integer({ description: 'Maximal number of users' }),
    webhooksMax: Type.Optional(
      Type.Integer({ description: '&#128640; Since v4.19.0\n\nMaximal number of webhooks' }),
    ),
  },
  { ref: 'NewCustomerRequest', description: 'Request model for creating a customer' },
)

export type NewCustomerRequest = Static<typeof NewCustomerRequestSchema>

export const NewCustomerResponseSchema = Type.Object(
  {
    activationCode: Type.Optional(
      Type.String({
        description:
          '&#128679; Deprecated since v4.8.0\n\nCustomer activation code string:\n\n* valid only for types `free` and `demo`\n\n* for `pay` customers it is empty',
        deprecated: true,
      }),
    ),
    companyName: Type.String({ description: 'Company name' }),
    createdAt: Type.Optional(Type.String({ format: 'date-time', description: 'Creation date' })),
    customerAttributes: Type.Optional(CustomerAttributesSchema),
    customerContractType: Type.Union(
      [Type.Literal('demo'), Type.Literal('free'), Type.Literal('pay')],
      { description: 'Customer type' },
    ),
    customerUuid: Type.String({ description: '&#128640; Since v4.21.0\n\nCustomer UUID' }),
    firstAdminUser: FirstAdminUserSchema,
    id: Type.Optional(Type.Integer({ description: 'Unique identifier for the customer' })),
    isLocked: Type.Optional(
      Type.Boolean({
        description:
          'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
        default: false,
      }),
    ),
    lockStatus: Type.Optional(
      Type.Boolean({
        description:
          '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
        deprecated: true,
        default: false,
      }),
    ),
    providerCustomerId: Type.Optional(Type.String({ description: 'Provider customer ID' })),
    quotaMax: Type.Integer({
      description:
        'Maximal disc space which can be allocated by customer in bytes. -1 for unlimited',
    }),
    trialDays: Type.Optional(
      Type.Integer({
        description:
          'Number of days left for trial period (relevant only for type `demo`)\n\n(not used)',
      }),
    ),
    userMax: Type.Integer({ description: 'Maximal number of users' }),
    webhooksMax: Type.Optional(
      Type.Integer({ description: '&#128640; Since v4.19.0\n\nMaximal number of webhooks' }),
    ),
  },
  { ref: 'NewCustomerResponse', description: 'Customer information' },
)

export type NewCustomerResponse = Static<typeof NewCustomerResponseSchema>

export const NodeSchema = Type.Cyclic(
  {
    NodeSchema: Type.Object(
      {
        authParentId: Type.Optional(
          Type.Integer({ description: '&#128640; Since v4.15.0\n\nAuth parent room ID' }),
        ),
        branchVersion: Type.Optional(
          Type.Integer({
            description: 'Version of last change in this node or a node further down the tree.',
          }),
        ),
        children: Type.Optional(
          Type.Array(Type.Ref('NodeSchema'), {
            description:
              '&#128679; Deprecated since v4.10.0\n\nChild nodes list (if requested)\n\n(for rooms / folders only)',
            deprecated: true,
          }),
        ),
        classification: Type.Optional(
          Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)], {
            description:
              'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential',
          }),
        ),
        cntChildren: Type.Optional(
          Type.Integer({
            description:
              '&#128679; Deprecated since v4.11.0\n\nNumber of direct children\n\n(no recursion; for rooms / folders only)',
            deprecated: true,
          }),
        ),
        cntComments: Type.Optional(
          Type.Integer({ description: 'Returns the number of comments of this node.' }),
        ),
        cntDeletedVersions: Type.Optional(
          Type.Integer({
            description:
              'Number of deleted versions of this file / folder\n\n(for rooms / folders only)',
          }),
        ),
        cntDownloadShares: Type.Optional(
          Type.Integer({ description: 'Returns the number of Download Shares of this node.' }),
        ),
        cntFiles: Type.Optional(
          Type.Integer({
            description:
              '&#128640; Since v4.11.0\n\nAmount of direct child files where this node is the parent node\n\n(no recursion; for rooms / folders only)',
          }),
        ),
        cntFolders: Type.Optional(
          Type.Integer({
            description:
              '&#128640; Since v4.11.0\n\nAmount of direct child folders where this node is the parent node\n\n(no recursion; for rooms / folders only)',
          }),
        ),
        cntRooms: Type.Optional(
          Type.Integer({
            description:
              '&#128640; Since v4.11.0\n\nAmount of direct child rooms where this node is the parent node\n\n(no recursion; for rooms only)',
          }),
        ),
        cntUploadShares: Type.Optional(
          Type.Integer({ description: 'Returns the number of Upload Shares of this node.' }),
        ),
        createdAt: Type.Optional(
          Type.String({ format: 'date-time', description: 'Creation date' }),
        ),
        createdBy: Type.Optional(UserInfoSchema),
        encryptionInfo: Type.Optional(EncryptionInfoSchema),
        expireAt: Type.Optional(
          Type.String({ format: 'date-time', description: 'Expiration date' }),
        ),
        fileType: Type.Optional(
          Type.String({ description: 'File type / extension (for files only)' }),
        ),
        hasActivitiesLog: Type.Optional(
          Type.Boolean({ description: 'Is activities log active (for rooms only)', default: true }),
        ),
        hash: Type.Optional(Type.String({ description: 'MD5 hash of file' })),
        id: Type.Integer({ description: 'Node ID' }),
        inheritPermissions: Type.Optional(
          Type.Boolean({
            description:
              'Inherit permissions from parent room\n\n(default: `false` if `parentId` is `0`; otherwise: `true`)',
          }),
        ),
        isBrowsable: Type.Optional(
          Type.Boolean({
            description:
              '&#128640; Since v4.11.0\n\nDetermines whether node is browsable by client (for rooms only)',
          }),
        ),
        isEncrypted: Type.Optional(Type.Boolean({ description: 'Encryption state' })),
        isFavorite: Type.Optional(
          Type.Boolean({ description: 'Node is marked as favorite (for rooms / folders only)' }),
        ),
        mediaToken: Type.Optional(Type.String({ description: 'Media server media token' })),
        mediaType: Type.Optional(Type.String({ description: 'File media type (for files only)' })),
        name: Type.String({ description: 'Name' }),
        notes: Type.Optional(Type.String({ description: 'User notes' })),
        parentId: Type.Optional(Type.Integer({ description: 'Parent node ID (room or folder)' })),
        parentPath: Type.Optional(
          Type.String({ description: 'Parent node path\n\n`/` if node is a root node (room)' }),
        ),
        permissions: Type.Optional(NodePermissionsSchema),
        quota: Type.Optional(Type.Integer({ description: 'Quota in byte' })),
        recycleBinRetentionPeriod: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 9999,
            description: 'Retention period for deleted nodes in days',
          }),
        ),
        referenceId: Type.Optional(
          Type.Integer({
            description:
              '&#128640; Since v4.37.0\n\nReference ID. Identical across all versions of a file',
          }),
        ),
        size: Type.Optional(Type.Integer({ description: 'Node size in byte' })),
        timestampCreation: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              '&#128640; Since v4.22.0\n\nTime the node was created on external file system',
          }),
        ),
        timestampModification: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system',
          }),
        ),
        type: Type.Union([Type.Literal('room'), Type.Literal('folder'), Type.Literal('file')], {
          description: 'Node type',
        }),
        updatedAt: Type.Optional(
          Type.String({ format: 'date-time', description: 'Modification date' }),
        ),
        updatedBy: Type.Optional(UserInfoSchema),
      },
      { description: 'Node information (Node can be a room, folder or file)' },
    ),
  },
  'NodeSchema',
  { ref: 'Node' },
)

export type Node = Static<typeof NodeSchema>

export const NodeListSchema = Type.Object(
  { items: Type.Array(NodeSchema, { description: 'List of nodes' }), range: RangeSchema },
  { ref: 'NodeList', description: 'List of nodes' },
)

export type NodeList = Static<typeof NodeListSchema>

export const NodeParentSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Node ID' }),
    name: Type.String({ description: 'Node name' }),
    parentId: Type.Optional(Type.Integer({ description: 'Parent node ID (room or folder)' })),
    type: Type.String({ description: 'Node type' }),
  },
  { ref: 'NodeParent', description: 'Parent node' },
)

export type NodeParent = Static<typeof NodeParentSchema>

export const NodeParentListSchema = Type.Object(
  { items: Type.Optional(Type.Array(NodeParentSchema, { description: 'List of node parents' })) },
  { ref: 'NodeParentList', description: 'List of parent nodes' },
)

export type NodeParentList = Static<typeof NodeParentListSchema>

export const NotificationChannelSchema = Type.Object(
  {
    frequency: Type.Integer({
      description: 'Channel frequency (aggregation window size in minutes)',
    }),
    id: Type.Integer({ description: 'Channel ID' }),
    isEnabled: Type.Boolean({ description: 'Determines whether channel is enabled' }),
    name: Type.String({ description: 'Name' }),
    type: Type.String({ description: 'Channel type (only `EMAIL` available at the moment)' }),
  },
  { ref: 'NotificationChannel', description: 'Notification channel information' },
)

export type NotificationChannel = Static<typeof NotificationChannelSchema>

export const NotificationChannelActivationRequestSchema = Type.Object(
  {
    channelId: Type.Integer({ description: 'Channel ID' }),
    isEnabled: Type.Boolean({ description: 'Determines whether channel is enabled' }),
  },
  {
    ref: 'NotificationChannelActivationRequest',
    description: 'Request model for switching notification channel status',
  },
)

export type NotificationChannelActivationRequest = Static<
  typeof NotificationChannelActivationRequestSchema
>

export const NotificationChannelListSchema = Type.Object(
  {
    items: Type.Array(NotificationChannelSchema, { description: 'List of notification channels' }),
  },
  { ref: 'NotificationChannelList', description: 'List of notification channels' },
)

export type NotificationChannelList = Static<typeof NotificationChannelListSchema>

export const NotificationConfigSchema = Type.Object(
  {
    channelIds: Type.Array(Type.Integer({ description: 'List of notification channel IDs' }), {
      description: 'List of notification channel IDs',
    }),
    eventTypeName: Type.String({ description: 'Event type name' }),
    id: Type.Integer({ description: 'Notification configuration ID' }),
    scopeId: Type.Integer({ description: 'Scope ID' }),
  },
  { ref: 'NotificationConfig', description: 'Notification configuration information' },
)

export type NotificationConfig = Static<typeof NotificationConfigSchema>

export const NotificationConfigChangeRequestSchema = Type.Object(
  {
    channelIds: Type.Array(
      Type.Integer({
        description: 'List of notification channel IDs.\n\nLeave empty to disable notifications.',
      }),
      { description: 'List of notification channel IDs.\n\nLeave empty to disable notifications.' },
    ),
  },
  {
    ref: 'NotificationConfigChangeRequest',
    description: 'Request model for updating notification configuration',
  },
)

export type NotificationConfigChangeRequest = Static<typeof NotificationConfigChangeRequestSchema>

export const NotificationConfigListSchema = Type.Object(
  {
    items: Type.Array(NotificationConfigSchema, {
      description: 'List of notification configurations',
    }),
  },
  { ref: 'NotificationConfigList', description: 'List of notification configurations' },
)

export type NotificationConfigList = Static<typeof NotificationConfigListSchema>

export const NotificationScopeSchema = Type.Object(
  { id: Type.Integer({ description: 'Scope ID' }), name: Type.String({ description: 'Name' }) },
  { ref: 'NotificationScope', description: 'Notification scope information' },
)

export type NotificationScope = Static<typeof NotificationScopeSchema>

export const NotificationScopeListSchema = Type.Object(
  { items: Type.Array(NotificationScopeSchema, { description: 'List of notification scopes' }) },
  { ref: 'NotificationScopeList', description: 'List of notification scopes' },
)

export type NotificationScopeList = Static<typeof NotificationScopeListSchema>

export const OAuthApprovalSchema = Type.Object(
  {
    clientId: Type.String({ description: 'ID of the OAuth client' }),
    clientName: Type.String({
      description: 'Name, which is shown at the client configuration and authorization.',
    }),
    expiresAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Expiration date of the approval' }),
    ),
  },
  { ref: 'OAuthApproval', description: 'OAuth client approval information' },
)

export type OAuthApproval = Static<typeof OAuthApprovalSchema>

export const OAuthAuthorizationSchema = Type.Object(
  {
    clientId: Type.String({ description: 'ID of the OAuth client' }),
    clientName: Type.String({
      description: 'Name, which is shown at the client configuration and authorization.',
    }),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: '&#128640; Since v4.13.0\n\nCreation date of the authorization',
      }),
    ),
    expiresAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Expiration date of the authorization' }),
    ),
    id: Type.Optional(
      Type.Integer({ description: '&#128640; Since v4.12.0\n\nID of the OAuth authorization' }),
    ),
    isCurrentAuthorization: Type.Optional(
      Type.Boolean({
        description:
          '&#128640; Since v4.25.0\n\nDetermines whether authorization matches the one from Authorization Header',
      }),
    ),
    isStandard: Type.Optional(
      Type.Boolean({
        description: '&#128640; Since v4.12.0\n\nDetermines whether client is a standard client.',
      }),
    ),
    usedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '&#128640; Since v4.13.0\n\nUsage date of the authorization\n\n(Time of last usage.)',
      }),
    ),
    userAgentCategory: Type.Union(
      [Type.Literal('browser'), Type.Literal('native'), Type.Literal('unknown')],
      { description: '&#128640; Since v4.12.0\n\nUser agent category.' },
    ),
    userAgentInfo: Type.Optional(
      Type.String({ description: '&#128640; Since v4.12.0\n\nUser agent info.' }),
    ),
    userAgentOs: Type.Optional(
      Type.String({ description: '&#128640; Since v4.12.0\n\nUser agent OS.' }),
    ),
    userAgentType: Type.Optional(
      Type.String({ description: '&#128640; Since v4.12.0\n\nUser agent type.' }),
    ),
  },
  { ref: 'OAuthAuthorization', description: 'OAuth authorization' },
)

export type OAuthAuthorization = Static<typeof OAuthAuthorizationSchema>

export const OAuthClientSchema = Type.Object(
  {
    accessTokenValidity: Type.Optional(
      Type.Integer({ description: 'Validity of the access token in seconds.' }),
    ),
    approvalValidity: Type.Optional(
      Type.Integer({
        description: '&#128640; Since v4.22.0\n\nValidity of the approval interval in seconds.',
      }),
    ),
    clientId: Type.String({ description: 'ID of the OAuth client' }),
    clientName: Type.Optional(
      Type.String({
        description: 'Name, which is shown at the client configuration and authorization.',
      }),
    ),
    clientSecret: Type.Optional(
      Type.String({ description: 'Secret, which client uses at authentication.' }),
    ),
    clientType: Type.Optional(
      Type.Union([Type.Literal('confidential'), Type.Literal('public')], {
        description: 'Determines whether client is a confidential or public client.',
      }),
    ),
    grantTypes: Type.Union(
      [
        Type.Literal('authorization_code'),
        Type.Literal('client_credentials'),
        Type.Literal('implicit'),
        Type.Literal('password'),
        Type.Literal('refresh_token'),
      ],
      {
        description:
          'Authorized grant types\n\n* `authorization_code`\n\n* `implicit`\n\n* `password`\n\n* `client_credentials`\n\n* `refresh_token`\n\n\n\ncf. [RFC 6749](https://tools.ietf.org/html/rfc6749)',
      },
    ),
    isEnabled: Type.Optional(
      Type.Boolean({ description: 'Determines whether client is enabled.' }),
    ),
    isExternal: Type.Optional(
      Type.Boolean({ description: 'Determines whether client is an external client.' }),
    ),
    isStandard: Type.Optional(
      Type.Boolean({ description: 'Determines whether client is a standard client.' }),
    ),
    redirectUris: Type.Optional(
      Type.Array(
        Type.String({ description: 'URIs, to which a user is redirected after authorization.' }),
        { description: 'URIs, to which a user is redirected after authorization.' },
      ),
    ),
    refreshTokenValidity: Type.Optional(
      Type.Integer({ description: 'Validity of the refresh token in seconds.' }),
    ),
  },
  { ref: 'OAuthClient', description: 'OAuth client information' },
)

export type OAuthClient = Static<typeof OAuthClientSchema>

export const OpenIdProviderSchema = Type.Object(
  {
    id: Type.Integer({ description: 'ID' }),
    isGlobalAvailable: Type.Boolean({ description: 'Is available for all customers' }),
    issuer: Type.String({
      description: 'Issuer identifier of the IDP\n\nThe value is a case sensitive URL.',
    }),
    mappingClaim: Type.String({
      description: 'Name of the claim which is used for the user mapping.',
    }),
    name: Type.String({ description: 'Name of the IDP' }),
    userManagementUrl: Type.Optional(
      Type.String({ description: 'URL of the user management UI.\n\nUse empty string to remove.' }),
    ),
  },
  { ref: 'OpenIdProvider', description: 'OpenID Connect provider information' },
)

export type OpenIdProvider = Static<typeof OpenIdProviderSchema>

export const OpenIdAuthInfoSchema = Type.Object(
  {
    items: Type.Array(OpenIdProviderSchema, {
      description: 'List of available OpenID Connect identity providers',
    }),
  },
  { ref: 'OpenIdAuthInfo', description: 'List of OpenID Connect providers' },
)

export type OpenIdAuthInfo = Static<typeof OpenIdAuthInfoSchema>

export const OpenIdIdpConfigSchema = Type.Object(
  {
    authorizationEndPointUrl: Type.Optional(
      Type.String({ description: 'URL of the authorization endpoint' }),
    ),
    clientId: Type.Optional(Type.String({ description: 'ID of the OpenID client' })),
    clientSecret: Type.Optional(
      Type.String({ description: 'Secret, which client uses at authentication.' }),
    ),
    fallbackMappingClaim: Type.Optional(
      Type.String({
        description: 'Name of the claim which is used for the user mapping fallback.',
      }),
    ),
    flow: Type.Optional(
      Type.Union([Type.Literal('authorization_code'), Type.Literal('hybrid')], {
        description: '&#128640; Since v4.11.0\n\nFlow, which is used at authentication',
      }),
    ),
    id: Type.Integer({ description: 'ID' }),
    issuer: Type.Optional(
      Type.String({
        description: 'Issuer identifier of the IDP\n\nThe value is a case sensitive URL.',
      }),
    ),
    jwksEndPointUrl: Type.Optional(Type.String({ description: 'URL of the JWKS endpoint' })),
    mappingClaim: Type.Optional(
      Type.String({ description: 'Name of the claim which is used for the user mapping.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the IDP' })),
    pkceChallengeMethod: Type.Optional(
      Type.String({
        description:
          'PKCE code challenge method.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
      }),
    ),
    pkceEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether PKCE is enabled.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
        default: false,
      }),
    ),
    redirectUris: Type.Optional(
      Type.Array(
        Type.String({ description: 'URIs, to which a user is redirected after authorization.' }),
        { description: 'URIs, to which a user is redirected after authorization.' },
      ),
    ),
    scopes: Type.Optional(
      Type.Array(
        Type.String({
          description:
            'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
        }),
        {
          description:
            'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
        },
      ),
    ),
    tokenEndPointUrl: Type.Optional(Type.String({ description: 'URL of the token endpoint' })),
    userImportEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
        default: false,
      }),
    ),
    userImportGroup: Type.Optional(
      Type.Integer({
        description:
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
      }),
    ),
    userInfoEndPointUrl: Type.Optional(
      Type.String({ description: 'URL of the user info endpoint' }),
    ),
    userInfoSource: Type.Optional(
      Type.Union([Type.Literal('user_info_endpoint'), Type.Literal('id_token')], {
        description:
          '&#128640; Since v4.23.0\n\nSource, which is used to get user information at the import or update of a user.',
      }),
    ),
    userManagementUrl: Type.Optional(
      Type.String({ description: 'URL of the user management UI.\n\nUse empty string to remove.' }),
    ),
    userUpdateEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Determines if the DRACOON account is updated with data from AD / IDP.\n\nFor OpenID Connect, the scopes `email` and `profile` are needed.',
        default: false,
      }),
    ),
  },
  { ref: 'OpenIdIdpConfig', description: 'OpenID Connect IDP configuration' },
)

export type OpenIdIdpConfig = Static<typeof OpenIdIdpConfigSchema>

export const SharesPasswordPoliciesSchema = Type.Object(
  {
    characterRules: Type.Optional(CharacterRulesSchema),
    minLength: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 1024,
        description: 'Minimum number of characters a password must contain',
      }),
    ),
    rejectDictionaryWords: Type.Optional(
      Type.Boolean({
        description: 'Determines whether a password must NOT contain word(s) from a dictionary',
      }),
    ),
    rejectKeyboardPatterns: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
      }),
    ),
    rejectUserInfo: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Modification date' }),
    ),
    updatedBy: Type.Optional(UserInfoSchema),
  },
  { ref: 'SharesPasswordPolicies', description: 'Shares password policies' },
)

export type SharesPasswordPolicies = Static<typeof SharesPasswordPoliciesSchema>

export const PasswordPoliciesConfigSchema = Type.Object(
  {
    encryptionPasswordPolicies: Type.Optional(EncryptionPasswordPoliciesSchema),
    loginPasswordPolicies: Type.Optional(LoginPasswordPoliciesSchema),
    sharesPasswordPolicies: Type.Optional(SharesPasswordPoliciesSchema),
  },
  { ref: 'PasswordPoliciesConfig', description: 'Set of password policies' },
)

export type PasswordPoliciesConfig = Static<typeof PasswordPoliciesConfigSchema>

export const ViolatedPasswordPolicySchema = Type.Object(
  {
    message: Type.Optional(Type.String({ description: 'Message from password validator' })),
    name: Type.Optional(Type.String({ description: 'Name of the violated password policy' })),
  },
  { ref: 'ViolatedPasswordPolicy', description: 'Violated password policy information' },
)

export type ViolatedPasswordPolicy = Static<typeof ViolatedPasswordPolicySchema>

export const PasswordPolicyViolationResponseSchema = Type.Object(
  {
    code: Type.Integer({ description: 'HTTP status code' }),
    debugInfo: Type.Optional(Type.String({ description: 'Debug information' })),
    errorCode: Type.Optional(Type.Integer({ description: 'Internal error code' })),
    message: Type.String({ description: 'HTTP status code description' }),
    violatedPasswordPolicies: Type.Optional(
      Type.Array(ViolatedPasswordPolicySchema, {
        description: 'List of violated password policies',
      }),
    ),
  },
  { ref: 'PasswordPolicyViolationResponse', description: 'List of violated password policies' },
)

export type PasswordPolicyViolationResponse = Static<typeof PasswordPolicyViolationResponseSchema>

export const PendingAssignmentSchema = Type.Object(
  {
    groupId: Type.Integer({ description: 'Unique identifier for the group' }),
    roomId: Type.Integer({ description: 'Room ID' }),
    roomName: Type.String({ description: 'Room name' }),
    state: Type.Union([Type.Literal('ACCEPTED'), Type.Literal('DENIED'), Type.Literal('WAITING')], {
      description: 'Acceptance state:\n\n* `ACCEPTED`\n\n* `WAITING`\n\n* `DENIED`',
    }),
    userId: Type.Integer({ description: 'Unique identifier for the user' }),
  },
  { ref: 'PendingAssignment', description: 'Pending assignment information' },
)

export type PendingAssignment = Static<typeof PendingAssignmentSchema>

export const PendingGroupDataSchema = Type.Object(
  {
    id: Type.Integer({
      description: 'Unique identifier for the group\n\nuse `id` from `GroupInfo` instead',
    }),
    name: Type.String({ description: 'Group name\n\nuse `name` from `GroupInfo` instead' }),
  },
  { ref: 'PendingGroupData', description: 'Pending group information', deprecated: true },
)

export type PendingGroupData = Static<typeof PendingGroupDataSchema>

export const PendingUserDataSchema = Type.Object(
  {
    displayName: Type.String({
      description:
        'Display name\n\nuse information from `UserInfo` instead to combine a display name',
    }),
    email: Type.String({ description: 'Email \n\nuse `email` from `UserInfo` instead' }),
    id: Type.Integer({ description: 'Unique identifier for the user' }),
    login: Type.String({ description: 'User login name' }),
  },
  { ref: 'PendingUserData', description: 'Pending user information', deprecated: true },
)

export type PendingUserData = Static<typeof PendingUserDataSchema>

export const PendingAssignmentDataSchema = Type.Object(
  {
    groupInfo: GroupInfoSchema,
    pendingGroupData: PendingGroupDataSchema,
    pendingUserData: PendingUserDataSchema,
    roomId: Type.Integer({ description: 'Room ID' }),
    roomName: Type.String({ description: 'Room name' }),
    state: Type.Union([Type.Literal('ACCEPTED'), Type.Literal('DENIED'), Type.Literal('WAITING')], {
      description: 'Acceptance state:\n\n* `ACCEPTED`\n\n* `WAITING`\n\n* `DENIED`',
    }),
    userInfo: UserInfoSchema,
  },
  { ref: 'PendingAssignmentData', description: 'Pending assignment information' },
)

export type PendingAssignmentData = Static<typeof PendingAssignmentDataSchema>

export const PendingAssignmentListSchema = Type.Object(
  {
    items: Type.Array(PendingAssignmentDataSchema, {
      description: 'List of pending assignment information',
    }),
    range: Type.Optional(RangeSchema),
  },
  { ref: 'PendingAssignmentList', description: 'List of pending assignments' },
)

export type PendingAssignmentList = Static<typeof PendingAssignmentListSchema>

export const PendingAssignmentsRequestSchema = Type.Object(
  { items: Type.Array(PendingAssignmentSchema, { description: 'List of pending assignments' }) },
  {
    ref: 'PendingAssignmentsRequest',
    description: 'Request model for handling pending assignments',
  },
)

export type PendingAssignmentsRequest = Static<typeof PendingAssignmentsRequestSchema>

export const PresignedUrlSchema = Type.Object(
  {
    partNumber: Type.Integer({ description: 'Corresponding part number' }),
    url: Type.String({ description: 'S3 presigned URL' }),
  },
  { ref: 'PresignedUrl', description: 'Presigned URL information' },
)

export type PresignedUrl = Static<typeof PresignedUrlSchema>

export const PresignedUrlListSchema = Type.Object(
  { urls: Type.Array(PresignedUrlSchema, { description: 'List of S3 presigned URLs' }) },
  { ref: 'PresignedUrlList', description: 'List of generated presigned URLs' },
)

export type PresignedUrlList = Static<typeof PresignedUrlListSchema>

export const ProductPackageResponseSchema = Type.Object(
  {
    clients: Type.Array(FeaturedOAuthClientSchema, { description: 'OAuth Client Information' }),
    features: Type.Array(FeatureSchema, { description: 'Features' }),
    productPackageId: Type.Integer({ description: 'ID' }),
    productPackageName: Type.String({ description: 'Name' }),
  },
  { ref: 'ProductPackageResponse', description: 'ProductPackageResponse' },
)

export type ProductPackageResponse = Static<typeof ProductPackageResponseSchema>

export const ProductPackageResponseListSchema = Type.Object(
  { packages: Type.Array(ProductPackageResponseSchema, { description: 'Packages' }) },
  { ref: 'ProductPackageResponseList', description: 'ProductPackageResponseList' },
)

export type ProductPackageResponseList = Static<typeof ProductPackageResponseListSchema>

export const ProfileAttributesSchema = Type.Object(
  {
    items: Type.Array(KeyValueEntrySchema, { description: 'List of key-value pairs' }),
    range: RangeSchema,
  },
  { ref: 'ProfileAttributes', description: 'User profile attributes' },
)

export type ProfileAttributes = Static<typeof ProfileAttributesSchema>

export const ProfileAttributesRequestSchema = Type.Object(
  { items: Type.Array(KeyValueEntrySchema, { description: 'List of key-value pairs' }) },
  {
    ref: 'ProfileAttributesRequest',
    description: 'Request model for setting user profile attributes',
  },
)

export type ProfileAttributesRequest = Static<typeof ProfileAttributesRequestSchema>

export const PublicDownloadShareSchema = Type.Object(
  {
    createdAt: Type.String({ format: 'date-time', description: 'Creation date' }),
    creatorName: Type.String({ description: 'Creator name' }),
    creatorUsername: Type.Optional(Type.String({ description: 'Creator username' })),
    expireAt: Type.Optional(Type.String({ format: 'date-time', description: 'Expiration date' })),
    fileKey: Type.Optional(FileKeySchema),
    fileName: Type.String({ description: 'File name' }),
    hasDownloadLimit: Type.Boolean({
      description:
        '&#128640; Since v4.11.0\n\nDetermines whether Download Share has a limit for amount of downloads',
    }),
    isEncrypted: Type.Optional(Type.Boolean({ description: 'Encryption state' })),
    isProtected: Type.Boolean({ description: 'Is share protected by password' }),
    limitReached: Type.Boolean({ description: 'Downloads limit reached' }),
    mediaType: Type.String({
      description:
        '&#128640; Since v4.11.0\n\n* `application/zip` (for folders and rooms)\n\n* actual file media type (for files only)',
    }),
    name: Type.Optional(Type.String({ description: 'Share display name (alias name)' })),
    notes: Type.Optional(Type.String({ description: 'User notes' })),
    privateKeyContainer: Type.Optional(PrivateKeyContainerSchema),
    size: Type.Integer({ description: 'File size or container size not compressed (in bytes)' }),
  },
  { ref: 'PublicDownloadShare', description: 'Download Share information' },
)

export type PublicDownloadShare = Static<typeof PublicDownloadShareSchema>

export const PublicDownloadTokenGenerateRequestSchema = Type.Object(
  {
    password: Type.Optional(
      Type.String({ description: 'Password (only for password-protected shares)' }),
    ),
  },
  {
    ref: 'PublicDownloadTokenGenerateRequest',
    description: 'Request model for generating download URL',
  },
)

export type PublicDownloadTokenGenerateRequest = Static<
  typeof PublicDownloadTokenGenerateRequestSchema
>

export const PublicDownloadTokenGenerateResponseSchema = Type.Object(
  { downloadUrl: Type.Optional(Type.String({ description: 'Download URL' })) },
  { ref: 'PublicDownloadTokenGenerateResponse', description: 'Download URL' },
)

export type PublicDownloadTokenGenerateResponse = Static<
  typeof PublicDownloadTokenGenerateResponseSchema
>

export const PublicUploadedFileDataSchema = Type.Object(
  {
    createdAt: Type.String({ format: 'date-time', description: 'Creation date' }),
    hash: Type.Optional(Type.String({ description: 'Hash value of transferred file' })),
    name: Type.String({ description: 'Name' }),
    size: Type.Integer({ description: 'File size in byte' }),
  },
  { ref: 'PublicUploadedFileData', description: 'File information' },
)

export type PublicUploadedFileData = Static<typeof PublicUploadedFileDataSchema>

export const UserUserPublicKeyListSchema = Type.Object(
  { items: Type.Array(UserUserPublicKeySchema, { description: 'List of user public keys' }) },
  { ref: 'UserUserPublicKeyList', description: 'List of user public keys' },
)

export type UserUserPublicKeyList = Static<typeof UserUserPublicKeyListSchema>

export const PublicUploadShareSchema = Type.Object(
  {
    createdAt: Type.String({ format: 'date-time', description: 'Creation date' }),
    creatorName: Type.String({ description: '&#128640; Since v4.11.0\n\nCreator name' }),
    creatorUsername: Type.Optional(
      Type.String({ description: '&#128640; Since v4.11.0\n\nCreator username' }),
    ),
    expireAt: Type.Optional(Type.String({ format: 'date-time', description: 'Expiration date' })),
    isEncrypted: Type.Optional(Type.Boolean({ description: 'Encryption state' })),
    isProtected: Type.Boolean({ description: 'Is share protected by password' }),
    name: Type.Optional(Type.String({ description: 'Share display name (alias name)' })),
    notes: Type.Optional(Type.String({ description: 'User notes' })),
    remainingSize: Type.Optional(Type.Integer({ description: 'Remaining size' })),
    remainingSlots: Type.Optional(Type.Integer({ description: 'Remaining slots' })),
    showUploadedFiles: Type.Optional(
      Type.Boolean({ description: 'Allow display of already uploaded files' }),
    ),
    uploadedFiles: Type.Optional(
      Type.Array(PublicUploadedFileDataSchema, { description: 'List of (public) uploaded files' }),
    ),
    userUserPublicKeyList: Type.Optional(UserUserPublicKeyListSchema),
  },
  { ref: 'PublicUploadShare', description: 'Upload Share information' },
)

export type PublicUploadShare = Static<typeof PublicUploadShareSchema>

export const RadiusChallengeResponseSchema = Type.Object(
  {
    code: Type.Integer({ description: 'HTTP status code' }),
    debugInfo: Type.Optional(Type.String({ description: 'Debug information' })),
    errorCode: Type.Optional(Type.Integer({ description: 'Internal error code' })),
    message: Type.String({ description: 'HTTP status code description' }),
    replyMessage: Type.String({
      description: 'RADIUS Reply-Message\n\nInstruction how to handle the situation.',
    }),
    replyState: Type.String({
      description:
        'For RADIUS Access-Challenge\n\nIf a `replyState` is returned, it must be included as `state` in the following request.',
    }),
  },
  { ref: 'RadiusChallengeResponse', description: 'RADIUS challenge reply' },
)

export type RadiusChallengeResponse = Static<typeof RadiusChallengeResponseSchema>

export const RadiusConfigSchema = Type.Object(
  {
    failoverServer: Type.Optional(FailoverServerSchema),
    ipAddress: Type.String({ description: 'RADIUS Server IP Address' }),
    otpPinFirst: Type.Optional(
      Type.Boolean({
        description: 'Sequence order of concatenated PIN and one-time token',
        default: true,
      }),
    ),
    port: Type.Integer({ description: 'RADIUS Server Port' }),
    sharedSecret: Type.String({ description: 'Shared Secret to access the RADIUS server' }),
  },
  { ref: 'RadiusConfig', description: 'RADIUS configuration' },
)

export type RadiusConfig = Static<typeof RadiusConfigSchema>

export const RadiusConfigCreateRequestSchema = Type.Object(
  {
    failoverServer: Type.Optional(FailoverServerSchema),
    ipAddress: Type.String({ description: 'RADIUS Server IP Address' }),
    otpPinFirst: Type.Optional(
      Type.Boolean({
        description: 'Sequence order of concatenated PIN and one-time token',
        default: true,
      }),
    ),
    port: Type.Integer({ description: 'RADIUS Server Port' }),
    sharedSecret: Type.String({ description: 'Shared Secret to access the RADIUS server' }),
  },
  {
    ref: 'RadiusConfigCreateRequest',
    description: 'Request model for creating a RADIUS configuration',
  },
)

export type RadiusConfigCreateRequest = Static<typeof RadiusConfigCreateRequestSchema>

export const RadiusConfigUpdateRequestSchema = Type.Object(
  {
    failoverServer: Type.Optional(FailoverServerSchema),
    ipAddress: Type.Optional(Type.String({ description: 'RADIUS Server IP Address' })),
    otpPinFirst: Type.Optional(
      Type.Boolean({
        description: 'Sequence order of concatenated PIN and one-time token',
        default: true,
      }),
    ),
    port: Type.Optional(Type.Integer({ description: 'RADIUS Server Port' })),
    sharedSecret: Type.Optional(
      Type.String({ description: 'Shared Secret to access the RADIUS server' }),
    ),
  },
  {
    ref: 'RadiusConfigUpdateRequest',
    description: 'Request model for updating a RADIUS configuration',
  },
)

export type RadiusConfigUpdateRequest = Static<typeof RadiusConfigUpdateRequestSchema>

export const RecoverUserNameRequestSchema = Type.Object(
  {
    creatorLanguage: Type.Optional(Type.String({ description: 'IETF language tag' })),
    email: Type.String({ description: 'Email ' }),
  },
  { ref: 'RecoverUserNameRequest', description: 'Recover usernames for email' },
)

export type RecoverUserNameRequest = Static<typeof RecoverUserNameRequestSchema>

export const ResetPasswordRequestSchema = Type.Object(
  {
    creatorLanguage: Type.Optional(Type.String({ description: 'IETF language tag' })),
    language: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.7.0\n\nLanguage ID or ISO 639-1 code',
        deprecated: true,
      }),
    ),
    login: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.13.0\n\nUser login name',
        deprecated: true,
      }),
    ),
    userName: Type.Optional(Type.String({ description: '&#128640; Since v4.13.0\n\nUsername' })),
  },
  { ref: 'ResetPasswordRequest', description: "Request model for reseting user's login password" },
)

export type ResetPasswordRequest = Static<typeof ResetPasswordRequestSchema>

export const ResetPasswordTokenValidateResponseSchema = Type.Object(
  {
    allowSystemGlobalWeakPassword: Type.Optional(
      Type.Boolean({
        description:
          '&#128679; Deprecated since v4.14.0\n\nAllow weak password\n\nPlease use `loginPasswordPolicies` instead',
        deprecated: true,
      }),
    ),
    firstName: Type.String({ description: 'User first name' }),
    gender: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.12.0\n\nGender',
        deprecated: true,
        default: 'n',
      }),
    ),
    lastName: Type.String({ description: 'User last name' }),
    loginPasswordPolicies: Type.Optional(LoginPasswordPoliciesSchema),
    title: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.18.0\n\nJob title',
        deprecated: true,
      }),
    ),
  },
  { ref: 'ResetPasswordTokenValidateResponse', description: 'Password reset information' },
)

export type ResetPasswordTokenValidateResponse = Static<
  typeof ResetPasswordTokenValidateResponseSchema
>

export const ResetPasswordWithTokenRequestSchema = Type.Object(
  { password: Type.String({ description: 'New password' }) },
  { ref: 'ResetPasswordWithTokenRequest', description: 'New password' },
)

export type ResetPasswordWithTokenRequest = Static<typeof ResetPasswordWithTokenRequestSchema>

export const RestoreDeletedNodesRequestSchema = Type.Object(
  {
    deletedNodeIds: Type.Array(Type.Integer({ description: 'List of deleted node IDs' }), {
      description: 'List of deleted node IDs',
    }),
    keepShareLinks: Type.Optional(
      Type.Boolean({
        description: 'Preserve Download Share Links and point them to the new node.',
        default: false,
      }),
    ),
    parentId: Type.Optional(
      Type.Integer({ description: 'Node parent ID\n\n(default: previous parent ID)' }),
    ),
    resolutionStrategy: Type.Optional(
      Type.Union([Type.Literal('autorename'), Type.Literal('overwrite'), Type.Literal('fail')], {
        description:
          'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
        default: 'autorename',
      }),
    ),
  },
  { ref: 'RestoreDeletedNodesRequest', description: 'Request model for restoring deleted nodes' },
)

export type RestoreDeletedNodesRequest = Static<typeof RestoreDeletedNodesRequestSchema>

export const RoleGroupSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Unique identifier for the group' }),
    isMember: Type.Boolean({ description: 'Is group member of the role' }),
    name: Type.String({ description: 'Group name' }),
  },
  { ref: 'RoleGroup', description: 'Group information' },
)

export type RoleGroup = Static<typeof RoleGroupSchema>

export const RoleGroupListSchema = Type.Object(
  {
    items: Type.Array(RoleGroupSchema, { description: 'List of role-group mappings' }),
    range: RangeSchema,
  },
  { ref: 'RoleGroupList', description: 'List of groups with assigned role' },
)

export type RoleGroupList = Static<typeof RoleGroupListSchema>

export const RoleUserSchema = Type.Object(
  {
    displayName: Type.String({
      description:
        '&#128679; Deprecated since v4.11.0\n\nDisplay name\n\nuse information from `UserInfo` instead to combine a display name',
      deprecated: true,
    }),
    id: Type.Integer({
      description:
        '&#128679; Deprecated since v4.11.0\n\nUnique identifier for the user\n\nuse `id` from `UserInfo` instead',
      deprecated: true,
    }),
    isMember: Type.Boolean({ description: 'Is user member of the role' }),
    userInfo: UserInfoSchema,
  },
  { ref: 'RoleUser', description: 'User information' },
)

export type RoleUser = Static<typeof RoleUserSchema>

export const RoleUserListSchema = Type.Object(
  {
    items: Type.Array(RoleUserSchema, { description: 'List of role-user mappings' }),
    range: RangeSchema,
  },
  { ref: 'RoleUserList', description: 'List of users with assigned role' },
)

export type RoleUserList = Static<typeof RoleUserListSchema>

export const RoomDataSchema = Type.Cyclic(
  {
    RoomDataSchema: Type.Object(
      {
        children: Type.Optional(
          Type.Array(Type.Ref('RoomDataSchema'), {
            description:
              '&#128679; Deprecated since v4.10.0\n\nList of rooms, where this room is a parent (if exist)',
            deprecated: true,
          }),
        ),
        cntDownloadShares: Type.Optional(
          Type.Integer({ description: 'Returns the number of Download Shares of this node.' }),
        ),
        cntUploadShares: Type.Optional(
          Type.Integer({ description: 'Returns the number of Upload Shares of this node.' }),
        ),
        createdAt: Type.Optional(
          Type.String({ format: 'date-time', description: 'Expiration date' }),
        ),
        createdBy: Type.Optional(UserInfoSchema),
        hasRecycleBin: Type.Boolean({
          description:
            '&#128679; Deprecated since v4.10.0\n\nIs recycle bin active (for rooms only)\n\nRecycle bin is always on (disabling is not possible).',
          deprecated: true,
        }),
        id: Type.Integer({ description: 'Room ID' }),
        isEncrypted: Type.Boolean({ description: 'Encryption state' }),
        isFavorite: Type.Optional(
          Type.Boolean({ description: 'Node is marked as favorite (for rooms / folders only)' }),
        ),
        isGranted: Type.Boolean({ description: 'Is user granted room permissions' }),
        name: Type.String({ description: 'Name' }),
        parentId: Type.Optional(Type.Integer({ description: 'Parent node ID (room or folder)' })),
        permissions: Type.Optional(NodePermissionsSchema),
        quota: Type.Optional(Type.Integer({ description: 'Quota in byte' })),
        recycleBinRetentionPeriod: Type.Integer({
          minimum: 0,
          maximum: 9999,
          description: 'Retention period for deleted nodes in days',
        }),
        size: Type.Optional(Type.Integer({ description: 'Room size' })),
        type: Type.Optional(Type.Literal('room', { description: 'Node type' })),
        updatedAt: Type.Optional(
          Type.String({ format: 'date-time', description: 'Modification date' }),
        ),
        updatedBy: Type.Optional(UserInfoSchema),
      },
      { description: 'Room information' },
    ),
  },
  'RoomDataSchema',
  { ref: 'RoomData' },
)

export type RoomData = Static<typeof RoomDataSchema>

export const RoomGroupSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Unique identifier for the group' }),
    isGranted: Type.Boolean({ description: 'Is user granted room permissions' }),
    name: Type.String({ description: 'Group name' }),
    newGroupMemberAcceptance: Type.Optional(
      Type.Union([Type.Literal('autoallow'), Type.Literal('pending')], {
        description:
          'Behaviour when new users are added to the group:\n\n* `autoallow`\n\n* `pending`\n\n\n\nOnly relevant if `adminGroupIds` has items.',
        default: 'autoallow',
      }),
    ),
    permissions: Type.Optional(NodePermissionsSchema),
  },
  { ref: 'RoomGroup', description: 'Group information' },
)

export type RoomGroup = Static<typeof RoomGroupSchema>

export const RoomGroupListSchema = Type.Object(
  {
    items: Type.Array(RoomGroupSchema, { description: 'List of room-group mappings' }),
    range: RangeSchema,
  },
  { ref: 'RoomGroupList', description: 'List of groups' },
)

export type RoomGroupList = Static<typeof RoomGroupListSchema>

export const RoomGroupsAddBatchRequestItemSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Unique identifier for the group' }),
    newGroupMemberAcceptance: Type.Optional(
      Type.Union([Type.Literal('autoallow'), Type.Literal('pending')], {
        description:
          'Behaviour when new users are added to the group:\n\n* `autoallow`\n\n* `pending`\n\n\n\nOnly relevant if `adminGroupIds` has items.',
        default: 'autoallow',
      }),
    ),
    permissions: NodePermissionsSchema,
  },
  {
    ref: 'RoomGroupsAddBatchRequestItem',
    description: 'Request item model for granting group to the room',
  },
)

export type RoomGroupsAddBatchRequestItem = Static<typeof RoomGroupsAddBatchRequestItemSchema>

export const RoomGroupsAddBatchRequestSchema = Type.Object(
  {
    items: Type.Array(RoomGroupsAddBatchRequestItemSchema, {
      description: 'List of room-group mappings',
    }),
  },
  {
    ref: 'RoomGroupsAddBatchRequest',
    description: 'Request model for granting group(s) to the room',
  },
)

export type RoomGroupsAddBatchRequest = Static<typeof RoomGroupsAddBatchRequestSchema>

export const RoomGroupsDeleteBatchRequestSchema = Type.Object(
  {
    ids: Type.Array(Type.Integer({ description: 'List of group IDs' }), {
      description: 'List of group IDs',
    }),
  },
  {
    ref: 'RoomGroupsDeleteBatchRequest',
    description: 'Request model for revoking group(s) from the room',
  },
)

export type RoomGroupsDeleteBatchRequest = Static<typeof RoomGroupsDeleteBatchRequestSchema>

export const RoomGuestUserInvitationSchema = Type.Object(
  {
    email: Type.String({ description: 'Email ' }),
    firstName: Type.String({ description: 'User first name' }),
    lastName: Type.String({ description: 'User last name' }),
  },
  {
    ref: 'RoomGuestUserInvitation',
    description: 'Request item model for inviting a guest user to a room',
  },
)

export type RoomGuestUserInvitation = Static<typeof RoomGuestUserInvitationSchema>

export const RoomGuestUserAddRequestSchema = Type.Object(
  {
    roomGuestInvitations: Type.Array(RoomGuestUserInvitationSchema, {
      description: 'List of room-user mappings',
    }),
  },
  {
    ref: 'RoomGuestUserAddRequest',
    description: 'Request model for adding a guest user to the room',
  },
)

export type RoomGuestUserAddRequest = Static<typeof RoomGuestUserAddRequestSchema>

export const RoomPoliciesSchema = Type.Object(
  {
    defaultExpirationPeriod: Type.Integer({
      description:
        'Default policy room expiration period in seconds.\n\nAll files in a room will have their expiration date set to this period after their respective upload. \n\n0 means no default expiration policy is set.',
    }),
  },
  { ref: 'RoomPolicies', description: 'Room Polices' },
)

export type RoomPolicies = Static<typeof RoomPoliciesSchema>

export const RoomPoliciesRequestSchema = Type.Object(
  {
    defaultExpirationPeriod: Type.Optional(
      Type.Integer({
        description:
          'Default policy room expiration period in seconds.\n\nAll files in a room will have their expiration date set to this period after their respective upload. \n\n0 means no default expiration policy is set.',
      }),
    ),
  },
  { ref: 'RoomPoliciesRequest', description: 'Room Policies' },
)

export type RoomPoliciesRequest = Static<typeof RoomPoliciesRequestSchema>

export const RoomTreeDataListSchema = Type.Object(
  {
    items: Type.Array(RoomDataSchema, { description: 'List of room data information' }),
    range: RangeSchema,
  },
  { ref: 'RoomTreeDataList', description: 'List of rooms' },
)

export type RoomTreeDataList = Static<typeof RoomTreeDataListSchema>

export const RoomUserSchema = Type.Object(
  {
    displayName: Type.String({
      description:
        '&#128679; Deprecated since v4.11.0\n\nDisplay name\n\nuse information from `UserInfo` instead to combine a display name',
      deprecated: true,
    }),
    email: Type.String({
      description:
        '&#128679; Deprecated since v4.11.0\n\nEmail \n\nuse `email` from `UserInfo` instead',
      deprecated: true,
    }),
    id: Type.Integer({
      description:
        '&#128679; Deprecated since v4.11.0\n\nUnique identifier for the user\n\nuse `id` from `UserInfo` instead',
      deprecated: true,
    }),
    isGranted: Type.Boolean({ description: 'Is user granted room permissions' }),
    login: Type.String({
      description: '&#128679; Deprecated since v4.11.0\n\nUser login name',
      deprecated: true,
    }),
    permissions: Type.Optional(NodePermissionsSchema),
    publicKeyContainer: Type.Optional(PublicKeyContainerSchema),
    userInfo: UserInfoSchema,
  },
  { ref: 'RoomUser', description: 'User information' },
)

export type RoomUser = Static<typeof RoomUserSchema>

export const RoomUserListSchema = Type.Object(
  {
    items: Type.Array(RoomUserSchema, { description: 'List of room-user mappings' }),
    range: RangeSchema,
  },
  { ref: 'RoomUserList', description: 'List of users' },
)

export type RoomUserList = Static<typeof RoomUserListSchema>

export const RoomUsersAddBatchRequestItemSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Unique identifier for the user' }),
    permissions: NodePermissionsSchema,
  },
  {
    ref: 'RoomUsersAddBatchRequestItem',
    description: 'Request item model for granting user to the room',
  },
)

export type RoomUsersAddBatchRequestItem = Static<typeof RoomUsersAddBatchRequestItemSchema>

export const RoomUsersAddBatchRequestSchema = Type.Object(
  {
    items: Type.Array(RoomUsersAddBatchRequestItemSchema, {
      description: 'List of room-user mappings',
    }),
  },
  {
    ref: 'RoomUsersAddBatchRequest',
    description: 'Request model for granting user(s) to the room',
  },
)

export type RoomUsersAddBatchRequest = Static<typeof RoomUsersAddBatchRequestSchema>

export const RoomUsersDeleteBatchRequestSchema = Type.Object(
  {
    ids: Type.Array(Type.Integer({ description: 'List of user IDs' }), {
      description: 'List of user IDs',
    }),
  },
  {
    ref: 'RoomUsersDeleteBatchRequest',
    description: 'Request model for revoking user(s) from the room',
  },
)

export type RoomUsersDeleteBatchRequest = Static<typeof RoomUsersDeleteBatchRequestSchema>

export const WebhookSchema = Type.Object(
  {
    createdAt: Type.String({ format: 'date-time', description: 'Creation date' }),
    createdBy: Type.Optional(UserInfoSchema),
    eventTypeNames: Type.Array(Type.String({ description: 'List of names of event types' }), {
      description: 'List of names of event types',
    }),
    expireAt: Type.String({ format: 'date-time', description: 'Expiration date / time' }),
    failStatus: Type.Optional(
      Type.Integer({
        description: 'Last HTTP status code when a webhook is disabled due to delivery failures',
      }),
    ),
    id: Type.Integer({ description: 'ID' }),
    isEnabled: Type.Boolean({ description: 'Is enabled' }),
    name: Type.String({ description: 'Name' }),
    secret: Type.Optional(
      Type.String({ description: 'Secret; used for event message signatures' }),
    ),
    updatedAt: Type.String({ format: 'date-time', description: 'Modification date' }),
    updatedBy: Type.Optional(UserInfoSchema),
    url: Type.String({ description: 'URL' }),
  },
  { ref: 'Webhook', description: 'Webhook information' },
)

export type Webhook = Static<typeof WebhookSchema>

export const RoomWebhookSchema = Type.Object(
  {
    isAssigned: Type.Boolean({
      description: 'Determines whether webhook is assigned to the room.',
    }),
    webhook: WebhookSchema,
  },
  { ref: 'RoomWebhook', description: 'Webhook information' },
)

export type RoomWebhook = Static<typeof RoomWebhookSchema>

export const RoomWebhookAssignmentSchema = Type.Object(
  {
    isAssigned: Type.Boolean({
      description: 'Determines whether webhook is assigned to the room.',
    }),
    webhookId: Type.Integer({ description: 'Webhook ID' }),
  },
  { ref: 'RoomWebhookAssignment', description: 'Request model for handling webhook assignments' },
)

export type RoomWebhookAssignment = Static<typeof RoomWebhookAssignmentSchema>

export const RoomWebhookListSchema = Type.Object(
  { items: Type.Array(RoomWebhookSchema, { description: 'List of webhooks' }), range: RangeSchema },
  { ref: 'RoomWebhookList', description: 'List of webhooks' },
)

export type RoomWebhookList = Static<typeof RoomWebhookListSchema>

export const S3ConfigSchema = Type.Object(
  {
    accessKeyDefined: Type.Boolean({ description: 'Determines whether Access Key ID is defined' }),
    bucketName: Type.Optional(
      Type.String({
        description:
          '&#128679; Deprecated since v4.24.0\n\nS3 bucket name\n\nuse `bucketUrl` instead',
        deprecated: true,
      }),
    ),
    bucketUrl: Type.String({ description: 'S3 object storage bucket URL' }),
    endpointUrl: Type.Optional(
      Type.String({
        description:
          '&#128679; Deprecated since v4.24.0\n\nS3 object storage endpoint URL\n\nuse `bucketUrl` instead',
        deprecated: true,
      }),
    ),
    region: Type.Optional(Type.String({ description: 'S3 region' })),
    secretKeyDefined: Type.Boolean({
      description: 'Determines whether Access Secret Key is defined',
    }),
  },
  { ref: 'S3Config', description: 'S3 configuration' },
)

export type S3Config = Static<typeof S3ConfigSchema>

export const S3ConfigCreateRequestSchema = Type.Object(
  {
    accessKey: Type.String({ description: 'Access Key ID' }),
    bucketName: Type.Optional(
      Type.String({
        description:
          '&#128679; Deprecated since v4.24.0\n\nS3 bucket name\n\nuse `bucketUrl` instead',
        deprecated: true,
      }),
    ),
    bucketUrl: Type.Optional(Type.String({ description: 'S3 object storage bucket URL' })),
    endpointUrl: Type.Optional(
      Type.String({
        description:
          '&#128679; Deprecated since v4.24.0\n\nS3 object storage endpoint URL\n\nuse `bucketUrl` instead',
        deprecated: true,
      }),
    ),
    region: Type.Optional(Type.String({ description: 'S3 region' })),
    secretKey: Type.String({ description: 'Secret Access Key' }),
  },
  { ref: 'S3ConfigCreateRequest', description: 'Request model for creating a S3 configuration' },
)

export type S3ConfigCreateRequest = Static<typeof S3ConfigCreateRequestSchema>

export const S3ConfigUpdateRequestSchema = Type.Object(
  {
    accessKey: Type.Optional(Type.String({ description: 'Access Key ID' })),
    bucketName: Type.Optional(
      Type.String({
        description:
          '&#128679; Deprecated since v4.24.0\n\nS3 bucket name\n\nuse `bucketUrl` instead',
        deprecated: true,
      }),
    ),
    bucketUrl: Type.Optional(Type.String({ description: 'S3 object storage bucket URL' })),
    endpointUrl: Type.Optional(
      Type.String({
        description:
          '&#128679; Deprecated since v4.24.0\n\nS3 object storage endpoint URL\n\nuse `bucketUrl` instead',
        deprecated: true,
      }),
    ),
    region: Type.Optional(Type.String({ description: 'S3 region' })),
    secretKey: Type.Optional(Type.String({ description: 'Secret Access Key' })),
  },
  { ref: 'S3ConfigUpdateRequest', description: 'Request model for updating a S3 configuration' },
)

export type S3ConfigUpdateRequest = Static<typeof S3ConfigUpdateRequestSchema>

export const S3FileUploadStatusSchema = Type.Object(
  {
    errorDetails: Type.Optional(ErrorResponseSchema),
    node: Type.Optional(NodeSchema),
    status: Type.String({
      description:
        'S3 file upload status:\n\n* `transfer` - upload in progress\n\n* `finishing` - completing file upload\n\n* `done` - file upload successully done\n\n* `error` - an error occurred while file upload',
    }),
  },
  { ref: 'S3FileUploadStatus', description: 'S3 file upload status information' },
)

export type S3FileUploadStatus = Static<typeof S3FileUploadStatusSchema>

export const S3ShareUploadStatusSchema = Type.Object(
  {
    errorDetails: Type.Optional(ErrorResponseSchema),
    fileName: Type.String({ description: 'File name' }),
    size: Type.Optional(Type.Integer({ description: 'File size in byte' })),
    status: Type.String({
      description:
        'S3 file upload status:\n\n* `transfer` - upload in progress\n\n* `finishing` - completing file upload\n\n* `done` - file upload successully done\n\n* `error` - an error occurred while file upload',
    }),
  },
  { ref: 'S3ShareUploadStatus', description: 'S3 file upload status information' },
)

export type S3ShareUploadStatus = Static<typeof S3ShareUploadStatusSchema>

export const S3TagSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'S3 tag ID' })),
    isMandatory: Type.Optional(
      Type.Boolean({ description: 'Determines whether S3 is mandatory or not', default: false }),
    ),
    key: Type.Optional(Type.String({ description: 'S3 tag key' })),
    value: Type.Optional(Type.String({ description: 'S3 tag value' })),
  },
  { ref: 'S3Tag', description: 'S3 tag information' },
)

export type S3Tag = Static<typeof S3TagSchema>

export const S3TagCreateRequestSchema = Type.Object(
  {
    isMandatory: Type.Optional(
      Type.Boolean({ description: 'Determines whether S3 is mandatory or not', default: false }),
    ),
    key: Type.String({ description: 'S3 tag key' }),
    value: Type.String({ description: 'S3 tag value' }),
  },
  { ref: 'S3TagCreateRequest', description: 'Request model for creating a S3 tag' },
)

export type S3TagCreateRequest = Static<typeof S3TagCreateRequestSchema>

export const S3TagIdsSchema = Type.Object(
  {
    ids: Type.Array(Type.Integer({ description: 'List of S3 tag IDs' }), {
      description: 'List of S3 tag IDs',
    }),
  },
  { ref: 'S3TagIds', description: 'List of S3 tag IDs' },
)

export type S3TagIds = Static<typeof S3TagIdsSchema>

export const S3TagListSchema = Type.Object(
  { items: Type.Optional(Type.Array(S3TagSchema, { description: 'List of configured S3 tags' })) },
  { ref: 'S3TagList', description: 'List of S3 tags' },
)

export type S3TagList = Static<typeof S3TagListSchema>

export const SdsServerTimeSchema = Type.Object(
  { time: Type.Optional(Type.String({ format: 'date-time', description: 'DRACOON server time' })) },
  { ref: 'SdsServerTime', description: 'DRACOON server time' },
)

export type SdsServerTime = Static<typeof SdsServerTimeSchema>

export const SoftwareVersionDataSchema = Type.Object(
  {
    buildDate: Type.String({ format: 'date-time', description: 'Build date' }),
    isDracoonCloud: Type.Optional(
      Type.Boolean({
        description:
          '&#128640; Since v4.24.0\n\nDetermines if the DRACOON Core is deployed in the cloud environment',
      }),
    ),
    restApiVersion: Type.String({ description: 'REST API version' }),
    scmRevisionNumber: Type.String({ description: 'Revision number' }),
    sdsServerVersion: Type.String({ description: 'DRACOON server version' }),
  },
  { ref: 'SoftwareVersionData', description: 'Software version information' },
)

export type SoftwareVersionData = Static<typeof SoftwareVersionDataSchema>

export const SubscribedDownloadShareSchema = Type.Object(
  {
    authParentId: Type.Optional(Type.Integer({ description: 'Auth parent room ID' })),
    id: Type.Integer({ description: 'Share ID' }),
  },
  { ref: 'SubscribedDownloadShare', description: 'Subscribed download share information' },
)

export type SubscribedDownloadShare = Static<typeof SubscribedDownloadShareSchema>

export const SubscribedDownloadShareListSchema = Type.Object(
  {
    items: Type.Array(SubscribedDownloadShareSchema, {
      description: 'List of subscribed download shares',
    }),
    range: RangeSchema,
  },
  { ref: 'SubscribedDownloadShareList', description: 'List of subscribed download shares' },
)

export type SubscribedDownloadShareList = Static<typeof SubscribedDownloadShareListSchema>

export const SubscribedNodeSchema = Type.Object(
  {
    authParentId: Type.Optional(Type.Integer({ description: 'Auth parent room ID' })),
    id: Type.Integer({ description: 'Node ID' }),
    type: Type.Optional(
      Type.Union([Type.Literal('room'), Type.Literal('folder'), Type.Literal('file')], {
        description: 'Node type',
      }),
    ),
  },
  { ref: 'SubscribedNode', description: 'Subscribed node information' },
)

export type SubscribedNode = Static<typeof SubscribedNodeSchema>

export const SubscribedNodeListSchema = Type.Object(
  {
    items: Type.Array(SubscribedNodeSchema, { description: 'List of subscribed nodes' }),
    range: RangeSchema,
  },
  { ref: 'SubscribedNodeList', description: 'List of subscribed nodes' },
)

export type SubscribedNodeList = Static<typeof SubscribedNodeListSchema>

export const SubscribedUploadShareSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Share ID' }),
    targetNodeId: Type.Optional(Type.Integer({ description: 'Target room or folder ID' })),
  },
  { ref: 'SubscribedUploadShare', description: 'Subscribed upload share information' },
)

export type SubscribedUploadShare = Static<typeof SubscribedUploadShareSchema>

export const SubscribedUploadShareListSchema = Type.Object(
  {
    items: Type.Array(SubscribedUploadShareSchema, {
      description: 'List of subscribed upload shares',
    }),
    range: RangeSchema,
  },
  { ref: 'SubscribedUploadShareList', description: 'List of subscribed upload shares' },
)

export type SubscribedUploadShareList = Static<typeof SubscribedUploadShareListSchema>

export const SubscriptionPlanRequestSchema = Type.Object(
  { subscriptionPlanId: Type.Integer({ description: 'subscription plan id' }) },
  { ref: 'SubscriptionPlanRequest' },
)

export type SubscriptionPlanRequest = Static<typeof SubscriptionPlanRequestSchema>

export const SubscriptionPlanResponseSchema = Type.Object(
  { subscriptionPlanId: Type.Integer({ description: 'subscription plan id' }) },
  { ref: 'SubscriptionPlanResponse' },
)

export type SubscriptionPlanResponse = Static<typeof SubscriptionPlanResponseSchema>

export const SyslogConfigSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ description: 'Is syslog enabled?' })),
    host: Type.Optional(Type.String({ description: 'Syslog server (IP or FQDN)' })),
    logIpEnabled: Type.Optional(
      Type.Boolean({ description: 'Determines whether user’s IP address is logged.' }),
    ),
    port: Type.Optional(Type.Integer({ description: 'Syslog server port' })),
    protocol: Type.Optional(
      Type.Union([Type.Literal('TCP'), Type.Literal('UDP')], {
        description: 'Protocol to connect to syslog server',
      }),
    ),
  },
  { ref: 'SyslogConfig', description: 'Syslog settings' },
)

export type SyslogConfig = Static<typeof SyslogConfigSchema>

export const SystemDefaultsSchema = Type.Object(
  {
    downloadShareDefaultExpirationPeriod: Type.Optional(
      Type.Integer({ description: 'Default expiration period for Download Shares in days.' }),
    ),
    fileDefaultExpirationPeriod: Type.Optional(
      Type.Integer({ description: 'Default expiration period for all uploaded files in days.' }),
    ),
    hideLoginInputFields: Type.Optional(
      Type.Boolean({
        description:
          '&#128679; Deprecated since v4.42.0\n\nDefines if login fields should be hidden',
        deprecated: true,
      }),
    ),
    languageDefault: Type.Optional(
      Type.String({ description: 'Define which language should be default.' }),
    ),
    nonmemberViewerDefault: Type.Optional(
      Type.Boolean({
        description:
          '&#128640; Since v4.12.0\n\nDefines if new users get the role Non Member Viewer by default',
      }),
    ),
    uploadShareDefaultExpirationPeriod: Type.Optional(
      Type.Integer({ description: 'Default expiration period for Upload Shares in days.' }),
    ),
  },
  { ref: 'SystemDefaults', description: 'System defaults' },
)

export type SystemDefaults = Static<typeof SystemDefaultsSchema>

export const SystemInfoSchema = Type.Object(
  {
    authMethods: Type.Array(AuthMethodSchema, {
      description:
        '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
      deprecated: true,
    }),
    hideLoginInputFields: Type.Boolean({
      description: '&#128679; Deprecated since v4.42.0\n\nDefines if login fields should be hidden',
      deprecated: true,
    }),
    languageDefault: Type.String({
      description: 'System default language\n\ncf. [RFC 5646](https://tools.ietf.org/html/rfc5646)',
    }),
    s3EnforceDirectUpload: Type.Boolean({
      description:
        '&#128640; Since v4.15.0\n\nDetermines whether S3 direct upload is enforced or not',
    }),
    s3Hosts: Type.Array(Type.String({ description: 'List of S3 Hosts for CSP header' }), {
      description: '&#128640; Since v4.14.0\n\nList of S3 Hosts for CSP header',
    }),
    useS3Storage: Type.Boolean({
      description: '&#128640; Since v4.21.0\n\nDefines if S3 is used as storage backend',
    }),
  },
  {
    ref: 'SystemInfo',
    description: 'System information (default language and authentication methods)',
  },
)

export type SystemInfo = Static<typeof SystemInfoSchema>

export const TestActiveDirectoryConfigRequestSchema = Type.Object(
  {
    ldapUsersDomain: Type.String({
      description: 'Search scope of Active Directory; only users below this node can log on.',
    }),
    serverAdminName: Type.String({
      description: 'Distinguished Name (DN) of Active Directory administrative account',
    }),
    serverAdminPassword: Type.String({
      description: 'Password of Active Directory administrative account',
    }),
    serverIp: Type.String({ description: 'IPv4 or IPv6 address or host name' }),
    serverPort: Type.Integer({ description: 'Port' }),
    sslFingerPrint: Type.Optional(
      Type.String({
        description:
          'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
      }),
    ),
    useLdaps: Type.Optional(
      Type.Boolean({
        description: 'Determines whether LDAPS should be used instead of plain LDAP.',
        default: false,
      }),
    ),
  },
  {
    ref: 'TestActiveDirectoryConfigRequest',
    description: 'Request model for testing connection for Active Directory configuration',
  },
)

export type TestActiveDirectoryConfigRequest = Static<typeof TestActiveDirectoryConfigRequestSchema>

export const TestActiveDirectoryConfigResponseSchema = Type.Object(
  {
    ldapUsersDomain: Type.String({
      description: 'Search scope of Active Directory; only users below this node can log on.',
    }),
    serverAdminName: Type.String({
      description: 'Distinguished Name (DN) of Active Directory administrative account',
    }),
    serverAdminPassword: Type.String({
      description: 'Password of Active Directory administrative account',
    }),
    serverIp: Type.String({ description: 'IPv4 or IPv6 address or host name' }),
    serverPort: Type.Integer({ description: 'Port' }),
    sslFingerPrint: Type.Optional(
      Type.String({
        description:
          'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
      }),
    ),
    useLdaps: Type.Boolean({
      description: 'Determines whether LDAPS should be used instead of plain LDAP.',
    }),
  },
  {
    ref: 'TestActiveDirectoryConfigResponse',
    description: 'Response model for testing connection for Active Directory configuration',
  },
)

export type TestActiveDirectoryConfigResponse = Static<
  typeof TestActiveDirectoryConfigResponseSchema
>

export const ThirdPartyDependenciesDataSchema = Type.Object(
  {
    artifactId: Type.String({ description: 'Third party dependencies artifactId' }),
    description: Type.String({ description: 'Third party dependencies description' }),
    groupId: Type.String({ description: 'Third party dependencies groupId' }),
    id: Type.String({ description: 'Third party dependencies id' }),
    licenses: Type.Array(Type.String({ description: 'Third party dependencies licenses type' }), {
      description: 'Third party dependencies licenses type',
    }),
    name: Type.String({ description: 'Third party dependencies name' }),
    type: Type.String({ description: 'Third party dependencies type' }),
    url: Type.String({ description: 'Third party dependencies url' }),
    version: Type.String({ description: 'Third party dependencies version' }),
  },
  { ref: 'ThirdPartyDependenciesData', description: 'Third-party dependency information' },
)

export type ThirdPartyDependenciesData = Static<typeof ThirdPartyDependenciesDataSchema>

export const TotpSetupResponseSchema = Type.Object(
  {
    id: Type.Integer({ description: 'ID' }),
    otpUri: Type.String({
      description: 'URI containing secret key, issuer and account information',
    }),
    qrCode: Type.String({ description: 'TOTP data URL (QR Code)' }),
    secret: Type.String({ description: 'Secret key used for setup of TOTP authentication' }),
  },
  { ref: 'TotpSetupResponse', description: 'Contains QR code URL and OTP URI for TOTP setup' },
)

export type TotpSetupResponse = Static<typeof TotpSetupResponseSchema>

export const UpdateActiveDirectoryConfigRequestSchema = Type.Object(
  {
    adExportGroup: Type.Optional(
      Type.String({
        description:
          'If `userImport` is set to `true`,\n\nthe user must be member of this Active Directory group to receive a newly created DRACOON account.',
      }),
    ),
    alias: Type.Optional(
      Type.String({ description: 'Unique name for an Active Directory configuration' }),
    ),
    createHomeFolder: Type.Optional(
      Type.Boolean({
        description:
          "DEPRECATED, will be ignored\n\nDetermines whether a room is created for each user that is created by automatic import (like a home folder).\n\nRoom's name will equal the user's login name.",
        default: false,
      }),
    ),
    homeFolderParent: Type.Optional(
      Type.Integer({
        description:
          'DEPRECATED, will be ignored\n\nID of the room in which the individual rooms for users will be created.',
      }),
    ),
    ldapUsersDomain: Type.Optional(
      Type.String({
        description: 'Search scope of Active Directory; only users below this node can log on.',
      }),
    ),
    sdsImportGroup: Type.Optional(
      Type.Integer({
        description:
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
      }),
    ),
    serverAdminName: Type.Optional(
      Type.String({
        description: 'Distinguished Name (DN) of Active Directory administrative account',
      }),
    ),
    serverAdminPassword: Type.Optional(
      Type.String({ description: 'Password of Active Directory administrative account' }),
    ),
    serverIp: Type.Optional(Type.String({ description: 'IPv4 or IPv6 address or host name' })),
    serverPort: Type.Optional(Type.Integer({ description: 'Port' })),
    sslFingerPrint: Type.Optional(
      Type.String({
        description:
          'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
      }),
    ),
    useLdaps: Type.Optional(
      Type.Boolean({
        description: 'Determines whether LDAPS should be used instead of plain LDAP.',
      }),
    ),
    userFilter: Type.Optional(
      Type.String({
        description: 'Name of Active Directory attribute that is used as login name.',
      }),
    ),
    userImport: Type.Optional(
      Type.Boolean({
        description:
          'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
      }),
    ),
  },
  {
    ref: 'UpdateActiveDirectoryConfigRequest',
    description: 'Request model for updating an Active Directory configuration',
  },
)

export type UpdateActiveDirectoryConfigRequest = Static<
  typeof UpdateActiveDirectoryConfigRequestSchema
>

export const UpdateAuthTokenRestrictionsSchema = Type.Object(
  {
    accessTokenValidity: Type.Optional(
      Type.Integer({
        description:
          '&#128640; Since v4.13.0\n\nRestricted OAuth access token validity (in seconds)',
      }),
    ),
    overwriteEnabled: Type.Boolean({
      description: '&#128640; Since v4.13.0\n\nDefines if OAuth token restrictions are enabled',
    }),
    refreshTokenValidity: Type.Optional(
      Type.Integer({
        description:
          '&#128640; Since v4.13.0\n\nRestricted OAuth refresh token validity (in seconds)',
      }),
    ),
  },
  {
    ref: 'UpdateAuthTokenRestrictions',
    description: 'Request model for updating auth token settings',
  },
)

export type UpdateAuthTokenRestrictions = Static<typeof UpdateAuthTokenRestrictionsSchema>

export const UpdateClassificationPoliciesConfigSchema = Type.Object(
  { shareClassificationPolicies: Type.Optional(ShareClassificationPoliciesSchema) },
  { ref: 'UpdateClassificationPoliciesConfig', description: 'Set of classification policies' },
)

export type UpdateClassificationPoliciesConfig = Static<
  typeof UpdateClassificationPoliciesConfigSchema
>

export const UpdateCustomerRequestSchema = Type.Object(
  {
    companyName: Type.Optional(Type.String({ description: 'Company name' })),
    customerContractType: Type.Union(
      [Type.Literal('demo'), Type.Literal('free'), Type.Literal('pay')],
      { description: 'Customer type' },
    ),
    isLocked: Type.Optional(
      Type.Boolean({
        description:
          'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
        default: false,
      }),
    ),
    lockStatus: Type.Optional(
      Type.Boolean({
        description:
          '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
        deprecated: true,
        default: false,
      }),
    ),
    providerCustomerId: Type.Optional(Type.String({ description: 'Provider customer ID' })),
    quotaMax: Type.Optional(
      Type.Integer({
        description:
          'Maximal disc space which can be allocated by customer in bytes. -1 for unlimited',
      }),
    ),
    userMax: Type.Optional(Type.Integer({ description: 'Maximal number of users' })),
    webhooksMax: Type.Optional(
      Type.Integer({ description: '&#128640; Since v4.19.0\n\nMaximal number of webhooks' }),
    ),
  },
  { ref: 'UpdateCustomerRequest', description: 'Request model for updating a customer' },
)

export type UpdateCustomerRequest = Static<typeof UpdateCustomerRequestSchema>

export const UpdateCustomerResponseSchema = Type.Object(
  {
    activationCode: Type.Optional(
      Type.String({
        description:
          '&#128679; Deprecated since v4.8.0\n\nCustomer activation code string:\n\n* valid only for types `free` and `demo`\n\n* for `pay` customers it is empty',
        deprecated: true,
      }),
    ),
    companyName: Type.String({ description: 'Company name' }),
    createdAt: Type.Optional(Type.String({ format: 'date-time', description: 'Creation date' })),
    customerAttributes: Type.Optional(CustomerAttributesSchema),
    customerContractType: Type.Union(
      [Type.Literal('demo'), Type.Literal('free'), Type.Literal('pay')],
      { description: 'Customer type' },
    ),
    customerUuid: Type.String({ description: '&#128640; Since v4.21.0\n\nCustomer UUID' }),
    id: Type.Integer({ description: 'Unique identifier for the customer' }),
    isLocked: Type.Optional(
      Type.Boolean({
        description:
          'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
        default: false,
      }),
    ),
    lockStatus: Type.Optional(
      Type.Boolean({
        description:
          '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
        deprecated: true,
        default: false,
      }),
    ),
    providerCustomerId: Type.Optional(Type.String({ description: 'Provider customer ID' })),
    quotaMax: Type.Integer({
      description:
        'Maximal disc space which can be allocated by customer in bytes. -1 for unlimited',
    }),
    trialDays: Type.Optional(
      Type.Integer({
        description:
          'Number of days left for trial period (relevant only for type `demo`)\n\n(not used)',
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Modification date' }),
    ),
    userMax: Type.Integer({ description: 'Maximal number of users' }),
    webhooksMax: Type.Optional(
      Type.Integer({ description: '&#128640; Since v4.19.0\n\nMaximal number of webhooks' }),
    ),
  },
  { ref: 'UpdateCustomerResponse', description: 'Customer information' },
)

export type UpdateCustomerResponse = Static<typeof UpdateCustomerResponseSchema>

export const UpdateDownloadShareRequestSchema = Type.Object(
  {
    defaultCountry: Type.Optional(
      Type.String({ description: 'Country shorthand symbol (cf. ISO 3166-2)' }),
    ),
    expiration: Type.Optional(ObjectExpirationSchema),
    internalNotes: Type.Optional(
      Type.String({ description: '&#128640; Since v4.11.0\n\nInternal notes' }),
    ),
    maxDownloads: Type.Optional(Type.Integer({ description: 'Max allowed downloads' })),
    name: Type.Optional(Type.String({ description: 'Alias name' })),
    notes: Type.Optional(Type.String({ description: 'User notes' })),
    notifyCreator: Type.Optional(
      Type.Boolean({
        description: '&#128679; Deprecated since v4.20.0\n\nNotify creator on every download.',
        deprecated: true,
      }),
    ),
    password: Type.Optional(
      Type.String({ description: 'Access password, not allowed for encrypted shares' }),
    ),
    receiverLanguage: Type.Optional(
      Type.String({ description: 'Language tag for messages to receiver' }),
    ),
    resetMaxDownloads: Type.Optional(
      Type.Boolean({ description: "Set 'true' to reset 'maxDownloads' for Download Share." }),
    ),
    resetPassword: Type.Optional(
      Type.Boolean({ description: "Set 'true' to reset 'password' for Download Share." }),
    ),
    showCreatorName: Type.Optional(
      Type.Boolean({ description: 'Show creator first and last name.' }),
    ),
    showCreatorUsername: Type.Optional(
      Type.Boolean({ description: 'Show creator email address.' }),
    ),
    textMessageRecipients: Type.Optional(
      Type.Array(Type.String({ description: 'List of recipient FQTNs\n\nE.123 / E.164 Format' }), {
        description: 'List of recipient FQTNs\n\nE.123 / E.164 Format',
      }),
    ),
  },
  { ref: 'UpdateDownloadShareRequest', description: 'Request model for updating a Download Share' },
)

export type UpdateDownloadShareRequest = Static<typeof UpdateDownloadShareRequestSchema>

export const UpdateDownloadSharesBulkRequestSchema = Type.Object(
  {
    expiration: Type.Optional(ObjectExpirationSchema),
    maxDownloads: Type.Optional(Type.Integer({ description: 'Max allowed downloads' })),
    objectIds: Type.Array(Type.Integer({ description: 'List of ids' }), {
      description: 'List of ids',
    }),
    resetMaxDownloads: Type.Optional(
      Type.Boolean({ description: "Set 'true' to reset 'maxDownloads' for Download Share." }),
    ),
    showCreatorName: Type.Optional(
      Type.Boolean({ description: 'Show creator first and last name.' }),
    ),
    showCreatorUsername: Type.Optional(
      Type.Boolean({ description: 'Show creator email address.' }),
    ),
  },
  {
    ref: 'UpdateDownloadSharesBulkRequest',
    description: 'Request model for updating a list of Download Shares',
  },
)

export type UpdateDownloadSharesBulkRequest = Static<typeof UpdateDownloadSharesBulkRequestSchema>

export const UpdateEncryptionPasswordPoliciesSchema = Type.Object(
  {
    characterRules: Type.Optional(CharacterRulesSchema),
    minLength: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 1024,
        description: 'Minimum number of characters a password must contain',
      }),
    ),
    rejectKeyboardPatterns: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
      }),
    ),
    rejectUserInfo: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
      }),
    ),
  },
  {
    ref: 'UpdateEncryptionPasswordPolicies',
    description: 'Request model for updating encryption password policies',
  },
)

export type UpdateEncryptionPasswordPolicies = Static<typeof UpdateEncryptionPasswordPoliciesSchema>

export const UpdateEventlogConfigSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ description: 'Is eventlog enabled?' })),
    logIpEnabled: Type.Optional(
      Type.Boolean({ description: 'Determines whether user’s IP address is logged.' }),
    ),
    retentionPeriod: Type.Optional(
      Type.Integer({
        description:
          'Retention period (in days) of event log entries.\n\nAfter that period, all entries are deleted.\n\nRecommended value: 7',
      }),
    ),
  },
  { ref: 'UpdateEventlogConfig', description: 'Request model for updating eventlog settings' },
)

export type UpdateEventlogConfig = Static<typeof UpdateEventlogConfigSchema>

export const UpdateFavoritesBulkRequestSchema = Type.Object(
  {
    isFavorite: Type.Boolean({
      description:
        'Sets the favorite attribute to true or false on each file in an array of nodes.',
    }),
    objectIds: Type.Array(Type.Integer({ description: 'List of ids' }), {
      description: 'List of ids',
    }),
  },
  { ref: 'UpdateFavoritesBulkRequest', description: 'Request model for updating favorites' },
)

export type UpdateFavoritesBulkRequest = Static<typeof UpdateFavoritesBulkRequestSchema>

export const UpdateFileRequestSchema = Type.Object(
  {
    classification: Type.Optional(
      Type.Integer({
        description:
          'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential',
      }),
    ),
    expiration: Type.Optional(ObjectExpirationSchema),
    name: Type.Optional(Type.String({ description: 'File name' })),
    notes: Type.Optional(Type.String({ description: 'User notes\n\nUse empty string to remove.' })),
    timestampCreation: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
    timestampModification: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
  },
  { ref: 'UpdateFileRequest', description: "Request model for updating file's metadata" },
)

export type UpdateFileRequest = Static<typeof UpdateFileRequestSchema>

export const UpdateFilesBulkRequestSchema = Type.Object(
  {
    classification: Type.Optional(
      Type.Integer({
        description:
          'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential',
      }),
    ),
    expiration: Type.Optional(ObjectExpirationSchema),
    objectIds: Type.Array(Type.Integer({ description: 'List of ids' }), {
      description: 'List of ids',
    }),
  },
  { ref: 'UpdateFilesBulkRequest', description: 'Request model for updating files' },
)

export type UpdateFilesBulkRequest = Static<typeof UpdateFilesBulkRequestSchema>

export const UpdateFolderRequestSchema = Type.Object(
  {
    classification: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)], {
        description:
          '&#128640; Since v4.30.0\n\nClassification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Folder name' })),
    notes: Type.Optional(Type.String({ description: 'User notes\n\nUse empty string to remove.' })),
    timestampCreation: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
    timestampModification: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
  },
  { ref: 'UpdateFolderRequest', description: "Request model for updating folder's metadata" },
)

export type UpdateFolderRequest = Static<typeof UpdateFolderRequestSchema>

export const UpdateGeneralSettingsSchema = Type.Object(
  {
    authTokenRestrictions: Type.Optional(UpdateAuthTokenRestrictionsSchema),
    cryptoEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Activation status of client-side encryption.\n\nCan only be enabled once; disabling is not possible.',
      }),
    ),
    emailNotificationButtonEnabled: Type.Optional(
      Type.Boolean({ description: 'Enable email notification button' }),
    ),
    eulaEnabled: Type.Optional(
      Type.Boolean({ description: 'Each user has to confirm the EULA at first login.' }),
    ),
    hideLoginInputFields: Type.Optional(
      Type.Boolean({
        description:
          '&#128679; Deprecated since v4.13.0\n\nDefines if login fields should be hidden',
        deprecated: true,
      }),
    ),
    mediaServerEnabled: Type.Optional(
      Type.Boolean({
        description:
          '&#128679; Deprecated since v4.12.0\n\nDetermines if the media server is enabled',
        deprecated: true,
      }),
    ),
    s3TagsEnabled: Type.Optional(
      Type.Boolean({ description: '&#128640; Since v4.9.0\n\nDefines if S3 tags are enabled' }),
    ),
    sharePasswordSmsEnabled: Type.Optional(
      Type.Boolean({ description: 'Allow sending of share passwords via SMS' }),
    ),
    weakPasswordEnabled: Type.Optional(
      Type.Boolean({
        description:
          '&#128679; Deprecated since v4.14.0\n\nAllow weak password\n\n* A weak password has to fulfill the following criteria:\n\n   * is at least 8 characters long\n\n   * contains letters and numbers\n\n* A strong password has to fulfill the following criteria in addition:\n\n   * contains at least one special character\n\n   * contains upper and lower case characters\n\nPlease use `PUT /system/config/policies/passwords` API to change configured password policies.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'UpdateGeneralSettings', description: 'Request model for updating general settings' },
)

export type UpdateGeneralSettings = Static<typeof UpdateGeneralSettingsSchema>

export const UpdateGroupRequestSchema = Type.Object(
  {
    expiration: Type.Optional(ObjectExpirationSchema),
    name: Type.Optional(Type.String({ description: 'Group name' })),
  },
  { ref: 'UpdateGroupRequest', description: "Request model for updating group's metadata" },
)

export type UpdateGroupRequest = Static<typeof UpdateGroupRequestSchema>

export const UpdateGuestUsersPoliciesConfigSchema = Type.Object(
  {
    isInviteUsersEnabled: Type.Boolean({
      description: 'Determines whether the invite of users to rooms is enabled.',
    }),
  },
  { ref: 'UpdateGuestUsersPoliciesConfig', description: 'Set of guest user policies' },
)

export type UpdateGuestUsersPoliciesConfig = Static<typeof UpdateGuestUsersPoliciesConfigSchema>

export const UpdateLoginPasswordPoliciesSchema = Type.Object(
  {
    characterRules: Type.Optional(CharacterRulesSchema),
    enforceLoginPasswordChange: Type.Optional(
      Type.Boolean({
        description:
          '&#128679; Deprecated since v4.24.0\n\nDetermines whether a login password change should be enforced for all users\n\nOnly takes effect, if login password policies get stricter',
        deprecated: true,
        default: false,
      }),
    ),
    minLength: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 1024,
        description: 'Minimum number of characters a password must contain',
      }),
    ),
    numberOfArchivedPasswords: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 10,
        description:
          'Number of passwords to archive\n\n(must be between `0` and `10`; `0` means that password history is disabled)',
      }),
    ),
    passwordExpiration: Type.Optional(PasswordExpirationSchema),
    rejectDictionaryWords: Type.Optional(
      Type.Boolean({
        description: 'Determines whether a password must NOT contain word(s) from a dictionary',
      }),
    ),
    rejectKeyboardPatterns: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
      }),
    ),
    rejectUserInfo: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
      }),
    ),
    userLockout: Type.Optional(UserLockoutSchema),
  },
  {
    ref: 'UpdateLoginPasswordPolicies',
    description: 'Request model for updating login password policies',
  },
)

export type UpdateLoginPasswordPolicies = Static<typeof UpdateLoginPasswordPoliciesSchema>

export const UpdateMfaPoliciesConfigSchema = Type.Object(
  {
    isMfaEnforced: Type.Boolean({
      description: 'Determines whether multi-factor authentication is enforced',
    }),
  },
  { ref: 'UpdateMfaPoliciesConfig', description: 'Set of multi-factor authentication policies' },
)

export type UpdateMfaPoliciesConfig = Static<typeof UpdateMfaPoliciesConfigSchema>

export const UpdateOAuthClientRequestSchema = Type.Object(
  {
    accessTokenValidity: Type.Optional(
      Type.Integer({ description: 'Validity of the access token in seconds.' }),
    ),
    approvalValidity: Type.Optional(
      Type.Integer({
        description: '&#128640; Since v4.22.0\n\nValidity of the approval interval in seconds.',
      }),
    ),
    clientName: Type.Optional(
      Type.String({
        description: 'Name, which is shown at the client configuration and authorization.',
      }),
    ),
    clientSecret: Type.Optional(
      Type.String({ description: 'Secret, which client uses at authentication.' }),
    ),
    clientType: Type.Optional(
      Type.Union([Type.Literal('confidential'), Type.Literal('public')], {
        description: 'Determines whether client is a confidential or public client.',
      }),
    ),
    grantTypes: Type.Union(
      [
        Type.Literal('authorization_code'),
        Type.Literal('client_credentials'),
        Type.Literal('implicit'),
        Type.Literal('password'),
        Type.Literal('refresh_token'),
      ],
      {
        description:
          'Authorized grant types\n\n* `authorization_code`\n\n* `implicit`\n\n* `password`\n\n* `client_credentials`\n\n* `refresh_token`\n\n\n\ncf. [RFC 6749](https://tools.ietf.org/html/rfc6749)',
      },
    ),
    isEnabled: Type.Optional(
      Type.Boolean({ description: 'Determines whether client is enabled.' }),
    ),
    redirectUris: Type.Optional(
      Type.Array(
        Type.String({ description: 'URIs, to which a user is redirected after authorization.' }),
        { description: 'URIs, to which a user is redirected after authorization.' },
      ),
    ),
    refreshTokenValidity: Type.Optional(
      Type.Integer({ description: 'Validity of the refresh token in seconds.' }),
    ),
  },
  { ref: 'UpdateOAuthClientRequest', description: 'Request model for updating an OAuth client' },
)

export type UpdateOAuthClientRequest = Static<typeof UpdateOAuthClientRequestSchema>

export const UpdateOpenIdIdpConfigRequestSchema = Type.Object(
  {
    authorizationEndPointUrl: Type.Optional(
      Type.String({ description: 'URL of the authorization endpoint' }),
    ),
    clientId: Type.Optional(Type.String({ description: 'ID of the OpenID client' })),
    clientSecret: Type.Optional(
      Type.String({ description: 'Secret, which client uses at authentication.' }),
    ),
    fallbackMappingClaim: Type.Optional(
      Type.String({
        description: 'Name of the claim which is used for the user mapping fallback.',
      }),
    ),
    flow: Type.Optional(
      Type.Union([Type.Literal('authorization_code'), Type.Literal('hybrid')], {
        description: '&#128640; Since v4.11.0\n\nFlow, which is used at authentication',
      }),
    ),
    issuer: Type.Optional(
      Type.String({
        description: 'Issuer identifier of the IDP\n\nThe value is a case sensitive URL.',
      }),
    ),
    jwksEndPointUrl: Type.Optional(Type.String({ description: 'URL of the JWKS endpoint' })),
    mappingClaim: Type.Optional(
      Type.String({ description: 'Name of the claim which is used for the user mapping.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the IDP' })),
    pkceChallengeMethod: Type.Optional(
      Type.String({
        description:
          'PKCE code challenge method.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
      }),
    ),
    pkceEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether PKCE is enabled.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
        default: false,
      }),
    ),
    redirectUris: Type.Optional(
      Type.Array(
        Type.String({ description: 'URIs, to which a user is redirected after authorization.' }),
        { description: 'URIs, to which a user is redirected after authorization.' },
      ),
    ),
    resetFallbackMappingClaim: Type.Optional(
      Type.Boolean({ description: 'Set `true` to reset `fallbackMappingClaim`.' }),
    ),
    scopes: Type.Optional(
      Type.Array(
        Type.String({
          description:
            'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
        }),
        {
          description:
            'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
        },
      ),
    ),
    tokenEndPointUrl: Type.Optional(Type.String({ description: 'URL of the token endpoint' })),
    userImportEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
        default: false,
      }),
    ),
    userImportGroup: Type.Optional(
      Type.Integer({
        description:
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
      }),
    ),
    userInfoEndPointUrl: Type.Optional(
      Type.String({ description: 'URL of the user info endpoint' }),
    ),
    userInfoSource: Type.Optional(
      Type.Union([Type.Literal('user_info_endpoint'), Type.Literal('id_token')], {
        description:
          '&#128640; Since v4.23.0\n\nSource, which is used to get user information at the import or update of a user.',
      }),
    ),
    userManagementUrl: Type.Optional(
      Type.String({ description: 'URL of the user management UI.\n\nUse empty string to remove.' }),
    ),
    userUpdateEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Determines if the DRACOON account is updated with data from AD / IDP.\n\nFor OpenID Connect, the scopes `email` and `profile` are needed.',
        default: false,
      }),
    ),
  },
  {
    ref: 'UpdateOpenIdIdpConfigRequest',
    description: 'Request model for updating an OpenID Connect IDP configuration',
  },
)

export type UpdateOpenIdIdpConfigRequest = Static<typeof UpdateOpenIdIdpConfigRequestSchema>

export const UpdateSharesPasswordPoliciesSchema = Type.Object(
  {
    characterRules: Type.Optional(CharacterRulesSchema),
    minLength: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 1024,
        description: 'Minimum number of characters a password must contain',
      }),
    ),
    rejectDictionaryWords: Type.Optional(
      Type.Boolean({
        description: 'Determines whether a password must NOT contain word(s) from a dictionary',
      }),
    ),
    rejectKeyboardPatterns: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
      }),
    ),
    rejectUserInfo: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
      }),
    ),
  },
  {
    ref: 'UpdateSharesPasswordPolicies',
    description: 'Request model for updating shares password policies',
  },
)

export type UpdateSharesPasswordPolicies = Static<typeof UpdateSharesPasswordPoliciesSchema>

export const UpdatePasswordPoliciesConfigSchema = Type.Object(
  {
    encryptionPasswordPolicies: Type.Optional(UpdateEncryptionPasswordPoliciesSchema),
    loginPasswordPolicies: Type.Optional(UpdateLoginPasswordPoliciesSchema),
    sharesPasswordPolicies: Type.Optional(UpdateSharesPasswordPoliciesSchema),
  },
  {
    ref: 'UpdatePasswordPoliciesConfig',
    description: 'Request model for updating a set of password policies',
  },
)

export type UpdatePasswordPoliciesConfig = Static<typeof UpdatePasswordPoliciesConfigSchema>

export const UpdateRoomRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name' })),
    notes: Type.Optional(Type.String({ description: 'User notes\n\nUse empty string to remove.' })),
    quota: Type.Optional(Type.Integer({ description: 'Quota in byte' })),
    timestampCreation: Type.Optional(
      Type.String({
        format: 'date-time',
        description: '&#128640; Since v4.22.0\n\nTime the node was created on external file system',
      }),
    ),
    timestampModification: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system',
      }),
    ),
  },
  { ref: 'UpdateRoomRequest', description: "Request model for updating room's metadata" },
)

export type UpdateRoomRequest = Static<typeof UpdateRoomRequestSchema>

export const UpdateRoomWebhookRequestSchema = Type.Object(
  {
    items: Type.Array(RoomWebhookAssignmentSchema, {
      description: 'Assign a webhook to a room to use it for node actions within the room ',
    }),
  },
  {
    ref: 'UpdateRoomWebhookRequest',
    description: 'Request model for handling webhook assignments',
  },
)

export type UpdateRoomWebhookRequest = Static<typeof UpdateRoomWebhookRequestSchema>

export const UpdateSubscriptionsBulkRequestSchema = Type.Object(
  {
    isSubscribed: Type.Boolean({
      description: 'Creates or deletes a subscription on each item in an array of objects.',
    }),
    objectIds: Type.Array(Type.Integer({ description: 'List of ids' }), {
      description: 'List of ids',
    }),
  },
  {
    ref: 'UpdateSubscriptionsBulkRequest',
    description: 'Request model for updating subscriptions',
  },
)

export type UpdateSubscriptionsBulkRequest = Static<typeof UpdateSubscriptionsBulkRequestSchema>

export const UpdateSyslogConfigSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ description: 'Is syslog enabled?' })),
    host: Type.Optional(Type.String({ description: 'Syslog server (IP or FQDN)' })),
    logIpEnabled: Type.Optional(
      Type.Boolean({ description: 'Determines whether user’s IP address is logged.' }),
    ),
    port: Type.Optional(Type.Integer({ description: 'Syslog server port' })),
    protocol: Type.Optional(
      Type.Union([Type.Literal('TCP'), Type.Literal('UDP')], {
        description: 'Protocol to connect to syslog server',
      }),
    ),
  },
  { ref: 'UpdateSyslogConfig', description: 'Request model for updating syslog settings' },
)

export type UpdateSyslogConfig = Static<typeof UpdateSyslogConfigSchema>

export const UpdateSystemDefaultsSchema = Type.Object(
  {
    downloadShareDefaultExpirationPeriod: Type.Optional(
      Type.Integer({ description: 'Default expiration period for Download Shares in days.' }),
    ),
    fileDefaultExpirationPeriod: Type.Optional(
      Type.Integer({ description: 'Default expiration period for all uploaded files in days.' }),
    ),
    languageDefault: Type.Optional(
      Type.String({ description: 'Define which language should be default.' }),
    ),
    nonmemberViewerDefault: Type.Optional(
      Type.Boolean({
        description:
          '&#128640; Since v4.12.0\n\nDefines if new users get the role Non Member Viewer by default',
      }),
    ),
    uploadShareDefaultExpirationPeriod: Type.Optional(
      Type.Integer({ description: 'Default expiration period for Upload Shares in days.' }),
    ),
  },
  { ref: 'UpdateSystemDefaults', description: 'Request model for updating system defaults' },
)

export type UpdateSystemDefaults = Static<typeof UpdateSystemDefaultsSchema>

export const UpdateUploadShareRequestSchema = Type.Object(
  {
    defaultCountry: Type.Optional(
      Type.String({ description: 'Country shorthand symbol (cf. ISO 3166-2)' }),
    ),
    expiration: Type.Optional(ObjectExpirationSchema),
    filesExpiryPeriod: Type.Optional(
      Type.Integer({ description: 'Number of days after which uploaded files expire' }),
    ),
    internalNotes: Type.Optional(
      Type.String({ description: '&#128640; Since v4.11.0\n\nInternal notes' }),
    ),
    maxSize: Type.Optional(
      Type.Integer({ description: 'Maximal total size of uploaded files (in bytes)' }),
    ),
    maxSlots: Type.Optional(Type.Integer({ description: 'Maximal amount of files to upload' })),
    name: Type.Optional(Type.String({ description: 'Alias name' })),
    notes: Type.Optional(Type.String({ description: 'User notes' })),
    notifyCreator: Type.Optional(
      Type.Boolean({
        description: '&#128679; Deprecated since v4.20.0\n\nNotify creator on every upload.',
        deprecated: true,
      }),
    ),
    password: Type.Optional(Type.String({ description: 'Password' })),
    receiverLanguage: Type.Optional(
      Type.String({ description: 'Language tag for messages to receiver' }),
    ),
    resetFilesExpiryPeriod: Type.Optional(
      Type.Boolean({ description: "Set 'true' to reset 'filesExpiryPeriod' for Upload Share" }),
    ),
    resetMaxSize: Type.Optional(
      Type.Boolean({ description: "Set 'true' to reset 'maxSize' for Upload Share" }),
    ),
    resetMaxSlots: Type.Optional(
      Type.Boolean({ description: "Set 'true' to reset 'maxSlots' for Upload Share" }),
    ),
    resetPassword: Type.Optional(
      Type.Boolean({ description: "Set 'true' to reset 'password' for Upload Share." }),
    ),
    showCreatorName: Type.Optional(
      Type.Boolean({ description: 'Show creator first and last name.' }),
    ),
    showCreatorUsername: Type.Optional(
      Type.Boolean({ description: 'Show creator email address.' }),
    ),
    showUploadedFiles: Type.Optional(
      Type.Boolean({ description: 'Allow display of already uploaded files' }),
    ),
    textMessageRecipients: Type.Optional(
      Type.Array(Type.String({ description: 'List of recipient FQTNs\n\nE.123 / E.164 Format' }), {
        description: 'List of recipient FQTNs\n\nE.123 / E.164 Format',
      }),
    ),
  },
  { ref: 'UpdateUploadShareRequest', description: 'Request model for updating an Upload Share' },
)

export type UpdateUploadShareRequest = Static<typeof UpdateUploadShareRequestSchema>

export const UpdateUploadSharesBulkRequestSchema = Type.Object(
  {
    expiration: Type.Optional(ObjectExpirationSchema),
    filesExpiryPeriod: Type.Optional(
      Type.Integer({ description: 'Number of days after which uploaded files expire' }),
    ),
    maxSize: Type.Optional(
      Type.Integer({ description: 'Maximal total size of uploaded files (in bytes)' }),
    ),
    maxSlots: Type.Optional(Type.Integer({ description: 'Maximal amount of files to upload' })),
    objectIds: Type.Array(Type.Integer({ description: 'List of ids' }), {
      description: 'List of ids',
    }),
    resetFilesExpiryPeriod: Type.Optional(
      Type.Boolean({ description: "Set 'true' to reset 'filesExpiryPeriod' for Upload Share" }),
    ),
    resetMaxSize: Type.Optional(
      Type.Boolean({ description: "Set 'true' to reset 'maxSize' for Upload Share" }),
    ),
    resetMaxSlots: Type.Optional(
      Type.Boolean({ description: "Set 'true' to reset 'maxSlots' for Upload Share" }),
    ),
    showCreatorName: Type.Optional(
      Type.Boolean({ description: 'Show creator first and last name.' }),
    ),
    showCreatorUsername: Type.Optional(
      Type.Boolean({ description: 'Show creator email address.' }),
    ),
    showUploadedFiles: Type.Optional(
      Type.Boolean({ description: 'Allow display of already uploaded files' }),
    ),
  },
  {
    ref: 'UpdateUploadSharesBulkRequest',
    description: 'Request model for updating a list of Download Shares',
  },
)

export type UpdateUploadSharesBulkRequest = Static<typeof UpdateUploadSharesBulkRequestSchema>

export const UpdateUserAccountRequestSchema = Type.Object(
  {
    acceptEULA: Type.Optional(
      Type.Boolean({
        description:
          'Accept EULA\n\nPresent, if EULA is system global active.\n\ncf. `GET system/config/settings/general` - `eulaEnabled`\n\nIf accepted can not be undone.',
      }),
    ),
    email: Type.Optional(Type.String({ description: 'Email ' })),
    firstName: Type.Optional(Type.String({ description: 'User first name' })),
    gender: Type.Optional(
      Type.String({
        description:
          '&#128679; Deprecated since v4.12.0\n\nGender\n\nDo NOT use `gender`! It will be ignored.',
        deprecated: true,
        default: 'n',
      }),
    ),
    language: Type.Optional(
      Type.String({ description: '&#128640; Since v4.20.0\n\nIETF language tag' }),
    ),
    lastName: Type.Optional(Type.String({ description: 'User last name' })),
    login: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.13.0\n\nUser login name',
        deprecated: true,
      }),
    ),
    phone: Type.Optional(Type.String({ description: 'Phone number' })),
    title: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.18.0\n\nJob title',
        deprecated: true,
      }),
    ),
    userName: Type.Optional(Type.String({ description: '&#128640; Since v4.13.0\n\nUsername' })),
  },
  {
    ref: 'UpdateUserAccountRequest',
    description: 'Request model for updating user account information',
  },
)

export type UpdateUserAccountRequest = Static<typeof UpdateUserAccountRequestSchema>

export const UserAuthDataUpdateRequestSchema = Type.Object(
  {
    adConfigId: Type.Optional(Type.Integer({ description: "ID of the user's Active Directory." })),
    login: Type.Optional(Type.String({ description: 'User login name' })),
    method: Type.Optional(
      Type.String({
        description:
          'Authentication method\n\n\n\nAuthentication methods:\n\n* `basic`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`',
      }),
    ),
    oidConfigId: Type.Optional(Type.Integer({ description: "ID of the user's OIDC provider." })),
  },
  { ref: 'UserAuthDataUpdateRequest', description: 'User Authentication Data Update Request' },
)

export type UserAuthDataUpdateRequest = Static<typeof UserAuthDataUpdateRequestSchema>

export const UpdateUserRequestSchema = Type.Object(
  {
    authData: Type.Optional(UserAuthDataUpdateRequestSchema),
    authMethods: Type.Optional(
      Type.Array(UserAuthMethodSchema, {
        description:
          '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
        deprecated: true,
      }),
    ),
    email: Type.Optional(Type.String({ description: 'Email ' })),
    expiration: Type.Optional(ObjectExpirationSchema),
    firstName: Type.Optional(Type.String({ description: 'User first name' })),
    gender: Type.Optional(
      Type.String({
        description:
          '&#128679; Deprecated since v4.12.0\n\nGender\n\nDo NOT use `gender`! It will be ignored.',
        deprecated: true,
        default: 'n',
      }),
    ),
    isLocked: Type.Optional(
      Type.Boolean({
        description:
          'User is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nUser is locked and can not login anymore.',
        default: false,
      }),
    ),
    lastName: Type.Optional(Type.String({ description: 'User last name' })),
    lockStatus: Type.Optional(
      Type.Integer({
        description:
          '&#128679; Deprecated since v4.7.0\n\nUser lock status:\n\n* `0` - locked\n\n* `1` - Web access allowed\n\n* `2` - Web and mobile access allowed\n\n\n\nPlease use `isLocked` instead.',
        deprecated: true,
      }),
    ),
    mfaConfig: Type.Optional(MfaConfigSchema),
    phone: Type.Optional(Type.String({ description: 'Phone number' })),
    receiverLanguage: Type.Optional(Type.String({ description: 'IETF language tag' })),
    title: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.18.0\n\nJob title',
        deprecated: true,
      }),
    ),
    userName: Type.Optional(Type.String({ description: '&#128640; Since v4.13.0\n\nUsername' })),
  },
  { ref: 'UpdateUserRequest', description: "Request model for updating user's metadata" },
)

export type UpdateUserRequest = Static<typeof UpdateUserRequestSchema>

export const UpdateWebhookRequestSchema = Type.Object(
  {
    eventTypeNames: Type.Optional(
      Type.Array(Type.String({ description: 'List of names of event types' }), {
        description: 'List of names of event types',
      }),
    ),
    isEnabled: Type.Optional(Type.Boolean({ description: 'Is enabled' })),
    name: Type.Optional(Type.String({ description: 'Name' })),
    secret: Type.Optional(
      Type.String({ description: 'Secret; used for event message signatures' }),
    ),
    triggerExampleEvent: Type.Optional(
      Type.Boolean({ description: 'If set to true, an example event is being created' }),
    ),
    url: Type.Optional(Type.String({ description: 'URL (must begin with the `HTTPS` scheme)' })),
  },
  { ref: 'UpdateWebhookRequest', description: 'Request model for updating a webhook' },
)

export type UpdateWebhookRequest = Static<typeof UpdateWebhookRequestSchema>

export const UploadShareSchema = Type.Object(
  {
    accessKey: Type.String({ description: 'Share access key to generate secure link' }),
    cntFiles: Type.Optional(
      Type.Integer({ description: 'Total amount of existing files uploaded with this share.' }),
    ),
    cntUploads: Type.Optional(
      Type.Integer({ description: 'Total amount of uploads conducted with this share.' }),
    ),
    createdAt: Type.String({ format: 'date-time', description: 'Creation date' }),
    createdBy: UserInfoSchema,
    dataUrl: Type.Optional(Type.String({ description: 'Upload Share URL' })),
    expireAt: Type.Optional(Type.String({ format: 'date-time', description: 'Expiration date' })),
    filesExpiryPeriod: Type.Optional(
      Type.Integer({ description: 'Number of days after which uploaded files expire' }),
    ),
    id: Type.Integer({ description: 'Share ID' }),
    internalNotes: Type.Optional(
      Type.String({ description: '&#128640; Since v4.11.0\n\nInternal notes' }),
    ),
    isEncrypted: Type.Optional(Type.Boolean({ description: 'Encryption state' })),
    isProtected: Type.Boolean({ description: 'Is share protected by password' }),
    maxSize: Type.Optional(
      Type.Integer({ description: 'Maximal total size of uploaded files (in bytes)' }),
    ),
    maxSlots: Type.Optional(Type.Integer({ description: 'Maximal amount of files to upload' })),
    name: Type.String({ description: 'Alias name' }),
    notes: Type.Optional(Type.String({ description: 'User notes' })),
    notifyCreator: Type.Boolean({
      description: '&#128679; Deprecated since v4.20.0\n\nNotify creator on every upload.',
      deprecated: true,
    }),
    recipients: Type.Optional(
      Type.String({
        description:
          '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient email addresses',
        deprecated: true,
      }),
    ),
    showCreatorName: Type.Optional(
      Type.Boolean({ description: '&#128640; Since v4.11.0\n\nShow creator first and last name.' }),
    ),
    showCreatorUsername: Type.Optional(
      Type.Boolean({ description: '&#128640; Since v4.11.0\n\nShow creator email address.' }),
    ),
    showUploadedFiles: Type.Optional(
      Type.Boolean({ description: 'Allow display of already uploaded files' }),
    ),
    smsRecipients: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient MSISDNs',
        deprecated: true,
      }),
    ),
    targetId: Type.Integer({ description: 'Target room or folder ID' }),
    targetPath: Type.Optional(Type.String({ description: 'Path to shared upload node' })),
    targetType: Type.Optional(Type.String({ description: 'Node type' })),
    updatedAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Modification date' }),
    ),
    updatedBy: Type.Optional(UserInfoSchema),
  },
  { ref: 'UploadShare', description: 'Upload Share information' },
)

export type UploadShare = Static<typeof UploadShareSchema>

export const UploadShareLinkEmailSchema = Type.Object(
  {
    body: Type.String({ description: 'Notification email content' }),
    receiverLanguage: Type.Optional(
      Type.String({ description: 'Language tag for messages to receiver' }),
    ),
    recipients: Type.Array(Type.String({ description: 'List of recipient email addresses' }), {
      description: 'List of recipient email addresses',
    }),
  },
  {
    ref: 'UploadShareLinkEmail',
    description: 'Request model for sending an email of an Upload Share link',
  },
)

export type UploadShareLinkEmail = Static<typeof UploadShareLinkEmailSchema>

export const UploadShareListSchema = Type.Object(
  {
    items: Type.Array(UploadShareSchema, { description: 'List of Upload Shares' }),
    range: RangeSchema,
  },
  { ref: 'UploadShareList', description: 'List of Upload Shares' },
)

export type UploadShareList = Static<typeof UploadShareListSchema>

export const UserAttributesSchema = Type.Object(
  { items: Type.Array(KeyValueEntrySchema, { description: 'List of key-value pairs' }) },
  {
    ref: 'UserAttributes',
    description: 'User custom attributes (list of key-value pairs)',
    deprecated: true,
  },
)

export type UserAttributes = Static<typeof UserAttributesSchema>

export const UserGroupSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Unique identifier for the group' }),
    isMember: Type.Boolean({
      description: 'Determines whether user is a member of the group or not',
    }),
    name: Type.String({ description: 'Group name' }),
  },
  { ref: 'UserGroup', description: 'Group information' },
)

export type UserGroup = Static<typeof UserGroupSchema>

export const UserAccountSchema = Type.Object(
  {
    authData: UserAuthDataSchema,
    authMethods: Type.Optional(
      Type.Array(UserAuthMethodSchema, {
        description:
          '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
        deprecated: true,
      }),
    ),
    email: Type.Optional(Type.String({ description: 'Email ' })),
    expireAt: Type.Optional(Type.String({ format: 'date-time', description: 'Expiration date' })),
    firstName: Type.String({ description: 'User first name' }),
    gender: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.12.0\n\nGender',
        deprecated: true,
        default: 'n',
      }),
    ),
    hasManageableRooms: Type.Boolean({ description: 'User has manageable rooms' }),
    homeRoomId: Type.Optional(Type.Integer({ description: 'Homeroom ID' })),
    id: Type.Integer({ description: 'Unique identifier for the user' }),
    isEncryptionEnabled: Type.Optional(
      Type.Boolean({
        description:
          'User has generated private key.\n\nPossible if client-side encryption is active for this customer',
      }),
    ),
    isLocked: Type.Optional(
      Type.Boolean({
        description:
          'User is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nUser is locked and can not login anymore.',
        default: false,
      }),
    ),
    language: Type.String({ description: '&#128640; Since v4.20.0\n\nIETF language tag' }),
    lastLoginFailAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Last failed logon date' }),
    ),
    lastLoginFailIp: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.6.0\n\nLast failed logon IP address',
        deprecated: true,
      }),
    ),
    lastLoginSuccessAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Last successful logon date' }),
    ),
    lastLoginSuccessIp: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.6.0\n\nLast successful logon IP address',
        deprecated: true,
      }),
    ),
    lastName: Type.String({ description: 'User last name' }),
    lockStatus: Type.Integer({
      description:
        '&#128679; Deprecated since v4.7.0\n\nUser lock status:\n\n* `0` - locked\n\n* `1` - Web access allowed\n\n* `2` - Web and mobile access allowed\n\n\n\nPlease use `isLocked` instead.',
      deprecated: true,
    }),
    login: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.13.0\n\nUser login name',
        deprecated: true,
      }),
    ),
    mustSetEmail: Type.Optional(
      Type.Boolean({
        description:
          '&#128640; Since v4.13.0\n\nIf `true`, the user must set the `email` at the first login.',
        default: false,
      }),
    ),
    needsToAcceptEULA: Type.Optional(
      Type.Boolean({
        description:
          'User has accepted EULA.\n\nPresent, if EULA is system global active.\n\ncf. `GET system/config/settings/general` - `eulaEnabled`',
      }),
    ),
    needsToChangePassword: Type.Boolean({
      description:
        '&#128679; Deprecated since v4.13.0\n\nDetermines whether user has to change his / her password',
      deprecated: true,
    }),
    needsToChangeUserName: Type.Optional(
      Type.Boolean({
        description:
          '&#128679; Deprecated since v4.13.0\n\nIf `true`, the user must change the `userName` at the first login.',
        deprecated: true,
        default: false,
      }),
    ),
    phone: Type.Optional(Type.String({ description: 'Phone number' })),
    title: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.18.0\n\nJob title',
        deprecated: true,
      }),
    ),
    userAttributes: Type.Optional(UserAttributesSchema),
    userGroups: Type.Optional(
      Type.Array(UserGroupSchema, { description: 'All groups the user is member of' }),
    ),
    userName: Type.String({ description: '&#128640; Since v4.13.0\n\nUsername' }),
    userRoles: RoleListSchema,
  },
  { ref: 'UserAccount', description: 'User information' },
)

export type UserAccount = Static<typeof UserAccountSchema>

export const UserDataSchema = Type.Object(
  {
    authData: UserAuthDataSchema,
    authMethods: Type.Optional(
      Type.Array(UserAuthMethodSchema, {
        description:
          '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
        deprecated: true,
      }),
    ),
    avatarUuid: Type.String({ description: '&#128640; Since v4.11.0\n\nAvatar UUID' }),
    email: Type.Optional(Type.String({ description: 'Email ' })),
    expireAt: Type.Optional(Type.String({ format: 'date-time', description: 'Expiration date' })),
    firstName: Type.String({ description: 'User first name' }),
    gender: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.12.0\n\nGender',
        deprecated: true,
        default: 'n',
      }),
    ),
    hasManageableRooms: Type.Optional(Type.Boolean({ description: 'User has manageable rooms' })),
    homeRoomId: Type.Optional(Type.Integer({ description: 'Homeroom ID' })),
    id: Type.Integer({ description: 'Unique identifier for the user' }),
    isEncryptionEnabled: Type.Optional(
      Type.Boolean({
        description:
          'User has generated private key.\n\nPossible if client-side encryption is active for this customer',
      }),
    ),
    isLocked: Type.Optional(
      Type.Boolean({
        description:
          'User is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nUser is locked and can not login anymore.',
        default: false,
      }),
    ),
    isMfaEnabled: Type.Optional(
      Type.Boolean({ description: 'Determines whether multi-factor authentication is enabled' }),
    ),
    isMfaEnforced: Type.Optional(
      Type.Boolean({ description: 'Determines whether multi-factor authentication is enforced' }),
    ),
    lastLoginSuccessAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Last successful logon date' }),
    ),
    lastName: Type.String({ description: 'User last name' }),
    lockStatus: Type.Integer({
      description:
        '&#128679; Deprecated since v4.7.0\n\nUser lock status:\n\n* `0` - locked\n\n* `1` - Web access allowed\n\n* `2` - Web and mobile access allowed\n\n\n\nPlease use `isLocked` instead.',
      deprecated: true,
    }),
    login: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.13.0\n\nUser login name',
        deprecated: true,
      }),
    ),
    phone: Type.Optional(Type.String({ description: 'Phone number' })),
    publicKeyContainer: Type.Optional(PublicKeyContainerSchema),
    title: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.18.0\n\nJob title',
        deprecated: true,
      }),
    ),
    userAttributes: Type.Optional(UserAttributesSchema),
    userName: Type.String({ description: '&#128640; Since v4.13.0\n\nUsername' }),
    userRoles: Type.Optional(RoleListSchema),
  },
  { ref: 'UserData', description: 'User information' },
)

export type UserData = Static<typeof UserDataSchema>

export const UserFileKeySetRequestSchema = Type.Object(
  {
    fileId: Type.Integer({ description: 'File ID' }),
    fileKey: FileKeySchema,
    userId: Type.Integer({ description: 'Unique identifier for the user' }),
  },
  { ref: 'UserFileKeySetRequest', description: 'Request model for setting a user file key' },
)

export type UserFileKeySetRequest = Static<typeof UserFileKeySetRequestSchema>

export const UserFileKeySetBatchRequestSchema = Type.Object(
  { items: Type.Array(UserFileKeySetRequestSchema, { description: 'List of user file keys' }) },
  {
    ref: 'UserFileKeySetBatchRequest',
    description: 'List of request models for setting a user file key(s)',
  },
)

export type UserFileKeySetBatchRequest = Static<typeof UserFileKeySetBatchRequestSchema>

export const UserGroupListSchema = Type.Object(
  {
    items: Type.Array(UserGroupSchema, { description: 'List of user-group mappings' }),
    range: RangeSchema,
  },
  { ref: 'UserGroupList', description: 'List of groups' },
)

export type UserGroupList = Static<typeof UserGroupListSchema>

export const UserIdsSchema = Type.Object(
  {
    ids: Type.Array(Type.Integer({ description: 'List of user IDs' }), {
      description: 'List of user IDs',
    }),
  },
  { ref: 'UserIds', description: 'User IDs' },
)

export type UserIds = Static<typeof UserIdsSchema>

export const UserItemSchema = Type.Object(
  {
    avatarUuid: Type.String({ description: '&#128640; Since v4.11.0\n\nAvatar UUID' }),
    createdAt: Type.Optional(Type.String({ format: 'date-time', description: 'Creation date' })),
    email: Type.Optional(Type.String({ description: 'Email ' })),
    expireAt: Type.Optional(Type.String({ format: 'date-time', description: 'Expiration date' })),
    firstName: Type.String({ description: 'User first name' }),
    gender: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.12.0\n\nGender',
        deprecated: true,
        default: 'n',
      }),
    ),
    hasManageableRooms: Type.Optional(
      Type.Boolean({
        description: '&#128679; Deprecated since v4.27.0\n\nUser has manageable rooms',
        deprecated: true,
      }),
    ),
    homeRoomId: Type.Optional(Type.Integer({ description: 'Homeroom ID' })),
    id: Type.Integer({ description: 'Unique identifier for the user' }),
    isEncryptionEnabled: Type.Optional(
      Type.Boolean({
        description:
          'User has generated private key.\n\nPossible if client-side encryption is active for this customer',
      }),
    ),
    isLocked: Type.Optional(
      Type.Boolean({
        description:
          'User is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nUser is locked and can not login anymore.',
        default: false,
      }),
    ),
    lastLoginSuccessAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Last successful logon date' }),
    ),
    lastName: Type.String({ description: 'User last name' }),
    lockStatus: Type.Integer({
      description:
        '&#128679; Deprecated since v4.7.0\n\nUser lock status:\n\n* `0` - locked\n\n* `1` - Web access allowed\n\n* `2` - Web and mobile access allowed\n\n\n\nPlease use `isLocked` instead.',
      deprecated: true,
    }),
    login: Type.String({
      description: '&#128679; Deprecated since v4.13.0\n\nUser login name',
      deprecated: true,
    }),
    phone: Type.Optional(Type.String({ description: 'Phone number' })),
    title: Type.Optional(
      Type.String({
        description: '&#128679; Deprecated since v4.18.0\n\nJob title',
        deprecated: true,
      }),
    ),
    userAttributes: Type.Optional(UserAttributesSchema),
    userName: Type.String({ description: '&#128640; Since v4.13.0\n\nUsername' }),
    userRoles: Type.Optional(RoleListSchema),
  },
  { ref: 'UserItem', description: 'User information' },
)

export type UserItem = Static<typeof UserItemSchema>

export const UserListSchema = Type.Object(
  { items: Type.Array(UserItemSchema, { description: 'List of users' }), range: RangeSchema },
  { ref: 'UserList', description: 'List of users' },
)

export type UserList = Static<typeof UserListSchema>

export const UserMfaStatusResponseSchema = Type.Object(
  {
    mfaEnforced: Type.Boolean({
      description: 'Determines whether multi-factor authentication is enforced',
    }),
    mfaSetups: Type.Array(MfaSetupStatusSchema, {
      description: 'Information about the second factor authentication method setup by the user',
    }),
  },
  { ref: 'UserMfaStatusResponse', description: "Contains information about the user's MFA status" },
)

export type UserMfaStatusResponse = Static<typeof UserMfaStatusResponseSchema>

export const WebhookListSchema = Type.Object(
  { items: Type.Array(WebhookSchema, { description: 'List of webhooks' }), range: RangeSchema },
  { ref: 'WebhookList', description: 'List of webhooks' },
)

export type WebhookList = Static<typeof WebhookListSchema>

export const ZipDownloadRequestSchema = Type.Object(
  {
    nodeIds: Type.Array(Type.Integer({ description: 'List of node IDs' }), {
      description: 'List of node IDs',
    }),
  },
  { ref: 'ZipDownloadRequest', description: 'Request model for ZIP download' },
)

export type ZipDownloadRequest = Static<typeof ZipDownloadRequestSchema>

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
