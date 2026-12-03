import { t } from 'elysia'

export const ActiveDirectorySchema = t.Object(
  {
    alias: t.String({ description: 'Unique name for an Active Directory configuration' }),
    id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'ID',
    }),
    isGlobalAvailable: t.Boolean({ description: 'Is available for all customers' }),
  },
  { description: 'Active Directory information' },
)

export const ActiveDirectoryAuthInfoSchema = t.Object(
  {
    items: t.Array(ActiveDirectorySchema, { description: 'List of available Active Directories' }),
  },
  { description: 'List of Active Directories' },
)

export const ActiveDirectoryConfigSchema = t.Object(
  {
    adExportGroup: t.String({
      description:
        'If `userImport` is set to `true`,\n\nthe user must be member of this Active Directory group to receive a newly created DRACOON account.',
    }),
    alias: t.String({ description: 'Unique name for an Active Directory configuration' }),
    createHomeFolder: t.Optional(
      t.Boolean({
        description:
          "&#128679; Deprecated since v4.10.0\n\nDEPRECATED, will be ignored\n\nDetermines whether a room is created for each user that is created by automatic import (like a home folder).\n\nRoom's name will equal the user's login name.",
        default: false,
        deprecated: true,
      }),
    ),
    homeFolderParent: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          '&#128679; Deprecated since v4.10.0\n\nDEPRECATED, will be ignored\n\nID of the room in which the individual rooms for users will be created.',
        deprecated: true,
      }),
    ),
    id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'ID',
    }),
    ldapUsersDomain: t.String({
      description: 'Search scope of Active Directory; only users below this node can log on.',
    }),
    sdsImportGroup: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
      }),
    ),
    serverAdminName: t.String({
      description: 'Distinguished Name (DN) of Active Directory administrative account',
    }),
    serverIp: t.String({ description: 'IPv4 or IPv6 address or host name' }),
    serverPort: t.Integer({ format: 'int32', minimum: 0, maximum: 65535, description: 'Port' }),
    sslFingerPrint: t.Optional(
      t.String({
        description:
          'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
      }),
    ),
    useLdaps: t.Boolean({
      description: 'Determines whether LDAPS should be used instead of plain LDAP.',
    }),
    userFilter: t.String({
      description: 'Name of Active Directory attribute that is used as login name.',
    }),
    userImport: t.Boolean({
      description:
        'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
    }),
  },
  { description: 'Active Directory configuration' },
)

export const ActiveDirectoryConfigListSchema = t.Object(
  {
    items: t.Array(ActiveDirectoryConfigSchema, {
      description: 'List of Active Directory configurations',
    }),
  },
  { description: 'List of Active Directory configurations' },
)

export const AlgorithmVersionInfoSchema = t.Object(
  {
    description: t.String({ description: 'Algorithm description' }),
    status: t.UnionEnum(['REQUIRED', 'DISCOURAGED'], {
      description: 'Algorithm status\n\nDerived from preference value and threshold',
      default: undefined,
    }),
    version: t.String({ description: 'Algorithm version' }),
  },
  { description: 'Algorithm information' },
)

export const AlgorithmVersionInfoListSchema = t.Object(
  {
    fileKeyAlgorithms: t.Array(AlgorithmVersionInfoSchema, {
      description: 'List of file key algorithms',
    }),
    keyPairAlgorithms: t.Array(AlgorithmVersionInfoSchema, {
      description: 'List of key pair algorithms',
    }),
  },
  { description: 'Information of all available algorithms' },
)

export const KeyValueEntrySchema = t.Object(
  { key: t.String({ description: 'Entry key' }), value: t.String({ description: 'Entry value' }) },
  { description: 'Key-value pair' },
)

export const RangeSchema = t.Object(
  {
    limit: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Range limit. Maximum 500.',
    }),
    offset: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Range offset' }),
    total: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total items available',
    }),
  },
  { description: 'Range information' },
)

export const AttributesResponseSchema = t.Object(
  {
    items: t.Array(KeyValueEntrySchema, { description: 'List of key-value pairs' }),
    range: RangeSchema,
  },
  { description: 'Ranged list of attributes' },
)

export const AuditNodeInfoSchema = t.Object(
  {
    countChildren: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Number of direct children\n\n(no recursion; for rooms only)',
      }),
    ),
    nodeId: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Node ID' }),
    nodeIsEncrypted: t.Optional(t.Boolean({ description: 'Encryption state' })),
    nodeName: t.String({ description: 'Node name' }),
    nodeParentId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Parent room ID' }),
    ),
    nodeParentPath: t.String({
      description: 'Parent node path\n\n`/` if node is a root node (room)',
    }),
  },
  { description: 'Audit node info' },
)

export const AuditNodeInfoResponseSchema = t.Object({
  items: t.Array(AuditNodeInfoSchema, { description: 'List of audit node info items' }),
  range: RangeSchema,
})

export const NodePermissionsSchema = t.Object(
  {
    change: t.Boolean({
      description:
        'User / Group may update metadata of nodes: rename files and folders, change classification, etc.',
    }),
    create: t.Boolean({
      description:
        'User / Group may upload files, create folders and copy / move files to this room, overwriting is not possible.',
    }),
    delete: t.Boolean({
      description:
        'User / Group may overwrite and remove files / folders, move files from this room.',
    }),
    deleteRecycleBin: t.Boolean({
      description: 'User / Group may permanently remove files / folders from the recycle bin.',
    }),
    manage: t.Boolean({
      description:
        'User / Group may grant all of the above permissions to other users and groups independently,\n\nmay update room metadata and create / update / delete subordinary rooms, has all permissions.',
    }),
    manageDownloadShare: t.Boolean({
      description:
        'User / Group may create Download Shares for files and containers view all previously created Download Shares in this room.',
    }),
    manageUploadShare: t.Boolean({
      description:
        'User / Group may create Upload Shares for containers, view all previously created Upload Shares in this room.',
    }),
    read: t.Boolean({
      description:
        'User / Group may see all rooms, files and folders in the room and download everything, copy files from this room.',
    }),
    readRecycleBin: t.Boolean({
      description: 'User / Group may look up files / folders in the recycle bin.',
    }),
    restoreRecycleBin: t.Boolean({
      description:
        'User / Group may restore files / folders from recycle bin - room permissions required.',
    }),
  },
  { description: 'Node permissions' },
)

export const AuditUserPermissionSchema = t.Object(
  {
    permissions: NodePermissionsSchema,
    userFirstName: t.String({ description: 'User first name' }),
    userId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unique identifier for the user',
    }),
    userLastName: t.String({ description: 'User last name' }),
    userLogin: t.String({ description: 'User login name' }),
  },
  { description: 'Audit user permissions report' },
)

export const UserInfoSchema = t.Object(
  {
    avatarUuid: t.String({ description: '&#128640; Since v4.11.0\n\nAvatar UUID' }),
    displayName: t.Optional(
      t.String({
        description:
          '&#128679; Deprecated since v4.11.0\n\nDisplay name\n\nuse other fields from `UserInfo` instead to combine a display name',
        deprecated: true,
      }),
    ),
    email: t.Optional(t.String({ description: '&#128640; Since v4.11.0\n\nEmail ' })),
    firstName: t.String({
      description:
        '&#128640; Since v4.11.0\n\nUser first name (mandatory if `userType` is `internal`)',
    }),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unique identifier for the user',
    }),
    lastName: t.String({
      description:
        '&#128640; Since v4.11.0\n\nUser last name (mandatory if `userType` is `internal`)',
    }),
    title: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.18.0\n\nJob title',
        deprecated: true,
      }),
    ),
    userName: t.String({
      description: '&#128640; Since v4.13.0\n\nUsername (only returned for `internal` users)',
    }),
    userType: t.UnionEnum(['system', 'internal', 'external', 'deleted'], {
      description:
        '&#128640; Since v4.11.0\n\nUser type:\n\n* `internal` - ordinary DRACOON user\n\n* `external` - external user without DRACOON account\n\n* `system` - system user (non human &#128125;)\n\n* `deleted` - deleted DRACOON user',
      default: undefined,
    }),
  },
  { description: 'User information' },
)

export const AuditNodeResponseSchema = t.Object(
  {
    auditUserPermissionList: t.Array(AuditUserPermissionSchema, {
      description: 'List of assigned users with permissions',
    }),
    nodeCntChildren: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of direct children\n\n(no recursion; for rooms only)',
    }),
    nodeCreatedAt: t.Optional(t.Date({ description: 'Creation date' })),
    nodeCreatedBy: t.Optional(UserInfoSchema),
    nodeHasActivitiesLog: t.Optional(
      t.Boolean({ description: 'Is activities log active (for rooms only)', default: true }),
    ),
    nodeHasRecycleBin: t.Optional(
      t.Boolean({
        description:
          '&#128679; Deprecated since v4.10.0\n\nIs recycle bin active (for rooms only)\n\nRecycle bin is always on (disabling is not possible).',
        deprecated: true,
      }),
    ),
    nodeId: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Node ID' }),
    nodeIsEncrypted: t.Optional(t.Boolean({ description: 'Encryption state' })),
    nodeName: t.String({ description: 'Node name' }),
    nodeParentId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Parent node ID (room or folder)',
      }),
    ),
    nodeParentPath: t.String({
      description: 'Parent node path\n\n`/` if node is a root node (room)',
    }),
    nodeQuota: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Quota in byte' }),
    ),
    nodeRecycleBinRetentionPeriod: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 9999,
        description: 'Retention period for deleted nodes in days',
      }),
    ),
    nodeSize: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Node size in byte' }),
    ),
    nodeUpdatedAt: t.Optional(t.Date({ description: 'Modification date' })),
    nodeUpdatedBy: t.Optional(UserInfoSchema),
  },
  { description: 'Audit node report' },
)

export const AuthMethodSchema = t.Object(
  {
    isEnabled: t.Boolean({ description: 'Is enabled' }),
    name: t.String({
      description:
        'Authentication methods:\n\n* `basic`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`',
    }),
    priority: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Priority (smaller values have higher priority)',
    }),
  },
  { description: 'Authentication method' },
)

export const AuthConfigSchema = t.Object(
  { authMethods: t.Array(AuthMethodSchema, { description: 'List of authentication methods' }) },
  { description: 'Authentication settings' },
)

export const AuthTokenRestrictionsSchema = t.Object(
  {
    accessTokenValidity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '&#128640; Since v4.13.0\n\nRestricted OAuth access token validity (in seconds)',
      }),
    ),
    refreshTokenValidity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '&#128640; Since v4.13.0\n\nRestricted OAuth refresh token validity (in seconds)',
      }),
    ),
    restrictionEnabled: t.Optional(
      t.Boolean({
        description: '&#128640; Since v4.13.0\n\nDefines if OAuth token restrictions are enabled',
      }),
    ),
  },
  { description: 'Auth token restrictions' },
)

export const AvatarSchema = t.Object(
  {
    avatarUri: t.String({ description: 'Avatar URI' }),
    avatarUuid: t.String({ description: 'Avatar UUID' }),
    isCustomAvatar: t.Boolean({
      description: 'Determines whether user updated his / her avatar with own image',
    }),
  },
  { description: 'User avatar information' },
)

export const ChangeGroupMembersRequestSchema = t.Object(
  {
    ids: t.Array(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'List of user IDs' }),
      { description: 'List of user IDs' },
    ),
  },
  { description: 'List of user IDs' },
)

export const ChangeNodeCommentRequestSchema = t.Object(
  { text: t.String({ description: 'Comment text' }) },
  { description: 'Request model for updating a node comment' },
)

export const ChangeUserPasswordRequestSchema = t.Object(
  {
    newPassword: t.String({ description: 'New password' }),
    oldPassword: t.String({ description: 'Old password' }),
  },
  { description: "Request model for updating user's password" },
)

export const CharacterRulesSchema = t.Object(
  {
    mustContainCharacters: t.UnionEnum(
      ['alpha', 'uppercase', 'lowercase', 'numeric', 'special', 'all', 'none'],
      {
        description:
          'Characters which a password must contain:\n\n* `alpha` - at least one alphabetical character (`uppercase` OR `lowercase`)\n\n* `uppercase` - at least one uppercase character\n\n* `lowercase` - at least one lowercase character\n\n* `numeric` - at least one numeric character\n\n* `special` - at least one special character (letters and digits excluded)\n\n* `all` - combination of `uppercase`, `lowercase`, `numeric` and `special` (available only in request models)\n\n* `none` - none of the above',
        default: undefined,
      },
    ),
    numberOfCharacteristicsToEnforce: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 4,
      description:
        'Number of characteristics to enforce\n\ne.g. from `["uppercase", "lowercase", "numeric", "special"]`\n\nall 4 character sets can be enforced; but also only 2 of them',
    }),
  },
  { description: 'Password character rules' },
)

export const ChunkUploadResponseSchema = t.Object(
  {
    hash: t.Optional(t.String({ description: 'Hash value of transferred chunk' })),
    size: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Chunk size' }),
  },
  { description: 'Chunk upload response' },
)

export const ShareClassificationPoliciesSchema = t.Object(
  {
    classificationRequiresSharePassword: t.Optional(
      t.UnionEnum([0, 1, 2, 3, 4], {
        description:
          '&#128640; Since v4.30.0\n\nMinimum classification that causes download shares to require a password. `0` means no password will be enforced.',
        default: undefined,
      }),
    ),
  },
  { description: 'Shares classification policies' },
)

export const ClassificationPoliciesConfigSchema = t.Object(
  { shareClassificationPolicies: t.Optional(ShareClassificationPoliciesSchema) },
  { description: 'Set of classification policies' },
)

export const CommentSchema = t.Object(
  {
    createdAt: t.Date({ description: 'Creation date' }),
    createdBy: UserInfoSchema,
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Comment ID' }),
    isChanged: t.Boolean({ description: 'Determines whether comment was edited or not' }),
    isDeleted: t.Boolean({ description: 'Determines whether comment was deleted or not' }),
    text: t.String({ description: 'Comment text' }),
    updatedAt: t.Date({ description: 'Modification date' }),
    updatedBy: UserInfoSchema,
  },
  { description: 'Node comment information' },
)

export const CommentListSchema = t.Object(
  { items: t.Array(CommentSchema, { description: 'List of node comments' }), range: RangeSchema },
  { description: 'List of node comments' },
)

export const FileKeySchema = t.Object(
  {
    iv: t.String({ description: 'Initial vector' }),
    key: t.String({ description: 'Encryption key' }),
    tag: t.String({ description: 'Authentication tag\n\n(needed with authenticated encryption)' }),
    version: t.String({ description: 'Version' }),
  },
  { description: 'File key information' },
)

export const S3FileUploadPartSchema = t.Object(
  {
    partEtag: t.String({ description: 'Corresponding part ETag' }),
    partNumber: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Corresponding part number',
    }),
  },
  { description: 'S3 file upload part information' },
)

export const CompleteS3FileUploadRequestSchema = t.Object(
  {
    fileKey: t.Optional(FileKeySchema),
    fileName: t.Optional(t.String({ description: 'New file name to store with' })),
    keepShareLinks: t.Optional(
      t.Boolean({
        description: 'Preserve Download Share Links and point them to the new node.',
        default: false,
      }),
    ),
    parts: t.Array(S3FileUploadPartSchema, { description: 'List of S3 file upload parts' }),
    resolutionStrategy: t.Optional(
      t.UnionEnum(['autorename', 'overwrite', 'fail'], {
        description:
          'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
        default: 'autorename',
      }),
    ),
  },
  { description: 'Request model for completing a S3 file upload' },
)

export const UserFileKeySchema = t.Object(
  {
    fileKey: FileKeySchema,
    userId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unique identifier for the user',
    }),
  },
  { description: 'User file key' },
)

export const CompleteS3ShareUploadRequestSchema = t.Object(
  {
    parts: t.Array(S3FileUploadPartSchema, { description: 'List of S3 file upload parts' }),
    userFileKeyList: t.Optional(
      t.Array(UserFileKeySchema, { description: 'List of user file keys' }),
    ),
  },
  { description: 'Request model for completing a S3 file upload' },
)

export const UserFileKeyListSchema = t.Object(
  { items: t.Optional(t.Array(UserFileKeySchema, { description: 'List of user file keys' })) },
  { description: 'Mandatory for encrypted shares', deprecated: true },
)

export const CompleteUploadRequestSchema = t.Object(
  {
    fileKey: t.Optional(FileKeySchema),
    fileName: t.Optional(t.String({ description: 'New file name to store with' })),
    keepShareLinks: t.Optional(
      t.Boolean({
        description: 'Preserve Download Share Links and point them to the new node.',
        default: false,
      }),
    ),
    resolutionStrategy: t.Optional(
      t.UnionEnum(['autorename', 'overwrite', 'fail'], {
        description:
          'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
        default: 'autorename',
      }),
    ),
    userFileKeyList: t.Optional(UserFileKeyListSchema),
  },
  {
    description:
      'The body must be empty if public upload token is used.\n\nThe `resolutionStrategy` in that case will be always `autorename`',
  },
)

export const ConfigOptionListSchema = t.Object(
  { items: t.Array(KeyValueEntrySchema, { description: 'List of key-value pairs' }) },
  { description: 'List of key-value pairs' },
)

export const ConfigRoomRequestSchema = t.Object(
  {
    adminGroupIds: t.Optional(
      t.Array(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'List of group ids\n\nA room requires at least one admin (user or group)',
        }),
        { description: 'List of group ids\n\nA room requires at least one admin (user or group)' },
      ),
    ),
    adminIds: t.Optional(
      t.Array(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'List of user ids\n\nA room requires at least one admin (user or group)',
        }),
        { description: 'List of user ids\n\nA room requires at least one admin (user or group)' },
      ),
    ),
    classification: t.Optional(
      t.UnionEnum([1, 2, 3, 4], {
        description:
          'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
        default: 2,
      }),
    ),
    hasActivitiesLog: t.Optional(
      t.Boolean({ description: 'Is activities log active (for rooms only)', default: true }),
    ),
    inheritPermissions: t.Optional(
      t.Boolean({
        description:
          'Inherit permissions from parent room\n\n(default: `false` if `parentId` is `0`; otherwise: `true`)',
      }),
    ),
    newGroupMemberAcceptance: t.Optional(
      t.UnionEnum(['autoallow', 'pending'], {
        description:
          'Behaviour when new users are added to the group:\n\n* `autoallow`\n\n* `pending`\n\n\n\nOnly relevant if `adminGroupIds` has items.',
        default: 'autoallow',
      }),
    ),
    recycleBinRetentionPeriod: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 9999,
        description: 'Retention period for deleted nodes in days',
      }),
    ),
    takeOverPermissions: t.Optional(t.Boolean({ description: 'Take over existing permissions' })),
  },
  { description: 'Request model for configuring a room' },
)

export const CopyNodeSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Source node ID' }),
    name: t.Optional(t.String({ description: 'New node name' })),
    timestampCreation: t.Optional(
      t.Date({
        description:
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
    timestampModification: t.Optional(
      t.Date({
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
  },
  { description: 'Copied node information' },
)

export const CopyNodesRequestSchema = t.Object(
  {
    items: t.Optional(t.Array(CopyNodeSchema, { description: 'List of nodes to be copied' })),
    keepShareLinks: t.Optional(
      t.Boolean({
        description: 'Preserve Download Share Links and point them to the new node.',
        default: false,
      }),
    ),
    nodeIds: t.Optional(
      t.Array(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Node IDs\n\nPlease use `items` instead.',
          deprecated: true,
        }),
        {
          description:
            '&#128679; Deprecated since v4.5.0\n\nNode IDs\n\nPlease use `items` instead.',
          deprecated: true,
        },
      ),
    ),
    resolutionStrategy: t.Optional(
      t.UnionEnum(['autorename', 'overwrite', 'fail'], {
        description:
          'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
        default: 'autorename',
      }),
    ),
  },
  { description: 'Request model for copying nodes' },
)

export const CreateActiveDirectoryConfigRequestSchema = t.Object(
  {
    adExportGroup: t.Optional(
      t.String({
        description:
          'If `userImport` is set to `true`,\n\nthe user must be member of this Active Directory group to receive a newly created DRACOON account.',
      }),
    ),
    alias: t.String({ description: 'Unique name for an Active Directory configuration' }),
    createHomeFolder: t.Optional(
      t.Boolean({
        description:
          "DEPRECATED, will be ignored\n\nDetermines whether a room is created for each user that is created by automatic import (like a home folder).\n\nRoom's name will equal the user's login name.",
        default: false,
      }),
    ),
    homeFolderParent: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'DEPRECATED, will be ignored\n\nID of the room in which the individual rooms for users will be created.',
      }),
    ),
    ldapUsersDomain: t.String({
      description: 'Search scope of Active Directory; only users below this node can log on.',
    }),
    sdsImportGroup: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
      }),
    ),
    serverAdminName: t.String({
      description: 'Distinguished Name (DN) of Active Directory administrative account',
    }),
    serverAdminPassword: t.String({
      description: 'Password of Active Directory administrative account',
    }),
    serverIp: t.String({ description: 'IPv4 or IPv6 address or host name' }),
    serverPort: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Port',
    }),
    sslFingerPrint: t.Optional(
      t.String({
        description:
          'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
      }),
    ),
    useLdaps: t.Optional(
      t.Boolean({
        description: 'Determines whether LDAPS should be used instead of plain LDAP.',
        default: false,
      }),
    ),
    userFilter: t.String({
      description: 'Name of Active Directory attribute that is used as login name.',
    }),
    userImport: t.Optional(
      t.Boolean({
        description:
          'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
        default: false,
      }),
    ),
  },
  { description: 'Request model for creating an Active Directory configuration' },
)

export const ObjectExpirationSchema = t.Object(
  {
    enableExpiration: t.Boolean({ description: 'enabled / disabled' }),
    expireAt: t.Optional(t.Date({ description: 'Expiration date' })),
  },
  { description: 'Expiration information' },
)

export const PrivateKeyContainerSchema = t.Object(
  {
    createdAt: t.Optional(t.Date({ description: '&#128640; Since v4.24.0\n\nCreation date' })),
    createdBy: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: '&#128640; Since v4.24.0\n\nCreated by user',
      }),
    ),
    privateKey: t.String({ description: 'Private key' }),
    version: t.String({ description: 'Version' }),
  },
  { description: 'Private key container' },
)

export const PublicKeyContainerSchema = t.Object(
  {
    createdAt: t.Optional(t.Date({ description: '&#128640; Since v4.24.0\n\nCreation date' })),
    createdBy: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: '&#128640; Since v4.24.0\n\nCreated by user',
      }),
    ),
    publicKey: t.String({ description: 'Public key' }),
    version: t.String({ description: 'Version' }),
  },
  { description: 'Public key container' },
)

export const UserKeyPairContainerSchema = t.Object(
  { privateKeyContainer: PrivateKeyContainerSchema, publicKeyContainer: PublicKeyContainerSchema },
  { description: 'Key pair container' },
)

export const CreateDownloadShareRequestSchema = t.Object(
  {
    creatorLanguage: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.20.0\n\nLanguage tag for messages to creator',
        deprecated: true,
      }),
    ),
    expiration: t.Optional(ObjectExpirationSchema),
    fileKey: t.Optional(FileKeySchema),
    internalNotes: t.Optional(
      t.String({ description: '&#128640; Since v4.11.0\n\nInternal notes' }),
    ),
    keyPair: t.Optional(UserKeyPairContainerSchema),
    mailBody: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.11.0\n\nNotification email content',
        deprecated: true,
      }),
    ),
    mailRecipients: t.Optional(
      t.String({
        description:
          '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient email addresses',
        deprecated: true,
      }),
    ),
    mailSubject: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.11.0\n\nNotification email subject',
        deprecated: true,
      }),
    ),
    maxDownloads: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Max allowed downloads',
      }),
    ),
    name: t.Optional(t.String({ description: 'Alias name\n\n(default: name of the shared node)' })),
    nodeId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Source node ID',
    }),
    notes: t.Optional(t.String({ description: 'User notes' })),
    notifyCreator: t.Optional(
      t.Boolean({
        description: '&#128679; Deprecated since v4.20.0\n\nNotify creator on every download.',
        default: false,
        deprecated: true,
      }),
    ),
    password: t.Optional(
      t.String({ description: 'Access password, not allowed for encrypted shares' }),
    ),
    receiverLanguage: t.Optional(
      t.String({ description: 'Language tag for messages to receiver' }),
    ),
    sendMail: t.Optional(
      t.Boolean({
        description:
          '&#128679; Deprecated since v4.11.0\n\nNotify recipients via email\n\nPlease use `POST /shares/downloads/{share_id}/email` API instead.',
        default: false,
        deprecated: true,
      }),
    ),
    sendSms: t.Optional(
      t.Boolean({
        description:
          '&#128679; Deprecated since v4.11.0\n\nSend share password via SMS\n\nPlease use `textMessageRecipients` attribute instead.',
        default: false,
        deprecated: true,
      }),
    ),
    showCreatorName: t.Optional(
      t.Boolean({ description: 'Show creator first and last name.', default: false }),
    ),
    showCreatorUsername: t.Optional(
      t.Boolean({ description: 'Show creator email address.', default: false }),
    ),
    smsRecipients: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient MSISDNs',
        deprecated: true,
      }),
    ),
    textMessageRecipients: t.Optional(
      t.Array(t.String({ description: 'List of recipient FQTNs\n\nE.123 / E.164 Format' }), {
        description: '&#128640; Since v4.11.0\n\nList of recipient FQTNs\n\nE.123 / E.164 Format',
      }),
    ),
  },
  { description: 'Request model for creating a Download Share' },
)

export const CreateFileUploadRequestSchema = t.Object(
  {
    classification: t.Optional(
      t.UnionEnum([1, 2, 3, 4], {
        description:
          'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\n(default: classification from parent room)',
        default: undefined,
      }),
    ),
    directS3Upload: t.Optional(
      t.Boolean({ description: '&#128640; Since v4.15.0\n\nUpload direct to S3', default: false }),
    ),
    expiration: t.Optional(ObjectExpirationSchema),
    name: t.String({ description: 'File name' }),
    notes: t.Optional(t.String({ description: 'User notes\n\nUse empty string to remove.' })),
    parentId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Parent node ID (room or folder)',
    }),
    size: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'File size in byte' }),
    ),
    timestampCreation: t.Optional(
      t.Date({
        description:
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
    timestampModification: t.Optional(
      t.Date({
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
  },
  { description: 'Request model for creating an upload channel' },
)

export const CreateFileUploadResponseSchema = t.Object(
  {
    token: t.String({ description: 'Upload token' }),
    uploadId: t.String({ description: 'Upload (channel) ID' }),
    uploadUrl: t.String({ description: '(public) Upload URL' }),
  },
  { description: 'Upload channel information' },
)

export const CreateFolderRequestSchema = t.Object(
  {
    classification: t.Optional(
      t.UnionEnum([1, 2, 3, 4], {
        description:
          '&#128640; Since v4.30.0\n\nClassification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
        default: undefined,
      }),
    ),
    name: t.String({ description: 'Name' }),
    notes: t.Optional(t.String({ description: 'User notes\n\nUse empty string to remove.' })),
    parentId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Parent node ID (room or folder)',
    }),
    timestampCreation: t.Optional(
      t.Date({
        description:
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
    timestampModification: t.Optional(
      t.Date({
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
  },
  { description: 'Request model for creating a folder' },
)

export const CreateGroupRequestSchema = t.Object(
  { expiration: t.Optional(ObjectExpirationSchema), name: t.String({ description: 'Group name' }) },
  { description: 'Request model for creating a group' },
)

export const CreateKeyPairRequestSchema = t.Object(
  {
    previousPrivateKey: PrivateKeyContainerSchema,
    privateKeyContainer: PrivateKeyContainerSchema,
    publicKeyContainer: PublicKeyContainerSchema,
  },
  { description: 'Request model for creating a key pair' },
)

export const CreateNodeCommentRequestSchema = t.Object(
  { text: t.String({ description: 'Comment text' }) },
  { description: 'Request model for creating a node comment' },
)

export const CreateOAuthClientRequestSchema = t.Object(
  {
    accessTokenValidity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Validity of the access token in seconds.',
      }),
    ),
    approvalValidity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '&#128640; Since v4.22.0\n\nValidity of the approval interval in seconds.',
      }),
    ),
    clientId: t.Optional(t.String({ description: 'ID of the OAuth client' })),
    clientName: t.String({
      description: 'Name, which is shown at the client configuration and authorization.',
    }),
    clientSecret: t.Optional(
      t.String({ description: 'Secret, which client uses at authentication.' }),
    ),
    clientType: t.Optional(
      t.UnionEnum(['confidential', 'public'], {
        description: 'Determines whether client is a confidential or public client.',
        default: undefined,
      }),
    ),
    grantTypes: t.UnionEnum(
      ['authorization_code', 'client_credentials', 'implicit', 'password', 'refresh_token'],
      {
        description:
          'Authorized grant types\n\n* `authorization_code`\n\n* `implicit`\n\n* `password`\n\n* `client_credentials`\n\n* `refresh_token`\n\n\n\ncf. [RFC 6749](https://tools.ietf.org/html/rfc6749)',
        default: undefined,
      },
    ),
    redirectUris: t.Array(
      t.String({ description: 'URIs, to which a user is redirected after authorization.' }),
      { description: 'URIs, to which a user is redirected after authorization.' },
    ),
    refreshTokenValidity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Validity of the refresh token in seconds.',
      }),
    ),
  },
  { description: 'Request model for creating an OAuth client' },
)

export const CreateOpenIdIdpConfigRequestSchema = t.Object(
  {
    authorizationEndPointUrl: t.String({ description: 'URL of the authorization endpoint' }),
    clientId: t.String({ description: 'ID of the OpenID client' }),
    clientSecret: t.String({ description: 'Secret, which client uses at authentication.' }),
    fallbackMappingClaim: t.Optional(
      t.String({ description: 'Name of the claim which is used for the user mapping fallback.' }),
    ),
    flow: t.Optional(
      t.UnionEnum(['authorization_code', 'hybrid'], {
        description: '&#128640; Since v4.11.0\n\nFlow, which is used at authentication',
        default: undefined,
      }),
    ),
    issuer: t.String({
      description: 'Issuer identifier of the IDP\n\nThe value is a case sensitive URL.',
    }),
    jwksEndPointUrl: t.String({ description: 'URL of the JWKS endpoint' }),
    mappingClaim: t.String({
      description: 'Name of the claim which is used for the user mapping.',
    }),
    name: t.String({ description: 'Name of the IDP' }),
    pkceChallengeMethod: t.Optional(
      t.String({
        description:
          'PKCE code challenge method.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
        default: 'plain',
      }),
    ),
    pkceEnabled: t.Optional(
      t.Boolean({
        description:
          'Determines whether PKCE is enabled.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
        default: false,
      }),
    ),
    redirectUris: t.Array(
      t.String({ description: 'URIs, to which a user is redirected after authorization.' }),
      { description: 'URIs, to which a user is redirected after authorization.' },
    ),
    scopes: t.Array(t.String({ description: 'List of requested scopes' }), {
      description: 'List of requested scopes',
    }),
    tokenEndPointUrl: t.String({ description: 'URL of the token endpoint' }),
    userImportEnabled: t.Optional(
      t.Boolean({
        description:
          'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
        default: false,
      }),
    ),
    userImportGroup: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
      }),
    ),
    userInfoEndPointUrl: t.String({ description: 'URL of the user info endpoint' }),
    userInfoSource: t.Optional(
      t.UnionEnum(['user_info_endpoint', 'id_token'], {
        description:
          '&#128640; Since v4.23.0\n\nSource, which is used to get user information at the import or update of a user.',
        default: undefined,
      }),
    ),
    userManagementUrl: t.Optional(
      t.String({ description: 'URL of the user management UI.\n\nUse empty string to remove.' }),
    ),
    userUpdateEnabled: t.Optional(
      t.Boolean({
        description:
          'Determines if the DRACOON account is updated with data from AD / IDP.\n\nFor OpenID Connect, the scopes `email` and `profile` are needed.',
        default: false,
      }),
    ),
  },
  { description: 'Request model for creating an OpenID Connect IDP configuration' },
)

export const CreateRoomRequestSchema = t.Object(
  {
    adminGroupIds: t.Optional(
      t.Array(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'List of group ids\n\nA room requires at least one admin (user or group)',
        }),
        { description: 'List of group ids\n\nA room requires at least one admin (user or group)' },
      ),
    ),
    adminIds: t.Optional(
      t.Array(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'List of user ids\n\nA room requires at least one admin (user or group)',
        }),
        { description: 'List of user ids\n\nA room requires at least one admin (user or group)' },
      ),
    ),
    classification: t.Optional(
      t.UnionEnum([1, 2, 3, 4], {
        description:
          'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
        default: 2,
      }),
    ),
    hasActivitiesLog: t.Optional(
      t.Boolean({ description: 'Is activities log active (for rooms only)', default: true }),
    ),
    hasRecycleBin: t.Optional(
      t.Boolean({
        description:
          '&#128679; Deprecated since v4.10.0\n\nIs recycle bin active (for rooms only)\n\nRecycle bin is always on (disabling is not possible).',
        deprecated: true,
      }),
    ),
    inheritPermissions: t.Optional(
      t.Boolean({
        description:
          'Inherit permissions from parent room\n\n(default: `false` if `parentId` is `0`; otherwise: `true`)',
      }),
    ),
    name: t.String({ description: 'Name' }),
    newGroupMemberAcceptance: t.Optional(
      t.UnionEnum(['autoallow', 'pending'], {
        description:
          'Behaviour when new users are added to the group:\n\n* `autoallow`\n\n* `pending`\n\n\n\nOnly relevant if `adminGroupIds` has items.',
        default: 'autoallow',
      }),
    ),
    notes: t.Optional(t.String({ description: 'User notes\n\nUse empty string to remove.' })),
    parentId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Parent room ID or `null` (not 0) to create a top level room',
      }),
    ),
    quota: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Quota in byte' }),
    ),
    recycleBinRetentionPeriod: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 9999,
        description: 'Retention period for deleted nodes in days',
      }),
    ),
    timestampCreation: t.Optional(
      t.Date({
        description:
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
    timestampModification: t.Optional(
      t.Date({
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
  },
  { description: 'Request model for creating a room' },
)

export const CreateShareUploadChannelRequestSchema = t.Object(
  {
    directS3Upload: t.Optional(
      t.Boolean({ description: '&#128640; Since v4.15.0\n\nUpload direct to S3', default: false }),
    ),
    name: t.String({ description: 'File name' }),
    password: t.Optional(t.String({ description: 'Password' })),
    size: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'File size in byte' }),
    ),
    timestampCreation: t.Optional(
      t.Date({
        description:
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
    timestampModification: t.Optional(
      t.Date({
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
  },
  { description: 'Request model for creating an upload channel' },
)

export const CreateShareUploadChannelResponseSchema = t.Object(
  {
    uploadId: t.String({ description: 'Upload (channel) ID' }),
    uploadUrl: t.String({ description: '(public) Upload URL' }),
  },
  { description: 'Upload channel information' },
)

export const CreateUploadShareRequestSchema = t.Object(
  {
    creatorLanguage: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.20.0\n\nLanguage tag for messages to creator',
        deprecated: true,
      }),
    ),
    expiration: t.Optional(ObjectExpirationSchema),
    filesExpiryPeriod: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of days after which uploaded files expire',
      }),
    ),
    internalNotes: t.Optional(
      t.String({ description: '&#128640; Since v4.11.0\n\nInternal notes' }),
    ),
    mailBody: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.11.0\n\nNotification email content',
        deprecated: true,
      }),
    ),
    mailRecipients: t.Optional(
      t.String({
        description:
          '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient email addresses',
        deprecated: true,
      }),
    ),
    mailSubject: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.11.0\n\nNotification email subject',
        deprecated: true,
      }),
    ),
    maxSize: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Maximal total size of uploaded files (in bytes)',
      }),
    ),
    maxSlots: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximal amount of files to upload',
      }),
    ),
    name: t.Optional(t.String({ description: 'Alias name\n\n(default: name of the shared node)' })),
    notes: t.Optional(t.String({ description: 'User notes' })),
    notifyCreator: t.Optional(
      t.Boolean({
        description: '&#128679; Deprecated since v4.20.0\n\nNotify creator on every upload.',
        default: false,
        deprecated: true,
      }),
    ),
    password: t.Optional(t.String({ description: 'Password' })),
    receiverLanguage: t.Optional(
      t.String({ description: 'Language tag for messages to receiver' }),
    ),
    sendMail: t.Optional(
      t.Boolean({
        description:
          '&#128679; Deprecated since v4.11.0\n\nNotify recipients via email\n\nPlease use `POST /shares/uploads/{share_id}/email` API instead.',
        default: false,
        deprecated: true,
      }),
    ),
    sendSms: t.Optional(
      t.Boolean({
        description:
          '&#128679; Deprecated since v4.11.0\n\nSend share password via SMS\n\nPlease use `textMessageRecipients` attribute instead.',
        default: false,
        deprecated: true,
      }),
    ),
    showCreatorName: t.Optional(
      t.Boolean({
        description: '&#128640; Since v4.11.0\n\nShow creator first and last name.',
        default: false,
      }),
    ),
    showCreatorUsername: t.Optional(
      t.Boolean({
        description: '&#128640; Since v4.11.0\n\nShow creator email address.',
        default: false,
      }),
    ),
    showUploadedFiles: t.Optional(
      t.Boolean({ description: 'Allow display of already uploaded files', default: false }),
    ),
    smsRecipients: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient MSISDNs',
        deprecated: true,
      }),
    ),
    targetId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Target room or folder ID',
    }),
    textMessageRecipients: t.Optional(
      t.Array(t.String({ description: 'List of recipient FQTNs\n\nE.123 / E.164 Format' }), {
        description: '&#128640; Since v4.11.0\n\nList of recipient FQTNs\n\nE.123 / E.164 Format',
      }),
    ),
  },
  { description: 'Request model for creating an Upload Share' },
)

export const UserAuthDataSchema = t.Object(
  {
    adConfigId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "ID of the user's Active Directory.",
      }),
    ),
    login: t.Optional(t.String({ description: 'User login name' })),
    method: t.String({
      description:
        'Authentication method\n\n\n\nAuthentication methods:\n\n* `basic`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`',
    }),
    mustChangePassword: t.Optional(
      t.Boolean({
        description:
          'Determines whether user has to change his / her password\n\n* default: `true` for `basic` auth type\n\n* default: `false` for `active_directory`, `openid` and `radius` auth types',
      }),
    ),
    oidConfigId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "ID of the user's OIDC provider.",
      }),
    ),
    password: t.Optional(
      t.String({
        description:
          'Password (only relevant for `basic` authentication type)\n\n*NOT* your Active Directory, OpenID or RADIUS password!',
      }),
    ),
  },
  { description: 'User Authentication Data' },
)

export const UserAuthMethodSchema = t.Object(
  {
    authId: t.String({
      description:
        'Authentication method\n\n\n\nAuthentication methods:\n\n* `basic`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`',
    }),
    isEnabled: t.Boolean({ description: 'Is enabled' }),
    options: t.Optional(
      t.Array(KeyValueEntrySchema, { description: 'Authentication method options' }),
    ),
  },
  { description: 'Authentication method', deprecated: true },
)

export const MfaConfigSchema = t.Object(
  { mfaEnforced: t.Optional(t.Boolean()) },
  { description: 'Multi-factor authentication configuration' },
)

export const CreateUserRequestSchema = t.Object(
  {
    authData: t.Optional(UserAuthDataSchema),
    authMethods: t.Optional(
      t.Array(UserAuthMethodSchema, {
        description:
          '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
        deprecated: true,
      }),
    ),
    email: t.Optional(t.String({ description: 'Email ' })),
    expiration: t.Optional(ObjectExpirationSchema),
    firstName: t.String({ description: 'User first name' }),
    gender: t.Optional(
      t.String({
        description:
          '&#128679; Deprecated since v4.12.0\n\nGender\n\nDo NOT use `gender`! It will be ignored.',
        default: 'n',
        deprecated: true,
      }),
    ),
    isNonmemberViewer: t.Optional(
      t.Boolean({
        description:
          '&#128640; Since v4.12.0\n\nDetermines whether user has the role NONMEMBER_VIEWER',
      }),
    ),
    lastName: t.String({ description: 'User last name' }),
    login: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.13.0\n\nUser login name',
        deprecated: true,
      }),
    ),
    mfaConfig: t.Optional(MfaConfigSchema),
    needsToChangePassword: t.Optional(
      t.Boolean({
        description:
          '&#128679; Deprecated since v4.13.0\n\nDetermines whether user has to change his / her initial password.\n\nuse `authDate.mustChangePassword` instead',
        deprecated: true,
      }),
    ),
    notifyUser: t.Optional(
      t.Boolean({
        description:
          '&#128640; Since v4.9.0\n\nNotify user about his new account\n\n* default: `true` for `basic` auth type\n\n* default: `false` for `active_directory`, `openid` and `radius` auth types',
      }),
    ),
    password: t.Optional(
      t.String({
        description:
          '&#128679; Deprecated since v4.13.0\n\nAn initial password may be preset\n\nuse `authData` instead',
        deprecated: true,
      }),
    ),
    phone: t.Optional(t.String({ description: 'Phone number' })),
    receiverLanguage: t.Optional(t.String({ description: 'IETF language tag' })),
    title: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.18.0\n\nJob title',
        deprecated: true,
      }),
    ),
    userName: t.Optional(t.String({ description: '&#128640; Since v4.13.0\n\nUsername' })),
  },
  { description: 'Request model for creating an user' },
)

export const CreateWebhookRequestSchema = t.Object(
  {
    eventTypeNames: t.Array(t.String({ description: 'List of names of event types' }), {
      description: 'List of names of event types',
    }),
    isEnabled: t.Optional(t.Boolean({ description: 'Is enabled' })),
    name: t.String({ description: 'Name' }),
    secret: t.Optional(t.String({ description: 'Secret; used for event message signatures' })),
    triggerExampleEvent: t.Optional(
      t.Boolean({ description: 'If set to true, an example event is being created' }),
    ),
    url: t.String({ description: 'URL (must begin with the `HTTPS` scheme)' }),
  },
  { description: 'Request model for creating a webhook' },
)

export const CustomerAttributesSchema = t.Object(
  { items: t.Array(KeyValueEntrySchema, { description: 'List of customer attributes' }) },
  { description: 'List of customer attributes' },
)

export const CustomerSchema = t.Object(
  {
    activationCode: t.Optional(
      t.String({
        description:
          '&#128679; Deprecated since v4.8.0\n\nCustomer activation code string:\n\n* valid only for types `free` and `demo`\n\n* for `pay` customers it is empty',
        deprecated: true,
      }),
    ),
    cntGuestUser: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of guest user accounts',
    }),
    cntInternalUser: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of internal user accounts',
    }),
    companyName: t.String({ description: 'Company name' }),
    createdAt: t.Date({ description: 'Creation date' }),
    customerAttributes: t.Optional(CustomerAttributesSchema),
    customerContractType: t.UnionEnum(['demo', 'free', 'pay'], {
      description: 'Customer type',
      default: undefined,
    }),
    customerUuid: t.String({ description: '&#128640; Since v4.21.0\n\nCustomer UUID' }),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unique identifier for the customer',
    }),
    isLocked: t.Optional(
      t.Boolean({
        description:
          'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
        default: false,
      }),
    ),
    lastLoginAt: t.Optional(t.Date({ description: 'Date of last seen login for the customer' })),
    lockStatus: t.Boolean({
      description:
        '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
      default: false,
      deprecated: true,
    }),
    providerCustomerId: t.Optional(t.String({ description: 'Provider customer ID' })),
    quotaMax: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Maximal disc space which can be allocated by customer in bytes. -1 for unlimited',
    }),
    quotaUsed: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Used amount of disc space in bytes',
    }),
    trialDaysLeft: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of days left for trial period (relevant only for type `demo`)\n\n(not used)',
      }),
    ),
    updatedAt: t.Optional(t.Date({ description: 'Modification date' })),
    userMax: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Maximal number of users',
    }),
    userUsed: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of users which are already allocated.',
    }),
    webhooksMax: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: '&#128640; Since v4.19.0\n\nMaximal number of webhooks',
      }),
    ),
  },
  { description: 'Customer information' },
)

export const CustomerDataSchema = t.Object(
  {
    accountsLimit: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'User accounts limit',
    }),
    accountsUsed: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'User accounts used',
    }),
    cntGuestUser: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of guest user accounts',
    }),
    cntInternalUser: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of internal user accounts',
    }),
    customerEncryptionEnabled: t.Boolean({
      description: 'Clientside encryption for customer enabled',
    }),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unique identifier for the customer',
    }),
    isProviderCustomer: t.Boolean({ description: 'Customer is Provider Customer' }),
    name: t.String({ description: 'Customer name' }),
    spaceLimit: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Space limit (in bytes). -1 for unlimited',
    }),
    spaceUsed: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Space used (in bytes)',
    }),
  },
  { description: 'Customer information' },
)

export const CustomerListSchema = t.Object(
  { items: t.Array(CustomerSchema, { description: 'List of customers' }), range: RangeSchema },
  { description: 'List of customers' },
)

export const CustomerSettingsRequestSchema = t.Object(
  {
    homeRoomParentName: t.Optional(t.String({ description: 'Homeroom Parent Name' })),
    homeRoomQuota: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Homeroom Quota in bytes',
      }),
    ),
    homeRoomsActive: t.Optional(t.Boolean({ description: 'Homerooms active' })),
  },
  { description: 'Request model for setting the customer settings' },
)

export const CustomerSettingsResponseSchema = t.Object(
  {
    homeRoomParentId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Homeroom Parent ID' }),
    ),
    homeRoomParentName: t.Optional(t.String({ description: 'Homeroom Parent Name' })),
    homeRoomQuota: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Homeroom Quota in bytes',
      }),
    ),
    homeRoomsActive: t.Boolean({ description: 'Homerooms active' }),
  },
  { description: 'Customer settings' },
)

export const DeleteDeletedNodesRequestSchema = t.Object(
  {
    deletedNodeIds: t.Array(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'List of deleted node IDs',
      }),
      { description: 'List of deleted node IDs' },
    ),
  },
  { description: 'Request model for deleting nodes from recycle bin' },
)

export const DeleteDownloadSharesRequestSchema = t.Object(
  {
    shareIds: t.Array(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'List of share IDs' }),
      { description: 'List of share IDs' },
    ),
  },
  { description: 'Request model for deleting Download Shares' },
)

export const DeleteNodesRequestSchema = t.Object(
  {
    nodeIds: t.Array(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'List of node IDs' }),
      { description: 'List of node IDs' },
    ),
  },
  { description: 'Request model for deleting nodes' },
)

export const DeleteUploadSharesRequestSchema = t.Object(
  {
    shareIds: t.Array(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'List of share IDs' }),
      { description: 'List of share IDs' },
    ),
  },
  { description: 'Request model for deleting Upload Shares' },
)

export const DeletedNodeSchema = t.Object(
  {
    accessedAt: t.Optional(t.Date({ description: 'Last access date' })),
    classification: t.Optional(
      t.UnionEnum([1, 2, 3, 4], {
        description:
          'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\n(default: classification from parent room)',
        default: undefined,
      }),
    ),
    createdAt: t.Optional(t.Date({ description: 'Creation date' })),
    createdBy: t.Optional(UserInfoSchema),
    deletedAt: t.Optional(t.Date({ description: 'Deletion date' })),
    deletedBy: t.Optional(UserInfoSchema),
    expireAt: t.Optional(t.Date({ description: 'Expiration date' })),
    id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Node ID' }),
    ),
    isEncrypted: t.Optional(t.Boolean({ description: 'Encryption state' })),
    name: t.String({ description: 'Node name' }),
    notes: t.Optional(t.String({ description: 'User notes' })),
    parentId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Parent node ID (room or folder)',
    }),
    parentPath: t.String({ description: 'Parent node path\n\n`/` if node is a root node (room)' }),
    referenceId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          '&#128640; Since v4.37.0\n\nReference ID. Identical across all versions of a file',
      }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Node size in byte' }),
    ),
    type: t.UnionEnum(['folder', 'file'], { description: 'Node type', default: undefined }),
    updatedAt: t.Optional(t.Date({ description: 'Modification date' })),
    updatedBy: t.Optional(UserInfoSchema),
  },
  { description: 'Deleted node information (Deleted node can be a folder or file)' },
)

export const DeletedNodeSummarySchema = t.Object(
  {
    cntVersions: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of deleted versions of this file',
    }),
    firstDeletedAt: t.Date({ description: 'First deleted version' }),
    lastDeletedAt: t.Date({ description: 'Last deleted version' }),
    lastDeletedNodeId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Node ID of last deleted version',
    }),
    name: t.String({ description: 'Node name' }),
    parentId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Parent node ID (room or folder)',
    }),
    parentPath: t.String({ description: 'Parent node path\n\n`/` if node is a root node (room)' }),
    referenceId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          '&#128640; Since v4.37.0\n\nReference ID. Identical across all versions of a file',
      }),
    ),
    timestampCreation: t.Optional(
      t.Date({
        description: '&#128640; Since v4.22.0\n\nTime the node was created on external file system',
      }),
    ),
    timestampModification: t.Optional(
      t.Date({
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system',
      }),
    ),
    type: t.UnionEnum(['folder', 'file'], { description: 'Node type', default: undefined }),
  },
  { description: 'Deleted node information (Deleted node can be a folder or file)' },
)

export const DeletedNodeSummaryListSchema = t.Object(
  {
    items: t.Array(DeletedNodeSummarySchema, { description: 'List of deleted nodes (summary)' }),
    range: RangeSchema,
  },
  { description: 'List of deleted nodes' },
)

export const DeletedNodeVersionsListSchema = t.Object(
  {
    items: t.Array(DeletedNodeSchema, { description: 'List of deleted nodes' }),
    range: RangeSchema,
  },
  { description: 'List of deleted versions of nodes' },
)

export const DownloadShareSchema = t.Object(
  {
    accessKey: t.String({ description: 'Share access key to generate secure link' }),
    classification: t.Optional(
      t.UnionEnum([1, 2, 3, 4], {
        description:
          '&#128679; Deprecated since v4.11.0\n\nClassification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\n(default: classification from parent room)',
        default: undefined,
      }),
    ),
    cntDownloads: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Downloads counter (incremented on each download)',
    }),
    createdAt: t.Date({ description: 'Creation date' }),
    createdBy: UserInfoSchema,
    dataUrl: t.Optional(t.String({ description: 'Path to shared download node' })),
    expireAt: t.Optional(t.Date({ description: 'Expiration date' })),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Share ID' }),
    internalNotes: t.Optional(
      t.String({ description: '&#128640; Since v4.11.0\n\nInternal notes' }),
    ),
    isEncrypted: t.Optional(
      t.Boolean({
        description: 'Encrypted share\n\n(this only applies to shared files, not folders)',
      }),
    ),
    isProtected: t.Optional(t.Boolean({ description: 'Is share protected by password' })),
    maxDownloads: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Max allowed downloads',
      }),
    ),
    name: t.String({ description: 'Alias name' }),
    nodeId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Source node ID',
    }),
    nodePath: t.Optional(t.String({ description: 'Path to shared download node' })),
    nodeType: t.Optional(t.String({ description: 'Node type' })),
    notes: t.Optional(t.String({ description: 'User notes' })),
    notifyCreator: t.Boolean({
      description: '&#128679; Deprecated since v4.20.0\n\nNotify creator on every download.',
      deprecated: true,
    }),
    recipients: t.Optional(
      t.String({
        description:
          '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient email addresses',
        deprecated: true,
      }),
    ),
    showCreatorName: t.Optional(t.Boolean({ description: 'Show creator first and last name.' })),
    showCreatorUsername: t.Optional(t.Boolean({ description: 'Show creator email address.' })),
    smsRecipients: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient MSISDNs',
        deprecated: true,
      }),
    ),
    updatedAt: t.Optional(t.Date({ description: 'Modification date' })),
    updatedBy: t.Optional(UserInfoSchema),
  },
  { description: 'Download Share information' },
)

export const DownloadShareLinkEmailSchema = t.Object(
  {
    body: t.String({ description: 'Notification email content' }),
    receiverLanguage: t.Optional(
      t.String({ description: 'Language tag for messages to receiver' }),
    ),
    recipients: t.Array(t.String({ description: 'List of recipient email addresses' }), {
      description: 'List of recipient email addresses',
    }),
  },
  { description: 'Request model for sending an email of a Download Share link' },
)

export const DownloadShareListSchema = t.Object(
  {
    items: t.Array(DownloadShareSchema, { description: 'List of Download Shares' }),
    range: RangeSchema,
  },
  { description: 'List of Download Shares' },
)

export const DownloadTokenGenerateResponseSchema = t.Object(
  { downloadUrl: t.String({ description: 'Download URL' }) },
  { description: 'Download URL' },
)

export const EmergencyMfaCodeResponseSchema = t.Object(
  {
    code: t.String({
      description: 'Emergency TOTP code which can be used instead of standard TOTP code',
    }),
  },
  { description: 'Emergency TOTP code' },
)

export const EnableCustomerEncryptionRequestSchema = t.Object(
  {
    dataSpaceRescueKey: UserKeyPairContainerSchema,
    enableCustomerEncryption: t.Boolean({
      description: 'Set `true` to enable encryption for this customer',
    }),
  },
  { description: 'Request model for enabling customer encryption' },
)

export const EncryptRoomRequestSchema = t.Object(
  {
    dataRoomRescueKey: t.Optional(UserKeyPairContainerSchema),
    isEncrypted: t.Boolean({ description: 'Encryption state' }),
    useDataSpaceRescueKey: t.Optional(
      t.Boolean({
        description: 'Use system emergency password (rescue key) for files in this room',
      }),
    ),
  },
  { description: 'Request model for handling encryption settings for a room' },
)

export const EncryptionInfoSchema = t.Object(
  {
    dataSpaceKeyState: t.UnionEnum(['none', 'available', 'pending'], {
      description: 'DRACOON key state',
      default: undefined,
    }),
    roomKeyState: t.UnionEnum(['none', 'available', 'pending'], {
      description: 'Room key state',
      default: undefined,
    }),
    userKeyState: t.UnionEnum(['none', 'available', 'pending'], {
      description: 'User key state',
      default: undefined,
    }),
  },
  { description: 'Encryption states' },
)

export const EncryptionPasswordPoliciesSchema = t.Object(
  {
    characterRules: t.Optional(CharacterRulesSchema),
    minLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 1024,
        description: 'Minimum number of characters a password must contain',
      }),
    ),
    rejectKeyboardPatterns: t.Optional(
      t.Boolean({
        description:
          'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
      }),
    ),
    rejectUserInfo: t.Optional(
      t.Boolean({
        description:
          'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
      }),
    ),
    updatedAt: t.Optional(t.Date({ description: 'Modification date' })),
    updatedBy: t.Optional(UserInfoSchema),
  },
  { description: 'Encryption password policies' },
)

export const ErrorResponseSchema = t.Object(
  {
    code: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'HTTP status code',
    }),
    debugInfo: t.Optional(t.String({ description: 'Debug information' })),
    errorCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Internal error code',
      }),
    ),
    message: t.String({ description: 'HTTP status code description' }),
  },
  { description: 'Error information' },
)

export const EventTypeSchema = t.Object(
  {
    id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'ID',
    }),
    name: t.String({ description: 'Name' }),
    usableCustomerAdminWebhook: t.Boolean({ description: 'Usable as customer admin webhook' }),
    usableNodeWebhook: t.Boolean({ description: 'Usable as node webhook' }),
    usablePushNotification: t.Boolean({ description: 'Usable as push notification' }),
    usableTenantWebhook: t.Boolean({ description: 'Usable as tenant webhook' }),
  },
  { description: 'Event type information' },
)

export const EventTypeListSchema = t.Object(
  { items: t.Array(EventTypeSchema, { description: 'List of event types' }) },
  { description: 'List of event types' },
)

export const EventlogConfigSchema = t.Object(
  {
    enabled: t.Optional(t.Boolean({ description: 'Is eventlog enabled?' })),
    logIpEnabled: t.Optional(
      t.Boolean({ description: 'Determines whether user’s IP address is logged.' }),
    ),
    retentionPeriod: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Retention period (in days) of event log entries.\n\nAfter that period, all entries are deleted.\n\nRecommended value: 7',
      }),
    ),
  },
  { description: 'Eventlog settings' },
)

export const FailoverServerSchema = t.Object(
  {
    failoverEnabled: t.Boolean({ description: 'RADIUS Failover Server is active' }),
    failoverIpAddress: t.String({
      description: 'RADIUS Failover Server IP Address\n\nRequired if failover server is enabled.',
    }),
    failoverPort: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'RADIUS Failover Server Port\n\nRequired if failover server is enabled.',
    }),
  },
  { description: 'Failover server information' },
)

export const FeatureSchema = t.Object(
  {
    featureId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'ID',
    }),
    featureName: t.String({ description: 'Name' }),
    isAvailable: t.Boolean({ description: 'Is Available' }),
  },
  { description: 'Feature' },
)

export const FeaturedOAuthClientSchema = t.Object(
  {
    isAvailable: t.Boolean({ description: 'Is Available' }),
    oauthClientName: t.Optional(t.String()),
  },
  { description: 'OAuthClientInfo' },
)

export const FileKeyContainerSchema = t.Object(
  {
    iv: t.String({ description: 'Initial vector' }),
    key: t.String({ description: 'Encryption key' }),
    tag: t.Optional(
      t.String({ description: 'Authentication tag\n\n(needed with authenticated encryption)' }),
    ),
    version: t.String({ description: 'Version' }),
  },
  { description: 'File key container' },
)

export const FileFileKeysSchema = t.Object(
  {
    fileKeyContainer: t.Optional(FileKeyContainerSchema),
    id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'File ID' }),
    ),
  },
  { description: 'File key information' },
)

export const FileVersionSchema = t.Object(
  {
    deleted: t.Optional(t.Boolean()),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Node ID' }),
    name: t.String({ description: 'Name' }),
    parentId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Parent node ID (room or folder)',
      }),
    ),
    referenceId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Reference ID. Identical across all versions of a file',
    }),
  },
  { description: 'List of File Versions' },
)

export const FileVersionListSchema = t.Object(
  {
    items: t.Array(FileVersionSchema, { description: 'List of file versions' }),
    range: RangeSchema,
  },
  { description: 'List of File Versions' },
)

export const FirstAdminUserSchema = t.Object(
  {
    authData: t.Optional(UserAuthDataSchema),
    authMethods: t.Optional(
      t.Array(UserAuthMethodSchema, {
        description:
          '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
        deprecated: true,
      }),
    ),
    email: t.Optional(t.String({ description: 'Email ' })),
    firstName: t.String({ description: 'User first name' }),
    gender: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.12.0\n\nGender',
        default: 'n',
        deprecated: true,
      }),
    ),
    language: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.7.0\n\nLanguage ID or ISO 639-1 code',
        deprecated: true,
      }),
    ),
    lastName: t.String({ description: 'User last name' }),
    login: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.13.0\n\nUser login name',
        deprecated: true,
      }),
    ),
    needsToChangePassword: t.Optional(
      t.Boolean({
        description:
          '&#128679; Deprecated since v4.13.0\n\nDetermines whether user has to change his / her initial password.\n\nuse `authDate.mustChangePassword` instead',
        deprecated: true,
      }),
    ),
    needsToChangeUserName: t.Optional(
      t.Boolean({
        description:
          '&#128679; Deprecated since v4.13.0\n\nIf `true`, the user must change the `userName` at the first login.',
        default: false,
        deprecated: true,
      }),
    ),
    notifyUser: t.Optional(
      t.Boolean({
        description:
          'Notify user about his new account\n\n* default: `true` for `basic` auth type\n\n* default: `false` for `active_directory`, `openid` and `radius` auth types',
      }),
    ),
    password: t.Optional(
      t.String({
        description:
          '&#128679; Deprecated since v4.13.0\n\nAn initial password may be preset\n\nuse `authData` instead',
        deprecated: true,
      }),
    ),
    phone: t.Optional(t.String({ description: 'Phone number' })),
    receiverLanguage: t.Optional(t.String({ description: 'IETF language tag' })),
    title: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.18.0\n\nJob title',
        deprecated: true,
      }),
    ),
    userName: t.Optional(t.String({ description: '&#128640; Since v4.13.0\n\nUsername' })),
  },
  { description: 'First administrator user' },
)

export const GeneralSettingsSchema = t.Object(
  {
    authTokenRestrictions: t.Optional(AuthTokenRestrictionsSchema),
    cryptoEnabled: t.Optional(
      t.Boolean({
        description:
          'Activation status of client-side encryption.\n\nCan only be enabled once; disabling is not possible.',
      }),
    ),
    emailNotificationButtonEnabled: t.Optional(
      t.Boolean({ description: 'Enable email notification button' }),
    ),
    eulaEnabled: t.Optional(
      t.Boolean({ description: 'Each user has to confirm the EULA at first login.' }),
    ),
    hideLoginInputFields: t.Optional(
      t.Boolean({
        description:
          '&#128679; Deprecated since v4.42.0\n\nDefines if login fields should be hidden',
        deprecated: true,
      }),
    ),
    mediaServerEnabled: t.Optional(
      t.Boolean({
        description:
          '&#128679; Deprecated since v4.12.0\n\nDetermines if the media server is enabled',
        deprecated: true,
      }),
    ),
    s3TagsEnabled: t.Optional(
      t.Boolean({ description: '&#128640; Since v4.9.0\n\nDefines if S3 tags are enabled' }),
    ),
    sharePasswordSmsEnabled: t.Optional(
      t.Boolean({ description: 'Allow sending of share passwords via SMS' }),
    ),
    useS3Storage: t.Optional(
      t.Boolean({ description: 'Defines if S3 is used as storage backend' }),
    ),
    weakPasswordEnabled: t.Optional(
      t.Boolean({
        description:
          '&#128679; Deprecated since v4.14.0\n\nAllow weak password\n\n* A weak password has to fulfill the following criteria:\n\n   * is at least 8 characters long\n\n   * contains letters and numbers\n\n* A strong password has to fulfill the following criteria in addition:\n\n   * contains at least one special character\n\n   * contains upper and lower case characters\n\nPlease use `GET /system/config/policies/passwords` API to get configured password policies.',
        deprecated: true,
      }),
    ),
  },
  { description: 'General settings' },
)

export const GeneralSettingsInfoSchema = t.Object(
  {
    authTokenRestrictions: t.Optional(AuthTokenRestrictionsSchema),
    cryptoEnabled: t.Optional(
      t.Boolean({
        description:
          'Activation status of client-side encryption.\n\nCan only be enabled once; disabling is not possible.',
      }),
    ),
    emailNotificationButtonEnabled: t.Optional(
      t.Boolean({ description: 'Enable email notification button' }),
    ),
    eulaEnabled: t.Optional(
      t.Boolean({ description: 'Each user has to confirm the EULA at first login.' }),
    ),
    hideLoginInputFields: t.Optional(
      t.Boolean({
        description:
          '&#128679; Deprecated since v4.42.0\n\nDefines if login fields should be hidden',
        deprecated: true,
      }),
    ),
    homeRoomParentId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: '&#128640; Since v4.10.0\n\nHomeroom Parent ID',
        readOnly: true,
      }),
    ),
    homeRoomsActive: t.Readonly(
      t.Boolean({ description: '&#128640; Since v4.10.0\n\nHomerooms active', readOnly: true }),
    ),
    mediaServerEnabled: t.Optional(
      t.Boolean({
        description:
          '&#128679; Deprecated since v4.12.0\n\nDetermines if the media server is enabled',
        deprecated: true,
      }),
    ),
    s3TagsEnabled: t.Optional(
      t.Boolean({ description: '&#128640; Since v4.9.0\n\nDefines if S3 tags are enabled' }),
    ),
    sharePasswordSmsEnabled: t.Optional(
      t.Boolean({ description: 'Allow sending of share passwords via SMS' }),
    ),
    subscriptionPlan: t.Readonly(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '&#128640; Since v4.30.0\n\nSubscription Plan',
        readOnly: true,
      }),
    ),
    useS3Storage: t.Optional(
      t.Boolean({ description: 'Defines if S3 is used as storage backend' }),
    ),
    weakPasswordEnabled: t.Optional(
      t.Boolean({
        description:
          '&#128679; Deprecated since v4.14.0\n\nAllow weak password\n\n* A weak password has to fulfill the following criteria:\n\n   * is at least 8 characters long\n\n   * contains letters and numbers\n\n* A strong password has to fulfill the following criteria in addition:\n\n   * contains at least one special character\n\n   * contains upper and lower case characters\n\nPlease use `GET /system/config/policies/passwords` API to get configured password policies.',
        deprecated: true,
      }),
    ),
  },
  { description: 'General settings' },
)

export const GeneratePresignedUrlsRequestSchema = t.Object(
  {
    firstPartNumber: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'First part number of a range of requested presigned URLs (for S3 it is: `1`)',
    }),
    lastPartNumber: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Last part number of a range of requested presigned URLs',
    }),
    size: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        '`Content-Length` header size for each presigned URL (in bytes)\n\n*MUST* be >= 5 MB except the last part.',
    }),
  },
  { description: 'Request model for generating presigned URLs' },
)

export const RightSchema = t.Object(
  {
    description: t.String({ description: 'Right description' }),
    id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Unique identifier for the right',
    }),
    name: t.String({ description: 'Right (unique) name' }),
  },
  { description: 'Right information' },
)

export const RoleSchema = t.Object(
  {
    description: t.String({ description: 'Role description' }),
    id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Unique identifier for the role',
    }),
    items: t.Optional(t.Array(RightSchema, { description: 'List of reachable right over role' })),
    name: t.String({ description: 'Role (unique) name' }),
  },
  { description: 'Role information' },
)

export const RoleListSchema = t.Object(
  { items: t.Array(RoleSchema, { description: 'List of roles' }) },
  { description: 'List of roles' },
)

export const GroupSchema = t.Object(
  {
    cntUsers: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Amount of users',
    }),
    createdAt: t.Date({ description: 'Creation date' }),
    createdBy: UserInfoSchema,
    expireAt: t.Optional(t.Date({ description: 'Expiration date' })),
    groupRoles: t.Optional(RoleListSchema),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unique identifier for the group',
    }),
    name: t.String({ description: 'Group name' }),
    updatedAt: t.Optional(t.Date({ description: 'Modification date' })),
    updatedBy: t.Optional(UserInfoSchema),
  },
  { description: 'Group information' },
)

export const GroupIdsSchema = t.Object(
  {
    ids: t.Array(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'List of group IDs' }),
      { description: 'List of group IDs' },
    ),
  },
  { description: 'Group IDs' },
)

export const GroupInfoSchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unique identifier for the group',
    }),
    name: t.String({ description: 'Group name' }),
  },
  { description: 'Group information' },
)

export const GroupListSchema = t.Object(
  { items: t.Array(GroupSchema, { description: 'List of groups' }), range: RangeSchema },
  { description: 'List of groups' },
)

export const GroupUserSchema = t.Object(
  {
    displayName: t.String({
      description:
        '&#128679; Deprecated since v4.11.0\n\nDisplay name\n\nuse information from `UserInfo` instead to combine a display name',
      deprecated: true,
    }),
    email: t.String({
      description:
        '&#128679; Deprecated since v4.11.0\n\nEmail \n\nuse `email` from `UserInfo` instead',
      deprecated: true,
    }),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        '&#128679; Deprecated since v4.11.0\n\nUnique identifier for the user\n\nuse `id` from `UserInfo` instead',
      deprecated: true,
    }),
    isMember: t.Boolean({ description: 'Determines whether user is a member of the group or not' }),
    login: t.String({
      description: '&#128679; Deprecated since v4.11.0\n\nUser login name',
      deprecated: true,
    }),
    userInfo: UserInfoSchema,
  },
  { description: 'User information' },
)

export const GroupUserListSchema = t.Object(
  {
    items: t.Array(GroupUserSchema, { description: 'List of group-user mappings' }),
    range: RangeSchema,
  },
  { description: 'List of users' },
)

export const GuestUsersPoliciesConfigSchema = t.Object(
  {
    isInviteUsersEnabled: t.Boolean({
      description: 'Determines whether the invite of users to rooms is enabled.',
    }),
  },
  { description: 'Set of guest user policies' },
)

export const InfrastructurePropertiesSchema = t.Object(
  {
    isDracoonCloud: t.Optional(
      t.Boolean({
        description:
          '&#128640; Since v4.21.0\n\nDetermines if the DRACOON Core is deployed in the cloud environment',
      }),
    ),
    mediaServerConfigEnabled: t.Optional(
      t.Boolean({ description: 'Determines if the media server is enabled' }),
    ),
    s3DefaultRegion: t.Optional(t.String({ description: 'Suggested S3 Region' })),
    s3EnforceDirectUpload: t.Optional(
      t.Boolean({ description: '&#128640; Since v4.15.0\n\nEnforce direct upload to S3' }),
    ),
    smsConfigEnabled: t.Optional(
      t.Boolean({ description: 'Allow sending of share passwords via SMS' }),
    ),
    tenantUuid: t.Optional(
      t.String({ description: '&#128640; Since v4.21.0\n\nCurrent tenant UUID' }),
    ),
  },
  { description: 'Infrastructure properties' },
)

export const LastAdminGroupRoomSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Room ID' }),
    name: t.String({ description: 'Room name' }),
    parentId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Parent room ID' }),
    ),
    parentPath: t.String({ description: 'Parent node path\n\n`/` if node is a root node (room)' }),
  },
  { description: 'Room information' },
)

export const LastAdminGroupRoomListSchema = t.Object(
  { items: t.Array(LastAdminGroupRoomSchema, { description: 'List of last admin rooms' }) },
  { description: 'List of (last admin group) rooms' },
)

export const LastAdminUserRoomSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Room ID' }),
    lastAdminInGroup: t.Boolean({
      description:
        'Determines whether user is last admin of a room due to being the last member of last admin group',
    }),
    lastAdminInGroupId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'ID of the last admin group where the user is the only remaining member\n\n(returned only if `lastAdminInGroup` is `true`)',
      }),
    ),
    name: t.String({ description: 'Room name' }),
    parentId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Parent room ID' }),
    ),
    parentPath: t.String({ description: 'Parent node path\n\n`/` if node is a root node (room)' }),
  },
  { description: 'Room information' },
)

export const LastAdminUserRoomListSchema = t.Object(
  { items: t.Array(LastAdminUserRoomSchema, { description: 'List of last admin rooms' }) },
  { description: 'List of (last admin user) rooms' },
)

export const LogEventSchema = t.Object(
  {
    attribute1: t.Optional(t.String({ description: 'Attribute 1' })),
    attribute2: t.Optional(t.String({ description: 'Attribute 2' })),
    attribute3: t.Optional(t.String({ description: 'Attribute 3' })),
    authParentSource: t.Optional(t.String({ description: 'Auth parent source ID' })),
    authParentTarget: t.Optional(t.String({ description: 'Auth parent target ID' })),
    customerId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unique identifier for the customer',
      }),
    ),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Event ID' }),
    message: t.String({ description: 'Event description' }),
    objectId1: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Object ID 1' }),
    ),
    objectId2: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Object ID 2' }),
    ),
    objectName1: t.Optional(t.String({ description: 'Object name 1' })),
    objectName2: t.Optional(t.String({ description: 'Object name 2' })),
    objectType1: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Object type 1',
      }),
    ),
    objectType2: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Object type 2',
      }),
    ),
    operationId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Operation type ID',
      }),
    ),
    operationName: t.Optional(t.String({ description: 'Operation name' })),
    status: t.Optional(
      t.UnionEnum([0, 2], {
        description: 'Operation status:\n\n* `0` - Success\n\n* `2` - Error',
        default: undefined,
      }),
    ),
    time: t.Date({ description: 'Event timestamp' }),
    userClient: t.Optional(t.String({ description: 'Client' })),
    userId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unique identifier for the user',
    }),
    userIp: t.Optional(t.String({ description: 'User IP' })),
    userName: t.Optional(t.String({ description: 'Username' })),
  },
  { description: 'Log event information' },
)

export const LogEventListSchema = t.Object(
  { items: t.Array(LogEventSchema, { description: 'List of log events' }), range: RangeSchema },
  { description: 'List of log events' },
)

export const LogOperationSchema = t.Object(
  {
    id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Operation type ID',
    }),
    isDeprecated: t.Boolean({
      description: 'Determines whether log operation is deprecated or not',
    }),
    name: t.String({ description: 'Operation name' }),
  },
  { description: 'Log operation' },
)

export const LogOperationListSchema = t.Object(
  { operationList: t.Array(LogOperationSchema, { description: 'List of all log operations' }) },
  { description: 'List of log operations' },
)

export const PasswordExpirationSchema = t.Object(
  {
    enabled: t.Boolean({ description: 'Determines whether password expiration is enabled' }),
    maxPasswordAge: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum allowed password age (in days)',
      }),
    ),
  },
  { description: 'Password expiration information' },
)

export const UserLockoutSchema = t.Object(
  {
    enabled: t.Boolean({ description: 'Determines whether user lockout is enabled' }),
    lockoutPeriod: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Amount of minutes a user has to wait to make another login attempt after `maxNumberOfLoginFailures` has been exceeded',
      }),
    ),
    maxNumberOfLoginFailures: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum allowed number of failed login attempts',
      }),
    ),
  },
  { description: 'User lockout information' },
)

export const LoginPasswordPoliciesSchema = t.Object(
  {
    characterRules: CharacterRulesSchema,
    minLength: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 1024,
      description: 'Minimum number of characters a password must contain',
    }),
    numberOfArchivedPasswords: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 10,
      description:
        'Number of passwords to archive\n\n(must be between `0` and `10`; `0` means that password history is disabled)',
    }),
    passwordExpiration: PasswordExpirationSchema,
    rejectDictionaryWords: t.Boolean({
      description: 'Determines whether a password must NOT contain word(s) from a dictionary',
    }),
    rejectKeyboardPatterns: t.Boolean({
      description:
        'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
    }),
    rejectUserInfo: t.Boolean({
      description:
        'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
    }),
    updatedAt: t.Date({ description: 'Modification date' }),
    updatedBy: UserInfoSchema,
    userLockout: UserLockoutSchema,
  },
  { description: 'Login password policies' },
)

export const LoginRequestSchema = t.Object(
  {
    authType: t.Optional(
      t.UnionEnum(['basic', 'active_directory', 'radius'], {
        description: 'Authentication methods',
        default: undefined,
      }),
    ),
    language: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.7.0\n\nLanguage ID or ISO 639-1 code',
        deprecated: true,
      }),
    ),
    login: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.7.0\n\nUser login name',
        deprecated: true,
      }),
    ),
    password: t.String({ description: 'Password' }),
    state: t.Optional(
      t.String({
        description:
          'For RADIUS Access-Challenge\n\nIf a `replyState` is returned, it must be included as `state` in the following request.',
      }),
    ),
    token: t.Optional(t.String({ description: 'RADIUS Token' })),
    userName: t.Optional(t.String({ description: '&#128640; Since v4.13.0\n\nUsername' })),
  },
  { description: 'User credentials' },
)

export const LoginResponseSchema = t.Object(
  { token: t.String({ description: 'Authentication token' }) },
  { description: 'Authentication token' },
)

export const MfaPoliciesConfigSchema = t.Object(
  {
    isMfaEnforced: t.Boolean({
      description: 'Determines whether multi-factor authentication is enforced',
    }),
  },
  { description: 'Set of multi-factor authentication policies' },
)

export const MfaSetupStatusSchema = t.Object(
  {
    createdAt: t.Date({ description: 'Creation date' }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'ID' }),
    mfaType: t.UnionEnum(['TOTP', 'EMERGENCY', 'U2F'], {
      description: 'Type of second factor authentication',
      default: undefined,
    }),
    name: t.String({
      description:
        'A name to identify the MFA setup by the user. Default is MFA-type followed by a number',
    }),
  },
  { description: 'Contains the save-to-send-out information of a MFA-setup' },
)

export const MfaTotpConfirmationRequestSchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'ID' }),
  otp: t.String({ description: 'Generated valid OTP' }),
})

export const UserIdFileIdItemSchema = t.Object(
  {
    fileId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'File ID' }),
    ),
    userId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unique identifier for the user',
      }),
    ),
  },
  { description: 'User ID and file ID mapping' },
)

export const UserUserPublicKeySchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unique identifier for the user',
      }),
    ),
    publicKeyContainer: t.Optional(PublicKeyContainerSchema),
  },
  { description: 'Public key information' },
)

export const MissingKeysResponseSchema = t.Object(
  {
    files: t.Optional(t.Array(FileFileKeysSchema, { description: 'List of file keys' })),
    items: t.Optional(
      t.Array(UserIdFileIdItemSchema, { description: 'List of user ID and file ID mappings' }),
    ),
    range: t.Optional(RangeSchema),
    users: t.Optional(
      t.Array(UserUserPublicKeySchema, { description: 'List of user public keys' }),
    ),
  },
  { description: 'Missing keys information' },
)

export const MoveNodeSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Source node ID' }),
    name: t.Optional(t.String({ description: 'New node name' })),
    timestampCreation: t.Optional(
      t.Date({
        description:
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
    timestampModification: t.Optional(
      t.Date({
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
  },
  { description: 'Moved node information' },
)

export const MoveNodesRequestSchema = t.Object(
  {
    items: t.Optional(t.Array(MoveNodeSchema, { description: 'List of nodes to be moved' })),
    keepShareLinks: t.Optional(
      t.Boolean({
        description: 'Preserve Download Share Links and point them to the new node.',
        default: false,
      }),
    ),
    nodeIds: t.Optional(
      t.Array(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Node IDs\n\nPlease use `items` instead.',
          deprecated: true,
        }),
        {
          description:
            '&#128679; Deprecated since v4.5.0\n\nNode IDs\n\nPlease use `items` instead.',
          deprecated: true,
        },
      ),
    ),
    resolutionStrategy: t.Optional(
      t.UnionEnum(['autorename', 'overwrite', 'fail'], {
        description:
          'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
        default: 'autorename',
      }),
    ),
  },
  { description: 'Request model for moving nodes' },
)

export const NewCustomerRequestSchema = t.Object(
  {
    activationCode: t.Optional(
      t.String({
        description:
          '&#128679; Deprecated since v4.8.0\n\nCustomer activation code string:\n\n* valid only for types `free` and `demo`\n\n* for `pay` customers it is empty',
        deprecated: true,
      }),
    ),
    companyName: t.Optional(t.String({ description: 'Company name' })),
    customerAttributes: t.Optional(CustomerAttributesSchema),
    customerContractType: t.UnionEnum(['demo', 'free', 'pay'], {
      description: 'Customer type',
      default: undefined,
    }),
    firstAdminUser: FirstAdminUserSchema,
    isLocked: t.Optional(
      t.Boolean({
        description:
          'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
        default: false,
      }),
    ),
    lockStatus: t.Optional(
      t.Boolean({
        description:
          '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
        default: false,
        deprecated: true,
      }),
    ),
    providerCustomerId: t.Optional(t.String({ description: 'Provider customer ID' })),
    quotaMax: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Maximal disc space which can be allocated by customer in bytes. -1 for unlimited',
    }),
    trialDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of days left for trial period (relevant only for type `demo`)\n\n(not used)',
      }),
    ),
    userMax: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Maximal number of users',
    }),
    webhooksMax: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: '&#128640; Since v4.19.0\n\nMaximal number of webhooks',
      }),
    ),
  },
  { description: 'Request model for creating a customer' },
)

export const NewCustomerResponseSchema = t.Object(
  {
    activationCode: t.Optional(
      t.String({
        description:
          '&#128679; Deprecated since v4.8.0\n\nCustomer activation code string:\n\n* valid only for types `free` and `demo`\n\n* for `pay` customers it is empty',
        deprecated: true,
      }),
    ),
    companyName: t.String({ description: 'Company name' }),
    createdAt: t.Optional(t.Date({ description: 'Creation date' })),
    customerAttributes: t.Optional(CustomerAttributesSchema),
    customerContractType: t.UnionEnum(['demo', 'free', 'pay'], {
      description: 'Customer type',
      default: undefined,
    }),
    customerUuid: t.String({ description: '&#128640; Since v4.21.0\n\nCustomer UUID' }),
    firstAdminUser: FirstAdminUserSchema,
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unique identifier for the customer',
      }),
    ),
    isLocked: t.Optional(
      t.Boolean({
        description:
          'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
        default: false,
      }),
    ),
    lockStatus: t.Boolean({
      description:
        '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
      default: false,
      deprecated: true,
    }),
    providerCustomerId: t.Optional(t.String({ description: 'Provider customer ID' })),
    quotaMax: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Maximal disc space which can be allocated by customer in bytes. -1 for unlimited',
    }),
    trialDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of days left for trial period (relevant only for type `demo`)\n\n(not used)',
      }),
    ),
    userMax: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Maximal number of users',
    }),
    webhooksMax: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: '&#128640; Since v4.19.0\n\nMaximal number of webhooks',
      }),
    ),
  },
  { description: 'Customer information' },
)

export const NodeSchema = t.Recursive((Self) =>
  t.Object(
    {
      authParentId: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: '&#128640; Since v4.15.0\n\nAuth parent room ID',
        }),
      ),
      branchVersion: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Version of last change in this node or a node further down the tree.',
        }),
      ),
      children: t.Optional(
        t.Array(Self, {
          description:
            '&#128679; Deprecated since v4.10.0\n\nChild nodes list (if requested)\n\n(for rooms / folders only)',
          deprecated: true,
        }),
      ),
      classification: t.Optional(
        t.UnionEnum([1, 2, 3, 4], {
          description:
            'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential',
          default: undefined,
        }),
      ),
      cntChildren: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            '&#128679; Deprecated since v4.11.0\n\nNumber of direct children\n\n(no recursion; for rooms / folders only)',
          deprecated: true,
        }),
      ),
      cntComments: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Returns the number of comments of this node.',
        }),
      ),
      cntDeletedVersions: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Number of deleted versions of this file / folder\n\n(for rooms / folders only)',
        }),
      ),
      cntDownloadShares: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Returns the number of Download Shares of this node.',
        }),
      ),
      cntFiles: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            '&#128640; Since v4.11.0\n\nAmount of direct child files where this node is the parent node\n\n(no recursion; for rooms / folders only)',
        }),
      ),
      cntFolders: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            '&#128640; Since v4.11.0\n\nAmount of direct child folders where this node is the parent node\n\n(no recursion; for rooms / folders only)',
        }),
      ),
      cntRooms: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            '&#128640; Since v4.11.0\n\nAmount of direct child rooms where this node is the parent node\n\n(no recursion; for rooms only)',
        }),
      ),
      cntUploadShares: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Returns the number of Upload Shares of this node.',
        }),
      ),
      createdAt: t.Optional(t.Date({ description: 'Creation date' })),
      createdBy: t.Optional(UserInfoSchema),
      encryptionInfo: t.Optional(EncryptionInfoSchema),
      expireAt: t.Optional(t.Date({ description: 'Expiration date' })),
      fileType: t.Optional(t.String({ description: 'File type / extension (for files only)' })),
      hasActivitiesLog: t.Optional(
        t.Boolean({ description: 'Is activities log active (for rooms only)', default: true }),
      ),
      hash: t.Optional(t.String({ description: 'MD5 hash of file' })),
      id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Node ID' }),
      inheritPermissions: t.Optional(
        t.Boolean({
          description:
            'Inherit permissions from parent room\n\n(default: `false` if `parentId` is `0`; otherwise: `true`)',
        }),
      ),
      isBrowsable: t.Optional(
        t.Boolean({
          description:
            '&#128640; Since v4.11.0\n\nDetermines whether node is browsable by client (for rooms only)',
        }),
      ),
      isEncrypted: t.Optional(t.Boolean({ description: 'Encryption state' })),
      isFavorite: t.Optional(
        t.Boolean({ description: 'Node is marked as favorite (for rooms / folders only)' }),
      ),
      mediaToken: t.Optional(t.String({ description: 'Media server media token' })),
      mediaType: t.Optional(t.String({ description: 'File media type (for files only)' })),
      name: t.String({ description: 'Name' }),
      notes: t.Optional(t.String({ description: 'User notes' })),
      parentId: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Parent node ID (room or folder)',
        }),
      ),
      parentPath: t.Optional(
        t.String({ description: 'Parent node path\n\n`/` if node is a root node (room)' }),
      ),
      permissions: t.Optional(NodePermissionsSchema),
      quota: t.Optional(
        t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Quota in byte' }),
      ),
      recycleBinRetentionPeriod: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: 0,
          maximum: 9999,
          description: 'Retention period for deleted nodes in days',
        }),
      ),
      referenceId: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            '&#128640; Since v4.37.0\n\nReference ID. Identical across all versions of a file',
        }),
      ),
      size: t.Optional(
        t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Node size in byte' }),
      ),
      timestampCreation: t.Optional(
        t.Date({
          description:
            '&#128640; Since v4.22.0\n\nTime the node was created on external file system',
        }),
      ),
      timestampModification: t.Optional(
        t.Date({
          description:
            '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system',
        }),
      ),
      type: t.UnionEnum(['room', 'folder', 'file'], {
        description: 'Node type',
        default: undefined,
      }),
      updatedAt: t.Optional(t.Date({ description: 'Modification date' })),
      updatedBy: t.Optional(UserInfoSchema),
    },
    { description: 'Node information (Node can be a room, folder or file)' },
  ),
)

export const NodeListSchema = t.Object(
  { items: t.Array(NodeSchema, { description: 'List of nodes' }), range: RangeSchema },
  { description: 'List of nodes' },
)

export const NodeParentSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Node ID' }),
    name: t.String({ description: 'Node name' }),
    parentId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Parent node ID (room or folder)',
      }),
    ),
    type: t.String({ description: 'Node type' }),
  },
  { description: 'Parent node' },
)

export const NodeParentListSchema = t.Object(
  { items: t.Optional(t.Array(NodeParentSchema, { description: 'List of node parents' })) },
  { description: 'List of parent nodes' },
)

export const NotificationChannelSchema = t.Object(
  {
    frequency: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Channel frequency (aggregation window size in minutes)',
    }),
    id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Channel ID',
    }),
    isEnabled: t.Boolean({ description: 'Determines whether channel is enabled' }),
    name: t.String({ description: 'Name' }),
    type: t.String({ description: 'Channel type (only `EMAIL` available at the moment)' }),
  },
  { description: 'Notification channel information' },
)

export const NotificationChannelActivationRequestSchema = t.Object(
  {
    channelId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Channel ID',
    }),
    isEnabled: t.Boolean({ description: 'Determines whether channel is enabled' }),
  },
  { description: 'Request model for switching notification channel status' },
)

export const NotificationChannelListSchema = t.Object(
  { items: t.Array(NotificationChannelSchema, { description: 'List of notification channels' }) },
  { description: 'List of notification channels' },
)

export const NotificationConfigSchema = t.Object(
  {
    channelIds: t.Array(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'List of notification channel IDs',
      }),
      { description: 'List of notification channel IDs' },
    ),
    eventTypeName: t.String({ description: 'Event type name' }),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Notification configuration ID',
    }),
    scopeId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Scope ID',
    }),
  },
  { description: 'Notification configuration information' },
)

export const NotificationConfigChangeRequestSchema = t.Object(
  {
    channelIds: t.Array(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'List of notification channel IDs.\n\nLeave empty to disable notifications.',
      }),
      { description: 'List of notification channel IDs.\n\nLeave empty to disable notifications.' },
    ),
  },
  { description: 'Request model for updating notification configuration' },
)

export const NotificationConfigListSchema = t.Object(
  {
    items: t.Array(NotificationConfigSchema, {
      description: 'List of notification configurations',
    }),
  },
  { description: 'List of notification configurations' },
)

export const NotificationScopeSchema = t.Object(
  {
    id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Scope ID',
    }),
    name: t.String({ description: 'Name' }),
  },
  { description: 'Notification scope information' },
)

export const NotificationScopeListSchema = t.Object(
  { items: t.Array(NotificationScopeSchema, { description: 'List of notification scopes' }) },
  { description: 'List of notification scopes' },
)

export const OAuthApprovalSchema = t.Object(
  {
    clientId: t.String({ description: 'ID of the OAuth client' }),
    clientName: t.String({
      description: 'Name, which is shown at the client configuration and authorization.',
    }),
    expiresAt: t.Optional(t.Date({ description: 'Expiration date of the approval' })),
  },
  { description: 'OAuth client approval information' },
)

export const OAuthAuthorizationSchema = t.Object(
  {
    clientId: t.String({ description: 'ID of the OAuth client' }),
    clientName: t.String({
      description: 'Name, which is shown at the client configuration and authorization.',
    }),
    createdAt: t.Optional(
      t.Date({ description: '&#128640; Since v4.13.0\n\nCreation date of the authorization' }),
    ),
    expiresAt: t.Optional(t.Date({ description: 'Expiration date of the authorization' })),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: '&#128640; Since v4.12.0\n\nID of the OAuth authorization',
      }),
    ),
    isCurrentAuthorization: t.Optional(
      t.Boolean({
        description:
          '&#128640; Since v4.25.0\n\nDetermines whether authorization matches the one from Authorization Header',
      }),
    ),
    isStandard: t.Optional(
      t.Boolean({
        description: '&#128640; Since v4.12.0\n\nDetermines whether client is a standard client.',
      }),
    ),
    usedAt: t.Optional(
      t.Date({
        description:
          '&#128640; Since v4.13.0\n\nUsage date of the authorization\n\n(Time of last usage.)',
      }),
    ),
    userAgentCategory: t.UnionEnum(['browser', 'native', 'unknown'], {
      description: '&#128640; Since v4.12.0\n\nUser agent category.',
      default: undefined,
    }),
    userAgentInfo: t.Optional(
      t.String({ description: '&#128640; Since v4.12.0\n\nUser agent info.' }),
    ),
    userAgentOs: t.Optional(t.String({ description: '&#128640; Since v4.12.0\n\nUser agent OS.' })),
    userAgentType: t.Optional(
      t.String({ description: '&#128640; Since v4.12.0\n\nUser agent type.' }),
    ),
  },
  { description: 'OAuth authorization' },
)

export const OAuthClientSchema = t.Object(
  {
    accessTokenValidity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Validity of the access token in seconds.',
      }),
    ),
    approvalValidity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '&#128640; Since v4.22.0\n\nValidity of the approval interval in seconds.',
      }),
    ),
    clientId: t.String({ description: 'ID of the OAuth client' }),
    clientName: t.Optional(
      t.String({
        description: 'Name, which is shown at the client configuration and authorization.',
      }),
    ),
    clientSecret: t.Optional(
      t.String({ description: 'Secret, which client uses at authentication.' }),
    ),
    clientType: t.Optional(
      t.UnionEnum(['confidential', 'public'], {
        description: 'Determines whether client is a confidential or public client.',
        default: undefined,
      }),
    ),
    grantTypes: t.UnionEnum(
      ['authorization_code', 'client_credentials', 'implicit', 'password', 'refresh_token'],
      {
        description:
          'Authorized grant types\n\n* `authorization_code`\n\n* `implicit`\n\n* `password`\n\n* `client_credentials`\n\n* `refresh_token`\n\n\n\ncf. [RFC 6749](https://tools.ietf.org/html/rfc6749)',
        default: undefined,
      },
    ),
    isEnabled: t.Optional(t.Boolean({ description: 'Determines whether client is enabled.' })),
    isExternal: t.Optional(
      t.Boolean({ description: 'Determines whether client is an external client.' }),
    ),
    isStandard: t.Optional(
      t.Boolean({ description: 'Determines whether client is a standard client.' }),
    ),
    redirectUris: t.Optional(
      t.Array(
        t.String({ description: 'URIs, to which a user is redirected after authorization.' }),
        { description: 'URIs, to which a user is redirected after authorization.' },
      ),
    ),
    refreshTokenValidity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Validity of the refresh token in seconds.',
      }),
    ),
  },
  { description: 'OAuth client information' },
)

export const OpenIdProviderSchema = t.Object(
  {
    id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'ID',
    }),
    isGlobalAvailable: t.Boolean({ description: 'Is available for all customers' }),
    issuer: t.String({
      description: 'Issuer identifier of the IDP\n\nThe value is a case sensitive URL.',
    }),
    mappingClaim: t.String({
      description: 'Name of the claim which is used for the user mapping.',
    }),
    name: t.String({ description: 'Name of the IDP' }),
    userManagementUrl: t.Optional(
      t.String({ description: 'URL of the user management UI.\n\nUse empty string to remove.' }),
    ),
  },
  { description: 'OpenID Connect provider information' },
)

export const OpenIdAuthInfoSchema = t.Object(
  {
    items: t.Array(OpenIdProviderSchema, {
      description: 'List of available OpenID Connect identity providers',
    }),
  },
  { description: 'List of OpenID Connect providers' },
)

export const OpenIdIdpConfigSchema = t.Object(
  {
    authorizationEndPointUrl: t.Optional(
      t.String({ description: 'URL of the authorization endpoint' }),
    ),
    clientId: t.Optional(t.String({ description: 'ID of the OpenID client' })),
    clientSecret: t.Optional(
      t.String({ description: 'Secret, which client uses at authentication.' }),
    ),
    fallbackMappingClaim: t.Optional(
      t.String({ description: 'Name of the claim which is used for the user mapping fallback.' }),
    ),
    flow: t.Optional(
      t.UnionEnum(['authorization_code', 'hybrid'], {
        description: '&#128640; Since v4.11.0\n\nFlow, which is used at authentication',
        default: undefined,
      }),
    ),
    id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'ID',
    }),
    issuer: t.Optional(
      t.String({
        description: 'Issuer identifier of the IDP\n\nThe value is a case sensitive URL.',
      }),
    ),
    jwksEndPointUrl: t.Optional(t.String({ description: 'URL of the JWKS endpoint' })),
    mappingClaim: t.Optional(
      t.String({ description: 'Name of the claim which is used for the user mapping.' }),
    ),
    name: t.Optional(t.String({ description: 'Name of the IDP' })),
    pkceChallengeMethod: t.Optional(
      t.String({
        description:
          'PKCE code challenge method.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
      }),
    ),
    pkceEnabled: t.Optional(
      t.Boolean({
        description:
          'Determines whether PKCE is enabled.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
        default: false,
      }),
    ),
    redirectUris: t.Optional(
      t.Array(
        t.String({ description: 'URIs, to which a user is redirected after authorization.' }),
        { description: 'URIs, to which a user is redirected after authorization.' },
      ),
    ),
    scopes: t.Optional(
      t.Array(
        t.String({
          description:
            'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
        }),
        {
          description:
            'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
        },
      ),
    ),
    tokenEndPointUrl: t.Optional(t.String({ description: 'URL of the token endpoint' })),
    userImportEnabled: t.Optional(
      t.Boolean({
        description:
          'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
        default: false,
      }),
    ),
    userImportGroup: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
      }),
    ),
    userInfoEndPointUrl: t.Optional(t.String({ description: 'URL of the user info endpoint' })),
    userInfoSource: t.Optional(
      t.UnionEnum(['user_info_endpoint', 'id_token'], {
        description:
          '&#128640; Since v4.23.0\n\nSource, which is used to get user information at the import or update of a user.',
        default: undefined,
      }),
    ),
    userManagementUrl: t.Optional(
      t.String({ description: 'URL of the user management UI.\n\nUse empty string to remove.' }),
    ),
    userUpdateEnabled: t.Optional(
      t.Boolean({
        description:
          'Determines if the DRACOON account is updated with data from AD / IDP.\n\nFor OpenID Connect, the scopes `email` and `profile` are needed.',
        default: false,
      }),
    ),
  },
  { description: 'OpenID Connect IDP configuration' },
)

export const SharesPasswordPoliciesSchema = t.Object(
  {
    characterRules: t.Optional(CharacterRulesSchema),
    minLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 1024,
        description: 'Minimum number of characters a password must contain',
      }),
    ),
    rejectDictionaryWords: t.Optional(
      t.Boolean({
        description: 'Determines whether a password must NOT contain word(s) from a dictionary',
      }),
    ),
    rejectKeyboardPatterns: t.Optional(
      t.Boolean({
        description:
          'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
      }),
    ),
    rejectUserInfo: t.Optional(
      t.Boolean({
        description:
          'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
      }),
    ),
    updatedAt: t.Optional(t.Date({ description: 'Modification date' })),
    updatedBy: t.Optional(UserInfoSchema),
  },
  { description: 'Shares password policies' },
)

export const PasswordPoliciesConfigSchema = t.Object(
  {
    encryptionPasswordPolicies: t.Optional(EncryptionPasswordPoliciesSchema),
    loginPasswordPolicies: t.Optional(LoginPasswordPoliciesSchema),
    sharesPasswordPolicies: t.Optional(SharesPasswordPoliciesSchema),
  },
  { description: 'Set of password policies' },
)

export const ViolatedPasswordPolicySchema = t.Object(
  {
    message: t.Optional(t.String({ description: 'Message from password validator' })),
    name: t.Optional(t.String({ description: 'Name of the violated password policy' })),
  },
  { description: 'Violated password policy information' },
)

export const PasswordPolicyViolationResponseSchema = t.Object(
  {
    code: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'HTTP status code',
    }),
    debugInfo: t.Optional(t.String({ description: 'Debug information' })),
    errorCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Internal error code',
      }),
    ),
    message: t.String({ description: 'HTTP status code description' }),
    violatedPasswordPolicies: t.Optional(
      t.Array(ViolatedPasswordPolicySchema, { description: 'List of violated password policies' }),
    ),
  },
  { description: 'List of violated password policies' },
)

export const PendingAssignmentSchema = t.Object(
  {
    groupId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unique identifier for the group',
    }),
    roomId: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Room ID' }),
    roomName: t.String({ description: 'Room name' }),
    state: t.UnionEnum(['ACCEPTED', 'DENIED', 'WAITING'], {
      description: 'Acceptance state:\n\n* `ACCEPTED`\n\n* `WAITING`\n\n* `DENIED`',
      default: undefined,
    }),
    userId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unique identifier for the user',
    }),
  },
  { description: 'Pending assignment information' },
)

export const PendingGroupDataSchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unique identifier for the group\n\nuse `id` from `GroupInfo` instead',
    }),
    name: t.String({ description: 'Group name\n\nuse `name` from `GroupInfo` instead' }),
  },
  { description: 'Pending group information', deprecated: true },
)

export const PendingUserDataSchema = t.Object(
  {
    displayName: t.String({
      description:
        'Display name\n\nuse information from `UserInfo` instead to combine a display name',
    }),
    email: t.String({ description: 'Email \n\nuse `email` from `UserInfo` instead' }),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unique identifier for the user',
    }),
    login: t.String({ description: 'User login name' }),
  },
  { description: 'Pending user information', deprecated: true },
)

export const PendingAssignmentDataSchema = t.Object(
  {
    groupInfo: GroupInfoSchema,
    pendingGroupData: PendingGroupDataSchema,
    pendingUserData: PendingUserDataSchema,
    roomId: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Room ID' }),
    roomName: t.String({ description: 'Room name' }),
    state: t.UnionEnum(['ACCEPTED', 'DENIED', 'WAITING'], {
      description: 'Acceptance state:\n\n* `ACCEPTED`\n\n* `WAITING`\n\n* `DENIED`',
      default: undefined,
    }),
    userInfo: UserInfoSchema,
  },
  { description: 'Pending assignment information' },
)

export const PendingAssignmentListSchema = t.Object(
  {
    items: t.Array(PendingAssignmentDataSchema, {
      description: 'List of pending assignment information',
    }),
    range: t.Optional(RangeSchema),
  },
  { description: 'List of pending assignments' },
)

export const PendingAssignmentsRequestSchema = t.Object(
  { items: t.Array(PendingAssignmentSchema, { description: 'List of pending assignments' }) },
  { description: 'Request model for handling pending assignments' },
)

export const PresignedUrlSchema = t.Object(
  {
    partNumber: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Corresponding part number',
    }),
    url: t.String({ description: 'S3 presigned URL' }),
  },
  { description: 'Presigned URL information' },
)

export const PresignedUrlListSchema = t.Object(
  { urls: t.Array(PresignedUrlSchema, { description: 'List of S3 presigned URLs' }) },
  { description: 'List of generated presigned URLs' },
)

export const ProductPackageResponseSchema = t.Object(
  {
    clients: t.Array(FeaturedOAuthClientSchema, { description: 'OAuth Client Information' }),
    features: t.Array(FeatureSchema, { description: 'Features' }),
    productPackageId: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'ID' }),
    productPackageName: t.String({ description: 'Name' }),
  },
  { description: 'ProductPackageResponse' },
)

export const ProductPackageResponseListSchema = t.Object(
  { packages: t.Array(ProductPackageResponseSchema, { description: 'Packages' }) },
  { description: 'ProductPackageResponseList' },
)

export const ProfileAttributesSchema = t.Object(
  {
    items: t.Array(KeyValueEntrySchema, { description: 'List of key-value pairs' }),
    range: RangeSchema,
  },
  { description: 'User profile attributes' },
)

export const ProfileAttributesRequestSchema = t.Object(
  { items: t.Array(KeyValueEntrySchema, { description: 'List of key-value pairs' }) },
  { description: 'Request model for setting user profile attributes' },
)

export const PublicDownloadShareSchema = t.Object(
  {
    createdAt: t.Date({ description: 'Creation date' }),
    creatorName: t.String({ description: 'Creator name' }),
    creatorUsername: t.Optional(t.String({ description: 'Creator username' })),
    expireAt: t.Optional(t.Date({ description: 'Expiration date' })),
    fileKey: t.Optional(FileKeySchema),
    fileName: t.String({ description: 'File name' }),
    hasDownloadLimit: t.Boolean({
      description:
        '&#128640; Since v4.11.0\n\nDetermines whether Download Share has a limit for amount of downloads',
    }),
    isEncrypted: t.Optional(t.Boolean({ description: 'Encryption state' })),
    isProtected: t.Boolean({ description: 'Is share protected by password' }),
    limitReached: t.Boolean({ description: 'Downloads limit reached' }),
    mediaType: t.String({
      description:
        '&#128640; Since v4.11.0\n\n* `application/zip` (for folders and rooms)\n\n* actual file media type (for files only)',
    }),
    name: t.Optional(t.String({ description: 'Share display name (alias name)' })),
    notes: t.Optional(t.String({ description: 'User notes' })),
    privateKeyContainer: t.Optional(PrivateKeyContainerSchema),
    size: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'File size or container size not compressed (in bytes)',
    }),
  },
  { description: 'Download Share information' },
)

export const PublicDownloadTokenGenerateRequestSchema = t.Object(
  {
    password: t.Optional(
      t.String({ description: 'Password (only for password-protected shares)' }),
    ),
  },
  { description: 'Request model for generating download URL' },
)

export const PublicDownloadTokenGenerateResponseSchema = t.Object(
  { downloadUrl: t.Optional(t.String({ description: 'Download URL' })) },
  { description: 'Download URL' },
)

export const PublicUploadedFileDataSchema = t.Object(
  {
    createdAt: t.Date({ description: 'Creation date' }),
    hash: t.Optional(t.String({ description: 'Hash value of transferred file' })),
    name: t.String({ description: 'Name' }),
    size: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'File size in byte',
    }),
  },
  { description: 'File information' },
)

export const UserUserPublicKeyListSchema = t.Object(
  { items: t.Array(UserUserPublicKeySchema, { description: 'List of user public keys' }) },
  { description: 'List of user public keys' },
)

export const PublicUploadShareSchema = t.Object(
  {
    createdAt: t.Date({ description: 'Creation date' }),
    creatorName: t.String({ description: '&#128640; Since v4.11.0\n\nCreator name' }),
    creatorUsername: t.Optional(
      t.String({ description: '&#128640; Since v4.11.0\n\nCreator username' }),
    ),
    expireAt: t.Optional(t.Date({ description: 'Expiration date' })),
    isEncrypted: t.Optional(t.Boolean({ description: 'Encryption state' })),
    isProtected: t.Boolean({ description: 'Is share protected by password' }),
    name: t.Optional(t.String({ description: 'Share display name (alias name)' })),
    notes: t.Optional(t.String({ description: 'User notes' })),
    remainingSize: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Remaining size' }),
    ),
    remainingSlots: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Remaining slots',
      }),
    ),
    showUploadedFiles: t.Optional(
      t.Boolean({ description: 'Allow display of already uploaded files' }),
    ),
    uploadedFiles: t.Optional(
      t.Array(PublicUploadedFileDataSchema, { description: 'List of (public) uploaded files' }),
    ),
    userUserPublicKeyList: t.Optional(UserUserPublicKeyListSchema),
  },
  { description: 'Upload Share information' },
)

export const RadiusChallengeResponseSchema = t.Object(
  {
    code: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'HTTP status code',
    }),
    debugInfo: t.Optional(t.String({ description: 'Debug information' })),
    errorCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Internal error code',
      }),
    ),
    message: t.String({ description: 'HTTP status code description' }),
    replyMessage: t.String({
      description: 'RADIUS Reply-Message\n\nInstruction how to handle the situation.',
    }),
    replyState: t.String({
      description:
        'For RADIUS Access-Challenge\n\nIf a `replyState` is returned, it must be included as `state` in the following request.',
    }),
  },
  { description: 'RADIUS challenge reply' },
)

export const RadiusConfigSchema = t.Object(
  {
    failoverServer: t.Optional(FailoverServerSchema),
    ipAddress: t.String({ description: 'RADIUS Server IP Address' }),
    otpPinFirst: t.Boolean({
      description: 'Sequence order of concatenated PIN and one-time token',
      default: true,
    }),
    port: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'RADIUS Server Port',
    }),
    sharedSecret: t.String({ description: 'Shared Secret to access the RADIUS server' }),
  },
  { description: 'RADIUS configuration' },
)

export const RadiusConfigCreateRequestSchema = t.Object(
  {
    failoverServer: t.Optional(FailoverServerSchema),
    ipAddress: t.String({ description: 'RADIUS Server IP Address' }),
    otpPinFirst: t.Optional(
      t.Boolean({
        description: 'Sequence order of concatenated PIN and one-time token',
        default: true,
      }),
    ),
    port: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'RADIUS Server Port',
    }),
    sharedSecret: t.String({ description: 'Shared Secret to access the RADIUS server' }),
  },
  { description: 'Request model for creating a RADIUS configuration' },
)

export const RadiusConfigUpdateRequestSchema = t.Object(
  {
    failoverServer: t.Optional(FailoverServerSchema),
    ipAddress: t.Optional(t.String({ description: 'RADIUS Server IP Address' })),
    otpPinFirst: t.Optional(
      t.Boolean({
        description: 'Sequence order of concatenated PIN and one-time token',
        default: true,
      }),
    ),
    port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'RADIUS Server Port',
      }),
    ),
    sharedSecret: t.Optional(
      t.String({ description: 'Shared Secret to access the RADIUS server' }),
    ),
  },
  { description: 'Request model for updating a RADIUS configuration' },
)

export const RecoverUserNameRequestSchema = t.Object(
  {
    creatorLanguage: t.Optional(t.String({ description: 'IETF language tag' })),
    email: t.String({ description: 'Email ' }),
  },
  { description: 'Recover usernames for email' },
)

export const ResetPasswordRequestSchema = t.Object(
  {
    creatorLanguage: t.Optional(t.String({ description: 'IETF language tag' })),
    language: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.7.0\n\nLanguage ID or ISO 639-1 code',
        deprecated: true,
      }),
    ),
    login: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.13.0\n\nUser login name',
        deprecated: true,
      }),
    ),
    userName: t.Optional(t.String({ description: '&#128640; Since v4.13.0\n\nUsername' })),
  },
  { description: "Request model for reseting user's login password" },
)

export const ResetPasswordTokenValidateResponseSchema = t.Object(
  {
    allowSystemGlobalWeakPassword: t.Optional(
      t.Boolean({
        description:
          '&#128679; Deprecated since v4.14.0\n\nAllow weak password\n\nPlease use `loginPasswordPolicies` instead',
        deprecated: true,
      }),
    ),
    firstName: t.String({ description: 'User first name' }),
    gender: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.12.0\n\nGender',
        default: 'n',
        deprecated: true,
      }),
    ),
    lastName: t.String({ description: 'User last name' }),
    loginPasswordPolicies: t.Optional(LoginPasswordPoliciesSchema),
    title: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.18.0\n\nJob title',
        deprecated: true,
      }),
    ),
  },
  { description: 'Password reset information' },
)

export const ResetPasswordWithTokenRequestSchema = t.Object(
  { password: t.String({ description: 'New password' }) },
  { description: 'New password' },
)

export const RestoreDeletedNodesRequestSchema = t.Object(
  {
    deletedNodeIds: t.Array(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'List of deleted node IDs',
      }),
      { description: 'List of deleted node IDs' },
    ),
    keepShareLinks: t.Optional(
      t.Boolean({
        description: 'Preserve Download Share Links and point them to the new node.',
        default: false,
      }),
    ),
    parentId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Node parent ID\n\n(default: previous parent ID)',
      }),
    ),
    resolutionStrategy: t.Optional(
      t.UnionEnum(['autorename', 'overwrite', 'fail'], {
        description:
          'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
        default: 'autorename',
      }),
    ),
  },
  { description: 'Request model for restoring deleted nodes' },
)

export const RoleGroupSchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unique identifier for the group',
    }),
    isMember: t.Boolean({ description: 'Is group member of the role' }),
    name: t.String({ description: 'Group name' }),
  },
  { description: 'Group information' },
)

export const RoleGroupListSchema = t.Object(
  {
    items: t.Array(RoleGroupSchema, { description: 'List of role-group mappings' }),
    range: RangeSchema,
  },
  { description: 'List of groups with assigned role' },
)

export const RoleUserSchema = t.Object(
  {
    displayName: t.String({
      description:
        '&#128679; Deprecated since v4.11.0\n\nDisplay name\n\nuse information from `UserInfo` instead to combine a display name',
      deprecated: true,
    }),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        '&#128679; Deprecated since v4.11.0\n\nUnique identifier for the user\n\nuse `id` from `UserInfo` instead',
      deprecated: true,
    }),
    isMember: t.Boolean({ description: 'Is user member of the role' }),
    userInfo: UserInfoSchema,
  },
  { description: 'User information' },
)

export const RoleUserListSchema = t.Object(
  {
    items: t.Array(RoleUserSchema, { description: 'List of role-user mappings' }),
    range: RangeSchema,
  },
  { description: 'List of users with assigned role' },
)

export const RoomDataSchema = t.Recursive((Self) =>
  t.Object(
    {
      children: t.Optional(
        t.Array(Self, {
          description:
            '&#128679; Deprecated since v4.10.0\n\nList of rooms, where this room is a parent (if exist)',
          deprecated: true,
        }),
      ),
      cntDownloadShares: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Returns the number of Download Shares of this node.',
        }),
      ),
      cntUploadShares: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Returns the number of Upload Shares of this node.',
        }),
      ),
      createdAt: t.Optional(t.Date({ description: 'Expiration date' })),
      createdBy: t.Optional(UserInfoSchema),
      hasRecycleBin: t.Boolean({
        description:
          '&#128679; Deprecated since v4.10.0\n\nIs recycle bin active (for rooms only)\n\nRecycle bin is always on (disabling is not possible).',
        deprecated: true,
      }),
      id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Room ID' }),
      isEncrypted: t.Boolean({ description: 'Encryption state' }),
      isFavorite: t.Optional(
        t.Boolean({ description: 'Node is marked as favorite (for rooms / folders only)' }),
      ),
      isGranted: t.Boolean({ description: 'Is user granted room permissions' }),
      name: t.String({ description: 'Name' }),
      parentId: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Parent node ID (room or folder)',
        }),
      ),
      permissions: t.Optional(NodePermissionsSchema),
      quota: t.Optional(
        t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Quota in byte' }),
      ),
      recycleBinRetentionPeriod: t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 9999,
        description: 'Retention period for deleted nodes in days',
      }),
      size: t.Optional(
        t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Room size' }),
      ),
      type: t.Optional(t.Literal('room', { description: 'Node type' })),
      updatedAt: t.Optional(t.Date({ description: 'Modification date' })),
      updatedBy: t.Optional(UserInfoSchema),
    },
    { description: 'Room information' },
  ),
)

export const RoomGroupSchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unique identifier for the group',
    }),
    isGranted: t.Boolean({ description: 'Is user granted room permissions' }),
    name: t.String({ description: 'Group name' }),
    newGroupMemberAcceptance: t.Optional(
      t.UnionEnum(['autoallow', 'pending'], {
        description:
          'Behaviour when new users are added to the group:\n\n* `autoallow`\n\n* `pending`\n\n\n\nOnly relevant if `adminGroupIds` has items.',
        default: 'autoallow',
      }),
    ),
    permissions: t.Optional(NodePermissionsSchema),
  },
  { description: 'Group information' },
)

export const RoomGroupListSchema = t.Object(
  {
    items: t.Array(RoomGroupSchema, { description: 'List of room-group mappings' }),
    range: RangeSchema,
  },
  { description: 'List of groups' },
)

export const RoomGroupsAddBatchRequestItemSchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unique identifier for the group',
    }),
    newGroupMemberAcceptance: t.Optional(
      t.UnionEnum(['autoallow', 'pending'], {
        description:
          'Behaviour when new users are added to the group:\n\n* `autoallow`\n\n* `pending`\n\n\n\nOnly relevant if `adminGroupIds` has items.',
        default: 'autoallow',
      }),
    ),
    permissions: NodePermissionsSchema,
  },
  { description: 'Request item model for granting group to the room' },
)

export const RoomGroupsAddBatchRequestSchema = t.Object(
  {
    items: t.Array(RoomGroupsAddBatchRequestItemSchema, {
      description: 'List of room-group mappings',
    }),
  },
  { description: 'Request model for granting group(s) to the room' },
)

export const RoomGroupsDeleteBatchRequestSchema = t.Object(
  {
    ids: t.Array(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'List of group IDs' }),
      { description: 'List of group IDs' },
    ),
  },
  { description: 'Request model for revoking group(s) from the room' },
)

export const RoomGuestUserInvitationSchema = t.Object(
  {
    email: t.String({ description: 'Email ' }),
    firstName: t.String({ description: 'User first name' }),
    lastName: t.String({ description: 'User last name' }),
  },
  { description: 'Request item model for inviting a guest user to a room' },
)

export const RoomGuestUserAddRequestSchema = t.Object(
  {
    roomGuestInvitations: t.Array(RoomGuestUserInvitationSchema, {
      description: 'List of room-user mappings',
    }),
  },
  { description: 'Request model for adding a guest user to the room' },
)

export const RoomPoliciesSchema = t.Object(
  {
    defaultExpirationPeriod: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Default policy room expiration period in seconds.\n\nAll files in a room will have their expiration date set to this period after their respective upload. \n\n0 means no default expiration policy is set.',
    }),
  },
  { description: 'Room Polices' },
)

export const RoomPoliciesRequestSchema = t.Object(
  {
    defaultExpirationPeriod: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Default policy room expiration period in seconds.\n\nAll files in a room will have their expiration date set to this period after their respective upload. \n\n0 means no default expiration policy is set.',
      }),
    ),
  },
  { description: 'Room Policies' },
)

export const RoomTreeDataListSchema = t.Object(
  {
    items: t.Array(RoomDataSchema, { description: 'List of room data information' }),
    range: RangeSchema,
  },
  { description: 'List of rooms' },
)

export const RoomUserSchema = t.Object(
  {
    displayName: t.String({
      description:
        '&#128679; Deprecated since v4.11.0\n\nDisplay name\n\nuse information from `UserInfo` instead to combine a display name',
      deprecated: true,
    }),
    email: t.String({
      description:
        '&#128679; Deprecated since v4.11.0\n\nEmail \n\nuse `email` from `UserInfo` instead',
      deprecated: true,
    }),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        '&#128679; Deprecated since v4.11.0\n\nUnique identifier for the user\n\nuse `id` from `UserInfo` instead',
      deprecated: true,
    }),
    isGranted: t.Boolean({ description: 'Is user granted room permissions' }),
    login: t.String({
      description: '&#128679; Deprecated since v4.11.0\n\nUser login name',
      deprecated: true,
    }),
    permissions: t.Optional(NodePermissionsSchema),
    publicKeyContainer: t.Optional(PublicKeyContainerSchema),
    userInfo: UserInfoSchema,
  },
  { description: 'User information' },
)

export const RoomUserListSchema = t.Object(
  {
    items: t.Array(RoomUserSchema, { description: 'List of room-user mappings' }),
    range: RangeSchema,
  },
  { description: 'List of users' },
)

export const RoomUsersAddBatchRequestItemSchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unique identifier for the user',
    }),
    permissions: NodePermissionsSchema,
  },
  { description: 'Request item model for granting user to the room' },
)

export const RoomUsersAddBatchRequestSchema = t.Object(
  {
    items: t.Array(RoomUsersAddBatchRequestItemSchema, {
      description: 'List of room-user mappings',
    }),
  },
  { description: 'Request model for granting user(s) to the room' },
)

export const RoomUsersDeleteBatchRequestSchema = t.Object(
  {
    ids: t.Array(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'List of user IDs' }),
      { description: 'List of user IDs' },
    ),
  },
  { description: 'Request model for revoking user(s) from the room' },
)

export const WebhookSchema = t.Object(
  {
    createdAt: t.Date({ description: 'Creation date' }),
    createdBy: t.Optional(UserInfoSchema),
    eventTypeNames: t.Array(t.String({ description: 'List of names of event types' }), {
      description: 'List of names of event types',
    }),
    expireAt: t.Date({ description: 'Expiration date / time' }),
    failStatus: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Last HTTP status code when a webhook is disabled due to delivery failures',
      }),
    ),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'ID' }),
    isEnabled: t.Boolean({ description: 'Is enabled' }),
    name: t.String({ description: 'Name' }),
    secret: t.Optional(t.String({ description: 'Secret; used for event message signatures' })),
    updatedAt: t.Date({ description: 'Modification date' }),
    updatedBy: t.Optional(UserInfoSchema),
    url: t.String({ description: 'URL' }),
  },
  { description: 'Webhook information' },
)

export const RoomWebhookSchema = t.Object(
  {
    isAssigned: t.Boolean({ description: 'Determines whether webhook is assigned to the room.' }),
    webhook: WebhookSchema,
  },
  { description: 'Webhook information' },
)

export const RoomWebhookAssignmentSchema = t.Object(
  {
    isAssigned: t.Boolean({ description: 'Determines whether webhook is assigned to the room.' }),
    webhookId: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Webhook ID' }),
  },
  { description: 'Request model for handling webhook assignments' },
)

export const RoomWebhookListSchema = t.Object(
  { items: t.Array(RoomWebhookSchema, { description: 'List of webhooks' }), range: RangeSchema },
  { description: 'List of webhooks' },
)

export const S3ConfigSchema = t.Object(
  {
    accessKeyDefined: t.Boolean({ description: 'Determines whether Access Key ID is defined' }),
    bucketName: t.Optional(
      t.String({
        description:
          '&#128679; Deprecated since v4.24.0\n\nS3 bucket name\n\nuse `bucketUrl` instead',
        deprecated: true,
      }),
    ),
    bucketUrl: t.String({ description: 'S3 object storage bucket URL' }),
    endpointUrl: t.Optional(
      t.String({
        description:
          '&#128679; Deprecated since v4.24.0\n\nS3 object storage endpoint URL\n\nuse `bucketUrl` instead',
        deprecated: true,
      }),
    ),
    region: t.Optional(t.String({ description: 'S3 region' })),
    secretKeyDefined: t.Boolean({ description: 'Determines whether Access Secret Key is defined' }),
  },
  { description: 'S3 configuration' },
)

export const S3ConfigCreateRequestSchema = t.Object(
  {
    accessKey: t.String({ description: 'Access Key ID' }),
    bucketName: t.Optional(
      t.String({
        description:
          '&#128679; Deprecated since v4.24.0\n\nS3 bucket name\n\nuse `bucketUrl` instead',
        deprecated: true,
      }),
    ),
    bucketUrl: t.Optional(t.String({ description: 'S3 object storage bucket URL' })),
    endpointUrl: t.Optional(
      t.String({
        description:
          '&#128679; Deprecated since v4.24.0\n\nS3 object storage endpoint URL\n\nuse `bucketUrl` instead',
        deprecated: true,
      }),
    ),
    region: t.Optional(t.String({ description: 'S3 region' })),
    secretKey: t.String({ description: 'Secret Access Key' }),
  },
  { description: 'Request model for creating a S3 configuration' },
)

export const S3ConfigUpdateRequestSchema = t.Object(
  {
    accessKey: t.Optional(t.String({ description: 'Access Key ID' })),
    bucketName: t.Optional(
      t.String({
        description:
          '&#128679; Deprecated since v4.24.0\n\nS3 bucket name\n\nuse `bucketUrl` instead',
        deprecated: true,
      }),
    ),
    bucketUrl: t.Optional(t.String({ description: 'S3 object storage bucket URL' })),
    endpointUrl: t.Optional(
      t.String({
        description:
          '&#128679; Deprecated since v4.24.0\n\nS3 object storage endpoint URL\n\nuse `bucketUrl` instead',
        deprecated: true,
      }),
    ),
    region: t.Optional(t.String({ description: 'S3 region' })),
    secretKey: t.Optional(t.String({ description: 'Secret Access Key' })),
  },
  { description: 'Request model for updating a S3 configuration' },
)

export const S3FileUploadStatusSchema = t.Object(
  {
    errorDetails: t.Optional(ErrorResponseSchema),
    node: t.Optional(NodeSchema),
    status: t.String({
      description:
        'S3 file upload status:\n\n* `transfer` - upload in progress\n\n* `finishing` - completing file upload\n\n* `done` - file upload successully done\n\n* `error` - an error occurred while file upload',
    }),
  },
  { description: 'S3 file upload status information' },
)

export const S3ShareUploadStatusSchema = t.Object(
  {
    errorDetails: t.Optional(ErrorResponseSchema),
    fileName: t.String({ description: 'File name' }),
    size: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'File size in byte' }),
    ),
    status: t.String({
      description:
        'S3 file upload status:\n\n* `transfer` - upload in progress\n\n* `finishing` - completing file upload\n\n* `done` - file upload successully done\n\n* `error` - an error occurred while file upload',
    }),
  },
  { description: 'S3 file upload status information' },
)

export const S3TagSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'S3 tag ID' }),
    ),
    isMandatory: t.Optional(
      t.Boolean({ description: 'Determines whether S3 is mandatory or not', default: false }),
    ),
    key: t.Optional(t.String({ description: 'S3 tag key' })),
    value: t.Optional(t.String({ description: 'S3 tag value' })),
  },
  { description: 'S3 tag information' },
)

export const S3TagCreateRequestSchema = t.Object(
  {
    isMandatory: t.Optional(
      t.Boolean({ description: 'Determines whether S3 is mandatory or not', default: false }),
    ),
    key: t.String({ description: 'S3 tag key' }),
    value: t.String({ description: 'S3 tag value' }),
  },
  { description: 'Request model for creating a S3 tag' },
)

export const S3TagIdsSchema = t.Object(
  {
    ids: t.Array(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'List of S3 tag IDs' }),
      { description: 'List of S3 tag IDs' },
    ),
  },
  { description: 'List of S3 tag IDs' },
)

export const S3TagListSchema = t.Object(
  { items: t.Optional(t.Array(S3TagSchema, { description: 'List of configured S3 tags' })) },
  { description: 'List of S3 tags' },
)

export const SdsServerTimeSchema = t.Object(
  { time: t.Optional(t.Date({ description: 'DRACOON server time' })) },
  { description: 'DRACOON server time' },
)

export const SoftwareVersionDataSchema = t.Object(
  {
    buildDate: t.Date({ description: 'Build date' }),
    isDracoonCloud: t.Optional(
      t.Boolean({
        description:
          '&#128640; Since v4.24.0\n\nDetermines if the DRACOON Core is deployed in the cloud environment',
      }),
    ),
    restApiVersion: t.String({ description: 'REST API version' }),
    scmRevisionNumber: t.String({ description: 'Revision number' }),
    sdsServerVersion: t.String({ description: 'DRACOON server version' }),
  },
  { description: 'Software version information' },
)

export const SubscribedDownloadShareSchema = t.Object(
  {
    authParentId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Auth parent room ID' }),
    ),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Share ID' }),
  },
  { description: 'Subscribed download share information' },
)

export const SubscribedDownloadShareListSchema = t.Object(
  {
    items: t.Array(SubscribedDownloadShareSchema, {
      description: 'List of subscribed download shares',
    }),
    range: RangeSchema,
  },
  { description: 'List of subscribed download shares' },
)

export const SubscribedNodeSchema = t.Object(
  {
    authParentId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Auth parent room ID' }),
    ),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Node ID' }),
    type: t.Optional(
      t.UnionEnum(['room', 'folder', 'file'], { description: 'Node type', default: undefined }),
    ),
  },
  { description: 'Subscribed node information' },
)

export const SubscribedNodeListSchema = t.Object(
  {
    items: t.Array(SubscribedNodeSchema, { description: 'List of subscribed nodes' }),
    range: RangeSchema,
  },
  { description: 'List of subscribed nodes' },
)

export const SubscribedUploadShareSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Share ID' }),
    targetNodeId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Target room or folder ID',
      }),
    ),
  },
  { description: 'Subscribed upload share information' },
)

export const SubscribedUploadShareListSchema = t.Object(
  {
    items: t.Array(SubscribedUploadShareSchema, {
      description: 'List of subscribed upload shares',
    }),
    range: RangeSchema,
  },
  { description: 'List of subscribed upload shares' },
)

export const SubscriptionPlanRequestSchema = t.Object({
  subscriptionPlanId: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'subscription plan id',
  }),
})

export const SubscriptionPlanResponseSchema = t.Object({
  subscriptionPlanId: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'subscription plan id',
  }),
})

export const SyslogConfigSchema = t.Object(
  {
    enabled: t.Optional(t.Boolean({ description: 'Is syslog enabled?' })),
    host: t.Optional(t.String({ description: 'Syslog server (IP or FQDN)' })),
    logIpEnabled: t.Optional(
      t.Boolean({ description: 'Determines whether user’s IP address is logged.' }),
    ),
    port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Syslog server port',
      }),
    ),
    protocol: t.Optional(
      t.UnionEnum(['TCP', 'UDP'], {
        description: 'Protocol to connect to syslog server',
        default: undefined,
      }),
    ),
  },
  { description: 'Syslog settings' },
)

export const SystemDefaultsSchema = t.Object(
  {
    downloadShareDefaultExpirationPeriod: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Default expiration period for Download Shares in days.',
      }),
    ),
    fileDefaultExpirationPeriod: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Default expiration period for all uploaded files in days.',
      }),
    ),
    hideLoginInputFields: t.Optional(
      t.Boolean({
        description:
          '&#128679; Deprecated since v4.42.0\n\nDefines if login fields should be hidden',
        deprecated: true,
      }),
    ),
    languageDefault: t.Optional(
      t.String({ description: 'Define which language should be default.' }),
    ),
    nonmemberViewerDefault: t.Optional(
      t.Boolean({
        description:
          '&#128640; Since v4.12.0\n\nDefines if new users get the role Non Member Viewer by default',
      }),
    ),
    uploadShareDefaultExpirationPeriod: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Default expiration period for Upload Shares in days.',
      }),
    ),
  },
  { description: 'System defaults' },
)

export const SystemInfoSchema = t.Object(
  {
    authMethods: t.Array(AuthMethodSchema, {
      description:
        '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
      deprecated: true,
    }),
    hideLoginInputFields: t.Boolean({
      description: '&#128679; Deprecated since v4.42.0\n\nDefines if login fields should be hidden',
      deprecated: true,
    }),
    languageDefault: t.String({
      description: 'System default language\n\ncf. [RFC 5646](https://tools.ietf.org/html/rfc5646)',
    }),
    s3EnforceDirectUpload: t.Boolean({
      description:
        '&#128640; Since v4.15.0\n\nDetermines whether S3 direct upload is enforced or not',
    }),
    s3Hosts: t.Array(t.String({ description: 'List of S3 Hosts for CSP header' }), {
      description: '&#128640; Since v4.14.0\n\nList of S3 Hosts for CSP header',
    }),
    useS3Storage: t.Boolean({
      description: '&#128640; Since v4.21.0\n\nDefines if S3 is used as storage backend',
    }),
  },
  { description: 'System information (default language and authentication methods)' },
)

export const TestActiveDirectoryConfigRequestSchema = t.Object(
  {
    ldapUsersDomain: t.String({
      description: 'Search scope of Active Directory; only users below this node can log on.',
    }),
    serverAdminName: t.String({
      description: 'Distinguished Name (DN) of Active Directory administrative account',
    }),
    serverAdminPassword: t.String({
      description: 'Password of Active Directory administrative account',
    }),
    serverIp: t.String({ description: 'IPv4 or IPv6 address or host name' }),
    serverPort: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Port',
    }),
    sslFingerPrint: t.Optional(
      t.String({
        description:
          'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
      }),
    ),
    useLdaps: t.Optional(
      t.Boolean({
        description: 'Determines whether LDAPS should be used instead of plain LDAP.',
        default: false,
      }),
    ),
  },
  { description: 'Request model for testing connection for Active Directory configuration' },
)

export const TestActiveDirectoryConfigResponseSchema = t.Object(
  {
    ldapUsersDomain: t.String({
      description: 'Search scope of Active Directory; only users below this node can log on.',
    }),
    serverAdminName: t.String({
      description: 'Distinguished Name (DN) of Active Directory administrative account',
    }),
    serverAdminPassword: t.String({
      description: 'Password of Active Directory administrative account',
    }),
    serverIp: t.String({ description: 'IPv4 or IPv6 address or host name' }),
    serverPort: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Port',
    }),
    sslFingerPrint: t.Optional(
      t.String({
        description:
          'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
      }),
    ),
    useLdaps: t.Boolean({
      description: 'Determines whether LDAPS should be used instead of plain LDAP.',
    }),
  },
  { description: 'Response model for testing connection for Active Directory configuration' },
)

export const ThirdPartyDependenciesDataSchema = t.Object(
  {
    artifactId: t.String({ description: 'Third party dependencies artifactId' }),
    description: t.String({ description: 'Third party dependencies description' }),
    groupId: t.String({ description: 'Third party dependencies groupId' }),
    id: t.String({ description: 'Third party dependencies id' }),
    licenses: t.Array(t.String({ description: 'Third party dependencies licenses type' }), {
      description: 'Third party dependencies licenses type',
    }),
    name: t.String({ description: 'Third party dependencies name' }),
    type: t.String({ description: 'Third party dependencies type' }),
    url: t.String({ description: 'Third party dependencies url' }),
    version: t.String({ description: 'Third party dependencies version' }),
  },
  { description: 'Third-party dependency information' },
)

export const TotpSetupResponseSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'ID' }),
    otpUri: t.String({ description: 'URI containing secret key, issuer and account information' }),
    qrCode: t.String({ description: 'TOTP data URL (QR Code)' }),
    secret: t.String({ description: 'Secret key used for setup of TOTP authentication' }),
  },
  { description: 'Contains QR code URL and OTP URI for TOTP setup' },
)

export const UpdateActiveDirectoryConfigRequestSchema = t.Object(
  {
    adExportGroup: t.Optional(
      t.String({
        description:
          'If `userImport` is set to `true`,\n\nthe user must be member of this Active Directory group to receive a newly created DRACOON account.',
      }),
    ),
    alias: t.Optional(
      t.String({ description: 'Unique name for an Active Directory configuration' }),
    ),
    createHomeFolder: t.Optional(
      t.Boolean({
        description:
          "DEPRECATED, will be ignored\n\nDetermines whether a room is created for each user that is created by automatic import (like a home folder).\n\nRoom's name will equal the user's login name.",
        default: false,
      }),
    ),
    homeFolderParent: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'DEPRECATED, will be ignored\n\nID of the room in which the individual rooms for users will be created.',
      }),
    ),
    ldapUsersDomain: t.Optional(
      t.String({
        description: 'Search scope of Active Directory; only users below this node can log on.',
      }),
    ),
    sdsImportGroup: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
      }),
    ),
    serverAdminName: t.Optional(
      t.String({
        description: 'Distinguished Name (DN) of Active Directory administrative account',
      }),
    ),
    serverAdminPassword: t.Optional(
      t.String({ description: 'Password of Active Directory administrative account' }),
    ),
    serverIp: t.Optional(t.String({ description: 'IPv4 or IPv6 address or host name' })),
    serverPort: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Port',
      }),
    ),
    sslFingerPrint: t.Optional(
      t.String({
        description:
          'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
      }),
    ),
    useLdaps: t.Optional(
      t.Boolean({ description: 'Determines whether LDAPS should be used instead of plain LDAP.' }),
    ),
    userFilter: t.Optional(
      t.String({ description: 'Name of Active Directory attribute that is used as login name.' }),
    ),
    userImport: t.Optional(
      t.Boolean({
        description:
          'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
      }),
    ),
  },
  { description: 'Request model for updating an Active Directory configuration' },
)

export const UpdateAuthTokenRestrictionsSchema = t.Object(
  {
    accessTokenValidity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '&#128640; Since v4.13.0\n\nRestricted OAuth access token validity (in seconds)',
      }),
    ),
    overwriteEnabled: t.Boolean({
      description: '&#128640; Since v4.13.0\n\nDefines if OAuth token restrictions are enabled',
    }),
    refreshTokenValidity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '&#128640; Since v4.13.0\n\nRestricted OAuth refresh token validity (in seconds)',
      }),
    ),
  },
  { description: 'Request model for updating auth token settings' },
)

export const UpdateClassificationPoliciesConfigSchema = t.Object(
  { shareClassificationPolicies: t.Optional(ShareClassificationPoliciesSchema) },
  { description: 'Set of classification policies' },
)

export const UpdateCustomerRequestSchema = t.Object(
  {
    companyName: t.Optional(t.String({ description: 'Company name' })),
    customerContractType: t.UnionEnum(['demo', 'free', 'pay'], {
      description: 'Customer type',
      default: undefined,
    }),
    isLocked: t.Optional(
      t.Boolean({
        description:
          'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
        default: false,
      }),
    ),
    lockStatus: t.Optional(
      t.Boolean({
        description:
          '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
        default: false,
        deprecated: true,
      }),
    ),
    providerCustomerId: t.Optional(t.String({ description: 'Provider customer ID' })),
    quotaMax: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Maximal disc space which can be allocated by customer in bytes. -1 for unlimited',
      }),
    ),
    userMax: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximal number of users',
      }),
    ),
    webhooksMax: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: '&#128640; Since v4.19.0\n\nMaximal number of webhooks',
      }),
    ),
  },
  { description: 'Request model for updating a customer' },
)

export const UpdateCustomerResponseSchema = t.Object(
  {
    activationCode: t.Optional(
      t.String({
        description:
          '&#128679; Deprecated since v4.8.0\n\nCustomer activation code string:\n\n* valid only for types `free` and `demo`\n\n* for `pay` customers it is empty',
        deprecated: true,
      }),
    ),
    companyName: t.String({ description: 'Company name' }),
    createdAt: t.Optional(t.Date({ description: 'Creation date' })),
    customerAttributes: t.Optional(CustomerAttributesSchema),
    customerContractType: t.UnionEnum(['demo', 'free', 'pay'], {
      description: 'Customer type',
      default: undefined,
    }),
    customerUuid: t.String({ description: '&#128640; Since v4.21.0\n\nCustomer UUID' }),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unique identifier for the customer',
    }),
    isLocked: t.Optional(
      t.Boolean({
        description:
          'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
        default: false,
      }),
    ),
    lockStatus: t.Boolean({
      description:
        '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
      default: false,
      deprecated: true,
    }),
    providerCustomerId: t.Optional(t.String({ description: 'Provider customer ID' })),
    quotaMax: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Maximal disc space which can be allocated by customer in bytes. -1 for unlimited',
    }),
    trialDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of days left for trial period (relevant only for type `demo`)\n\n(not used)',
      }),
    ),
    updatedAt: t.Optional(t.Date({ description: 'Modification date' })),
    userMax: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Maximal number of users',
    }),
    webhooksMax: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: '&#128640; Since v4.19.0\n\nMaximal number of webhooks',
      }),
    ),
  },
  { description: 'Customer information' },
)

export const UpdateDownloadShareRequestSchema = t.Object(
  {
    defaultCountry: t.Optional(
      t.String({ description: 'Country shorthand symbol (cf. ISO 3166-2)' }),
    ),
    expiration: t.Optional(ObjectExpirationSchema),
    internalNotes: t.Optional(
      t.String({ description: '&#128640; Since v4.11.0\n\nInternal notes' }),
    ),
    maxDownloads: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Max allowed downloads',
      }),
    ),
    name: t.Optional(t.String({ description: 'Alias name' })),
    notes: t.Optional(t.String({ description: 'User notes' })),
    notifyCreator: t.Optional(
      t.Boolean({
        description: '&#128679; Deprecated since v4.20.0\n\nNotify creator on every download.',
        deprecated: true,
      }),
    ),
    password: t.Optional(
      t.String({ description: 'Access password, not allowed for encrypted shares' }),
    ),
    receiverLanguage: t.Optional(
      t.String({ description: 'Language tag for messages to receiver' }),
    ),
    resetMaxDownloads: t.Optional(
      t.Boolean({ description: "Set 'true' to reset 'maxDownloads' for Download Share." }),
    ),
    resetPassword: t.Optional(
      t.Boolean({ description: "Set 'true' to reset 'password' for Download Share." }),
    ),
    showCreatorName: t.Optional(t.Boolean({ description: 'Show creator first and last name.' })),
    showCreatorUsername: t.Optional(t.Boolean({ description: 'Show creator email address.' })),
    textMessageRecipients: t.Optional(
      t.Array(t.String({ description: 'List of recipient FQTNs\n\nE.123 / E.164 Format' }), {
        description: 'List of recipient FQTNs\n\nE.123 / E.164 Format',
      }),
    ),
  },
  { description: 'Request model for updating a Download Share' },
)

export const UpdateDownloadSharesBulkRequestSchema = t.Object(
  {
    expiration: t.Optional(ObjectExpirationSchema),
    maxDownloads: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Max allowed downloads',
      }),
    ),
    objectIds: t.Array(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'List of ids' }),
      { description: 'List of ids' },
    ),
    resetMaxDownloads: t.Optional(
      t.Boolean({ description: "Set 'true' to reset 'maxDownloads' for Download Share." }),
    ),
    showCreatorName: t.Optional(t.Boolean({ description: 'Show creator first and last name.' })),
    showCreatorUsername: t.Optional(t.Boolean({ description: 'Show creator email address.' })),
  },
  { description: 'Request model for updating a list of Download Shares' },
)

export const UpdateEncryptionPasswordPoliciesSchema = t.Object(
  {
    characterRules: t.Optional(CharacterRulesSchema),
    minLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 1024,
        description: 'Minimum number of characters a password must contain',
      }),
    ),
    rejectKeyboardPatterns: t.Optional(
      t.Boolean({
        description:
          'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
      }),
    ),
    rejectUserInfo: t.Optional(
      t.Boolean({
        description:
          'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
      }),
    ),
  },
  { description: 'Request model for updating encryption password policies' },
)

export const UpdateEventlogConfigSchema = t.Object(
  {
    enabled: t.Optional(t.Boolean({ description: 'Is eventlog enabled?' })),
    logIpEnabled: t.Optional(
      t.Boolean({ description: 'Determines whether user’s IP address is logged.' }),
    ),
    retentionPeriod: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Retention period (in days) of event log entries.\n\nAfter that period, all entries are deleted.\n\nRecommended value: 7',
      }),
    ),
  },
  { description: 'Request model for updating eventlog settings' },
)

export const UpdateFavoritesBulkRequestSchema = t.Object(
  {
    isFavorite: t.Boolean({
      description:
        'Sets the favorite attribute to true or false on each file in an array of nodes.',
    }),
    objectIds: t.Array(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'List of ids' }),
      { description: 'List of ids' },
    ),
  },
  { description: 'Request model for updating favorites' },
)

export const UpdateFileRequestSchema = t.Object(
  {
    classification: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential',
      }),
    ),
    expiration: t.Optional(ObjectExpirationSchema),
    name: t.Optional(t.String({ description: 'File name' })),
    notes: t.Optional(t.String({ description: 'User notes\n\nUse empty string to remove.' })),
    timestampCreation: t.Optional(
      t.Date({
        description:
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
    timestampModification: t.Optional(
      t.Date({
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
  },
  { description: "Request model for updating file's metadata" },
)

export const UpdateFilesBulkRequestSchema = t.Object(
  {
    classification: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential',
      }),
    ),
    expiration: t.Optional(ObjectExpirationSchema),
    objectIds: t.Array(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'List of ids' }),
      { description: 'List of ids' },
    ),
  },
  { description: 'Request model for updating files' },
)

export const UpdateFolderRequestSchema = t.Object(
  {
    classification: t.Optional(
      t.UnionEnum([1, 2, 3, 4], {
        description:
          '&#128640; Since v4.30.0\n\nClassification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
        default: undefined,
      }),
    ),
    name: t.Optional(t.String({ description: 'Folder name' })),
    notes: t.Optional(t.String({ description: 'User notes\n\nUse empty string to remove.' })),
    timestampCreation: t.Optional(
      t.Date({
        description:
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
    timestampModification: t.Optional(
      t.Date({
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
      }),
    ),
  },
  { description: "Request model for updating folder's metadata" },
)

export const UpdateGeneralSettingsSchema = t.Object(
  {
    authTokenRestrictions: t.Optional(UpdateAuthTokenRestrictionsSchema),
    cryptoEnabled: t.Optional(
      t.Boolean({
        description:
          'Activation status of client-side encryption.\n\nCan only be enabled once; disabling is not possible.',
      }),
    ),
    emailNotificationButtonEnabled: t.Optional(
      t.Boolean({ description: 'Enable email notification button' }),
    ),
    eulaEnabled: t.Optional(
      t.Boolean({ description: 'Each user has to confirm the EULA at first login.' }),
    ),
    hideLoginInputFields: t.Optional(
      t.Boolean({
        description:
          '&#128679; Deprecated since v4.13.0\n\nDefines if login fields should be hidden',
        deprecated: true,
      }),
    ),
    mediaServerEnabled: t.Optional(
      t.Boolean({
        description:
          '&#128679; Deprecated since v4.12.0\n\nDetermines if the media server is enabled',
        deprecated: true,
      }),
    ),
    s3TagsEnabled: t.Optional(
      t.Boolean({ description: '&#128640; Since v4.9.0\n\nDefines if S3 tags are enabled' }),
    ),
    sharePasswordSmsEnabled: t.Optional(
      t.Boolean({ description: 'Allow sending of share passwords via SMS' }),
    ),
    weakPasswordEnabled: t.Optional(
      t.Boolean({
        description:
          '&#128679; Deprecated since v4.14.0\n\nAllow weak password\n\n* A weak password has to fulfill the following criteria:\n\n   * is at least 8 characters long\n\n   * contains letters and numbers\n\n* A strong password has to fulfill the following criteria in addition:\n\n   * contains at least one special character\n\n   * contains upper and lower case characters\n\nPlease use `PUT /system/config/policies/passwords` API to change configured password policies.',
        deprecated: true,
      }),
    ),
  },
  { description: 'Request model for updating general settings' },
)

export const UpdateGroupRequestSchema = t.Object(
  {
    expiration: t.Optional(ObjectExpirationSchema),
    name: t.Optional(t.String({ description: 'Group name' })),
  },
  { description: "Request model for updating group's metadata" },
)

export const UpdateGuestUsersPoliciesConfigSchema = t.Object(
  {
    isInviteUsersEnabled: t.Boolean({
      description: 'Determines whether the invite of users to rooms is enabled.',
    }),
  },
  { description: 'Set of guest user policies' },
)

export const UpdateLoginPasswordPoliciesSchema = t.Object(
  {
    characterRules: t.Optional(CharacterRulesSchema),
    enforceLoginPasswordChange: t.Optional(
      t.Boolean({
        description:
          '&#128679; Deprecated since v4.24.0\n\nDetermines whether a login password change should be enforced for all users\n\nOnly takes effect, if login password policies get stricter',
        default: false,
        deprecated: true,
      }),
    ),
    minLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 1024,
        description: 'Minimum number of characters a password must contain',
      }),
    ),
    numberOfArchivedPasswords: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 10,
        description:
          'Number of passwords to archive\n\n(must be between `0` and `10`; `0` means that password history is disabled)',
      }),
    ),
    passwordExpiration: t.Optional(PasswordExpirationSchema),
    rejectDictionaryWords: t.Optional(
      t.Boolean({
        description: 'Determines whether a password must NOT contain word(s) from a dictionary',
      }),
    ),
    rejectKeyboardPatterns: t.Optional(
      t.Boolean({
        description:
          'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
      }),
    ),
    rejectUserInfo: t.Optional(
      t.Boolean({
        description:
          'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
      }),
    ),
    userLockout: t.Optional(UserLockoutSchema),
  },
  { description: 'Request model for updating login password policies' },
)

export const UpdateMfaPoliciesConfigSchema = t.Object(
  {
    isMfaEnforced: t.Boolean({
      description: 'Determines whether multi-factor authentication is enforced',
    }),
  },
  { description: 'Set of multi-factor authentication policies' },
)

export const UpdateOAuthClientRequestSchema = t.Object(
  {
    accessTokenValidity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Validity of the access token in seconds.',
      }),
    ),
    approvalValidity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '&#128640; Since v4.22.0\n\nValidity of the approval interval in seconds.',
      }),
    ),
    clientName: t.Optional(
      t.String({
        description: 'Name, which is shown at the client configuration and authorization.',
      }),
    ),
    clientSecret: t.Optional(
      t.String({ description: 'Secret, which client uses at authentication.' }),
    ),
    clientType: t.Optional(
      t.UnionEnum(['confidential', 'public'], {
        description: 'Determines whether client is a confidential or public client.',
        default: undefined,
      }),
    ),
    grantTypes: t.UnionEnum(
      ['authorization_code', 'client_credentials', 'implicit', 'password', 'refresh_token'],
      {
        description:
          'Authorized grant types\n\n* `authorization_code`\n\n* `implicit`\n\n* `password`\n\n* `client_credentials`\n\n* `refresh_token`\n\n\n\ncf. [RFC 6749](https://tools.ietf.org/html/rfc6749)',
        default: undefined,
      },
    ),
    isEnabled: t.Optional(t.Boolean({ description: 'Determines whether client is enabled.' })),
    redirectUris: t.Optional(
      t.Array(
        t.String({ description: 'URIs, to which a user is redirected after authorization.' }),
        { description: 'URIs, to which a user is redirected after authorization.' },
      ),
    ),
    refreshTokenValidity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Validity of the refresh token in seconds.',
      }),
    ),
  },
  { description: 'Request model for updating an OAuth client' },
)

export const UpdateOpenIdIdpConfigRequestSchema = t.Object(
  {
    authorizationEndPointUrl: t.Optional(
      t.String({ description: 'URL of the authorization endpoint' }),
    ),
    clientId: t.Optional(t.String({ description: 'ID of the OpenID client' })),
    clientSecret: t.Optional(
      t.String({ description: 'Secret, which client uses at authentication.' }),
    ),
    fallbackMappingClaim: t.Optional(
      t.String({ description: 'Name of the claim which is used for the user mapping fallback.' }),
    ),
    flow: t.Optional(
      t.UnionEnum(['authorization_code', 'hybrid'], {
        description: '&#128640; Since v4.11.0\n\nFlow, which is used at authentication',
        default: undefined,
      }),
    ),
    issuer: t.Optional(
      t.String({
        description: 'Issuer identifier of the IDP\n\nThe value is a case sensitive URL.',
      }),
    ),
    jwksEndPointUrl: t.Optional(t.String({ description: 'URL of the JWKS endpoint' })),
    mappingClaim: t.Optional(
      t.String({ description: 'Name of the claim which is used for the user mapping.' }),
    ),
    name: t.Optional(t.String({ description: 'Name of the IDP' })),
    pkceChallengeMethod: t.Optional(
      t.String({
        description:
          'PKCE code challenge method.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
      }),
    ),
    pkceEnabled: t.Optional(
      t.Boolean({
        description:
          'Determines whether PKCE is enabled.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
        default: false,
      }),
    ),
    redirectUris: t.Optional(
      t.Array(
        t.String({ description: 'URIs, to which a user is redirected after authorization.' }),
        { description: 'URIs, to which a user is redirected after authorization.' },
      ),
    ),
    resetFallbackMappingClaim: t.Optional(
      t.Boolean({ description: 'Set `true` to reset `fallbackMappingClaim`.' }),
    ),
    scopes: t.Optional(
      t.Array(
        t.String({
          description:
            'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
        }),
        {
          description:
            'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
        },
      ),
    ),
    tokenEndPointUrl: t.Optional(t.String({ description: 'URL of the token endpoint' })),
    userImportEnabled: t.Optional(
      t.Boolean({
        description:
          'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
        default: false,
      }),
    ),
    userImportGroup: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
      }),
    ),
    userInfoEndPointUrl: t.Optional(t.String({ description: 'URL of the user info endpoint' })),
    userInfoSource: t.Optional(
      t.UnionEnum(['user_info_endpoint', 'id_token'], {
        description:
          '&#128640; Since v4.23.0\n\nSource, which is used to get user information at the import or update of a user.',
        default: undefined,
      }),
    ),
    userManagementUrl: t.Optional(
      t.String({ description: 'URL of the user management UI.\n\nUse empty string to remove.' }),
    ),
    userUpdateEnabled: t.Optional(
      t.Boolean({
        description:
          'Determines if the DRACOON account is updated with data from AD / IDP.\n\nFor OpenID Connect, the scopes `email` and `profile` are needed.',
        default: false,
      }),
    ),
  },
  { description: 'Request model for updating an OpenID Connect IDP configuration' },
)

export const UpdateSharesPasswordPoliciesSchema = t.Object(
  {
    characterRules: t.Optional(CharacterRulesSchema),
    minLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 1024,
        description: 'Minimum number of characters a password must contain',
      }),
    ),
    rejectDictionaryWords: t.Optional(
      t.Boolean({
        description: 'Determines whether a password must NOT contain word(s) from a dictionary',
      }),
    ),
    rejectKeyboardPatterns: t.Optional(
      t.Boolean({
        description:
          'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
      }),
    ),
    rejectUserInfo: t.Optional(
      t.Boolean({
        description:
          'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
      }),
    ),
  },
  { description: 'Request model for updating shares password policies' },
)

export const UpdatePasswordPoliciesConfigSchema = t.Object(
  {
    encryptionPasswordPolicies: t.Optional(UpdateEncryptionPasswordPoliciesSchema),
    loginPasswordPolicies: t.Optional(UpdateLoginPasswordPoliciesSchema),
    sharesPasswordPolicies: t.Optional(UpdateSharesPasswordPoliciesSchema),
  },
  { description: 'Request model for updating a set of password policies' },
)

export const UpdateRoomRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name' })),
    notes: t.Optional(t.String({ description: 'User notes\n\nUse empty string to remove.' })),
    quota: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Quota in byte' }),
    ),
    timestampCreation: t.Optional(
      t.Date({
        description: '&#128640; Since v4.22.0\n\nTime the node was created on external file system',
      }),
    ),
    timestampModification: t.Optional(
      t.Date({
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system',
      }),
    ),
  },
  { description: "Request model for updating room's metadata" },
)

export const UpdateRoomWebhookRequestSchema = t.Object(
  {
    items: t.Array(RoomWebhookAssignmentSchema, {
      description: 'Assign a webhook to a room to use it for node actions within the room ',
    }),
  },
  { description: 'Request model for handling webhook assignments' },
)

export const UpdateSubscriptionsBulkRequestSchema = t.Object(
  {
    isSubscribed: t.Boolean({
      description: 'Creates or deletes a subscription on each item in an array of objects.',
    }),
    objectIds: t.Array(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'List of ids' }),
      { description: 'List of ids' },
    ),
  },
  { description: 'Request model for updating subscriptions' },
)

export const UpdateSyslogConfigSchema = t.Object(
  {
    enabled: t.Optional(t.Boolean({ description: 'Is syslog enabled?' })),
    host: t.Optional(t.String({ description: 'Syslog server (IP or FQDN)' })),
    logIpEnabled: t.Optional(
      t.Boolean({ description: 'Determines whether user’s IP address is logged.' }),
    ),
    port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Syslog server port',
      }),
    ),
    protocol: t.Optional(
      t.UnionEnum(['TCP', 'UDP'], {
        description: 'Protocol to connect to syslog server',
        default: undefined,
      }),
    ),
  },
  { description: 'Request model for updating syslog settings' },
)

export const UpdateSystemDefaultsSchema = t.Object(
  {
    downloadShareDefaultExpirationPeriod: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Default expiration period for Download Shares in days.',
      }),
    ),
    fileDefaultExpirationPeriod: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Default expiration period for all uploaded files in days.',
      }),
    ),
    languageDefault: t.Optional(
      t.String({ description: 'Define which language should be default.' }),
    ),
    nonmemberViewerDefault: t.Optional(
      t.Boolean({
        description:
          '&#128640; Since v4.12.0\n\nDefines if new users get the role Non Member Viewer by default',
      }),
    ),
    uploadShareDefaultExpirationPeriod: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Default expiration period for Upload Shares in days.',
      }),
    ),
  },
  { description: 'Request model for updating system defaults' },
)

export const UpdateUploadShareRequestSchema = t.Object(
  {
    defaultCountry: t.Optional(
      t.String({ description: 'Country shorthand symbol (cf. ISO 3166-2)' }),
    ),
    expiration: t.Optional(ObjectExpirationSchema),
    filesExpiryPeriod: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of days after which uploaded files expire',
      }),
    ),
    internalNotes: t.Optional(
      t.String({ description: '&#128640; Since v4.11.0\n\nInternal notes' }),
    ),
    maxSize: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Maximal total size of uploaded files (in bytes)',
      }),
    ),
    maxSlots: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximal amount of files to upload',
      }),
    ),
    name: t.Optional(t.String({ description: 'Alias name' })),
    notes: t.Optional(t.String({ description: 'User notes' })),
    notifyCreator: t.Optional(
      t.Boolean({
        description: '&#128679; Deprecated since v4.20.0\n\nNotify creator on every upload.',
        deprecated: true,
      }),
    ),
    password: t.Optional(t.String({ description: 'Password' })),
    receiverLanguage: t.Optional(
      t.String({ description: 'Language tag for messages to receiver' }),
    ),
    resetFilesExpiryPeriod: t.Optional(
      t.Boolean({ description: "Set 'true' to reset 'filesExpiryPeriod' for Upload Share" }),
    ),
    resetMaxSize: t.Optional(
      t.Boolean({ description: "Set 'true' to reset 'maxSize' for Upload Share" }),
    ),
    resetMaxSlots: t.Optional(
      t.Boolean({ description: "Set 'true' to reset 'maxSlots' for Upload Share" }),
    ),
    resetPassword: t.Optional(
      t.Boolean({ description: "Set 'true' to reset 'password' for Upload Share." }),
    ),
    showCreatorName: t.Optional(t.Boolean({ description: 'Show creator first and last name.' })),
    showCreatorUsername: t.Optional(t.Boolean({ description: 'Show creator email address.' })),
    showUploadedFiles: t.Optional(
      t.Boolean({ description: 'Allow display of already uploaded files' }),
    ),
    textMessageRecipients: t.Optional(
      t.Array(t.String({ description: 'List of recipient FQTNs\n\nE.123 / E.164 Format' }), {
        description: 'List of recipient FQTNs\n\nE.123 / E.164 Format',
      }),
    ),
  },
  { description: 'Request model for updating an Upload Share' },
)

export const UpdateUploadSharesBulkRequestSchema = t.Object(
  {
    expiration: t.Optional(ObjectExpirationSchema),
    filesExpiryPeriod: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of days after which uploaded files expire',
      }),
    ),
    maxSize: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Maximal total size of uploaded files (in bytes)',
      }),
    ),
    maxSlots: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximal amount of files to upload',
      }),
    ),
    objectIds: t.Array(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'List of ids' }),
      { description: 'List of ids' },
    ),
    resetFilesExpiryPeriod: t.Optional(
      t.Boolean({ description: "Set 'true' to reset 'filesExpiryPeriod' for Upload Share" }),
    ),
    resetMaxSize: t.Optional(
      t.Boolean({ description: "Set 'true' to reset 'maxSize' for Upload Share" }),
    ),
    resetMaxSlots: t.Optional(
      t.Boolean({ description: "Set 'true' to reset 'maxSlots' for Upload Share" }),
    ),
    showCreatorName: t.Optional(t.Boolean({ description: 'Show creator first and last name.' })),
    showCreatorUsername: t.Optional(t.Boolean({ description: 'Show creator email address.' })),
    showUploadedFiles: t.Optional(
      t.Boolean({ description: 'Allow display of already uploaded files' }),
    ),
  },
  { description: 'Request model for updating a list of Download Shares' },
)

export const UpdateUserAccountRequestSchema = t.Object(
  {
    acceptEULA: t.Optional(
      t.Boolean({
        description:
          'Accept EULA\n\nPresent, if EULA is system global active.\n\ncf. `GET system/config/settings/general` - `eulaEnabled`\n\nIf accepted can not be undone.',
      }),
    ),
    email: t.Optional(t.String({ description: 'Email ' })),
    firstName: t.Optional(t.String({ description: 'User first name' })),
    gender: t.Optional(
      t.String({
        description:
          '&#128679; Deprecated since v4.12.0\n\nGender\n\nDo NOT use `gender`! It will be ignored.',
        default: 'n',
        deprecated: true,
      }),
    ),
    language: t.Optional(t.String({ description: '&#128640; Since v4.20.0\n\nIETF language tag' })),
    lastName: t.Optional(t.String({ description: 'User last name' })),
    login: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.13.0\n\nUser login name',
        deprecated: true,
      }),
    ),
    phone: t.Optional(t.String({ description: 'Phone number' })),
    title: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.18.0\n\nJob title',
        deprecated: true,
      }),
    ),
    userName: t.Optional(t.String({ description: '&#128640; Since v4.13.0\n\nUsername' })),
  },
  { description: 'Request model for updating user account information' },
)

export const UserAuthDataUpdateRequestSchema = t.Object(
  {
    adConfigId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "ID of the user's Active Directory.",
      }),
    ),
    login: t.Optional(t.String({ description: 'User login name' })),
    method: t.Optional(
      t.String({
        description:
          'Authentication method\n\n\n\nAuthentication methods:\n\n* `basic`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`',
      }),
    ),
    oidConfigId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "ID of the user's OIDC provider.",
      }),
    ),
  },
  { description: 'User Authentication Data Update Request' },
)

export const UpdateUserRequestSchema = t.Object(
  {
    authData: t.Optional(UserAuthDataUpdateRequestSchema),
    authMethods: t.Optional(
      t.Array(UserAuthMethodSchema, {
        description:
          '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
        deprecated: true,
      }),
    ),
    email: t.Optional(t.String({ description: 'Email ' })),
    expiration: t.Optional(ObjectExpirationSchema),
    firstName: t.Optional(t.String({ description: 'User first name' })),
    gender: t.Optional(
      t.String({
        description:
          '&#128679; Deprecated since v4.12.0\n\nGender\n\nDo NOT use `gender`! It will be ignored.',
        default: 'n',
        deprecated: true,
      }),
    ),
    isLocked: t.Optional(
      t.Boolean({
        description:
          'User is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nUser is locked and can not login anymore.',
        default: false,
      }),
    ),
    lastName: t.Optional(t.String({ description: 'User last name' })),
    lockStatus: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '&#128679; Deprecated since v4.7.0\n\nUser lock status:\n\n* `0` - locked\n\n* `1` - Web access allowed\n\n* `2` - Web and mobile access allowed\n\n\n\nPlease use `isLocked` instead.',
        deprecated: true,
      }),
    ),
    mfaConfig: t.Optional(MfaConfigSchema),
    phone: t.Optional(t.String({ description: 'Phone number' })),
    receiverLanguage: t.Optional(t.String({ description: 'IETF language tag' })),
    title: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.18.0\n\nJob title',
        deprecated: true,
      }),
    ),
    userName: t.Optional(t.String({ description: '&#128640; Since v4.13.0\n\nUsername' })),
  },
  { description: "Request model for updating user's metadata" },
)

export const UpdateWebhookRequestSchema = t.Object(
  {
    eventTypeNames: t.Optional(
      t.Array(t.String({ description: 'List of names of event types' }), {
        description: 'List of names of event types',
      }),
    ),
    isEnabled: t.Optional(t.Boolean({ description: 'Is enabled' })),
    name: t.Optional(t.String({ description: 'Name' })),
    secret: t.Optional(t.String({ description: 'Secret; used for event message signatures' })),
    triggerExampleEvent: t.Optional(
      t.Boolean({ description: 'If set to true, an example event is being created' }),
    ),
    url: t.Optional(t.String({ description: 'URL (must begin with the `HTTPS` scheme)' })),
  },
  { description: 'Request model for updating a webhook' },
)

export const UploadShareSchema = t.Object(
  {
    accessKey: t.String({ description: 'Share access key to generate secure link' }),
    cntFiles: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total amount of existing files uploaded with this share.',
      }),
    ),
    cntUploads: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total amount of uploads conducted with this share.',
      }),
    ),
    createdAt: t.Date({ description: 'Creation date' }),
    createdBy: UserInfoSchema,
    dataUrl: t.Optional(t.String({ description: 'Upload Share URL' })),
    expireAt: t.Optional(t.Date({ description: 'Expiration date' })),
    filesExpiryPeriod: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of days after which uploaded files expire',
      }),
    ),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Share ID' }),
    internalNotes: t.Optional(
      t.String({ description: '&#128640; Since v4.11.0\n\nInternal notes' }),
    ),
    isEncrypted: t.Optional(t.Boolean({ description: 'Encryption state' })),
    isProtected: t.Boolean({ description: 'Is share protected by password' }),
    maxSize: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Maximal total size of uploaded files (in bytes)',
      }),
    ),
    maxSlots: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximal amount of files to upload',
      }),
    ),
    name: t.String({ description: 'Alias name' }),
    notes: t.Optional(t.String({ description: 'User notes' })),
    notifyCreator: t.Boolean({
      description: '&#128679; Deprecated since v4.20.0\n\nNotify creator on every upload.',
      deprecated: true,
    }),
    recipients: t.Optional(
      t.String({
        description:
          '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient email addresses',
        deprecated: true,
      }),
    ),
    showCreatorName: t.Optional(
      t.Boolean({ description: '&#128640; Since v4.11.0\n\nShow creator first and last name.' }),
    ),
    showCreatorUsername: t.Optional(
      t.Boolean({ description: '&#128640; Since v4.11.0\n\nShow creator email address.' }),
    ),
    showUploadedFiles: t.Optional(
      t.Boolean({ description: 'Allow display of already uploaded files' }),
    ),
    smsRecipients: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient MSISDNs',
        deprecated: true,
      }),
    ),
    targetId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Target room or folder ID',
    }),
    targetPath: t.Optional(t.String({ description: 'Path to shared upload node' })),
    targetType: t.Optional(t.String({ description: 'Node type' })),
    updatedAt: t.Optional(t.Date({ description: 'Modification date' })),
    updatedBy: t.Optional(UserInfoSchema),
  },
  { description: 'Upload Share information' },
)

export const UploadShareLinkEmailSchema = t.Object(
  {
    body: t.String({ description: 'Notification email content' }),
    receiverLanguage: t.Optional(
      t.String({ description: 'Language tag for messages to receiver' }),
    ),
    recipients: t.Array(t.String({ description: 'List of recipient email addresses' }), {
      description: 'List of recipient email addresses',
    }),
  },
  { description: 'Request model for sending an email of an Upload Share link' },
)

export const UploadShareListSchema = t.Object(
  {
    items: t.Array(UploadShareSchema, { description: 'List of Upload Shares' }),
    range: RangeSchema,
  },
  { description: 'List of Upload Shares' },
)

export const UserAttributesSchema = t.Object(
  { items: t.Array(KeyValueEntrySchema, { description: 'List of key-value pairs' }) },
  { description: 'User custom attributes (list of key-value pairs)', deprecated: true },
)

export const UserGroupSchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unique identifier for the group',
    }),
    isMember: t.Boolean({ description: 'Determines whether user is a member of the group or not' }),
    name: t.String({ description: 'Group name' }),
  },
  { description: 'Group information' },
)

export const UserAccountSchema = t.Object(
  {
    authData: UserAuthDataSchema,
    authMethods: t.Optional(
      t.Array(UserAuthMethodSchema, {
        description:
          '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
        deprecated: true,
      }),
    ),
    email: t.Optional(t.String({ description: 'Email ' })),
    expireAt: t.Optional(t.Date({ description: 'Expiration date' })),
    firstName: t.String({ description: 'User first name' }),
    gender: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.12.0\n\nGender',
        default: 'n',
        deprecated: true,
      }),
    ),
    hasManageableRooms: t.Boolean({ description: 'User has manageable rooms' }),
    homeRoomId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Homeroom ID' }),
    ),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unique identifier for the user',
    }),
    isEncryptionEnabled: t.Optional(
      t.Boolean({
        description:
          'User has generated private key.\n\nPossible if client-side encryption is active for this customer',
      }),
    ),
    isLocked: t.Boolean({
      description:
        'User is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nUser is locked and can not login anymore.',
      default: false,
    }),
    language: t.String({ description: '&#128640; Since v4.20.0\n\nIETF language tag' }),
    lastLoginFailAt: t.Optional(t.Date({ description: 'Last failed logon date' })),
    lastLoginFailIp: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.6.0\n\nLast failed logon IP address',
        deprecated: true,
      }),
    ),
    lastLoginSuccessAt: t.Optional(t.Date({ description: 'Last successful logon date' })),
    lastLoginSuccessIp: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.6.0\n\nLast successful logon IP address',
        deprecated: true,
      }),
    ),
    lastName: t.String({ description: 'User last name' }),
    lockStatus: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        '&#128679; Deprecated since v4.7.0\n\nUser lock status:\n\n* `0` - locked\n\n* `1` - Web access allowed\n\n* `2` - Web and mobile access allowed\n\n\n\nPlease use `isLocked` instead.',
      deprecated: true,
    }),
    login: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.13.0\n\nUser login name',
        deprecated: true,
      }),
    ),
    mustSetEmail: t.Optional(
      t.Boolean({
        description:
          '&#128640; Since v4.13.0\n\nIf `true`, the user must set the `email` at the first login.',
        default: false,
      }),
    ),
    needsToAcceptEULA: t.Optional(
      t.Boolean({
        description:
          'User has accepted EULA.\n\nPresent, if EULA is system global active.\n\ncf. `GET system/config/settings/general` - `eulaEnabled`',
      }),
    ),
    needsToChangePassword: t.Boolean({
      description:
        '&#128679; Deprecated since v4.13.0\n\nDetermines whether user has to change his / her password',
      deprecated: true,
    }),
    needsToChangeUserName: t.Optional(
      t.Boolean({
        description:
          '&#128679; Deprecated since v4.13.0\n\nIf `true`, the user must change the `userName` at the first login.',
        default: false,
        deprecated: true,
      }),
    ),
    phone: t.Optional(t.String({ description: 'Phone number' })),
    title: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.18.0\n\nJob title',
        deprecated: true,
      }),
    ),
    userAttributes: t.Optional(UserAttributesSchema),
    userGroups: t.Optional(
      t.Array(UserGroupSchema, { description: 'All groups the user is member of' }),
    ),
    userName: t.String({ description: '&#128640; Since v4.13.0\n\nUsername' }),
    userRoles: RoleListSchema,
  },
  { description: 'User information' },
)

export const UserDataSchema = t.Object(
  {
    authData: UserAuthDataSchema,
    authMethods: t.Optional(
      t.Array(UserAuthMethodSchema, {
        description:
          '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
        deprecated: true,
      }),
    ),
    avatarUuid: t.String({ description: '&#128640; Since v4.11.0\n\nAvatar UUID' }),
    email: t.Optional(t.String({ description: 'Email ' })),
    expireAt: t.Optional(t.Date({ description: 'Expiration date' })),
    firstName: t.String({ description: 'User first name' }),
    gender: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.12.0\n\nGender',
        default: 'n',
        deprecated: true,
      }),
    ),
    hasManageableRooms: t.Optional(t.Boolean({ description: 'User has manageable rooms' })),
    homeRoomId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Homeroom ID' }),
    ),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unique identifier for the user',
    }),
    isEncryptionEnabled: t.Optional(
      t.Boolean({
        description:
          'User has generated private key.\n\nPossible if client-side encryption is active for this customer',
      }),
    ),
    isLocked: t.Boolean({
      description:
        'User is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nUser is locked and can not login anymore.',
      default: false,
    }),
    isMfaEnabled: t.Optional(
      t.Boolean({ description: 'Determines whether multi-factor authentication is enabled' }),
    ),
    isMfaEnforced: t.Optional(
      t.Boolean({ description: 'Determines whether multi-factor authentication is enforced' }),
    ),
    lastLoginSuccessAt: t.Optional(t.Date({ description: 'Last successful logon date' })),
    lastName: t.String({ description: 'User last name' }),
    lockStatus: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        '&#128679; Deprecated since v4.7.0\n\nUser lock status:\n\n* `0` - locked\n\n* `1` - Web access allowed\n\n* `2` - Web and mobile access allowed\n\n\n\nPlease use `isLocked` instead.',
      deprecated: true,
    }),
    login: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.13.0\n\nUser login name',
        deprecated: true,
      }),
    ),
    phone: t.Optional(t.String({ description: 'Phone number' })),
    publicKeyContainer: t.Optional(PublicKeyContainerSchema),
    title: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.18.0\n\nJob title',
        deprecated: true,
      }),
    ),
    userAttributes: t.Optional(UserAttributesSchema),
    userName: t.String({ description: '&#128640; Since v4.13.0\n\nUsername' }),
    userRoles: t.Optional(RoleListSchema),
  },
  { description: 'User information' },
)

export const UserFileKeySetRequestSchema = t.Object(
  {
    fileId: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'File ID' }),
    fileKey: FileKeySchema,
    userId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unique identifier for the user',
    }),
  },
  { description: 'Request model for setting a user file key' },
)

export const UserFileKeySetBatchRequestSchema = t.Object(
  { items: t.Array(UserFileKeySetRequestSchema, { description: 'List of user file keys' }) },
  { description: 'List of request models for setting a user file key(s)' },
)

export const UserGroupListSchema = t.Object(
  {
    items: t.Array(UserGroupSchema, { description: 'List of user-group mappings' }),
    range: RangeSchema,
  },
  { description: 'List of groups' },
)

export const UserIdsSchema = t.Object(
  {
    ids: t.Array(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'List of user IDs' }),
      { description: 'List of user IDs' },
    ),
  },
  { description: 'User IDs' },
)

export const UserItemSchema = t.Object(
  {
    avatarUuid: t.String({ description: '&#128640; Since v4.11.0\n\nAvatar UUID' }),
    createdAt: t.Optional(t.Date({ description: 'Creation date' })),
    email: t.Optional(t.String({ description: 'Email ' })),
    expireAt: t.Optional(t.Date({ description: 'Expiration date' })),
    firstName: t.String({ description: 'User first name' }),
    gender: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.12.0\n\nGender',
        default: 'n',
        deprecated: true,
      }),
    ),
    hasManageableRooms: t.Optional(
      t.Boolean({
        description: '&#128679; Deprecated since v4.27.0\n\nUser has manageable rooms',
        deprecated: true,
      }),
    ),
    homeRoomId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Homeroom ID' }),
    ),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unique identifier for the user',
    }),
    isEncryptionEnabled: t.Optional(
      t.Boolean({
        description:
          'User has generated private key.\n\nPossible if client-side encryption is active for this customer',
      }),
    ),
    isLocked: t.Boolean({
      description:
        'User is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nUser is locked and can not login anymore.',
      default: false,
    }),
    lastLoginSuccessAt: t.Optional(t.Date({ description: 'Last successful logon date' })),
    lastName: t.String({ description: 'User last name' }),
    lockStatus: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        '&#128679; Deprecated since v4.7.0\n\nUser lock status:\n\n* `0` - locked\n\n* `1` - Web access allowed\n\n* `2` - Web and mobile access allowed\n\n\n\nPlease use `isLocked` instead.',
      deprecated: true,
    }),
    login: t.String({
      description: '&#128679; Deprecated since v4.13.0\n\nUser login name',
      deprecated: true,
    }),
    phone: t.Optional(t.String({ description: 'Phone number' })),
    title: t.Optional(
      t.String({
        description: '&#128679; Deprecated since v4.18.0\n\nJob title',
        deprecated: true,
      }),
    ),
    userAttributes: t.Optional(UserAttributesSchema),
    userName: t.String({ description: '&#128640; Since v4.13.0\n\nUsername' }),
    userRoles: t.Optional(RoleListSchema),
  },
  { description: 'User information' },
)

export const UserListSchema = t.Object(
  { items: t.Array(UserItemSchema, { description: 'List of users' }), range: RangeSchema },
  { description: 'List of users' },
)

export const UserMfaStatusResponseSchema = t.Object(
  {
    mfaEnforced: t.Boolean({
      description: 'Determines whether multi-factor authentication is enforced',
    }),
    mfaSetups: t.Array(MfaSetupStatusSchema, {
      description: 'Information about the second factor authentication method setup by the user',
    }),
  },
  { description: "Contains information about the user's MFA status" },
)

export const WebhookListSchema = t.Object(
  { items: t.Array(WebhookSchema, { description: 'List of webhooks' }), range: RangeSchema },
  { description: 'List of webhooks' },
)

export const ZipDownloadRequestSchema = t.Object(
  {
    nodeIds: t.Array(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'List of node IDs' }),
      { description: 'List of node IDs' },
    ),
  },
  { description: 'Request model for ZIP download' },
)
