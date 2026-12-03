import { Effect, Schema, SchemaTransformation } from 'effect'

export const ActiveDirectorySchema = Schema.Struct({
  alias: Schema.String.annotate({
    description: 'Unique name for an Active Directory configuration',
  }),
  id: Schema.Number.check(Schema.isInt32()).annotate({ description: 'ID' }),
  isGlobalAvailable: Schema.Boolean.annotate({ description: 'Is available for all customers' }),
})
  .annotate({ description: 'Active Directory information' })
  .annotate({ identifier: 'ActiveDirectory' })

export type ActiveDirectory = Schema.Schema.Type<typeof ActiveDirectorySchema>

export const ActiveDirectoryAuthInfoSchema = Schema.Struct({
  items: Schema.Array(ActiveDirectorySchema).annotate({
    description: 'List of available Active Directories',
  }),
})
  .annotate({ description: 'List of Active Directories' })
  .annotate({ identifier: 'ActiveDirectoryAuthInfo' })

export type ActiveDirectoryAuthInfo = Schema.Schema.Type<typeof ActiveDirectoryAuthInfoSchema>

export const ActiveDirectoryConfigSchema = Schema.Struct({
  adExportGroup: Schema.String.annotate({
    description:
      'If `userImport` is set to `true`,\n\nthe user must be member of this Active Directory group to receive a newly created DRACOON account.',
  }),
  alias: Schema.String.annotate({
    description: 'Unique name for an Active Directory configuration',
  }),
  createHomeFolder: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    {
      description:
        "&#128679; Deprecated since v4.10.0\n\nDEPRECATED, will be ignored\n\nDetermines whether a room is created for each user that is created by automatic import (like a home folder).\n\nRoom's name will equal the user's login name.",
      jsonSchemaDeprecated: true,
    },
  ),
  homeFolderParent: Schema.optionalKey(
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
          '&#128679; Deprecated since v4.10.0\n\nDEPRECATED, will be ignored\n\nID of the room in which the individual rooms for users will be created.',
        jsonSchemaDeprecated: true,
      }),
  ),
  id: Schema.Number.check(Schema.isInt32()).annotate({ description: 'ID' }),
  ldapUsersDomain: Schema.String.annotate({
    description: 'Search scope of Active Directory; only users below this node can log on.',
  }),
  sdsImportGroup: Schema.optionalKey(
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
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
      }),
  ),
  serverAdminName: Schema.String.annotate({
    description: 'Distinguished Name (DN) of Active Directory administrative account',
  }),
  serverIp: Schema.String.annotate({ description: 'IPv4 or IPv6 address or host name' }),
  serverPort: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(65535),
  ).annotate({ description: 'Port' }),
  sslFingerPrint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
    }),
  ),
  useLdaps: Schema.Boolean.annotate({
    description: 'Determines whether LDAPS should be used instead of plain LDAP.',
  }),
  userFilter: Schema.String.annotate({
    description: 'Name of Active Directory attribute that is used as login name.',
  }),
  userImport: Schema.Boolean.annotate({
    description:
      'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
  }),
})
  .annotate({ description: 'Active Directory configuration' })
  .annotate({ identifier: 'ActiveDirectoryConfig' })

export type ActiveDirectoryConfig = Schema.Schema.Type<typeof ActiveDirectoryConfigSchema>

export const ActiveDirectoryConfigListSchema = Schema.Struct({
  items: Schema.Array(ActiveDirectoryConfigSchema).annotate({
    description: 'List of Active Directory configurations',
  }),
})
  .annotate({ description: 'List of Active Directory configurations' })
  .annotate({ identifier: 'ActiveDirectoryConfigList' })

export type ActiveDirectoryConfigList = Schema.Schema.Type<typeof ActiveDirectoryConfigListSchema>

export const AlgorithmVersionInfoSchema = Schema.Struct({
  description: Schema.String.annotate({ description: 'Algorithm description' }),
  status: Schema.Literals(['REQUIRED', 'DISCOURAGED']).annotate({
    description: 'Algorithm status\n\nDerived from preference value and threshold',
  }),
  version: Schema.String.annotate({ description: 'Algorithm version' }),
})
  .annotate({ description: 'Algorithm information' })
  .annotate({ identifier: 'AlgorithmVersionInfo' })

export type AlgorithmVersionInfo = Schema.Schema.Type<typeof AlgorithmVersionInfoSchema>

export const AlgorithmVersionInfoListSchema = Schema.Struct({
  fileKeyAlgorithms: Schema.Array(AlgorithmVersionInfoSchema).annotate({
    description: 'List of file key algorithms',
  }),
  keyPairAlgorithms: Schema.Array(AlgorithmVersionInfoSchema).annotate({
    description: 'List of key pair algorithms',
  }),
})
  .annotate({ description: 'Information of all available algorithms' })
  .annotate({ identifier: 'AlgorithmVersionInfoList' })

export type AlgorithmVersionInfoList = Schema.Schema.Type<typeof AlgorithmVersionInfoListSchema>

export const KeyValueEntrySchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'Entry key' }),
  value: Schema.String.annotate({ description: 'Entry value' }),
})
  .annotate({ description: 'Key-value pair' })
  .annotate({ identifier: 'KeyValueEntry' })

export type KeyValueEntry = Schema.Schema.Type<typeof KeyValueEntrySchema>

export const RangeSchema = Schema.Struct({
  limit: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Range limit. Maximum 500.' }),
  offset: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Range offset' }),
  total: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Total items available' }),
})
  .annotate({ description: 'Range information' })
  .annotate({ identifier: 'Range' })

export type Range = Schema.Schema.Type<typeof RangeSchema>

export const AttributesResponseSchema = Schema.Struct({
  items: Schema.Array(KeyValueEntrySchema).annotate({ description: 'List of key-value pairs' }),
  range: RangeSchema,
})
  .annotate({ description: 'Ranged list of attributes' })
  .annotate({ identifier: 'AttributesResponse' })

export type AttributesResponse = Schema.Schema.Type<typeof AttributesResponseSchema>

export const AuditNodeInfoSchema = Schema.Struct({
  countChildren: Schema.optionalKey(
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
      .annotate({ description: 'Number of direct children\n\n(no recursion; for rooms only)' }),
  ),
  nodeId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Node ID' }),
  nodeIsEncrypted: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Encryption state' })),
  nodeName: Schema.String.annotate({ description: 'Node name' }),
  nodeParentId: Schema.optionalKey(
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
      .annotate({ description: 'Parent room ID' }),
  ),
  nodeParentPath: Schema.String.annotate({
    description: 'Parent node path\n\n`/` if node is a root node (room)',
  }),
})
  .annotate({ description: 'Audit node info' })
  .annotate({ identifier: 'AuditNodeInfo' })

export type AuditNodeInfo = Schema.Schema.Type<typeof AuditNodeInfoSchema>

export const AuditNodeInfoResponseSchema = Schema.Struct({
  items: Schema.Array(AuditNodeInfoSchema).annotate({
    description: 'List of audit node info items',
  }),
  range: RangeSchema,
}).annotate({ identifier: 'AuditNodeInfoResponse' })

export type AuditNodeInfoResponse = Schema.Schema.Type<typeof AuditNodeInfoResponseSchema>

export const NodePermissionsSchema = Schema.Struct({
  change: Schema.Boolean.annotate({
    description:
      'User / Group may update metadata of nodes: rename files and folders, change classification, etc.',
  }),
  create: Schema.Boolean.annotate({
    description:
      'User / Group may upload files, create folders and copy / move files to this room, overwriting is not possible.',
  }),
  delete: Schema.Boolean.annotate({
    description:
      'User / Group may overwrite and remove files / folders, move files from this room.',
  }),
  deleteRecycleBin: Schema.Boolean.annotate({
    description: 'User / Group may permanently remove files / folders from the recycle bin.',
  }),
  manage: Schema.Boolean.annotate({
    description:
      'User / Group may grant all of the above permissions to other users and groups independently,\n\nmay update room metadata and create / update / delete subordinary rooms, has all permissions.',
  }),
  manageDownloadShare: Schema.Boolean.annotate({
    description:
      'User / Group may create Download Shares for files and containers view all previously created Download Shares in this room.',
  }),
  manageUploadShare: Schema.Boolean.annotate({
    description:
      'User / Group may create Upload Shares for containers, view all previously created Upload Shares in this room.',
  }),
  read: Schema.Boolean.annotate({
    description:
      'User / Group may see all rooms, files and folders in the room and download everything, copy files from this room.',
  }),
  readRecycleBin: Schema.Boolean.annotate({
    description: 'User / Group may look up files / folders in the recycle bin.',
  }),
  restoreRecycleBin: Schema.Boolean.annotate({
    description:
      'User / Group may restore files / folders from recycle bin - room permissions required.',
  }),
})
  .annotate({ description: 'Node permissions' })
  .annotate({ identifier: 'NodePermissions' })

export type NodePermissions = Schema.Schema.Type<typeof NodePermissionsSchema>

export const AuditUserPermissionSchema = Schema.Struct({
  permissions: NodePermissionsSchema,
  userFirstName: Schema.String.annotate({ description: 'User first name' }),
  userId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Unique identifier for the user' }),
  userLastName: Schema.String.annotate({ description: 'User last name' }),
  userLogin: Schema.String.annotate({ description: 'User login name' }),
})
  .annotate({ description: 'Audit user permissions report' })
  .annotate({ identifier: 'AuditUserPermission' })

export type AuditUserPermission = Schema.Schema.Type<typeof AuditUserPermissionSchema>

export const UserInfoSchema = Schema.Struct({
  avatarUuid: Schema.String.annotate({ description: '&#128640; Since v4.11.0\n\nAvatar UUID' }),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '&#128679; Deprecated since v4.11.0\n\nDisplay name\n\nuse other fields from `UserInfo` instead to combine a display name',
      jsonSchemaDeprecated: true,
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: '&#128640; Since v4.11.0\n\nEmail ' }),
  ),
  firstName: Schema.String.annotate({
    description:
      '&#128640; Since v4.11.0\n\nUser first name (mandatory if `userType` is `internal`)',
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
    .annotate({ description: 'Unique identifier for the user' }),
  lastName: Schema.String.annotate({
    description:
      '&#128640; Since v4.11.0\n\nUser last name (mandatory if `userType` is `internal`)',
  }),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.18.0\n\nJob title',
      jsonSchemaDeprecated: true,
    }),
  ),
  userName: Schema.String.annotate({
    description: '&#128640; Since v4.13.0\n\nUsername (only returned for `internal` users)',
  }),
  userType: Schema.Literals(['system', 'internal', 'external', 'deleted']).annotate({
    description:
      '&#128640; Since v4.11.0\n\nUser type:\n\n* `internal` - ordinary DRACOON user\n\n* `external` - external user without DRACOON account\n\n* `system` - system user (non human &#128125;)\n\n* `deleted` - deleted DRACOON user',
  }),
})
  .annotate({ description: 'User information' })
  .annotate({ identifier: 'UserInfo' })

export type UserInfo = Schema.Schema.Type<typeof UserInfoSchema>

export const AuditNodeResponseSchema = Schema.Struct({
  auditUserPermissionList: Schema.Array(AuditUserPermissionSchema).annotate({
    description: 'List of assigned users with permissions',
  }),
  nodeCntChildren: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of direct children\n\n(no recursion; for rooms only)',
  }),
  nodeCreatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Creation date' }),
  ),
  nodeCreatedBy: Schema.optionalKey(UserInfoSchema),
  nodeHasActivitiesLog: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({ description: 'Is activities log active (for rooms only)' }),
  nodeHasRecycleBin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '&#128679; Deprecated since v4.10.0\n\nIs recycle bin active (for rooms only)\n\nRecycle bin is always on (disabling is not possible).',
      jsonSchemaDeprecated: true,
    }),
  ),
  nodeId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Node ID' }),
  nodeIsEncrypted: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Encryption state' })),
  nodeName: Schema.String.annotate({ description: 'Node name' }),
  nodeParentId: Schema.optionalKey(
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
      .annotate({ description: 'Parent node ID (room or folder)' }),
  ),
  nodeParentPath: Schema.String.annotate({
    description: 'Parent node path\n\n`/` if node is a root node (room)',
  }),
  nodeQuota: Schema.optionalKey(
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
      .annotate({ description: 'Quota in byte' }),
  ),
  nodeRecycleBinRetentionPeriod: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(9999),
    ).annotate({ description: 'Retention period for deleted nodes in days' }),
  ),
  nodeSize: Schema.optionalKey(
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
      .annotate({ description: 'Node size in byte' }),
  ),
  nodeUpdatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Modification date' }),
  ),
  nodeUpdatedBy: Schema.optionalKey(UserInfoSchema),
})
  .annotate({ description: 'Audit node report' })
  .annotate({ identifier: 'AuditNodeResponse' })

export type AuditNodeResponse = Schema.Schema.Type<typeof AuditNodeResponseSchema>

export const AuthMethodSchema = Schema.Struct({
  isEnabled: Schema.Boolean.annotate({ description: 'Is enabled' }),
  name: Schema.String.annotate({
    description:
      'Authentication methods:\n\n* `basic`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`',
  }),
  priority: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Priority (smaller values have higher priority)',
  }),
})
  .annotate({ description: 'Authentication method' })
  .annotate({ identifier: 'AuthMethod' })

export type AuthMethod = Schema.Schema.Type<typeof AuthMethodSchema>

export const AuthConfigSchema = Schema.Struct({
  authMethods: Schema.Array(AuthMethodSchema).annotate({
    description: 'List of authentication methods',
  }),
})
  .annotate({ description: 'Authentication settings' })
  .annotate({ identifier: 'AuthConfig' })

export type AuthConfig = Schema.Schema.Type<typeof AuthConfigSchema>

export const AuthTokenRestrictionsSchema = Schema.Struct({
  accessTokenValidity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: '&#128640; Since v4.13.0\n\nRestricted OAuth access token validity (in seconds)',
    }),
  ),
  refreshTokenValidity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '&#128640; Since v4.13.0\n\nRestricted OAuth refresh token validity (in seconds)',
    }),
  ),
  restrictionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '&#128640; Since v4.13.0\n\nDefines if OAuth token restrictions are enabled',
    }),
  ),
})
  .annotate({ description: 'Auth token restrictions' })
  .annotate({ identifier: 'AuthTokenRestrictions' })

export type AuthTokenRestrictions = Schema.Schema.Type<typeof AuthTokenRestrictionsSchema>

export const AvatarSchema = Schema.Struct({
  avatarUri: Schema.String.annotate({ description: 'Avatar URI' }),
  avatarUuid: Schema.String.annotate({ description: 'Avatar UUID' }),
  isCustomAvatar: Schema.Boolean.annotate({
    description: 'Determines whether user updated his / her avatar with own image',
  }),
})
  .annotate({ description: 'User avatar information' })
  .annotate({ identifier: 'Avatar' })

export type Avatar = Schema.Schema.Type<typeof AvatarSchema>

export const ChangeGroupMembersRequestSchema = Schema.Struct({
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
      )
      .annotate({ description: 'List of user IDs' }),
  ).annotate({ description: 'List of user IDs' }),
})
  .annotate({ description: 'List of user IDs' })
  .annotate({ identifier: 'ChangeGroupMembersRequest' })

export type ChangeGroupMembersRequest = Schema.Schema.Type<typeof ChangeGroupMembersRequestSchema>

export const ChangeNodeCommentRequestSchema = Schema.Struct({
  text: Schema.String.annotate({ description: 'Comment text' }),
})
  .annotate({ description: 'Request model for updating a node comment' })
  .annotate({ identifier: 'ChangeNodeCommentRequest' })

export type ChangeNodeCommentRequest = Schema.Schema.Type<typeof ChangeNodeCommentRequestSchema>

export const ChangeUserPasswordRequestSchema = Schema.Struct({
  newPassword: Schema.String.annotate({ description: 'New password' }),
  oldPassword: Schema.String.annotate({ description: 'Old password' }),
})
  .annotate({ description: "Request model for updating user's password" })
  .annotate({ identifier: 'ChangeUserPasswordRequest' })

export type ChangeUserPasswordRequest = Schema.Schema.Type<typeof ChangeUserPasswordRequestSchema>

export const CharacterRulesSchema = Schema.Struct({
  mustContainCharacters: Schema.Union([
    Schema.Literal('alpha'),
    Schema.Literal('uppercase'),
    Schema.Literal('lowercase'),
    Schema.Literal('numeric'),
    Schema.Literal('special'),
    Schema.Literal('all'),
    Schema.Literal('none'),
  ]).annotate({
    description:
      'Characters which a password must contain:\n\n* `alpha` - at least one alphabetical character (`uppercase` OR `lowercase`)\n\n* `uppercase` - at least one uppercase character\n\n* `lowercase` - at least one lowercase character\n\n* `numeric` - at least one numeric character\n\n* `special` - at least one special character (letters and digits excluded)\n\n* `all` - combination of `uppercase`, `lowercase`, `numeric` and `special` (available only in request models)\n\n* `none` - none of the above',
  }),
  numberOfCharacteristicsToEnforce: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(4),
  ).annotate({
    description:
      'Number of characteristics to enforce\n\ne.g. from `["uppercase", "lowercase", "numeric", "special"]`\n\nall 4 character sets can be enforced; but also only 2 of them',
  }),
})
  .annotate({ description: 'Password character rules' })
  .annotate({ identifier: 'CharacterRules' })

export type CharacterRules = Schema.Schema.Type<typeof CharacterRulesSchema>

export const ChunkUploadResponseSchema = Schema.Struct({
  hash: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hash value of transferred chunk' }),
  ),
  size: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Chunk size' }),
})
  .annotate({ description: 'Chunk upload response' })
  .annotate({ identifier: 'ChunkUploadResponse' })

export type ChunkUploadResponse = Schema.Schema.Type<typeof ChunkUploadResponseSchema>

export const ShareClassificationPoliciesSchema = Schema.Struct({
  classificationRequiresSharePassword: Schema.optionalKey(
    Schema.Literals([0, 1, 2, 3, 4]).annotate({
      description:
        '&#128640; Since v4.30.0\n\nMinimum classification that causes download shares to require a password. `0` means no password will be enforced.',
    }),
  ),
})
  .annotate({ description: 'Shares classification policies' })
  .annotate({ identifier: 'ShareClassificationPolicies' })

export type ShareClassificationPolicies = Schema.Schema.Type<
  typeof ShareClassificationPoliciesSchema
>

export const ClassificationPoliciesConfigSchema = Schema.Struct({
  shareClassificationPolicies: Schema.optionalKey(ShareClassificationPoliciesSchema),
})
  .annotate({ description: 'Set of classification policies' })
  .annotate({ identifier: 'ClassificationPoliciesConfig' })

export type ClassificationPoliciesConfig = Schema.Schema.Type<
  typeof ClassificationPoliciesConfigSchema
>

export const CommentSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation date' }),
  createdBy: UserInfoSchema,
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
    .annotate({ description: 'Comment ID' }),
  isChanged: Schema.Boolean.annotate({
    description: 'Determines whether comment was edited or not',
  }),
  isDeleted: Schema.Boolean.annotate({
    description: 'Determines whether comment was deleted or not',
  }),
  text: Schema.String.annotate({ description: 'Comment text' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Modification date' }),
  updatedBy: UserInfoSchema,
})
  .annotate({ description: 'Node comment information' })
  .annotate({ identifier: 'Comment' })

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const CommentListSchema = Schema.Struct({
  items: Schema.Array(CommentSchema).annotate({ description: 'List of node comments' }),
  range: RangeSchema,
})
  .annotate({ description: 'List of node comments' })
  .annotate({ identifier: 'CommentList' })

export type CommentList = Schema.Schema.Type<typeof CommentListSchema>

export const FileKeySchema = Schema.Struct({
  iv: Schema.String.annotate({ description: 'Initial vector' }),
  key: Schema.String.annotate({ description: 'Encryption key' }),
  tag: Schema.String.annotate({
    description: 'Authentication tag\n\n(needed with authenticated encryption)',
  }),
  version: Schema.String.annotate({ description: 'Version' }),
})
  .annotate({ description: 'File key information' })
  .annotate({ identifier: 'FileKey' })

export type FileKey = Schema.Schema.Type<typeof FileKeySchema>

export const S3FileUploadPartSchema = Schema.Struct({
  partEtag: Schema.String.annotate({ description: 'Corresponding part ETag' }),
  partNumber: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Corresponding part number',
  }),
})
  .annotate({ description: 'S3 file upload part information' })
  .annotate({ identifier: 'S3FileUploadPart' })

export type S3FileUploadPart = Schema.Schema.Type<typeof S3FileUploadPartSchema>

export const CompleteS3FileUploadRequestSchema = Schema.Struct({
  fileKey: Schema.optionalKey(FileKeySchema),
  fileName: Schema.optionalKey(
    Schema.String.annotate({ description: 'New file name to store with' }),
  ),
  keepShareLinks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Preserve Download Share Links and point them to the new node.',
  }),
  parts: Schema.Array(S3FileUploadPartSchema).annotate({
    description: 'List of S3 file upload parts',
  }),
  resolutionStrategy: Schema.Literals(['autorename', 'overwrite', 'fail'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('autorename')))
    .annotate({
      description:
        'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
    }),
})
  .annotate({ description: 'Request model for completing a S3 file upload' })
  .annotate({ identifier: 'CompleteS3FileUploadRequest' })

export type CompleteS3FileUploadRequest = Schema.Schema.Type<
  typeof CompleteS3FileUploadRequestSchema
>

export const UserFileKeySchema = Schema.Struct({
  fileKey: FileKeySchema,
  userId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Unique identifier for the user' }),
})
  .annotate({ description: 'User file key' })
  .annotate({ identifier: 'UserFileKey' })

export type UserFileKey = Schema.Schema.Type<typeof UserFileKeySchema>

export const CompleteS3ShareUploadRequestSchema = Schema.Struct({
  parts: Schema.Array(S3FileUploadPartSchema).annotate({
    description: 'List of S3 file upload parts',
  }),
  userFileKeyList: Schema.optionalKey(
    Schema.Array(UserFileKeySchema).annotate({ description: 'List of user file keys' }),
  ),
})
  .annotate({ description: 'Request model for completing a S3 file upload' })
  .annotate({ identifier: 'CompleteS3ShareUploadRequest' })

export type CompleteS3ShareUploadRequest = Schema.Schema.Type<
  typeof CompleteS3ShareUploadRequestSchema
>

export const UserFileKeyListSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(UserFileKeySchema).annotate({ description: 'List of user file keys' }),
  ),
})
  .annotate({ description: 'Mandatory for encrypted shares', jsonSchemaDeprecated: true })
  .annotate({ identifier: 'UserFileKeyList' })

export type UserFileKeyList = Schema.Schema.Type<typeof UserFileKeyListSchema>

export const CompleteUploadRequestSchema = Schema.Struct({
  fileKey: Schema.optionalKey(FileKeySchema),
  fileName: Schema.optionalKey(
    Schema.String.annotate({ description: 'New file name to store with' }),
  ),
  keepShareLinks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Preserve Download Share Links and point them to the new node.',
  }),
  resolutionStrategy: Schema.Literals(['autorename', 'overwrite', 'fail'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('autorename')))
    .annotate({
      description:
        'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
    }),
  userFileKeyList: Schema.optionalKey(UserFileKeyListSchema),
})
  .annotate({
    description:
      'The body must be empty if public upload token is used.\n\nThe `resolutionStrategy` in that case will be always `autorename`',
  })
  .annotate({ identifier: 'CompleteUploadRequest' })

export type CompleteUploadRequest = Schema.Schema.Type<typeof CompleteUploadRequestSchema>

export const ConfigOptionListSchema = Schema.Struct({
  items: Schema.Array(KeyValueEntrySchema).annotate({ description: 'List of key-value pairs' }),
})
  .annotate({ description: 'List of key-value pairs' })
  .annotate({ identifier: 'ConfigOptionList' })

export type ConfigOptionList = Schema.Schema.Type<typeof ConfigOptionListSchema>

export const ConfigRoomRequestSchema = Schema.Struct({
  adminGroupIds: Schema.optionalKey(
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
          description: 'List of group ids\n\nA room requires at least one admin (user or group)',
        }),
    ).annotate({
      description: 'List of group ids\n\nA room requires at least one admin (user or group)',
    }),
  ),
  adminIds: Schema.optionalKey(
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
          description: 'List of user ids\n\nA room requires at least one admin (user or group)',
        }),
    ).annotate({
      description: 'List of user ids\n\nA room requires at least one admin (user or group)',
    }),
  ),
  classification: Schema.Literals([1, 2, 3, 4])
    .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
    .annotate({
      description:
        'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
    }),
  hasActivitiesLog: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Is activities log active (for rooms only)',
  }),
  inheritPermissions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Inherit permissions from parent room\n\n(default: `false` if `parentId` is `0`; otherwise: `true`)',
    }),
  ),
  newGroupMemberAcceptance: Schema.Literals(['autoallow', 'pending'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('autoallow')))
    .annotate({
      description:
        'Behaviour when new users are added to the group:\n\n* `autoallow`\n\n* `pending`\n\n\n\nOnly relevant if `adminGroupIds` has items.',
    }),
  recycleBinRetentionPeriod: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(9999),
    ).annotate({ description: 'Retention period for deleted nodes in days' }),
  ),
  takeOverPermissions: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Take over existing permissions' }),
  ),
})
  .annotate({ description: 'Request model for configuring a room' })
  .annotate({ identifier: 'ConfigRoomRequest' })

export type ConfigRoomRequest = Schema.Schema.Type<typeof ConfigRoomRequestSchema>

export const CopyNodeSchema = Schema.Struct({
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
    .annotate({ description: 'Source node ID' }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'New node name' })),
  timestampCreation: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
    }),
  ),
  timestampModification: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
    }),
  ),
})
  .annotate({ description: 'Copied node information' })
  .annotate({ identifier: 'CopyNode' })

export type CopyNode = Schema.Schema.Type<typeof CopyNodeSchema>

export const CopyNodesRequestSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(CopyNodeSchema).annotate({ description: 'List of nodes to be copied' }),
  ),
  keepShareLinks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Preserve Download Share Links and point them to the new node.',
  }),
  nodeIds: Schema.optionalKey(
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
          description: 'Node IDs\n\nPlease use `items` instead.',
          jsonSchemaDeprecated: true,
        }),
    ).annotate({
      description: '&#128679; Deprecated since v4.5.0\n\nNode IDs\n\nPlease use `items` instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  resolutionStrategy: Schema.Literals(['autorename', 'overwrite', 'fail'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('autorename')))
    .annotate({
      description:
        'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
    }),
})
  .annotate({ description: 'Request model for copying nodes' })
  .annotate({ identifier: 'CopyNodesRequest' })

export type CopyNodesRequest = Schema.Schema.Type<typeof CopyNodesRequestSchema>

export const CreateActiveDirectoryConfigRequestSchema = Schema.Struct({
  adExportGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If `userImport` is set to `true`,\n\nthe user must be member of this Active Directory group to receive a newly created DRACOON account.',
    }),
  ),
  alias: Schema.String.annotate({
    description: 'Unique name for an Active Directory configuration',
  }),
  createHomeFolder: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    {
      description:
        "DEPRECATED, will be ignored\n\nDetermines whether a room is created for each user that is created by automatic import (like a home folder).\n\nRoom's name will equal the user's login name.",
    },
  ),
  homeFolderParent: Schema.optionalKey(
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
          'DEPRECATED, will be ignored\n\nID of the room in which the individual rooms for users will be created.',
      }),
  ),
  ldapUsersDomain: Schema.String.annotate({
    description: 'Search scope of Active Directory; only users below this node can log on.',
  }),
  sdsImportGroup: Schema.optionalKey(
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
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
      }),
  ),
  serverAdminName: Schema.String.annotate({
    description: 'Distinguished Name (DN) of Active Directory administrative account',
  }),
  serverAdminPassword: Schema.String.annotate({
    description: 'Password of Active Directory administrative account',
  }),
  serverIp: Schema.String.annotate({ description: 'IPv4 or IPv6 address or host name' }),
  serverPort: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Port' }),
  sslFingerPrint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
    }),
  ),
  useLdaps: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Determines whether LDAPS should be used instead of plain LDAP.',
  }),
  userFilter: Schema.String.annotate({
    description: 'Name of Active Directory attribute that is used as login name.',
  }),
  userImport: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
  }),
})
  .annotate({ description: 'Request model for creating an Active Directory configuration' })
  .annotate({ identifier: 'CreateActiveDirectoryConfigRequest' })

export type CreateActiveDirectoryConfigRequest = Schema.Schema.Type<
  typeof CreateActiveDirectoryConfigRequestSchema
>

export const ObjectExpirationSchema = Schema.Struct({
  enableExpiration: Schema.Boolean.annotate({ description: 'enabled / disabled' }),
  expireAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Expiration date' }),
  ),
})
  .annotate({ description: 'Expiration information' })
  .annotate({ identifier: 'ObjectExpiration' })

export type ObjectExpiration = Schema.Schema.Type<typeof ObjectExpirationSchema>

export const PrivateKeyContainerSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '&#128640; Since v4.24.0\n\nCreation date' }),
  ),
  createdBy: Schema.optionalKey(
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
      .annotate({ description: '&#128640; Since v4.24.0\n\nCreated by user' }),
  ),
  privateKey: Schema.String.annotate({ description: 'Private key' }),
  version: Schema.String.annotate({ description: 'Version' }),
})
  .annotate({ description: 'Private key container' })
  .annotate({ identifier: 'PrivateKeyContainer' })

export type PrivateKeyContainer = Schema.Schema.Type<typeof PrivateKeyContainerSchema>

export const PublicKeyContainerSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '&#128640; Since v4.24.0\n\nCreation date' }),
  ),
  createdBy: Schema.optionalKey(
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
      .annotate({ description: '&#128640; Since v4.24.0\n\nCreated by user' }),
  ),
  publicKey: Schema.String.annotate({ description: 'Public key' }),
  version: Schema.String.annotate({ description: 'Version' }),
})
  .annotate({ description: 'Public key container' })
  .annotate({ identifier: 'PublicKeyContainer' })

export type PublicKeyContainer = Schema.Schema.Type<typeof PublicKeyContainerSchema>

export const UserKeyPairContainerSchema = Schema.Struct({
  privateKeyContainer: PrivateKeyContainerSchema,
  publicKeyContainer: PublicKeyContainerSchema,
})
  .annotate({ description: 'Key pair container' })
  .annotate({ identifier: 'UserKeyPairContainer' })

export type UserKeyPairContainer = Schema.Schema.Type<typeof UserKeyPairContainerSchema>

export const CreateDownloadShareRequestSchema = Schema.Struct({
  creatorLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.20.0\n\nLanguage tag for messages to creator',
      jsonSchemaDeprecated: true,
    }),
  ),
  expiration: Schema.optionalKey(ObjectExpirationSchema),
  fileKey: Schema.optionalKey(FileKeySchema),
  internalNotes: Schema.optionalKey(
    Schema.String.annotate({ description: '&#128640; Since v4.11.0\n\nInternal notes' }),
  ),
  keyPair: Schema.optionalKey(UserKeyPairContainerSchema),
  mailBody: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.11.0\n\nNotification email content',
      jsonSchemaDeprecated: true,
    }),
  ),
  mailRecipients: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient email addresses',
      jsonSchemaDeprecated: true,
    }),
  ),
  mailSubject: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.11.0\n\nNotification email subject',
      jsonSchemaDeprecated: true,
    }),
  ),
  maxDownloads: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Max allowed downloads' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Alias name\n\n(default: name of the shared node)' }),
  ),
  nodeId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Source node ID' }),
  notes: Schema.optionalKey(Schema.String.annotate({ description: 'User notes' })),
  notifyCreator: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: '&#128679; Deprecated since v4.20.0\n\nNotify creator on every download.',
    jsonSchemaDeprecated: true,
  }),
  password: Schema.optionalKey(
    Schema.String.annotate({ description: 'Access password, not allowed for encrypted shares' }),
  ),
  receiverLanguage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Language tag for messages to receiver' }),
  ),
  sendMail: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      '&#128679; Deprecated since v4.11.0\n\nNotify recipients via email\n\nPlease use `POST /shares/downloads/{share_id}/email` API instead.',
    jsonSchemaDeprecated: true,
  }),
  sendSms: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      '&#128679; Deprecated since v4.11.0\n\nSend share password via SMS\n\nPlease use `textMessageRecipients` attribute instead.',
    jsonSchemaDeprecated: true,
  }),
  showCreatorName: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Show creator first and last name.',
  }),
  showCreatorUsername: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Show creator email address.' }),
  smsRecipients: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient MSISDNs',
      jsonSchemaDeprecated: true,
    }),
  ),
  textMessageRecipients: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'List of recipient FQTNs\n\nE.123 / E.164 Format' }),
    ).annotate({
      description: '&#128640; Since v4.11.0\n\nList of recipient FQTNs\n\nE.123 / E.164 Format',
    }),
  ),
})
  .annotate({ description: 'Request model for creating a Download Share' })
  .annotate({ identifier: 'CreateDownloadShareRequest' })

export type CreateDownloadShareRequest = Schema.Schema.Type<typeof CreateDownloadShareRequestSchema>

export const CreateFileUploadRequestSchema = Schema.Struct({
  classification: Schema.optionalKey(
    Schema.Literals([1, 2, 3, 4]).annotate({
      description:
        'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\n(default: classification from parent room)',
    }),
  ),
  directS3Upload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: '&#128640; Since v4.15.0\n\nUpload direct to S3',
  }),
  expiration: Schema.optionalKey(ObjectExpirationSchema),
  name: Schema.String.annotate({ description: 'File name' }),
  notes: Schema.optionalKey(
    Schema.String.annotate({ description: 'User notes\n\nUse empty string to remove.' }),
  ),
  parentId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Parent node ID (room or folder)' }),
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
      .annotate({ description: 'File size in byte' }),
  ),
  timestampCreation: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
    }),
  ),
  timestampModification: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
    }),
  ),
})
  .annotate({ description: 'Request model for creating an upload channel' })
  .annotate({ identifier: 'CreateFileUploadRequest' })

export type CreateFileUploadRequest = Schema.Schema.Type<typeof CreateFileUploadRequestSchema>

export const CreateFileUploadResponseSchema = Schema.Struct({
  token: Schema.String.annotate({ description: 'Upload token' }),
  uploadId: Schema.String.annotate({ description: 'Upload (channel) ID' }),
  uploadUrl: Schema.String.annotate({ description: '(public) Upload URL' }),
})
  .annotate({ description: 'Upload channel information' })
  .annotate({ identifier: 'CreateFileUploadResponse' })

export type CreateFileUploadResponse = Schema.Schema.Type<typeof CreateFileUploadResponseSchema>

export const CreateFolderRequestSchema = Schema.Struct({
  classification: Schema.optionalKey(
    Schema.Literals([1, 2, 3, 4]).annotate({
      description:
        '&#128640; Since v4.30.0\n\nClassification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
    }),
  ),
  name: Schema.String.annotate({ description: 'Name' }),
  notes: Schema.optionalKey(
    Schema.String.annotate({ description: 'User notes\n\nUse empty string to remove.' }),
  ),
  parentId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Parent node ID (room or folder)' }),
  timestampCreation: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
    }),
  ),
  timestampModification: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
    }),
  ),
})
  .annotate({ description: 'Request model for creating a folder' })
  .annotate({ identifier: 'CreateFolderRequest' })

export type CreateFolderRequest = Schema.Schema.Type<typeof CreateFolderRequestSchema>

export const CreateGroupRequestSchema = Schema.Struct({
  expiration: Schema.optionalKey(ObjectExpirationSchema),
  name: Schema.String.annotate({ description: 'Group name' }),
})
  .annotate({ description: 'Request model for creating a group' })
  .annotate({ identifier: 'CreateGroupRequest' })

export type CreateGroupRequest = Schema.Schema.Type<typeof CreateGroupRequestSchema>

export const CreateKeyPairRequestSchema = Schema.Struct({
  previousPrivateKey: PrivateKeyContainerSchema,
  privateKeyContainer: PrivateKeyContainerSchema,
  publicKeyContainer: PublicKeyContainerSchema,
})
  .annotate({ description: 'Request model for creating a key pair' })
  .annotate({ identifier: 'CreateKeyPairRequest' })

export type CreateKeyPairRequest = Schema.Schema.Type<typeof CreateKeyPairRequestSchema>

export const CreateNodeCommentRequestSchema = Schema.Struct({
  text: Schema.String.annotate({ description: 'Comment text' }),
})
  .annotate({ description: 'Request model for creating a node comment' })
  .annotate({ identifier: 'CreateNodeCommentRequest' })

export type CreateNodeCommentRequest = Schema.Schema.Type<typeof CreateNodeCommentRequestSchema>

export const CreateOAuthClientRequestSchema = Schema.Struct({
  accessTokenValidity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Validity of the access token in seconds.',
    }),
  ),
  approvalValidity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: '&#128640; Since v4.22.0\n\nValidity of the approval interval in seconds.',
    }),
  ),
  clientId: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the OAuth client' })),
  clientName: Schema.String.annotate({
    description: 'Name, which is shown at the client configuration and authorization.',
  }),
  clientSecret: Schema.optionalKey(
    Schema.String.annotate({ description: 'Secret, which client uses at authentication.' }),
  ),
  clientType: Schema.optionalKey(
    Schema.Literals(['confidential', 'public']).annotate({
      description: 'Determines whether client is a confidential or public client.',
    }),
  ),
  grantTypes: Schema.Union([
    Schema.Literal('authorization_code'),
    Schema.Literal('client_credentials'),
    Schema.Literal('implicit'),
    Schema.Literal('password'),
    Schema.Literal('refresh_token'),
  ]).annotate({
    description:
      'Authorized grant types\n\n* `authorization_code`\n\n* `implicit`\n\n* `password`\n\n* `client_credentials`\n\n* `refresh_token`\n\n\n\ncf. [RFC 6749](https://tools.ietf.org/html/rfc6749)',
  }),
  redirectUris: Schema.Array(
    Schema.String.annotate({
      description: 'URIs, to which a user is redirected after authorization.',
    }),
  ).annotate({ description: 'URIs, to which a user is redirected after authorization.' }),
  refreshTokenValidity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Validity of the refresh token in seconds.',
    }),
  ),
})
  .annotate({ description: 'Request model for creating an OAuth client' })
  .annotate({ identifier: 'CreateOAuthClientRequest' })

export type CreateOAuthClientRequest = Schema.Schema.Type<typeof CreateOAuthClientRequestSchema>

export const CreateOpenIdIdpConfigRequestSchema = Schema.Struct({
  authorizationEndPointUrl: Schema.String.annotate({
    description: 'URL of the authorization endpoint',
  }),
  clientId: Schema.String.annotate({ description: 'ID of the OpenID client' }),
  clientSecret: Schema.String.annotate({
    description: 'Secret, which client uses at authentication.',
  }),
  fallbackMappingClaim: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the claim which is used for the user mapping fallback.',
    }),
  ),
  flow: Schema.optionalKey(
    Schema.Literals(['authorization_code', 'hybrid']).annotate({
      description: '&#128640; Since v4.11.0\n\nFlow, which is used at authentication',
    }),
  ),
  issuer: Schema.String.annotate({
    description: 'Issuer identifier of the IDP\n\nThe value is a case sensitive URL.',
  }),
  jwksEndPointUrl: Schema.String.annotate({ description: 'URL of the JWKS endpoint' }),
  mappingClaim: Schema.String.annotate({
    description: 'Name of the claim which is used for the user mapping.',
  }),
  name: Schema.String.annotate({ description: 'Name of the IDP' }),
  pkceChallengeMethod: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('plain')),
  ).annotate({
    description:
      'PKCE code challenge method.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
  }),
  pkceEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Determines whether PKCE is enabled.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
  }),
  redirectUris: Schema.Array(
    Schema.String.annotate({
      description: 'URIs, to which a user is redirected after authorization.',
    }),
  ).annotate({ description: 'URIs, to which a user is redirected after authorization.' }),
  scopes: Schema.Array(
    Schema.String.annotate({ description: 'List of requested scopes' }),
  ).annotate({ description: 'List of requested scopes' }),
  tokenEndPointUrl: Schema.String.annotate({ description: 'URL of the token endpoint' }),
  userImportEnabled: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
  }),
  userImportGroup: Schema.optionalKey(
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
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
      }),
  ),
  userInfoEndPointUrl: Schema.String.annotate({ description: 'URL of the user info endpoint' }),
  userInfoSource: Schema.optionalKey(
    Schema.Literals(['user_info_endpoint', 'id_token']).annotate({
      description:
        '&#128640; Since v4.23.0\n\nSource, which is used to get user information at the import or update of a user.',
    }),
  ),
  userManagementUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL of the user management UI.\n\nUse empty string to remove.',
    }),
  ),
  userUpdateEnabled: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Determines if the DRACOON account is updated with data from AD / IDP.\n\nFor OpenID Connect, the scopes `email` and `profile` are needed.',
  }),
})
  .annotate({ description: 'Request model for creating an OpenID Connect IDP configuration' })
  .annotate({ identifier: 'CreateOpenIdIdpConfigRequest' })

export type CreateOpenIdIdpConfigRequest = Schema.Schema.Type<
  typeof CreateOpenIdIdpConfigRequestSchema
>

export const CreateRoomRequestSchema = Schema.Struct({
  adminGroupIds: Schema.optionalKey(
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
          description: 'List of group ids\n\nA room requires at least one admin (user or group)',
        }),
    ).annotate({
      description: 'List of group ids\n\nA room requires at least one admin (user or group)',
    }),
  ),
  adminIds: Schema.optionalKey(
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
          description: 'List of user ids\n\nA room requires at least one admin (user or group)',
        }),
    ).annotate({
      description: 'List of user ids\n\nA room requires at least one admin (user or group)',
    }),
  ),
  classification: Schema.Literals([1, 2, 3, 4])
    .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
    .annotate({
      description:
        'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
    }),
  hasActivitiesLog: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Is activities log active (for rooms only)',
  }),
  hasRecycleBin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '&#128679; Deprecated since v4.10.0\n\nIs recycle bin active (for rooms only)\n\nRecycle bin is always on (disabling is not possible).',
      jsonSchemaDeprecated: true,
    }),
  ),
  inheritPermissions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Inherit permissions from parent room\n\n(default: `false` if `parentId` is `0`; otherwise: `true`)',
    }),
  ),
  name: Schema.String.annotate({ description: 'Name' }),
  newGroupMemberAcceptance: Schema.Literals(['autoallow', 'pending'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('autoallow')))
    .annotate({
      description:
        'Behaviour when new users are added to the group:\n\n* `autoallow`\n\n* `pending`\n\n\n\nOnly relevant if `adminGroupIds` has items.',
    }),
  notes: Schema.optionalKey(
    Schema.String.annotate({ description: 'User notes\n\nUse empty string to remove.' }),
  ),
  parentId: Schema.optionalKey(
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
      .annotate({ description: 'Parent room ID or `null` (not 0) to create a top level room' }),
  ),
  quota: Schema.optionalKey(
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
      .annotate({ description: 'Quota in byte' }),
  ),
  recycleBinRetentionPeriod: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(9999),
    ).annotate({ description: 'Retention period for deleted nodes in days' }),
  ),
  timestampCreation: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
    }),
  ),
  timestampModification: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
    }),
  ),
})
  .annotate({ description: 'Request model for creating a room' })
  .annotate({ identifier: 'CreateRoomRequest' })

export type CreateRoomRequest = Schema.Schema.Type<typeof CreateRoomRequestSchema>

export const CreateShareUploadChannelRequestSchema = Schema.Struct({
  directS3Upload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: '&#128640; Since v4.15.0\n\nUpload direct to S3',
  }),
  name: Schema.String.annotate({ description: 'File name' }),
  password: Schema.optionalKey(Schema.String.annotate({ description: 'Password' })),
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
      .annotate({ description: 'File size in byte' }),
  ),
  timestampCreation: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
    }),
  ),
  timestampModification: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
    }),
  ),
})
  .annotate({ description: 'Request model for creating an upload channel' })
  .annotate({ identifier: 'CreateShareUploadChannelRequest' })

export type CreateShareUploadChannelRequest = Schema.Schema.Type<
  typeof CreateShareUploadChannelRequestSchema
>

export const CreateShareUploadChannelResponseSchema = Schema.Struct({
  uploadId: Schema.String.annotate({ description: 'Upload (channel) ID' }),
  uploadUrl: Schema.String.annotate({ description: '(public) Upload URL' }),
})
  .annotate({ description: 'Upload channel information' })
  .annotate({ identifier: 'CreateShareUploadChannelResponse' })

export type CreateShareUploadChannelResponse = Schema.Schema.Type<
  typeof CreateShareUploadChannelResponseSchema
>

export const CreateUploadShareRequestSchema = Schema.Struct({
  creatorLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.20.0\n\nLanguage tag for messages to creator',
      jsonSchemaDeprecated: true,
    }),
  ),
  expiration: Schema.optionalKey(ObjectExpirationSchema),
  filesExpiryPeriod: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of days after which uploaded files expire',
    }),
  ),
  internalNotes: Schema.optionalKey(
    Schema.String.annotate({ description: '&#128640; Since v4.11.0\n\nInternal notes' }),
  ),
  mailBody: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.11.0\n\nNotification email content',
      jsonSchemaDeprecated: true,
    }),
  ),
  mailRecipients: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient email addresses',
      jsonSchemaDeprecated: true,
    }),
  ),
  mailSubject: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.11.0\n\nNotification email subject',
      jsonSchemaDeprecated: true,
    }),
  ),
  maxSize: Schema.optionalKey(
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
      .annotate({ description: 'Maximal total size of uploaded files (in bytes)' }),
  ),
  maxSlots: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximal amount of files to upload',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Alias name\n\n(default: name of the shared node)' }),
  ),
  notes: Schema.optionalKey(Schema.String.annotate({ description: 'User notes' })),
  notifyCreator: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: '&#128679; Deprecated since v4.20.0\n\nNotify creator on every upload.',
    jsonSchemaDeprecated: true,
  }),
  password: Schema.optionalKey(Schema.String.annotate({ description: 'Password' })),
  receiverLanguage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Language tag for messages to receiver' }),
  ),
  sendMail: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      '&#128679; Deprecated since v4.11.0\n\nNotify recipients via email\n\nPlease use `POST /shares/uploads/{share_id}/email` API instead.',
    jsonSchemaDeprecated: true,
  }),
  sendSms: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      '&#128679; Deprecated since v4.11.0\n\nSend share password via SMS\n\nPlease use `textMessageRecipients` attribute instead.',
    jsonSchemaDeprecated: true,
  }),
  showCreatorName: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: '&#128640; Since v4.11.0\n\nShow creator first and last name.',
  }),
  showCreatorUsername: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: '&#128640; Since v4.11.0\n\nShow creator email address.' }),
  showUploadedFiles: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Allow display of already uploaded files' }),
  smsRecipients: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient MSISDNs',
      jsonSchemaDeprecated: true,
    }),
  ),
  targetId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Target room or folder ID' }),
  textMessageRecipients: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'List of recipient FQTNs\n\nE.123 / E.164 Format' }),
    ).annotate({
      description: '&#128640; Since v4.11.0\n\nList of recipient FQTNs\n\nE.123 / E.164 Format',
    }),
  ),
})
  .annotate({ description: 'Request model for creating an Upload Share' })
  .annotate({ identifier: 'CreateUploadShareRequest' })

export type CreateUploadShareRequest = Schema.Schema.Type<typeof CreateUploadShareRequestSchema>

export const UserAuthDataSchema = Schema.Struct({
  adConfigId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: "ID of the user's Active Directory.",
    }),
  ),
  login: Schema.optionalKey(Schema.String.annotate({ description: 'User login name' })),
  method: Schema.String.annotate({
    description:
      'Authentication method\n\n\n\nAuthentication methods:\n\n* `basic`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`',
  }),
  mustChangePassword: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines whether user has to change his / her password\n\n* default: `true` for `basic` auth type\n\n* default: `false` for `active_directory`, `openid` and `radius` auth types',
    }),
  ),
  oidConfigId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: "ID of the user's OIDC provider.",
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Password (only relevant for `basic` authentication type)\n\n*NOT* your Active Directory, OpenID or RADIUS password!',
    }),
  ),
})
  .annotate({ description: 'User Authentication Data' })
  .annotate({ identifier: 'UserAuthData' })

export type UserAuthData = Schema.Schema.Type<typeof UserAuthDataSchema>

export const UserAuthMethodSchema = Schema.Struct({
  authId: Schema.String.annotate({
    description:
      'Authentication method\n\n\n\nAuthentication methods:\n\n* `basic`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`',
  }),
  isEnabled: Schema.Boolean.annotate({ description: 'Is enabled' }),
  options: Schema.optionalKey(
    Schema.Array(KeyValueEntrySchema).annotate({ description: 'Authentication method options' }),
  ),
})
  .annotate({ description: 'Authentication method', jsonSchemaDeprecated: true })
  .annotate({ identifier: 'UserAuthMethod' })

export type UserAuthMethod = Schema.Schema.Type<typeof UserAuthMethodSchema>

export const MfaConfigSchema = Schema.Struct({ mfaEnforced: Schema.optionalKey(Schema.Boolean) })
  .annotate({ description: 'Multi-factor authentication configuration' })
  .annotate({ identifier: 'MfaConfig' })

export type MfaConfig = Schema.Schema.Type<typeof MfaConfigSchema>

export const CreateUserRequestSchema = Schema.Struct({
  authData: Schema.optionalKey(UserAuthDataSchema),
  authMethods: Schema.optionalKey(
    Schema.Array(UserAuthMethodSchema).annotate({
      description:
        '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
      jsonSchemaDeprecated: true,
    }),
  ),
  email: Schema.optionalKey(Schema.String.annotate({ description: 'Email ' })),
  expiration: Schema.optionalKey(ObjectExpirationSchema),
  firstName: Schema.String.annotate({ description: 'User first name' }),
  gender: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('n'))).annotate({
    description:
      '&#128679; Deprecated since v4.12.0\n\nGender\n\nDo NOT use `gender`! It will be ignored.',
    jsonSchemaDeprecated: true,
  }),
  isNonmemberViewer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '&#128640; Since v4.12.0\n\nDetermines whether user has the role NONMEMBER_VIEWER',
    }),
  ),
  lastName: Schema.String.annotate({ description: 'User last name' }),
  login: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.13.0\n\nUser login name',
      jsonSchemaDeprecated: true,
    }),
  ),
  mfaConfig: Schema.optionalKey(MfaConfigSchema),
  needsToChangePassword: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '&#128679; Deprecated since v4.13.0\n\nDetermines whether user has to change his / her initial password.\n\nuse `authDate.mustChangePassword` instead',
      jsonSchemaDeprecated: true,
    }),
  ),
  notifyUser: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '&#128640; Since v4.9.0\n\nNotify user about his new account\n\n* default: `true` for `basic` auth type\n\n* default: `false` for `active_directory`, `openid` and `radius` auth types',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '&#128679; Deprecated since v4.13.0\n\nAn initial password may be preset\n\nuse `authData` instead',
      jsonSchemaDeprecated: true,
    }),
  ),
  phone: Schema.optionalKey(Schema.String.annotate({ description: 'Phone number' })),
  receiverLanguage: Schema.optionalKey(
    Schema.String.annotate({ description: 'IETF language tag' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.18.0\n\nJob title',
      jsonSchemaDeprecated: true,
    }),
  ),
  userName: Schema.optionalKey(
    Schema.String.annotate({ description: '&#128640; Since v4.13.0\n\nUsername' }),
  ),
})
  .annotate({ description: 'Request model for creating an user' })
  .annotate({ identifier: 'CreateUserRequest' })

export type CreateUserRequest = Schema.Schema.Type<typeof CreateUserRequestSchema>

export const CreateWebhookRequestSchema = Schema.Struct({
  eventTypeNames: Schema.Array(
    Schema.String.annotate({ description: 'List of names of event types' }),
  ).annotate({ description: 'List of names of event types' }),
  isEnabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is enabled' })),
  name: Schema.String.annotate({ description: 'Name' }),
  secret: Schema.optionalKey(
    Schema.String.annotate({ description: 'Secret; used for event message signatures' }),
  ),
  triggerExampleEvent: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If set to true, an example event is being created' }),
  ),
  url: Schema.String.annotate({ description: 'URL (must begin with the `HTTPS` scheme)' }),
})
  .annotate({ description: 'Request model for creating a webhook' })
  .annotate({ identifier: 'CreateWebhookRequest' })

export type CreateWebhookRequest = Schema.Schema.Type<typeof CreateWebhookRequestSchema>

export const CustomerAttributesSchema = Schema.Struct({
  items: Schema.Array(KeyValueEntrySchema).annotate({ description: 'List of customer attributes' }),
})
  .annotate({ description: 'List of customer attributes' })
  .annotate({ identifier: 'CustomerAttributes' })

export type CustomerAttributes = Schema.Schema.Type<typeof CustomerAttributesSchema>

export const CustomerSchema = Schema.Struct({
  activationCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '&#128679; Deprecated since v4.8.0\n\nCustomer activation code string:\n\n* valid only for types `free` and `demo`\n\n* for `pay` customers it is empty',
      jsonSchemaDeprecated: true,
    }),
  ),
  cntGuestUser: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of guest user accounts',
  }),
  cntInternalUser: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of internal user accounts',
  }),
  companyName: Schema.String.annotate({ description: 'Company name' }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation date' }),
  customerAttributes: Schema.optionalKey(CustomerAttributesSchema),
  customerContractType: Schema.Literals(['demo', 'free', 'pay']).annotate({
    description: 'Customer type',
  }),
  customerUuid: Schema.String.annotate({ description: '&#128640; Since v4.21.0\n\nCustomer UUID' }),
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
    .annotate({ description: 'Unique identifier for the customer' }),
  isLocked: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
  }),
  lastLoginAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date of last seen login for the customer' }),
  ),
  lockStatus: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
    jsonSchemaDeprecated: true,
  }),
  providerCustomerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Provider customer ID' }),
  ),
  quotaMax: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
        'Maximal disc space which can be allocated by customer in bytes. -1 for unlimited',
    }),
  quotaUsed: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Used amount of disc space in bytes' }),
  trialDaysLeft: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of days left for trial period (relevant only for type `demo`)\n\n(not used)',
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Modification date' }),
  ),
  userMax: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Maximal number of users',
  }),
  userUsed: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of users which are already allocated.',
  }),
  webhooksMax: Schema.optionalKey(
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
      .annotate({ description: '&#128640; Since v4.19.0\n\nMaximal number of webhooks' }),
  ),
})
  .annotate({ description: 'Customer information' })
  .annotate({ identifier: 'Customer' })

export type Customer = Schema.Schema.Type<typeof CustomerSchema>

export const CustomerDataSchema = Schema.Struct({
  accountsLimit: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'User accounts limit',
  }),
  accountsUsed: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'User accounts used',
  }),
  cntGuestUser: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of guest user accounts',
  }),
  cntInternalUser: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of internal user accounts',
  }),
  customerEncryptionEnabled: Schema.Boolean.annotate({
    description: 'Clientside encryption for customer enabled',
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
    .annotate({ description: 'Unique identifier for the customer' }),
  isProviderCustomer: Schema.Boolean.annotate({ description: 'Customer is Provider Customer' }),
  name: Schema.String.annotate({ description: 'Customer name' }),
  spaceLimit: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Space limit (in bytes). -1 for unlimited' }),
  spaceUsed: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Space used (in bytes)' }),
})
  .annotate({ description: 'Customer information' })
  .annotate({ identifier: 'CustomerData' })

export type CustomerData = Schema.Schema.Type<typeof CustomerDataSchema>

export const CustomerListSchema = Schema.Struct({
  items: Schema.Array(CustomerSchema).annotate({ description: 'List of customers' }),
  range: RangeSchema,
})
  .annotate({ description: 'List of customers' })
  .annotate({ identifier: 'CustomerList' })

export type CustomerList = Schema.Schema.Type<typeof CustomerListSchema>

export const CustomerSettingsRequestSchema = Schema.Struct({
  homeRoomParentName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Homeroom Parent Name' }),
  ),
  homeRoomQuota: Schema.optionalKey(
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
      .annotate({ description: 'Homeroom Quota in bytes' }),
  ),
  homeRoomsActive: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Homerooms active' })),
})
  .annotate({ description: 'Request model for setting the customer settings' })
  .annotate({ identifier: 'CustomerSettingsRequest' })

export type CustomerSettingsRequest = Schema.Schema.Type<typeof CustomerSettingsRequestSchema>

export const CustomerSettingsResponseSchema = Schema.Struct({
  homeRoomParentId: Schema.optionalKey(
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
      .annotate({ description: 'Homeroom Parent ID' }),
  ),
  homeRoomParentName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Homeroom Parent Name' }),
  ),
  homeRoomQuota: Schema.optionalKey(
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
      .annotate({ description: 'Homeroom Quota in bytes' }),
  ),
  homeRoomsActive: Schema.Boolean.annotate({ description: 'Homerooms active' }),
})
  .annotate({ description: 'Customer settings' })
  .annotate({ identifier: 'CustomerSettingsResponse' })

export type CustomerSettingsResponse = Schema.Schema.Type<typeof CustomerSettingsResponseSchema>

export const DeleteDeletedNodesRequestSchema = Schema.Struct({
  deletedNodeIds: Schema.Array(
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
      .annotate({ description: 'List of deleted node IDs' }),
  ).annotate({ description: 'List of deleted node IDs' }),
})
  .annotate({ description: 'Request model for deleting nodes from recycle bin' })
  .annotate({ identifier: 'DeleteDeletedNodesRequest' })

export type DeleteDeletedNodesRequest = Schema.Schema.Type<typeof DeleteDeletedNodesRequestSchema>

export const DeleteDownloadSharesRequestSchema = Schema.Struct({
  shareIds: Schema.Array(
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
      .annotate({ description: 'List of share IDs' }),
  ).annotate({ description: 'List of share IDs' }),
})
  .annotate({ description: 'Request model for deleting Download Shares' })
  .annotate({ identifier: 'DeleteDownloadSharesRequest' })

export type DeleteDownloadSharesRequest = Schema.Schema.Type<
  typeof DeleteDownloadSharesRequestSchema
>

export const DeleteNodesRequestSchema = Schema.Struct({
  nodeIds: Schema.Array(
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
      .annotate({ description: 'List of node IDs' }),
  ).annotate({ description: 'List of node IDs' }),
})
  .annotate({ description: 'Request model for deleting nodes' })
  .annotate({ identifier: 'DeleteNodesRequest' })

export type DeleteNodesRequest = Schema.Schema.Type<typeof DeleteNodesRequestSchema>

export const DeleteUploadSharesRequestSchema = Schema.Struct({
  shareIds: Schema.Array(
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
      .annotate({ description: 'List of share IDs' }),
  ).annotate({ description: 'List of share IDs' }),
})
  .annotate({ description: 'Request model for deleting Upload Shares' })
  .annotate({ identifier: 'DeleteUploadSharesRequest' })

export type DeleteUploadSharesRequest = Schema.Schema.Type<typeof DeleteUploadSharesRequestSchema>

export const DeletedNodeSchema = Schema.Struct({
  accessedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last access date' }),
  ),
  classification: Schema.optionalKey(
    Schema.Literals([1, 2, 3, 4]).annotate({
      description:
        'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\n(default: classification from parent room)',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Creation date' }),
  ),
  createdBy: Schema.optionalKey(UserInfoSchema),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Deletion date' }),
  ),
  deletedBy: Schema.optionalKey(UserInfoSchema),
  expireAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Expiration date' }),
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
      .annotate({ description: 'Node ID' }),
  ),
  isEncrypted: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Encryption state' })),
  name: Schema.String.annotate({ description: 'Node name' }),
  notes: Schema.optionalKey(Schema.String.annotate({ description: 'User notes' })),
  parentId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Parent node ID (room or folder)' }),
  parentPath: Schema.String.annotate({
    description: 'Parent node path\n\n`/` if node is a root node (room)',
  }),
  referenceId: Schema.optionalKey(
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
          '&#128640; Since v4.37.0\n\nReference ID. Identical across all versions of a file',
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
      .annotate({ description: 'Node size in byte' }),
  ),
  type: Schema.Literals(['folder', 'file']).annotate({ description: 'Node type' }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Modification date' }),
  ),
  updatedBy: Schema.optionalKey(UserInfoSchema),
})
  .annotate({ description: 'Deleted node information (Deleted node can be a folder or file)' })
  .annotate({ identifier: 'DeletedNode' })

export type DeletedNode = Schema.Schema.Type<typeof DeletedNodeSchema>

export const DeletedNodeSummarySchema = Schema.Struct({
  cntVersions: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of deleted versions of this file',
  }),
  firstDeletedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'First deleted version' }),
  lastDeletedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Last deleted version' }),
  lastDeletedNodeId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Node ID of last deleted version' }),
  name: Schema.String.annotate({ description: 'Node name' }),
  parentId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Parent node ID (room or folder)' }),
  parentPath: Schema.String.annotate({
    description: 'Parent node path\n\n`/` if node is a root node (room)',
  }),
  referenceId: Schema.optionalKey(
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
          '&#128640; Since v4.37.0\n\nReference ID. Identical across all versions of a file',
      }),
  ),
  timestampCreation: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: '&#128640; Since v4.22.0\n\nTime the node was created on external file system',
    }),
  ),
  timestampModification: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system',
    }),
  ),
  type: Schema.Literals(['folder', 'file']).annotate({ description: 'Node type' }),
})
  .annotate({ description: 'Deleted node information (Deleted node can be a folder or file)' })
  .annotate({ identifier: 'DeletedNodeSummary' })

export type DeletedNodeSummary = Schema.Schema.Type<typeof DeletedNodeSummarySchema>

export const DeletedNodeSummaryListSchema = Schema.Struct({
  items: Schema.Array(DeletedNodeSummarySchema).annotate({
    description: 'List of deleted nodes (summary)',
  }),
  range: RangeSchema,
})
  .annotate({ description: 'List of deleted nodes' })
  .annotate({ identifier: 'DeletedNodeSummaryList' })

export type DeletedNodeSummaryList = Schema.Schema.Type<typeof DeletedNodeSummaryListSchema>

export const DeletedNodeVersionsListSchema = Schema.Struct({
  items: Schema.Array(DeletedNodeSchema).annotate({ description: 'List of deleted nodes' }),
  range: RangeSchema,
})
  .annotate({ description: 'List of deleted versions of nodes' })
  .annotate({ identifier: 'DeletedNodeVersionsList' })

export type DeletedNodeVersionsList = Schema.Schema.Type<typeof DeletedNodeVersionsListSchema>

export const DownloadShareSchema = Schema.Struct({
  accessKey: Schema.String.annotate({ description: 'Share access key to generate secure link' }),
  classification: Schema.optionalKey(
    Schema.Literals([1, 2, 3, 4]).annotate({
      description:
        '&#128679; Deprecated since v4.11.0\n\nClassification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\n(default: classification from parent room)',
    }),
  ),
  cntDownloads: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Downloads counter (incremented on each download)',
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation date' }),
  createdBy: UserInfoSchema,
  dataUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path to shared download node' }),
  ),
  expireAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Expiration date' }),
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
    .annotate({ description: 'Share ID' }),
  internalNotes: Schema.optionalKey(
    Schema.String.annotate({ description: '&#128640; Since v4.11.0\n\nInternal notes' }),
  ),
  isEncrypted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Encrypted share\n\n(this only applies to shared files, not folders)',
    }),
  ),
  isProtected: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is share protected by password' }),
  ),
  maxDownloads: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Max allowed downloads' }),
  ),
  name: Schema.String.annotate({ description: 'Alias name' }),
  nodeId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Source node ID' }),
  nodePath: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path to shared download node' }),
  ),
  nodeType: Schema.optionalKey(Schema.String.annotate({ description: 'Node type' })),
  notes: Schema.optionalKey(Schema.String.annotate({ description: 'User notes' })),
  notifyCreator: Schema.Boolean.annotate({
    description: '&#128679; Deprecated since v4.20.0\n\nNotify creator on every download.',
    jsonSchemaDeprecated: true,
  }),
  recipients: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient email addresses',
      jsonSchemaDeprecated: true,
    }),
  ),
  showCreatorName: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Show creator first and last name.' }),
  ),
  showCreatorUsername: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Show creator email address.' }),
  ),
  smsRecipients: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient MSISDNs',
      jsonSchemaDeprecated: true,
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Modification date' }),
  ),
  updatedBy: Schema.optionalKey(UserInfoSchema),
})
  .annotate({ description: 'Download Share information' })
  .annotate({ identifier: 'DownloadShare' })

export type DownloadShare = Schema.Schema.Type<typeof DownloadShareSchema>

export const DownloadShareLinkEmailSchema = Schema.Struct({
  body: Schema.String.annotate({ description: 'Notification email content' }),
  receiverLanguage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Language tag for messages to receiver' }),
  ),
  recipients: Schema.Array(
    Schema.String.annotate({ description: 'List of recipient email addresses' }),
  ).annotate({ description: 'List of recipient email addresses' }),
})
  .annotate({ description: 'Request model for sending an email of a Download Share link' })
  .annotate({ identifier: 'DownloadShareLinkEmail' })

export type DownloadShareLinkEmail = Schema.Schema.Type<typeof DownloadShareLinkEmailSchema>

export const DownloadShareListSchema = Schema.Struct({
  items: Schema.Array(DownloadShareSchema).annotate({ description: 'List of Download Shares' }),
  range: RangeSchema,
})
  .annotate({ description: 'List of Download Shares' })
  .annotate({ identifier: 'DownloadShareList' })

export type DownloadShareList = Schema.Schema.Type<typeof DownloadShareListSchema>

export const DownloadTokenGenerateResponseSchema = Schema.Struct({
  downloadUrl: Schema.String.annotate({ description: 'Download URL' }),
})
  .annotate({ description: 'Download URL' })
  .annotate({ identifier: 'DownloadTokenGenerateResponse' })

export type DownloadTokenGenerateResponse = Schema.Schema.Type<
  typeof DownloadTokenGenerateResponseSchema
>

export const EmergencyMfaCodeResponseSchema = Schema.Struct({
  code: Schema.String.annotate({
    description: 'Emergency TOTP code which can be used instead of standard TOTP code',
  }),
})
  .annotate({ description: 'Emergency TOTP code' })
  .annotate({ identifier: 'EmergencyMfaCodeResponse' })

export type EmergencyMfaCodeResponse = Schema.Schema.Type<typeof EmergencyMfaCodeResponseSchema>

export const EnableCustomerEncryptionRequestSchema = Schema.Struct({
  dataSpaceRescueKey: UserKeyPairContainerSchema,
  enableCustomerEncryption: Schema.Boolean.annotate({
    description: 'Set `true` to enable encryption for this customer',
  }),
})
  .annotate({ description: 'Request model for enabling customer encryption' })
  .annotate({ identifier: 'EnableCustomerEncryptionRequest' })

export type EnableCustomerEncryptionRequest = Schema.Schema.Type<
  typeof EnableCustomerEncryptionRequestSchema
>

export const EncryptRoomRequestSchema = Schema.Struct({
  dataRoomRescueKey: Schema.optionalKey(UserKeyPairContainerSchema),
  isEncrypted: Schema.Boolean.annotate({ description: 'Encryption state' }),
  useDataSpaceRescueKey: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Use system emergency password (rescue key) for files in this room',
    }),
  ),
})
  .annotate({ description: 'Request model for handling encryption settings for a room' })
  .annotate({ identifier: 'EncryptRoomRequest' })

export type EncryptRoomRequest = Schema.Schema.Type<typeof EncryptRoomRequestSchema>

export const EncryptionInfoSchema = Schema.Struct({
  dataSpaceKeyState: Schema.Literals(['none', 'available', 'pending']).annotate({
    description: 'DRACOON key state',
  }),
  roomKeyState: Schema.Literals(['none', 'available', 'pending']).annotate({
    description: 'Room key state',
  }),
  userKeyState: Schema.Literals(['none', 'available', 'pending']).annotate({
    description: 'User key state',
  }),
})
  .annotate({ description: 'Encryption states' })
  .annotate({ identifier: 'EncryptionInfo' })

export type EncryptionInfo = Schema.Schema.Type<typeof EncryptionInfoSchema>

export const EncryptionPasswordPoliciesSchema = Schema.Struct({
  characterRules: Schema.optionalKey(CharacterRulesSchema),
  minLength: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1024),
    ).annotate({ description: 'Minimum number of characters a password must contain' }),
  ),
  rejectKeyboardPatterns: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
    }),
  ),
  rejectUserInfo: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Modification date' }),
  ),
  updatedBy: Schema.optionalKey(UserInfoSchema),
})
  .annotate({ description: 'Encryption password policies' })
  .annotate({ identifier: 'EncryptionPasswordPolicies' })

export type EncryptionPasswordPolicies = Schema.Schema.Type<typeof EncryptionPasswordPoliciesSchema>

export const ErrorResponseSchema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt32()).annotate({ description: 'HTTP status code' }),
  debugInfo: Schema.optionalKey(Schema.String.annotate({ description: 'Debug information' })),
  errorCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Internal error code' }),
  ),
  message: Schema.String.annotate({ description: 'HTTP status code description' }),
})
  .annotate({ description: 'Error information' })
  .annotate({ identifier: 'ErrorResponse' })

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const EventTypeSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt32()).annotate({ description: 'ID' }),
  name: Schema.String.annotate({ description: 'Name' }),
  usableCustomerAdminWebhook: Schema.Boolean.annotate({
    description: 'Usable as customer admin webhook',
  }),
  usableNodeWebhook: Schema.Boolean.annotate({ description: 'Usable as node webhook' }),
  usablePushNotification: Schema.Boolean.annotate({ description: 'Usable as push notification' }),
  usableTenantWebhook: Schema.Boolean.annotate({ description: 'Usable as tenant webhook' }),
})
  .annotate({ description: 'Event type information' })
  .annotate({ identifier: 'EventType' })

export type EventType = Schema.Schema.Type<typeof EventTypeSchema>

export const EventTypeListSchema = Schema.Struct({
  items: Schema.Array(EventTypeSchema).annotate({ description: 'List of event types' }),
})
  .annotate({ description: 'List of event types' })
  .annotate({ identifier: 'EventTypeList' })

export type EventTypeList = Schema.Schema.Type<typeof EventTypeListSchema>

export const EventlogConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is eventlog enabled?' })),
  logIpEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Determines whether user’s IP address is logged.' }),
  ),
  retentionPeriod: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Retention period (in days) of event log entries.\n\nAfter that period, all entries are deleted.\n\nRecommended value: 7',
    }),
  ),
})
  .annotate({ description: 'Eventlog settings' })
  .annotate({ identifier: 'EventlogConfig' })

export type EventlogConfig = Schema.Schema.Type<typeof EventlogConfigSchema>

export const FailoverServerSchema = Schema.Struct({
  failoverEnabled: Schema.Boolean.annotate({ description: 'RADIUS Failover Server is active' }),
  failoverIpAddress: Schema.String.annotate({
    description: 'RADIUS Failover Server IP Address\n\nRequired if failover server is enabled.',
  }),
  failoverPort: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'RADIUS Failover Server Port\n\nRequired if failover server is enabled.',
  }),
})
  .annotate({ description: 'Failover server information' })
  .annotate({ identifier: 'FailoverServer' })

export type FailoverServer = Schema.Schema.Type<typeof FailoverServerSchema>

export const FeatureSchema = Schema.Struct({
  featureId: Schema.Number.check(Schema.isInt32()).annotate({ description: 'ID' }),
  featureName: Schema.String.annotate({ description: 'Name' }),
  isAvailable: Schema.Boolean.annotate({ description: 'Is Available' }),
})
  .annotate({ description: 'Feature' })
  .annotate({ identifier: 'Feature' })

export type Feature = Schema.Schema.Type<typeof FeatureSchema>

export const FeaturedOAuthClientSchema = Schema.Struct({
  isAvailable: Schema.Boolean.annotate({ description: 'Is Available' }),
  oauthClientName: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'OAuthClientInfo' })
  .annotate({ identifier: 'FeaturedOAuthClient' })

export type FeaturedOAuthClient = Schema.Schema.Type<typeof FeaturedOAuthClientSchema>

export const FileKeyContainerSchema = Schema.Struct({
  iv: Schema.String.annotate({ description: 'Initial vector' }),
  key: Schema.String.annotate({ description: 'Encryption key' }),
  tag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Authentication tag\n\n(needed with authenticated encryption)',
    }),
  ),
  version: Schema.String.annotate({ description: 'Version' }),
})
  .annotate({ description: 'File key container' })
  .annotate({ identifier: 'FileKeyContainer' })

export type FileKeyContainer = Schema.Schema.Type<typeof FileKeyContainerSchema>

export const FileFileKeysSchema = Schema.Struct({
  fileKeyContainer: Schema.optionalKey(FileKeyContainerSchema),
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
      .annotate({ description: 'File ID' }),
  ),
})
  .annotate({ description: 'File key information' })
  .annotate({ identifier: 'FileFileKeys' })

export type FileFileKeys = Schema.Schema.Type<typeof FileFileKeysSchema>

export const FileVersionSchema = Schema.Struct({
  deleted: Schema.optionalKey(Schema.Boolean),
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
    .annotate({ description: 'Node ID' }),
  name: Schema.String.annotate({ description: 'Name' }),
  parentId: Schema.optionalKey(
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
      .annotate({ description: 'Parent node ID (room or folder)' }),
  ),
  referenceId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Reference ID. Identical across all versions of a file' }),
})
  .annotate({ description: 'List of File Versions' })
  .annotate({ identifier: 'FileVersion' })

export type FileVersion = Schema.Schema.Type<typeof FileVersionSchema>

export const FileVersionListSchema = Schema.Struct({
  items: Schema.Array(FileVersionSchema).annotate({ description: 'List of file versions' }),
  range: RangeSchema,
})
  .annotate({ description: 'List of File Versions' })
  .annotate({ identifier: 'FileVersionList' })

export type FileVersionList = Schema.Schema.Type<typeof FileVersionListSchema>

export const FirstAdminUserSchema = Schema.Struct({
  authData: Schema.optionalKey(UserAuthDataSchema),
  authMethods: Schema.optionalKey(
    Schema.Array(UserAuthMethodSchema).annotate({
      description:
        '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
      jsonSchemaDeprecated: true,
    }),
  ),
  email: Schema.optionalKey(Schema.String.annotate({ description: 'Email ' })),
  firstName: Schema.String.annotate({ description: 'User first name' }),
  gender: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('n'))).annotate({
    description: '&#128679; Deprecated since v4.12.0\n\nGender',
    jsonSchemaDeprecated: true,
  }),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.7.0\n\nLanguage ID or ISO 639-1 code',
      jsonSchemaDeprecated: true,
    }),
  ),
  lastName: Schema.String.annotate({ description: 'User last name' }),
  login: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.13.0\n\nUser login name',
      jsonSchemaDeprecated: true,
    }),
  ),
  needsToChangePassword: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '&#128679; Deprecated since v4.13.0\n\nDetermines whether user has to change his / her initial password.\n\nuse `authDate.mustChangePassword` instead',
      jsonSchemaDeprecated: true,
    }),
  ),
  needsToChangeUserName: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      '&#128679; Deprecated since v4.13.0\n\nIf `true`, the user must change the `userName` at the first login.',
    jsonSchemaDeprecated: true,
  }),
  notifyUser: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Notify user about his new account\n\n* default: `true` for `basic` auth type\n\n* default: `false` for `active_directory`, `openid` and `radius` auth types',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '&#128679; Deprecated since v4.13.0\n\nAn initial password may be preset\n\nuse `authData` instead',
      jsonSchemaDeprecated: true,
    }),
  ),
  phone: Schema.optionalKey(Schema.String.annotate({ description: 'Phone number' })),
  receiverLanguage: Schema.optionalKey(
    Schema.String.annotate({ description: 'IETF language tag' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.18.0\n\nJob title',
      jsonSchemaDeprecated: true,
    }),
  ),
  userName: Schema.optionalKey(
    Schema.String.annotate({ description: '&#128640; Since v4.13.0\n\nUsername' }),
  ),
})
  .annotate({ description: 'First administrator user' })
  .annotate({ identifier: 'FirstAdminUser' })

export type FirstAdminUser = Schema.Schema.Type<typeof FirstAdminUserSchema>

export const GeneralSettingsSchema = Schema.Struct({
  authTokenRestrictions: Schema.optionalKey(AuthTokenRestrictionsSchema),
  cryptoEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Activation status of client-side encryption.\n\nCan only be enabled once; disabling is not possible.',
    }),
  ),
  emailNotificationButtonEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable email notification button' }),
  ),
  eulaEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Each user has to confirm the EULA at first login.' }),
  ),
  hideLoginInputFields: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '&#128679; Deprecated since v4.42.0\n\nDefines if login fields should be hidden',
      jsonSchemaDeprecated: true,
    }),
  ),
  mediaServerEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '&#128679; Deprecated since v4.12.0\n\nDetermines if the media server is enabled',
      jsonSchemaDeprecated: true,
    }),
  ),
  s3TagsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '&#128640; Since v4.9.0\n\nDefines if S3 tags are enabled',
    }),
  ),
  sharePasswordSmsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow sending of share passwords via SMS' }),
  ),
  useS3Storage: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Defines if S3 is used as storage backend' }),
  ),
  weakPasswordEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '&#128679; Deprecated since v4.14.0\n\nAllow weak password\n\n* A weak password has to fulfill the following criteria:\n\n   * is at least 8 characters long\n\n   * contains letters and numbers\n\n* A strong password has to fulfill the following criteria in addition:\n\n   * contains at least one special character\n\n   * contains upper and lower case characters\n\nPlease use `GET /system/config/policies/passwords` API to get configured password policies.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'General settings' })
  .annotate({ identifier: 'GeneralSettings' })

export type GeneralSettings = Schema.Schema.Type<typeof GeneralSettingsSchema>

export const GeneralSettingsInfoSchema = Schema.Struct({
  authTokenRestrictions: Schema.optionalKey(AuthTokenRestrictionsSchema),
  cryptoEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Activation status of client-side encryption.\n\nCan only be enabled once; disabling is not possible.',
    }),
  ),
  emailNotificationButtonEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable email notification button' }),
  ),
  eulaEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Each user has to confirm the EULA at first login.' }),
  ),
  hideLoginInputFields: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '&#128679; Deprecated since v4.42.0\n\nDefines if login fields should be hidden',
      jsonSchemaDeprecated: true,
    }),
  ),
  homeRoomParentId: Schema.optionalKey(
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
      .annotate({ description: '&#128640; Since v4.10.0\n\nHomeroom Parent ID', readOnly: true }),
  ),
  homeRoomsActive: Schema.Boolean.annotate({
    description: '&#128640; Since v4.10.0\n\nHomerooms active',
    readOnly: true,
  }),
  mediaServerEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '&#128679; Deprecated since v4.12.0\n\nDetermines if the media server is enabled',
      jsonSchemaDeprecated: true,
    }),
  ),
  s3TagsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '&#128640; Since v4.9.0\n\nDefines if S3 tags are enabled',
    }),
  ),
  sharePasswordSmsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow sending of share passwords via SMS' }),
  ),
  subscriptionPlan: Schema.Number.check(Schema.isInt32()).annotate({
    description: '&#128640; Since v4.30.0\n\nSubscription Plan',
    readOnly: true,
  }),
  useS3Storage: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Defines if S3 is used as storage backend' }),
  ),
  weakPasswordEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '&#128679; Deprecated since v4.14.0\n\nAllow weak password\n\n* A weak password has to fulfill the following criteria:\n\n   * is at least 8 characters long\n\n   * contains letters and numbers\n\n* A strong password has to fulfill the following criteria in addition:\n\n   * contains at least one special character\n\n   * contains upper and lower case characters\n\nPlease use `GET /system/config/policies/passwords` API to get configured password policies.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'General settings' })
  .annotate({ identifier: 'GeneralSettingsInfo' })

export type GeneralSettingsInfo = Schema.Schema.Type<typeof GeneralSettingsInfoSchema>

export const GeneratePresignedUrlsRequestSchema = Schema.Struct({
  firstPartNumber: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'First part number of a range of requested presigned URLs (for S3 it is: `1`)',
  }),
  lastPartNumber: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Last part number of a range of requested presigned URLs',
  }),
  size: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
        '`Content-Length` header size for each presigned URL (in bytes)\n\n*MUST* be >= 5 MB except the last part.',
    }),
})
  .annotate({ description: 'Request model for generating presigned URLs' })
  .annotate({ identifier: 'GeneratePresignedUrlsRequest' })

export type GeneratePresignedUrlsRequest = Schema.Schema.Type<
  typeof GeneratePresignedUrlsRequestSchema
>

export const RightSchema = Schema.Struct({
  description: Schema.String.annotate({ description: 'Right description' }),
  id: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Unique identifier for the right',
  }),
  name: Schema.String.annotate({ description: 'Right (unique) name' }),
})
  .annotate({ description: 'Right information' })
  .annotate({ identifier: 'Right' })

export type Right = Schema.Schema.Type<typeof RightSchema>

export const RoleSchema = Schema.Struct({
  description: Schema.String.annotate({ description: 'Role description' }),
  id: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Unique identifier for the role',
  }),
  items: Schema.optionalKey(
    Schema.Array(RightSchema).annotate({ description: 'List of reachable right over role' }),
  ),
  name: Schema.String.annotate({ description: 'Role (unique) name' }),
})
  .annotate({ description: 'Role information' })
  .annotate({ identifier: 'Role' })

export type Role = Schema.Schema.Type<typeof RoleSchema>

export const RoleListSchema = Schema.Struct({
  items: Schema.Array(RoleSchema).annotate({ description: 'List of roles' }),
})
  .annotate({ description: 'List of roles' })
  .annotate({ identifier: 'RoleList' })

export type RoleList = Schema.Schema.Type<typeof RoleListSchema>

export const GroupSchema = Schema.Struct({
  cntUsers: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Amount of users' }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation date' }),
  createdBy: UserInfoSchema,
  expireAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Expiration date' }),
  ),
  groupRoles: Schema.optionalKey(RoleListSchema),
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
    .annotate({ description: 'Unique identifier for the group' }),
  name: Schema.String.annotate({ description: 'Group name' }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Modification date' }),
  ),
  updatedBy: Schema.optionalKey(UserInfoSchema),
})
  .annotate({ description: 'Group information' })
  .annotate({ identifier: 'Group' })

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const GroupIdsSchema = Schema.Struct({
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
      )
      .annotate({ description: 'List of group IDs' }),
  ).annotate({ description: 'List of group IDs' }),
})
  .annotate({ description: 'Group IDs' })
  .annotate({ identifier: 'GroupIds' })

export type GroupIds = Schema.Schema.Type<typeof GroupIdsSchema>

export const GroupInfoSchema = Schema.Struct({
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
    .annotate({ description: 'Unique identifier for the group' }),
  name: Schema.String.annotate({ description: 'Group name' }),
})
  .annotate({ description: 'Group information' })
  .annotate({ identifier: 'GroupInfo' })

export type GroupInfo = Schema.Schema.Type<typeof GroupInfoSchema>

export const GroupListSchema = Schema.Struct({
  items: Schema.Array(GroupSchema).annotate({ description: 'List of groups' }),
  range: RangeSchema,
})
  .annotate({ description: 'List of groups' })
  .annotate({ identifier: 'GroupList' })

export type GroupList = Schema.Schema.Type<typeof GroupListSchema>

export const GroupUserSchema = Schema.Struct({
  displayName: Schema.String.annotate({
    description:
      '&#128679; Deprecated since v4.11.0\n\nDisplay name\n\nuse information from `UserInfo` instead to combine a display name',
    jsonSchemaDeprecated: true,
  }),
  email: Schema.String.annotate({
    description:
      '&#128679; Deprecated since v4.11.0\n\nEmail \n\nuse `email` from `UserInfo` instead',
    jsonSchemaDeprecated: true,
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
    .annotate({
      description:
        '&#128679; Deprecated since v4.11.0\n\nUnique identifier for the user\n\nuse `id` from `UserInfo` instead',
      jsonSchemaDeprecated: true,
    }),
  isMember: Schema.Boolean.annotate({
    description: 'Determines whether user is a member of the group or not',
  }),
  login: Schema.String.annotate({
    description: '&#128679; Deprecated since v4.11.0\n\nUser login name',
    jsonSchemaDeprecated: true,
  }),
  userInfo: UserInfoSchema,
})
  .annotate({ description: 'User information' })
  .annotate({ identifier: 'GroupUser' })

export type GroupUser = Schema.Schema.Type<typeof GroupUserSchema>

export const GroupUserListSchema = Schema.Struct({
  items: Schema.Array(GroupUserSchema).annotate({ description: 'List of group-user mappings' }),
  range: RangeSchema,
})
  .annotate({ description: 'List of users' })
  .annotate({ identifier: 'GroupUserList' })

export type GroupUserList = Schema.Schema.Type<typeof GroupUserListSchema>

export const GuestUsersPoliciesConfigSchema = Schema.Struct({
  isInviteUsersEnabled: Schema.Boolean.annotate({
    description: 'Determines whether the invite of users to rooms is enabled.',
  }),
})
  .annotate({ description: 'Set of guest user policies' })
  .annotate({ identifier: 'GuestUsersPoliciesConfig' })

export type GuestUsersPoliciesConfig = Schema.Schema.Type<typeof GuestUsersPoliciesConfigSchema>

export const InfrastructurePropertiesSchema = Schema.Struct({
  isDracoonCloud: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '&#128640; Since v4.21.0\n\nDetermines if the DRACOON Core is deployed in the cloud environment',
    }),
  ),
  mediaServerConfigEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Determines if the media server is enabled' }),
  ),
  s3DefaultRegion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Suggested S3 Region' }),
  ),
  s3EnforceDirectUpload: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '&#128640; Since v4.15.0\n\nEnforce direct upload to S3',
    }),
  ),
  smsConfigEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow sending of share passwords via SMS' }),
  ),
  tenantUuid: Schema.optionalKey(
    Schema.String.annotate({ description: '&#128640; Since v4.21.0\n\nCurrent tenant UUID' }),
  ),
})
  .annotate({ description: 'Infrastructure properties' })
  .annotate({ identifier: 'InfrastructureProperties' })

export type InfrastructureProperties = Schema.Schema.Type<typeof InfrastructurePropertiesSchema>

export const LastAdminGroupRoomSchema = Schema.Struct({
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
    .annotate({ description: 'Room ID' }),
  name: Schema.String.annotate({ description: 'Room name' }),
  parentId: Schema.optionalKey(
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
      .annotate({ description: 'Parent room ID' }),
  ),
  parentPath: Schema.String.annotate({
    description: 'Parent node path\n\n`/` if node is a root node (room)',
  }),
})
  .annotate({ description: 'Room information' })
  .annotate({ identifier: 'LastAdminGroupRoom' })

export type LastAdminGroupRoom = Schema.Schema.Type<typeof LastAdminGroupRoomSchema>

export const LastAdminGroupRoomListSchema = Schema.Struct({
  items: Schema.Array(LastAdminGroupRoomSchema).annotate({
    description: 'List of last admin rooms',
  }),
})
  .annotate({ description: 'List of (last admin group) rooms' })
  .annotate({ identifier: 'LastAdminGroupRoomList' })

export type LastAdminGroupRoomList = Schema.Schema.Type<typeof LastAdminGroupRoomListSchema>

export const LastAdminUserRoomSchema = Schema.Struct({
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
    .annotate({ description: 'Room ID' }),
  lastAdminInGroup: Schema.Boolean.annotate({
    description:
      'Determines whether user is last admin of a room due to being the last member of last admin group',
  }),
  lastAdminInGroupId: Schema.optionalKey(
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
          'ID of the last admin group where the user is the only remaining member\n\n(returned only if `lastAdminInGroup` is `true`)',
      }),
  ),
  name: Schema.String.annotate({ description: 'Room name' }),
  parentId: Schema.optionalKey(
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
      .annotate({ description: 'Parent room ID' }),
  ),
  parentPath: Schema.String.annotate({
    description: 'Parent node path\n\n`/` if node is a root node (room)',
  }),
})
  .annotate({ description: 'Room information' })
  .annotate({ identifier: 'LastAdminUserRoom' })

export type LastAdminUserRoom = Schema.Schema.Type<typeof LastAdminUserRoomSchema>

export const LastAdminUserRoomListSchema = Schema.Struct({
  items: Schema.Array(LastAdminUserRoomSchema).annotate({
    description: 'List of last admin rooms',
  }),
})
  .annotate({ description: 'List of (last admin user) rooms' })
  .annotate({ identifier: 'LastAdminUserRoomList' })

export type LastAdminUserRoomList = Schema.Schema.Type<typeof LastAdminUserRoomListSchema>

export const LogEventSchema = Schema.Struct({
  attribute1: Schema.optionalKey(Schema.String.annotate({ description: 'Attribute 1' })),
  attribute2: Schema.optionalKey(Schema.String.annotate({ description: 'Attribute 2' })),
  attribute3: Schema.optionalKey(Schema.String.annotate({ description: 'Attribute 3' })),
  authParentSource: Schema.optionalKey(
    Schema.String.annotate({ description: 'Auth parent source ID' }),
  ),
  authParentTarget: Schema.optionalKey(
    Schema.String.annotate({ description: 'Auth parent target ID' }),
  ),
  customerId: Schema.optionalKey(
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
      .annotate({ description: 'Unique identifier for the customer' }),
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
    .annotate({ description: 'Event ID' }),
  message: Schema.String.annotate({ description: 'Event description' }),
  objectId1: Schema.optionalKey(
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
      .annotate({ description: 'Object ID 1' }),
  ),
  objectId2: Schema.optionalKey(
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
      .annotate({ description: 'Object ID 2' }),
  ),
  objectName1: Schema.optionalKey(Schema.String.annotate({ description: 'Object name 1' })),
  objectName2: Schema.optionalKey(Schema.String.annotate({ description: 'Object name 2' })),
  objectType1: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Object type 1' }),
  ),
  objectType2: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Object type 2' }),
  ),
  operationId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Operation type ID' }),
  ),
  operationName: Schema.optionalKey(Schema.String.annotate({ description: 'Operation name' })),
  status: Schema.optionalKey(
    Schema.Literals([0, 2]).annotate({
      description: 'Operation status:\n\n* `0` - Success\n\n* `2` - Error',
    }),
  ),
  time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Event timestamp' }),
  userClient: Schema.optionalKey(Schema.String.annotate({ description: 'Client' })),
  userId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Unique identifier for the user' }),
  userIp: Schema.optionalKey(Schema.String.annotate({ description: 'User IP' })),
  userName: Schema.optionalKey(Schema.String.annotate({ description: 'Username' })),
})
  .annotate({ description: 'Log event information' })
  .annotate({ identifier: 'LogEvent' })

export type LogEvent = Schema.Schema.Type<typeof LogEventSchema>

export const LogEventListSchema = Schema.Struct({
  items: Schema.Array(LogEventSchema).annotate({ description: 'List of log events' }),
  range: RangeSchema,
})
  .annotate({ description: 'List of log events' })
  .annotate({ identifier: 'LogEventList' })

export type LogEventList = Schema.Schema.Type<typeof LogEventListSchema>

export const LogOperationSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Operation type ID' }),
  isDeprecated: Schema.Boolean.annotate({
    description: 'Determines whether log operation is deprecated or not',
  }),
  name: Schema.String.annotate({ description: 'Operation name' }),
})
  .annotate({ description: 'Log operation' })
  .annotate({ identifier: 'LogOperation' })

export type LogOperation = Schema.Schema.Type<typeof LogOperationSchema>

export const LogOperationListSchema = Schema.Struct({
  operationList: Schema.Array(LogOperationSchema).annotate({
    description: 'List of all log operations',
  }),
})
  .annotate({ description: 'List of log operations' })
  .annotate({ identifier: 'LogOperationList' })

export type LogOperationList = Schema.Schema.Type<typeof LogOperationListSchema>

export const PasswordExpirationSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({
    description: 'Determines whether password expiration is enabled',
  }),
  maxPasswordAge: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum allowed password age (in days)',
    }),
  ),
})
  .annotate({ description: 'Password expiration information' })
  .annotate({ identifier: 'PasswordExpiration' })

export type PasswordExpiration = Schema.Schema.Type<typeof PasswordExpirationSchema>

export const UserLockoutSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Determines whether user lockout is enabled' }),
  lockoutPeriod: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Amount of minutes a user has to wait to make another login attempt after `maxNumberOfLoginFailures` has been exceeded',
    }),
  ),
  maxNumberOfLoginFailures: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum allowed number of failed login attempts',
    }),
  ),
})
  .annotate({ description: 'User lockout information' })
  .annotate({ identifier: 'UserLockout' })

export type UserLockout = Schema.Schema.Type<typeof UserLockoutSchema>

export const LoginPasswordPoliciesSchema = Schema.Struct({
  characterRules: CharacterRulesSchema,
  minLength: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(1024),
  ).annotate({ description: 'Minimum number of characters a password must contain' }),
  numberOfArchivedPasswords: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(10),
  ).annotate({
    description:
      'Number of passwords to archive\n\n(must be between `0` and `10`; `0` means that password history is disabled)',
  }),
  passwordExpiration: PasswordExpirationSchema,
  rejectDictionaryWords: Schema.Boolean.annotate({
    description: 'Determines whether a password must NOT contain word(s) from a dictionary',
  }),
  rejectKeyboardPatterns: Schema.Boolean.annotate({
    description:
      'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
  }),
  rejectUserInfo: Schema.Boolean.annotate({
    description:
      'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Modification date' }),
  updatedBy: UserInfoSchema,
  userLockout: UserLockoutSchema,
})
  .annotate({ description: 'Login password policies' })
  .annotate({ identifier: 'LoginPasswordPolicies' })

export type LoginPasswordPolicies = Schema.Schema.Type<typeof LoginPasswordPoliciesSchema>

export const LoginRequestSchema = Schema.Struct({
  authType: Schema.optionalKey(
    Schema.Literals(['basic', 'active_directory', 'radius']).annotate({
      description: 'Authentication methods',
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.7.0\n\nLanguage ID or ISO 639-1 code',
      jsonSchemaDeprecated: true,
    }),
  ),
  login: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.7.0\n\nUser login name',
      jsonSchemaDeprecated: true,
    }),
  ),
  password: Schema.String.annotate({ description: 'Password' }),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For RADIUS Access-Challenge\n\nIf a `replyState` is returned, it must be included as `state` in the following request.',
    }),
  ),
  token: Schema.optionalKey(Schema.String.annotate({ description: 'RADIUS Token' })),
  userName: Schema.optionalKey(
    Schema.String.annotate({ description: '&#128640; Since v4.13.0\n\nUsername' }),
  ),
})
  .annotate({ description: 'User credentials' })
  .annotate({ identifier: 'LoginRequest' })

export type LoginRequest = Schema.Schema.Type<typeof LoginRequestSchema>

export const LoginResponseSchema = Schema.Struct({
  token: Schema.String.annotate({ description: 'Authentication token' }),
})
  .annotate({ description: 'Authentication token' })
  .annotate({ identifier: 'LoginResponse' })

export type LoginResponse = Schema.Schema.Type<typeof LoginResponseSchema>

export const MfaPoliciesConfigSchema = Schema.Struct({
  isMfaEnforced: Schema.Boolean.annotate({
    description: 'Determines whether multi-factor authentication is enforced',
  }),
})
  .annotate({ description: 'Set of multi-factor authentication policies' })
  .annotate({ identifier: 'MfaPoliciesConfig' })

export type MfaPoliciesConfig = Schema.Schema.Type<typeof MfaPoliciesConfigSchema>

export const MfaSetupStatusSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation date' }),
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
    .annotate({ description: 'ID' }),
  mfaType: Schema.Literals(['TOTP', 'EMERGENCY', 'U2F']).annotate({
    description: 'Type of second factor authentication',
  }),
  name: Schema.String.annotate({
    description:
      'A name to identify the MFA setup by the user. Default is MFA-type followed by a number',
  }),
})
  .annotate({ description: 'Contains the save-to-send-out information of a MFA-setup' })
  .annotate({ identifier: 'MfaSetupStatus' })

export type MfaSetupStatus = Schema.Schema.Type<typeof MfaSetupStatusSchema>

export const MfaTotpConfirmationRequestSchema = Schema.Struct({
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
    .annotate({ description: 'ID' }),
  otp: Schema.String.annotate({ description: 'Generated valid OTP' }),
}).annotate({ identifier: 'MfaTotpConfirmationRequest' })

export type MfaTotpConfirmationRequest = Schema.Schema.Type<typeof MfaTotpConfirmationRequestSchema>

export const UserIdFileIdItemSchema = Schema.Struct({
  fileId: Schema.optionalKey(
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
      .annotate({ description: 'File ID' }),
  ),
  userId: Schema.optionalKey(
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
      .annotate({ description: 'Unique identifier for the user' }),
  ),
})
  .annotate({ description: 'User ID and file ID mapping' })
  .annotate({ identifier: 'UserIdFileIdItem' })

export type UserIdFileIdItem = Schema.Schema.Type<typeof UserIdFileIdItemSchema>

export const UserUserPublicKeySchema = Schema.Struct({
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
      .annotate({ description: 'Unique identifier for the user' }),
  ),
  publicKeyContainer: Schema.optionalKey(PublicKeyContainerSchema),
})
  .annotate({ description: 'Public key information' })
  .annotate({ identifier: 'UserUserPublicKey' })

export type UserUserPublicKey = Schema.Schema.Type<typeof UserUserPublicKeySchema>

export const MissingKeysResponseSchema = Schema.Struct({
  files: Schema.optionalKey(
    Schema.Array(FileFileKeysSchema).annotate({ description: 'List of file keys' }),
  ),
  items: Schema.optionalKey(
    Schema.Array(UserIdFileIdItemSchema).annotate({
      description: 'List of user ID and file ID mappings',
    }),
  ),
  range: Schema.optionalKey(RangeSchema),
  users: Schema.optionalKey(
    Schema.Array(UserUserPublicKeySchema).annotate({ description: 'List of user public keys' }),
  ),
})
  .annotate({ description: 'Missing keys information' })
  .annotate({ identifier: 'MissingKeysResponse' })

export type MissingKeysResponse = Schema.Schema.Type<typeof MissingKeysResponseSchema>

export const MoveNodeSchema = Schema.Struct({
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
    .annotate({ description: 'Source node ID' }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'New node name' })),
  timestampCreation: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
    }),
  ),
  timestampModification: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
    }),
  ),
})
  .annotate({ description: 'Moved node information' })
  .annotate({ identifier: 'MoveNode' })

export type MoveNode = Schema.Schema.Type<typeof MoveNodeSchema>

export const MoveNodesRequestSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(MoveNodeSchema).annotate({ description: 'List of nodes to be moved' }),
  ),
  keepShareLinks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Preserve Download Share Links and point them to the new node.',
  }),
  nodeIds: Schema.optionalKey(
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
          description: 'Node IDs\n\nPlease use `items` instead.',
          jsonSchemaDeprecated: true,
        }),
    ).annotate({
      description: '&#128679; Deprecated since v4.5.0\n\nNode IDs\n\nPlease use `items` instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  resolutionStrategy: Schema.Literals(['autorename', 'overwrite', 'fail'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('autorename')))
    .annotate({
      description:
        'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
    }),
})
  .annotate({ description: 'Request model for moving nodes' })
  .annotate({ identifier: 'MoveNodesRequest' })

export type MoveNodesRequest = Schema.Schema.Type<typeof MoveNodesRequestSchema>

export const NewCustomerRequestSchema = Schema.Struct({
  activationCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '&#128679; Deprecated since v4.8.0\n\nCustomer activation code string:\n\n* valid only for types `free` and `demo`\n\n* for `pay` customers it is empty',
      jsonSchemaDeprecated: true,
    }),
  ),
  companyName: Schema.optionalKey(Schema.String.annotate({ description: 'Company name' })),
  customerAttributes: Schema.optionalKey(CustomerAttributesSchema),
  customerContractType: Schema.Literals(['demo', 'free', 'pay']).annotate({
    description: 'Customer type',
  }),
  firstAdminUser: FirstAdminUserSchema,
  isLocked: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
  }),
  lockStatus: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
    jsonSchemaDeprecated: true,
  }),
  providerCustomerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Provider customer ID' }),
  ),
  quotaMax: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
        'Maximal disc space which can be allocated by customer in bytes. -1 for unlimited',
    }),
  trialDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of days left for trial period (relevant only for type `demo`)\n\n(not used)',
    }),
  ),
  userMax: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Maximal number of users',
  }),
  webhooksMax: Schema.optionalKey(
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
      .annotate({ description: '&#128640; Since v4.19.0\n\nMaximal number of webhooks' }),
  ),
})
  .annotate({ description: 'Request model for creating a customer' })
  .annotate({ identifier: 'NewCustomerRequest' })

export type NewCustomerRequest = Schema.Schema.Type<typeof NewCustomerRequestSchema>

export const NewCustomerResponseSchema = Schema.Struct({
  activationCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '&#128679; Deprecated since v4.8.0\n\nCustomer activation code string:\n\n* valid only for types `free` and `demo`\n\n* for `pay` customers it is empty',
      jsonSchemaDeprecated: true,
    }),
  ),
  companyName: Schema.String.annotate({ description: 'Company name' }),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Creation date' }),
  ),
  customerAttributes: Schema.optionalKey(CustomerAttributesSchema),
  customerContractType: Schema.Literals(['demo', 'free', 'pay']).annotate({
    description: 'Customer type',
  }),
  customerUuid: Schema.String.annotate({ description: '&#128640; Since v4.21.0\n\nCustomer UUID' }),
  firstAdminUser: FirstAdminUserSchema,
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
      .annotate({ description: 'Unique identifier for the customer' }),
  ),
  isLocked: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
  }),
  lockStatus: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
    jsonSchemaDeprecated: true,
  }),
  providerCustomerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Provider customer ID' }),
  ),
  quotaMax: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
        'Maximal disc space which can be allocated by customer in bytes. -1 for unlimited',
    }),
  trialDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of days left for trial period (relevant only for type `demo`)\n\n(not used)',
    }),
  ),
  userMax: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Maximal number of users',
  }),
  webhooksMax: Schema.optionalKey(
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
      .annotate({ description: '&#128640; Since v4.19.0\n\nMaximal number of webhooks' }),
  ),
})
  .annotate({ description: 'Customer information' })
  .annotate({ identifier: 'NewCustomerResponse' })

export type NewCustomerResponse = Schema.Schema.Type<typeof NewCustomerResponseSchema>

type NodeType = {
  authParentId?: number
  branchVersion?: number
  children?: readonly NodeType[]
  classification?: 1 | 2 | 3 | 4
  cntChildren?: number
  cntComments?: number
  cntDeletedVersions?: number
  cntDownloadShares?: number
  cntFiles?: number
  cntFolders?: number
  cntRooms?: number
  cntUploadShares?: number
  createdAt?: string
  createdBy?: Schema.Schema.Type<typeof UserInfoSchema>
  encryptionInfo?: Schema.Schema.Type<typeof EncryptionInfoSchema>
  expireAt?: string
  fileType?: string
  hasActivitiesLog?: boolean
  hash?: string
  id: number
  inheritPermissions?: boolean
  isBrowsable?: boolean
  isEncrypted?: boolean
  isFavorite?: boolean
  mediaToken?: string
  mediaType?: string
  name: string
  notes?: string
  parentId?: number
  parentPath?: string
  permissions?: Schema.Schema.Type<typeof NodePermissionsSchema>
  quota?: number
  recycleBinRetentionPeriod?: number
  referenceId?: number
  size?: number
  timestampCreation?: string
  timestampModification?: string
  type: 'room' | 'folder' | 'file'
  updatedAt?: string
  updatedBy?: Schema.Schema.Type<typeof UserInfoSchema>
}

export const NodeSchema: Schema.Codec<NodeType, unknown> = Schema.Struct({
  authParentId: Schema.optionalKey(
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
      .annotate({ description: '&#128640; Since v4.15.0\n\nAuth parent room ID' }),
  ),
  branchVersion: Schema.optionalKey(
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
        description: 'Version of last change in this node or a node further down the tree.',
      }),
  ),
  children: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => NodeSchema)).annotate({
      description:
        '&#128679; Deprecated since v4.10.0\n\nChild nodes list (if requested)\n\n(for rooms / folders only)',
      jsonSchemaDeprecated: true,
    }),
  ),
  classification: Schema.optionalKey(
    Schema.Literals([1, 2, 3, 4]).annotate({
      description:
        'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential',
    }),
  ),
  cntChildren: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '&#128679; Deprecated since v4.11.0\n\nNumber of direct children\n\n(no recursion; for rooms / folders only)',
      jsonSchemaDeprecated: true,
    }),
  ),
  cntComments: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Returns the number of comments of this node.',
    }),
  ),
  cntDeletedVersions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of deleted versions of this file / folder\n\n(for rooms / folders only)',
    }),
  ),
  cntDownloadShares: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Returns the number of Download Shares of this node.',
    }),
  ),
  cntFiles: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '&#128640; Since v4.11.0\n\nAmount of direct child files where this node is the parent node\n\n(no recursion; for rooms / folders only)',
    }),
  ),
  cntFolders: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '&#128640; Since v4.11.0\n\nAmount of direct child folders where this node is the parent node\n\n(no recursion; for rooms / folders only)',
    }),
  ),
  cntRooms: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '&#128640; Since v4.11.0\n\nAmount of direct child rooms where this node is the parent node\n\n(no recursion; for rooms only)',
    }),
  ),
  cntUploadShares: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Returns the number of Upload Shares of this node.',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Creation date' }),
  ),
  createdBy: Schema.optionalKey(UserInfoSchema),
  encryptionInfo: Schema.optionalKey(EncryptionInfoSchema),
  expireAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Expiration date' }),
  ),
  fileType: Schema.optionalKey(
    Schema.String.annotate({ description: 'File type / extension (for files only)' }),
  ),
  hasActivitiesLog: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Is activities log active (for rooms only)',
  }),
  hash: Schema.optionalKey(Schema.String.annotate({ description: 'MD5 hash of file' })),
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
    .annotate({ description: 'Node ID' }),
  inheritPermissions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Inherit permissions from parent room\n\n(default: `false` if `parentId` is `0`; otherwise: `true`)',
    }),
  ),
  isBrowsable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '&#128640; Since v4.11.0\n\nDetermines whether node is browsable by client (for rooms only)',
    }),
  ),
  isEncrypted: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Encryption state' })),
  isFavorite: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Node is marked as favorite (for rooms / folders only)',
    }),
  ),
  mediaToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Media server media token' }),
  ),
  mediaType: Schema.optionalKey(
    Schema.String.annotate({ description: 'File media type (for files only)' }),
  ),
  name: Schema.String.annotate({ description: 'Name' }),
  notes: Schema.optionalKey(Schema.String.annotate({ description: 'User notes' })),
  parentId: Schema.optionalKey(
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
      .annotate({ description: 'Parent node ID (room or folder)' }),
  ),
  parentPath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Parent node path\n\n`/` if node is a root node (room)',
    }),
  ),
  permissions: Schema.optionalKey(NodePermissionsSchema),
  quota: Schema.optionalKey(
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
      .annotate({ description: 'Quota in byte' }),
  ),
  recycleBinRetentionPeriod: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(9999),
    ).annotate({ description: 'Retention period for deleted nodes in days' }),
  ),
  referenceId: Schema.optionalKey(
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
          '&#128640; Since v4.37.0\n\nReference ID. Identical across all versions of a file',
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
      .annotate({ description: 'Node size in byte' }),
  ),
  timestampCreation: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: '&#128640; Since v4.22.0\n\nTime the node was created on external file system',
    }),
  ),
  timestampModification: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system',
    }),
  ),
  type: Schema.Literals(['room', 'folder', 'file']).annotate({ description: 'Node type' }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Modification date' }),
  ),
  updatedBy: Schema.optionalKey(UserInfoSchema),
})
  .annotate({ description: 'Node information (Node can be a room, folder or file)' })
  .annotate({ identifier: 'Node' })

export type Node = Schema.Schema.Type<typeof NodeSchema>

export const NodeListSchema = Schema.Struct({
  items: Schema.Array(NodeSchema).annotate({ description: 'List of nodes' }),
  range: RangeSchema,
})
  .annotate({ description: 'List of nodes' })
  .annotate({ identifier: 'NodeList' })

export type NodeList = Schema.Schema.Type<typeof NodeListSchema>

export const NodeParentSchema = Schema.Struct({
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
    .annotate({ description: 'Node ID' }),
  name: Schema.String.annotate({ description: 'Node name' }),
  parentId: Schema.optionalKey(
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
      .annotate({ description: 'Parent node ID (room or folder)' }),
  ),
  type: Schema.String.annotate({ description: 'Node type' }),
})
  .annotate({ description: 'Parent node' })
  .annotate({ identifier: 'NodeParent' })

export type NodeParent = Schema.Schema.Type<typeof NodeParentSchema>

export const NodeParentListSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(NodeParentSchema).annotate({ description: 'List of node parents' }),
  ),
})
  .annotate({ description: 'List of parent nodes' })
  .annotate({ identifier: 'NodeParentList' })

export type NodeParentList = Schema.Schema.Type<typeof NodeParentListSchema>

export const NotificationChannelSchema = Schema.Struct({
  frequency: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Channel frequency (aggregation window size in minutes)' }),
  id: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Channel ID' }),
  isEnabled: Schema.Boolean.annotate({ description: 'Determines whether channel is enabled' }),
  name: Schema.String.annotate({ description: 'Name' }),
  type: Schema.String.annotate({
    description: 'Channel type (only `EMAIL` available at the moment)',
  }),
})
  .annotate({ description: 'Notification channel information' })
  .annotate({ identifier: 'NotificationChannel' })

export type NotificationChannel = Schema.Schema.Type<typeof NotificationChannelSchema>

export const NotificationChannelActivationRequestSchema = Schema.Struct({
  channelId: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Channel ID' }),
  isEnabled: Schema.Boolean.annotate({ description: 'Determines whether channel is enabled' }),
})
  .annotate({ description: 'Request model for switching notification channel status' })
  .annotate({ identifier: 'NotificationChannelActivationRequest' })

export type NotificationChannelActivationRequest = Schema.Schema.Type<
  typeof NotificationChannelActivationRequestSchema
>

export const NotificationChannelListSchema = Schema.Struct({
  items: Schema.Array(NotificationChannelSchema).annotate({
    description: 'List of notification channels',
  }),
})
  .annotate({ description: 'List of notification channels' })
  .annotate({ identifier: 'NotificationChannelList' })

export type NotificationChannelList = Schema.Schema.Type<typeof NotificationChannelListSchema>

export const NotificationConfigSchema = Schema.Struct({
  channelIds: Schema.Array(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'List of notification channel IDs',
    }),
  ).annotate({ description: 'List of notification channel IDs' }),
  eventTypeName: Schema.String.annotate({ description: 'Event type name' }),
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
    .annotate({ description: 'Notification configuration ID' }),
  scopeId: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Scope ID' }),
})
  .annotate({ description: 'Notification configuration information' })
  .annotate({ identifier: 'NotificationConfig' })

export type NotificationConfig = Schema.Schema.Type<typeof NotificationConfigSchema>

export const NotificationConfigChangeRequestSchema = Schema.Struct({
  channelIds: Schema.Array(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'List of notification channel IDs.\n\nLeave empty to disable notifications.',
    }),
  ).annotate({
    description: 'List of notification channel IDs.\n\nLeave empty to disable notifications.',
  }),
})
  .annotate({ description: 'Request model for updating notification configuration' })
  .annotate({ identifier: 'NotificationConfigChangeRequest' })

export type NotificationConfigChangeRequest = Schema.Schema.Type<
  typeof NotificationConfigChangeRequestSchema
>

export const NotificationConfigListSchema = Schema.Struct({
  items: Schema.Array(NotificationConfigSchema).annotate({
    description: 'List of notification configurations',
  }),
})
  .annotate({ description: 'List of notification configurations' })
  .annotate({ identifier: 'NotificationConfigList' })

export type NotificationConfigList = Schema.Schema.Type<typeof NotificationConfigListSchema>

export const NotificationScopeSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Scope ID' }),
  name: Schema.String.annotate({ description: 'Name' }),
})
  .annotate({ description: 'Notification scope information' })
  .annotate({ identifier: 'NotificationScope' })

export type NotificationScope = Schema.Schema.Type<typeof NotificationScopeSchema>

export const NotificationScopeListSchema = Schema.Struct({
  items: Schema.Array(NotificationScopeSchema).annotate({
    description: 'List of notification scopes',
  }),
})
  .annotate({ description: 'List of notification scopes' })
  .annotate({ identifier: 'NotificationScopeList' })

export type NotificationScopeList = Schema.Schema.Type<typeof NotificationScopeListSchema>

export const OAuthApprovalSchema = Schema.Struct({
  clientId: Schema.String.annotate({ description: 'ID of the OAuth client' }),
  clientName: Schema.String.annotate({
    description: 'Name, which is shown at the client configuration and authorization.',
  }),
  expiresAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Expiration date of the approval' }),
  ),
})
  .annotate({ description: 'OAuth client approval information' })
  .annotate({ identifier: 'OAuthApproval' })

export type OAuthApproval = Schema.Schema.Type<typeof OAuthApprovalSchema>

export const OAuthAuthorizationSchema = Schema.Struct({
  clientId: Schema.String.annotate({ description: 'ID of the OAuth client' }),
  clientName: Schema.String.annotate({
    description: 'Name, which is shown at the client configuration and authorization.',
  }),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '&#128640; Since v4.13.0\n\nCreation date of the authorization' }),
  ),
  expiresAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Expiration date of the authorization' }),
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
      .annotate({ description: '&#128640; Since v4.12.0\n\nID of the OAuth authorization' }),
  ),
  isCurrentAuthorization: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '&#128640; Since v4.25.0\n\nDetermines whether authorization matches the one from Authorization Header',
    }),
  ),
  isStandard: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '&#128640; Since v4.12.0\n\nDetermines whether client is a standard client.',
    }),
  ),
  usedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '&#128640; Since v4.13.0\n\nUsage date of the authorization\n\n(Time of last usage.)',
    }),
  ),
  userAgentCategory: Schema.Literals(['browser', 'native', 'unknown']).annotate({
    description: '&#128640; Since v4.12.0\n\nUser agent category.',
  }),
  userAgentInfo: Schema.optionalKey(
    Schema.String.annotate({ description: '&#128640; Since v4.12.0\n\nUser agent info.' }),
  ),
  userAgentOs: Schema.optionalKey(
    Schema.String.annotate({ description: '&#128640; Since v4.12.0\n\nUser agent OS.' }),
  ),
  userAgentType: Schema.optionalKey(
    Schema.String.annotate({ description: '&#128640; Since v4.12.0\n\nUser agent type.' }),
  ),
})
  .annotate({ description: 'OAuth authorization' })
  .annotate({ identifier: 'OAuthAuthorization' })

export type OAuthAuthorization = Schema.Schema.Type<typeof OAuthAuthorizationSchema>

export const OAuthClientSchema = Schema.Struct({
  accessTokenValidity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Validity of the access token in seconds.',
    }),
  ),
  approvalValidity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: '&#128640; Since v4.22.0\n\nValidity of the approval interval in seconds.',
    }),
  ),
  clientId: Schema.String.annotate({ description: 'ID of the OAuth client' }),
  clientName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name, which is shown at the client configuration and authorization.',
    }),
  ),
  clientSecret: Schema.optionalKey(
    Schema.String.annotate({ description: 'Secret, which client uses at authentication.' }),
  ),
  clientType: Schema.optionalKey(
    Schema.Literals(['confidential', 'public']).annotate({
      description: 'Determines whether client is a confidential or public client.',
    }),
  ),
  grantTypes: Schema.Union([
    Schema.Literal('authorization_code'),
    Schema.Literal('client_credentials'),
    Schema.Literal('implicit'),
    Schema.Literal('password'),
    Schema.Literal('refresh_token'),
  ]).annotate({
    description:
      'Authorized grant types\n\n* `authorization_code`\n\n* `implicit`\n\n* `password`\n\n* `client_credentials`\n\n* `refresh_token`\n\n\n\ncf. [RFC 6749](https://tools.ietf.org/html/rfc6749)',
  }),
  isEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Determines whether client is enabled.' }),
  ),
  isExternal: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Determines whether client is an external client.' }),
  ),
  isStandard: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Determines whether client is a standard client.' }),
  ),
  redirectUris: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'URIs, to which a user is redirected after authorization.',
      }),
    ).annotate({ description: 'URIs, to which a user is redirected after authorization.' }),
  ),
  refreshTokenValidity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Validity of the refresh token in seconds.',
    }),
  ),
})
  .annotate({ description: 'OAuth client information' })
  .annotate({ identifier: 'OAuthClient' })

export type OAuthClient = Schema.Schema.Type<typeof OAuthClientSchema>

export const OpenIdProviderSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt32()).annotate({ description: 'ID' }),
  isGlobalAvailable: Schema.Boolean.annotate({ description: 'Is available for all customers' }),
  issuer: Schema.String.annotate({
    description: 'Issuer identifier of the IDP\n\nThe value is a case sensitive URL.',
  }),
  mappingClaim: Schema.String.annotate({
    description: 'Name of the claim which is used for the user mapping.',
  }),
  name: Schema.String.annotate({ description: 'Name of the IDP' }),
  userManagementUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL of the user management UI.\n\nUse empty string to remove.',
    }),
  ),
})
  .annotate({ description: 'OpenID Connect provider information' })
  .annotate({ identifier: 'OpenIdProvider' })

export type OpenIdProvider = Schema.Schema.Type<typeof OpenIdProviderSchema>

export const OpenIdAuthInfoSchema = Schema.Struct({
  items: Schema.Array(OpenIdProviderSchema).annotate({
    description: 'List of available OpenID Connect identity providers',
  }),
})
  .annotate({ description: 'List of OpenID Connect providers' })
  .annotate({ identifier: 'OpenIdAuthInfo' })

export type OpenIdAuthInfo = Schema.Schema.Type<typeof OpenIdAuthInfoSchema>

export const OpenIdIdpConfigSchema = Schema.Struct({
  authorizationEndPointUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of the authorization endpoint' }),
  ),
  clientId: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the OpenID client' })),
  clientSecret: Schema.optionalKey(
    Schema.String.annotate({ description: 'Secret, which client uses at authentication.' }),
  ),
  fallbackMappingClaim: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the claim which is used for the user mapping fallback.',
    }),
  ),
  flow: Schema.optionalKey(
    Schema.Literals(['authorization_code', 'hybrid']).annotate({
      description: '&#128640; Since v4.11.0\n\nFlow, which is used at authentication',
    }),
  ),
  id: Schema.Number.check(Schema.isInt32()).annotate({ description: 'ID' }),
  issuer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Issuer identifier of the IDP\n\nThe value is a case sensitive URL.',
    }),
  ),
  jwksEndPointUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of the JWKS endpoint' }),
  ),
  mappingClaim: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the claim which is used for the user mapping.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the IDP' })),
  pkceChallengeMethod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'PKCE code challenge method.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
    }),
  ),
  pkceEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Determines whether PKCE is enabled.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
  }),
  redirectUris: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'URIs, to which a user is redirected after authorization.',
      }),
    ).annotate({ description: 'URIs, to which a user is redirected after authorization.' }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description:
          'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
      }),
    ).annotate({
      description:
        'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
    }),
  ),
  tokenEndPointUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of the token endpoint' }),
  ),
  userImportEnabled: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
  }),
  userImportGroup: Schema.optionalKey(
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
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
      }),
  ),
  userInfoEndPointUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of the user info endpoint' }),
  ),
  userInfoSource: Schema.optionalKey(
    Schema.Literals(['user_info_endpoint', 'id_token']).annotate({
      description:
        '&#128640; Since v4.23.0\n\nSource, which is used to get user information at the import or update of a user.',
    }),
  ),
  userManagementUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL of the user management UI.\n\nUse empty string to remove.',
    }),
  ),
  userUpdateEnabled: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Determines if the DRACOON account is updated with data from AD / IDP.\n\nFor OpenID Connect, the scopes `email` and `profile` are needed.',
  }),
})
  .annotate({ description: 'OpenID Connect IDP configuration' })
  .annotate({ identifier: 'OpenIdIdpConfig' })

export type OpenIdIdpConfig = Schema.Schema.Type<typeof OpenIdIdpConfigSchema>

export const SharesPasswordPoliciesSchema = Schema.Struct({
  characterRules: Schema.optionalKey(CharacterRulesSchema),
  minLength: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1024),
    ).annotate({ description: 'Minimum number of characters a password must contain' }),
  ),
  rejectDictionaryWords: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines whether a password must NOT contain word(s) from a dictionary',
    }),
  ),
  rejectKeyboardPatterns: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
    }),
  ),
  rejectUserInfo: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Modification date' }),
  ),
  updatedBy: Schema.optionalKey(UserInfoSchema),
})
  .annotate({ description: 'Shares password policies' })
  .annotate({ identifier: 'SharesPasswordPolicies' })

export type SharesPasswordPolicies = Schema.Schema.Type<typeof SharesPasswordPoliciesSchema>

export const PasswordPoliciesConfigSchema = Schema.Struct({
  encryptionPasswordPolicies: Schema.optionalKey(EncryptionPasswordPoliciesSchema),
  loginPasswordPolicies: Schema.optionalKey(LoginPasswordPoliciesSchema),
  sharesPasswordPolicies: Schema.optionalKey(SharesPasswordPoliciesSchema),
})
  .annotate({ description: 'Set of password policies' })
  .annotate({ identifier: 'PasswordPoliciesConfig' })

export type PasswordPoliciesConfig = Schema.Schema.Type<typeof PasswordPoliciesConfigSchema>

export const ViolatedPasswordPolicySchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Message from password validator' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the violated password policy' }),
  ),
})
  .annotate({ description: 'Violated password policy information' })
  .annotate({ identifier: 'ViolatedPasswordPolicy' })

export type ViolatedPasswordPolicy = Schema.Schema.Type<typeof ViolatedPasswordPolicySchema>

export const PasswordPolicyViolationResponseSchema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt32()).annotate({ description: 'HTTP status code' }),
  debugInfo: Schema.optionalKey(Schema.String.annotate({ description: 'Debug information' })),
  errorCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Internal error code' }),
  ),
  message: Schema.String.annotate({ description: 'HTTP status code description' }),
  violatedPasswordPolicies: Schema.optionalKey(
    Schema.Array(ViolatedPasswordPolicySchema).annotate({
      description: 'List of violated password policies',
    }),
  ),
})
  .annotate({ description: 'List of violated password policies' })
  .annotate({ identifier: 'PasswordPolicyViolationResponse' })

export type PasswordPolicyViolationResponse = Schema.Schema.Type<
  typeof PasswordPolicyViolationResponseSchema
>

export const PendingAssignmentSchema = Schema.Struct({
  groupId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Unique identifier for the group' }),
  roomId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Room ID' }),
  roomName: Schema.String.annotate({ description: 'Room name' }),
  state: Schema.Literals(['ACCEPTED', 'DENIED', 'WAITING']).annotate({
    description: 'Acceptance state:\n\n* `ACCEPTED`\n\n* `WAITING`\n\n* `DENIED`',
  }),
  userId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Unique identifier for the user' }),
})
  .annotate({ description: 'Pending assignment information' })
  .annotate({ identifier: 'PendingAssignment' })

export type PendingAssignment = Schema.Schema.Type<typeof PendingAssignmentSchema>

export const PendingGroupDataSchema = Schema.Struct({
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
      description: 'Unique identifier for the group\n\nuse `id` from `GroupInfo` instead',
    }),
  name: Schema.String.annotate({
    description: 'Group name\n\nuse `name` from `GroupInfo` instead',
  }),
})
  .annotate({ description: 'Pending group information', jsonSchemaDeprecated: true })
  .annotate({ identifier: 'PendingGroupData' })

export type PendingGroupData = Schema.Schema.Type<typeof PendingGroupDataSchema>

export const PendingUserDataSchema = Schema.Struct({
  displayName: Schema.String.annotate({
    description:
      'Display name\n\nuse information from `UserInfo` instead to combine a display name',
  }),
  email: Schema.String.annotate({ description: 'Email \n\nuse `email` from `UserInfo` instead' }),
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
    .annotate({ description: 'Unique identifier for the user' }),
  login: Schema.String.annotate({ description: 'User login name' }),
})
  .annotate({ description: 'Pending user information', jsonSchemaDeprecated: true })
  .annotate({ identifier: 'PendingUserData' })

export type PendingUserData = Schema.Schema.Type<typeof PendingUserDataSchema>

export const PendingAssignmentDataSchema = Schema.Struct({
  groupInfo: GroupInfoSchema,
  pendingGroupData: PendingGroupDataSchema,
  pendingUserData: PendingUserDataSchema,
  roomId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Room ID' }),
  roomName: Schema.String.annotate({ description: 'Room name' }),
  state: Schema.Literals(['ACCEPTED', 'DENIED', 'WAITING']).annotate({
    description: 'Acceptance state:\n\n* `ACCEPTED`\n\n* `WAITING`\n\n* `DENIED`',
  }),
  userInfo: UserInfoSchema,
})
  .annotate({ description: 'Pending assignment information' })
  .annotate({ identifier: 'PendingAssignmentData' })

export type PendingAssignmentData = Schema.Schema.Type<typeof PendingAssignmentDataSchema>

export const PendingAssignmentListSchema = Schema.Struct({
  items: Schema.Array(PendingAssignmentDataSchema).annotate({
    description: 'List of pending assignment information',
  }),
  range: Schema.optionalKey(RangeSchema),
})
  .annotate({ description: 'List of pending assignments' })
  .annotate({ identifier: 'PendingAssignmentList' })

export type PendingAssignmentList = Schema.Schema.Type<typeof PendingAssignmentListSchema>

export const PendingAssignmentsRequestSchema = Schema.Struct({
  items: Schema.Array(PendingAssignmentSchema).annotate({
    description: 'List of pending assignments',
  }),
})
  .annotate({ description: 'Request model for handling pending assignments' })
  .annotate({ identifier: 'PendingAssignmentsRequest' })

export type PendingAssignmentsRequest = Schema.Schema.Type<typeof PendingAssignmentsRequestSchema>

export const PresignedUrlSchema = Schema.Struct({
  partNumber: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Corresponding part number',
  }),
  url: Schema.String.annotate({ description: 'S3 presigned URL' }),
})
  .annotate({ description: 'Presigned URL information' })
  .annotate({ identifier: 'PresignedUrl' })

export type PresignedUrl = Schema.Schema.Type<typeof PresignedUrlSchema>

export const PresignedUrlListSchema = Schema.Struct({
  urls: Schema.Array(PresignedUrlSchema).annotate({ description: 'List of S3 presigned URLs' }),
})
  .annotate({ description: 'List of generated presigned URLs' })
  .annotate({ identifier: 'PresignedUrlList' })

export type PresignedUrlList = Schema.Schema.Type<typeof PresignedUrlListSchema>

export const ProductPackageResponseSchema = Schema.Struct({
  clients: Schema.Array(FeaturedOAuthClientSchema).annotate({
    description: 'OAuth Client Information',
  }),
  features: Schema.Array(FeatureSchema).annotate({ description: 'Features' }),
  productPackageId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'ID' }),
  productPackageName: Schema.String.annotate({ description: 'Name' }),
})
  .annotate({ description: 'ProductPackageResponse' })
  .annotate({ identifier: 'ProductPackageResponse' })

export type ProductPackageResponse = Schema.Schema.Type<typeof ProductPackageResponseSchema>

export const ProductPackageResponseListSchema = Schema.Struct({
  packages: Schema.Array(ProductPackageResponseSchema).annotate({ description: 'Packages' }),
})
  .annotate({ description: 'ProductPackageResponseList' })
  .annotate({ identifier: 'ProductPackageResponseList' })

export type ProductPackageResponseList = Schema.Schema.Type<typeof ProductPackageResponseListSchema>

export const ProfileAttributesSchema = Schema.Struct({
  items: Schema.Array(KeyValueEntrySchema).annotate({ description: 'List of key-value pairs' }),
  range: RangeSchema,
})
  .annotate({ description: 'User profile attributes' })
  .annotate({ identifier: 'ProfileAttributes' })

export type ProfileAttributes = Schema.Schema.Type<typeof ProfileAttributesSchema>

export const ProfileAttributesRequestSchema = Schema.Struct({
  items: Schema.Array(KeyValueEntrySchema).annotate({ description: 'List of key-value pairs' }),
})
  .annotate({ description: 'Request model for setting user profile attributes' })
  .annotate({ identifier: 'ProfileAttributesRequest' })

export type ProfileAttributesRequest = Schema.Schema.Type<typeof ProfileAttributesRequestSchema>

export const PublicDownloadShareSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation date' }),
  creatorName: Schema.String.annotate({ description: 'Creator name' }),
  creatorUsername: Schema.optionalKey(Schema.String.annotate({ description: 'Creator username' })),
  expireAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Expiration date' }),
  ),
  fileKey: Schema.optionalKey(FileKeySchema),
  fileName: Schema.String.annotate({ description: 'File name' }),
  hasDownloadLimit: Schema.Boolean.annotate({
    description:
      '&#128640; Since v4.11.0\n\nDetermines whether Download Share has a limit for amount of downloads',
  }),
  isEncrypted: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Encryption state' })),
  isProtected: Schema.Boolean.annotate({ description: 'Is share protected by password' }),
  limitReached: Schema.Boolean.annotate({ description: 'Downloads limit reached' }),
  mediaType: Schema.String.annotate({
    description:
      '&#128640; Since v4.11.0\n\n* `application/zip` (for folders and rooms)\n\n* actual file media type (for files only)',
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Share display name (alias name)' }),
  ),
  notes: Schema.optionalKey(Schema.String.annotate({ description: 'User notes' })),
  privateKeyContainer: Schema.optionalKey(PrivateKeyContainerSchema),
  size: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'File size or container size not compressed (in bytes)' }),
})
  .annotate({ description: 'Download Share information' })
  .annotate({ identifier: 'PublicDownloadShare' })

export type PublicDownloadShare = Schema.Schema.Type<typeof PublicDownloadShareSchema>

export const PublicDownloadTokenGenerateRequestSchema = Schema.Struct({
  password: Schema.optionalKey(
    Schema.String.annotate({ description: 'Password (only for password-protected shares)' }),
  ),
})
  .annotate({ description: 'Request model for generating download URL' })
  .annotate({ identifier: 'PublicDownloadTokenGenerateRequest' })

export type PublicDownloadTokenGenerateRequest = Schema.Schema.Type<
  typeof PublicDownloadTokenGenerateRequestSchema
>

export const PublicDownloadTokenGenerateResponseSchema = Schema.Struct({
  downloadUrl: Schema.optionalKey(Schema.String.annotate({ description: 'Download URL' })),
})
  .annotate({ description: 'Download URL' })
  .annotate({ identifier: 'PublicDownloadTokenGenerateResponse' })

export type PublicDownloadTokenGenerateResponse = Schema.Schema.Type<
  typeof PublicDownloadTokenGenerateResponseSchema
>

export const PublicUploadedFileDataSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation date' }),
  hash: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hash value of transferred file' }),
  ),
  name: Schema.String.annotate({ description: 'Name' }),
  size: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'File size in byte' }),
})
  .annotate({ description: 'File information' })
  .annotate({ identifier: 'PublicUploadedFileData' })

export type PublicUploadedFileData = Schema.Schema.Type<typeof PublicUploadedFileDataSchema>

export const UserUserPublicKeyListSchema = Schema.Struct({
  items: Schema.Array(UserUserPublicKeySchema).annotate({
    description: 'List of user public keys',
  }),
})
  .annotate({ description: 'List of user public keys' })
  .annotate({ identifier: 'UserUserPublicKeyList' })

export type UserUserPublicKeyList = Schema.Schema.Type<typeof UserUserPublicKeyListSchema>

export const PublicUploadShareSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation date' }),
  creatorName: Schema.String.annotate({ description: '&#128640; Since v4.11.0\n\nCreator name' }),
  creatorUsername: Schema.optionalKey(
    Schema.String.annotate({ description: '&#128640; Since v4.11.0\n\nCreator username' }),
  ),
  expireAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Expiration date' }),
  ),
  isEncrypted: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Encryption state' })),
  isProtected: Schema.Boolean.annotate({ description: 'Is share protected by password' }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Share display name (alias name)' }),
  ),
  notes: Schema.optionalKey(Schema.String.annotate({ description: 'User notes' })),
  remainingSize: Schema.optionalKey(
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
      .annotate({ description: 'Remaining size' }),
  ),
  remainingSlots: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Remaining slots' }),
  ),
  showUploadedFiles: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow display of already uploaded files' }),
  ),
  uploadedFiles: Schema.optionalKey(
    Schema.Array(PublicUploadedFileDataSchema).annotate({
      description: 'List of (public) uploaded files',
    }),
  ),
  userUserPublicKeyList: Schema.optionalKey(UserUserPublicKeyListSchema),
})
  .annotate({ description: 'Upload Share information' })
  .annotate({ identifier: 'PublicUploadShare' })

export type PublicUploadShare = Schema.Schema.Type<typeof PublicUploadShareSchema>

export const RadiusChallengeResponseSchema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt32()).annotate({ description: 'HTTP status code' }),
  debugInfo: Schema.optionalKey(Schema.String.annotate({ description: 'Debug information' })),
  errorCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Internal error code' }),
  ),
  message: Schema.String.annotate({ description: 'HTTP status code description' }),
  replyMessage: Schema.String.annotate({
    description: 'RADIUS Reply-Message\n\nInstruction how to handle the situation.',
  }),
  replyState: Schema.String.annotate({
    description:
      'For RADIUS Access-Challenge\n\nIf a `replyState` is returned, it must be included as `state` in the following request.',
  }),
})
  .annotate({ description: 'RADIUS challenge reply' })
  .annotate({ identifier: 'RadiusChallengeResponse' })

export type RadiusChallengeResponse = Schema.Schema.Type<typeof RadiusChallengeResponseSchema>

export const RadiusConfigSchema = Schema.Struct({
  failoverServer: Schema.optionalKey(FailoverServerSchema),
  ipAddress: Schema.String.annotate({ description: 'RADIUS Server IP Address' }),
  otpPinFirst: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Sequence order of concatenated PIN and one-time token',
  }),
  port: Schema.Number.check(Schema.isInt32()).annotate({ description: 'RADIUS Server Port' }),
  sharedSecret: Schema.String.annotate({
    description: 'Shared Secret to access the RADIUS server',
  }),
})
  .annotate({ description: 'RADIUS configuration' })
  .annotate({ identifier: 'RadiusConfig' })

export type RadiusConfig = Schema.Schema.Type<typeof RadiusConfigSchema>

export const RadiusConfigCreateRequestSchema = Schema.Struct({
  failoverServer: Schema.optionalKey(FailoverServerSchema),
  ipAddress: Schema.String.annotate({ description: 'RADIUS Server IP Address' }),
  otpPinFirst: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Sequence order of concatenated PIN and one-time token',
  }),
  port: Schema.Number.check(Schema.isInt32()).annotate({ description: 'RADIUS Server Port' }),
  sharedSecret: Schema.String.annotate({
    description: 'Shared Secret to access the RADIUS server',
  }),
})
  .annotate({ description: 'Request model for creating a RADIUS configuration' })
  .annotate({ identifier: 'RadiusConfigCreateRequest' })

export type RadiusConfigCreateRequest = Schema.Schema.Type<typeof RadiusConfigCreateRequestSchema>

export const RadiusConfigUpdateRequestSchema = Schema.Struct({
  failoverServer: Schema.optionalKey(FailoverServerSchema),
  ipAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'RADIUS Server IP Address' }),
  ),
  otpPinFirst: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Sequence order of concatenated PIN and one-time token',
  }),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'RADIUS Server Port' }),
  ),
  sharedSecret: Schema.optionalKey(
    Schema.String.annotate({ description: 'Shared Secret to access the RADIUS server' }),
  ),
})
  .annotate({ description: 'Request model for updating a RADIUS configuration' })
  .annotate({ identifier: 'RadiusConfigUpdateRequest' })

export type RadiusConfigUpdateRequest = Schema.Schema.Type<typeof RadiusConfigUpdateRequestSchema>

export const RecoverUserNameRequestSchema = Schema.Struct({
  creatorLanguage: Schema.optionalKey(Schema.String.annotate({ description: 'IETF language tag' })),
  email: Schema.String.annotate({ description: 'Email ' }),
})
  .annotate({ description: 'Recover usernames for email' })
  .annotate({ identifier: 'RecoverUserNameRequest' })

export type RecoverUserNameRequest = Schema.Schema.Type<typeof RecoverUserNameRequestSchema>

export const ResetPasswordRequestSchema = Schema.Struct({
  creatorLanguage: Schema.optionalKey(Schema.String.annotate({ description: 'IETF language tag' })),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.7.0\n\nLanguage ID or ISO 639-1 code',
      jsonSchemaDeprecated: true,
    }),
  ),
  login: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.13.0\n\nUser login name',
      jsonSchemaDeprecated: true,
    }),
  ),
  userName: Schema.optionalKey(
    Schema.String.annotate({ description: '&#128640; Since v4.13.0\n\nUsername' }),
  ),
})
  .annotate({ description: "Request model for reseting user's login password" })
  .annotate({ identifier: 'ResetPasswordRequest' })

export type ResetPasswordRequest = Schema.Schema.Type<typeof ResetPasswordRequestSchema>

export const ResetPasswordTokenValidateResponseSchema = Schema.Struct({
  allowSystemGlobalWeakPassword: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '&#128679; Deprecated since v4.14.0\n\nAllow weak password\n\nPlease use `loginPasswordPolicies` instead',
      jsonSchemaDeprecated: true,
    }),
  ),
  firstName: Schema.String.annotate({ description: 'User first name' }),
  gender: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('n'))).annotate({
    description: '&#128679; Deprecated since v4.12.0\n\nGender',
    jsonSchemaDeprecated: true,
  }),
  lastName: Schema.String.annotate({ description: 'User last name' }),
  loginPasswordPolicies: Schema.optionalKey(LoginPasswordPoliciesSchema),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.18.0\n\nJob title',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'Password reset information' })
  .annotate({ identifier: 'ResetPasswordTokenValidateResponse' })

export type ResetPasswordTokenValidateResponse = Schema.Schema.Type<
  typeof ResetPasswordTokenValidateResponseSchema
>

export const ResetPasswordWithTokenRequestSchema = Schema.Struct({
  password: Schema.String.annotate({ description: 'New password' }),
})
  .annotate({ description: 'New password' })
  .annotate({ identifier: 'ResetPasswordWithTokenRequest' })

export type ResetPasswordWithTokenRequest = Schema.Schema.Type<
  typeof ResetPasswordWithTokenRequestSchema
>

export const RestoreDeletedNodesRequestSchema = Schema.Struct({
  deletedNodeIds: Schema.Array(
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
      .annotate({ description: 'List of deleted node IDs' }),
  ).annotate({ description: 'List of deleted node IDs' }),
  keepShareLinks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Preserve Download Share Links and point them to the new node.',
  }),
  parentId: Schema.optionalKey(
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
      .annotate({ description: 'Node parent ID\n\n(default: previous parent ID)' }),
  ),
  resolutionStrategy: Schema.Literals(['autorename', 'overwrite', 'fail'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('autorename')))
    .annotate({
      description:
        'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
    }),
})
  .annotate({ description: 'Request model for restoring deleted nodes' })
  .annotate({ identifier: 'RestoreDeletedNodesRequest' })

export type RestoreDeletedNodesRequest = Schema.Schema.Type<typeof RestoreDeletedNodesRequestSchema>

export const RoleGroupSchema = Schema.Struct({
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
    .annotate({ description: 'Unique identifier for the group' }),
  isMember: Schema.Boolean.annotate({ description: 'Is group member of the role' }),
  name: Schema.String.annotate({ description: 'Group name' }),
})
  .annotate({ description: 'Group information' })
  .annotate({ identifier: 'RoleGroup' })

export type RoleGroup = Schema.Schema.Type<typeof RoleGroupSchema>

export const RoleGroupListSchema = Schema.Struct({
  items: Schema.Array(RoleGroupSchema).annotate({ description: 'List of role-group mappings' }),
  range: RangeSchema,
})
  .annotate({ description: 'List of groups with assigned role' })
  .annotate({ identifier: 'RoleGroupList' })

export type RoleGroupList = Schema.Schema.Type<typeof RoleGroupListSchema>

export const RoleUserSchema = Schema.Struct({
  displayName: Schema.String.annotate({
    description:
      '&#128679; Deprecated since v4.11.0\n\nDisplay name\n\nuse information from `UserInfo` instead to combine a display name',
    jsonSchemaDeprecated: true,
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
    .annotate({
      description:
        '&#128679; Deprecated since v4.11.0\n\nUnique identifier for the user\n\nuse `id` from `UserInfo` instead',
      jsonSchemaDeprecated: true,
    }),
  isMember: Schema.Boolean.annotate({ description: 'Is user member of the role' }),
  userInfo: UserInfoSchema,
})
  .annotate({ description: 'User information' })
  .annotate({ identifier: 'RoleUser' })

export type RoleUser = Schema.Schema.Type<typeof RoleUserSchema>

export const RoleUserListSchema = Schema.Struct({
  items: Schema.Array(RoleUserSchema).annotate({ description: 'List of role-user mappings' }),
  range: RangeSchema,
})
  .annotate({ description: 'List of users with assigned role' })
  .annotate({ identifier: 'RoleUserList' })

export type RoleUserList = Schema.Schema.Type<typeof RoleUserListSchema>

type RoomDataType = {
  children?: readonly RoomDataType[]
  cntDownloadShares?: number
  cntUploadShares?: number
  createdAt?: string
  createdBy?: Schema.Schema.Type<typeof UserInfoSchema>
  hasRecycleBin: boolean
  id: number
  isEncrypted: boolean
  isFavorite?: boolean
  isGranted: boolean
  name: string
  parentId?: number
  permissions?: Schema.Schema.Type<typeof NodePermissionsSchema>
  quota?: number
  recycleBinRetentionPeriod: number
  size?: number
  type?: 'room'
  updatedAt?: string
  updatedBy?: Schema.Schema.Type<typeof UserInfoSchema>
}

export const RoomDataSchema: Schema.Codec<RoomDataType, unknown> = Schema.Struct({
  children: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => RoomDataSchema)).annotate({
      description:
        '&#128679; Deprecated since v4.10.0\n\nList of rooms, where this room is a parent (if exist)',
      jsonSchemaDeprecated: true,
    }),
  ),
  cntDownloadShares: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Returns the number of Download Shares of this node.',
    }),
  ),
  cntUploadShares: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Returns the number of Upload Shares of this node.',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Expiration date' }),
  ),
  createdBy: Schema.optionalKey(UserInfoSchema),
  hasRecycleBin: Schema.Boolean.annotate({
    description:
      '&#128679; Deprecated since v4.10.0\n\nIs recycle bin active (for rooms only)\n\nRecycle bin is always on (disabling is not possible).',
    jsonSchemaDeprecated: true,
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
    .annotate({ description: 'Room ID' }),
  isEncrypted: Schema.Boolean.annotate({ description: 'Encryption state' }),
  isFavorite: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Node is marked as favorite (for rooms / folders only)',
    }),
  ),
  isGranted: Schema.Boolean.annotate({ description: 'Is user granted room permissions' }),
  name: Schema.String.annotate({ description: 'Name' }),
  parentId: Schema.optionalKey(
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
      .annotate({ description: 'Parent node ID (room or folder)' }),
  ),
  permissions: Schema.optionalKey(NodePermissionsSchema),
  quota: Schema.optionalKey(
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
      .annotate({ description: 'Quota in byte' }),
  ),
  recycleBinRetentionPeriod: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9999),
  ).annotate({ description: 'Retention period for deleted nodes in days' }),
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
      .annotate({ description: 'Room size' }),
  ),
  type: Schema.optionalKey(Schema.Literal('room').annotate({ description: 'Node type' })),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Modification date' }),
  ),
  updatedBy: Schema.optionalKey(UserInfoSchema),
})
  .annotate({ description: 'Room information' })
  .annotate({ identifier: 'RoomData' })

export type RoomData = Schema.Schema.Type<typeof RoomDataSchema>

export const RoomGroupSchema = Schema.Struct({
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
    .annotate({ description: 'Unique identifier for the group' }),
  isGranted: Schema.Boolean.annotate({ description: 'Is user granted room permissions' }),
  name: Schema.String.annotate({ description: 'Group name' }),
  newGroupMemberAcceptance: Schema.Literals(['autoallow', 'pending'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('autoallow')))
    .annotate({
      description:
        'Behaviour when new users are added to the group:\n\n* `autoallow`\n\n* `pending`\n\n\n\nOnly relevant if `adminGroupIds` has items.',
    }),
  permissions: Schema.optionalKey(NodePermissionsSchema),
})
  .annotate({ description: 'Group information' })
  .annotate({ identifier: 'RoomGroup' })

export type RoomGroup = Schema.Schema.Type<typeof RoomGroupSchema>

export const RoomGroupListSchema = Schema.Struct({
  items: Schema.Array(RoomGroupSchema).annotate({ description: 'List of room-group mappings' }),
  range: RangeSchema,
})
  .annotate({ description: 'List of groups' })
  .annotate({ identifier: 'RoomGroupList' })

export type RoomGroupList = Schema.Schema.Type<typeof RoomGroupListSchema>

export const RoomGroupsAddBatchRequestItemSchema = Schema.Struct({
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
    .annotate({ description: 'Unique identifier for the group' }),
  newGroupMemberAcceptance: Schema.Literals(['autoallow', 'pending'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('autoallow')))
    .annotate({
      description:
        'Behaviour when new users are added to the group:\n\n* `autoallow`\n\n* `pending`\n\n\n\nOnly relevant if `adminGroupIds` has items.',
    }),
  permissions: NodePermissionsSchema,
})
  .annotate({ description: 'Request item model for granting group to the room' })
  .annotate({ identifier: 'RoomGroupsAddBatchRequestItem' })

export type RoomGroupsAddBatchRequestItem = Schema.Schema.Type<
  typeof RoomGroupsAddBatchRequestItemSchema
>

export const RoomGroupsAddBatchRequestSchema = Schema.Struct({
  items: Schema.Array(RoomGroupsAddBatchRequestItemSchema).annotate({
    description: 'List of room-group mappings',
  }),
})
  .annotate({ description: 'Request model for granting group(s) to the room' })
  .annotate({ identifier: 'RoomGroupsAddBatchRequest' })

export type RoomGroupsAddBatchRequest = Schema.Schema.Type<typeof RoomGroupsAddBatchRequestSchema>

export const RoomGroupsDeleteBatchRequestSchema = Schema.Struct({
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
      )
      .annotate({ description: 'List of group IDs' }),
  ).annotate({ description: 'List of group IDs' }),
})
  .annotate({ description: 'Request model for revoking group(s) from the room' })
  .annotate({ identifier: 'RoomGroupsDeleteBatchRequest' })

export type RoomGroupsDeleteBatchRequest = Schema.Schema.Type<
  typeof RoomGroupsDeleteBatchRequestSchema
>

export const RoomGuestUserInvitationSchema = Schema.Struct({
  email: Schema.String.annotate({ description: 'Email ' }),
  firstName: Schema.String.annotate({ description: 'User first name' }),
  lastName: Schema.String.annotate({ description: 'User last name' }),
})
  .annotate({ description: 'Request item model for inviting a guest user to a room' })
  .annotate({ identifier: 'RoomGuestUserInvitation' })

export type RoomGuestUserInvitation = Schema.Schema.Type<typeof RoomGuestUserInvitationSchema>

export const RoomGuestUserAddRequestSchema = Schema.Struct({
  roomGuestInvitations: Schema.Array(RoomGuestUserInvitationSchema).annotate({
    description: 'List of room-user mappings',
  }),
})
  .annotate({ description: 'Request model for adding a guest user to the room' })
  .annotate({ identifier: 'RoomGuestUserAddRequest' })

export type RoomGuestUserAddRequest = Schema.Schema.Type<typeof RoomGuestUserAddRequestSchema>

export const RoomPoliciesSchema = Schema.Struct({
  defaultExpirationPeriod: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'Default policy room expiration period in seconds.\n\nAll files in a room will have their expiration date set to this period after their respective upload. \n\n0 means no default expiration policy is set.',
  }),
})
  .annotate({ description: 'Room Polices' })
  .annotate({ identifier: 'RoomPolicies' })

export type RoomPolicies = Schema.Schema.Type<typeof RoomPoliciesSchema>

export const RoomPoliciesRequestSchema = Schema.Struct({
  defaultExpirationPeriod: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Default policy room expiration period in seconds.\n\nAll files in a room will have their expiration date set to this period after their respective upload. \n\n0 means no default expiration policy is set.',
    }),
  ),
})
  .annotate({ description: 'Room Policies' })
  .annotate({ identifier: 'RoomPoliciesRequest' })

export type RoomPoliciesRequest = Schema.Schema.Type<typeof RoomPoliciesRequestSchema>

export const RoomTreeDataListSchema = Schema.Struct({
  items: Schema.Array(RoomDataSchema).annotate({ description: 'List of room data information' }),
  range: RangeSchema,
})
  .annotate({ description: 'List of rooms' })
  .annotate({ identifier: 'RoomTreeDataList' })

export type RoomTreeDataList = Schema.Schema.Type<typeof RoomTreeDataListSchema>

export const RoomUserSchema = Schema.Struct({
  displayName: Schema.String.annotate({
    description:
      '&#128679; Deprecated since v4.11.0\n\nDisplay name\n\nuse information from `UserInfo` instead to combine a display name',
    jsonSchemaDeprecated: true,
  }),
  email: Schema.String.annotate({
    description:
      '&#128679; Deprecated since v4.11.0\n\nEmail \n\nuse `email` from `UserInfo` instead',
    jsonSchemaDeprecated: true,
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
    .annotate({
      description:
        '&#128679; Deprecated since v4.11.0\n\nUnique identifier for the user\n\nuse `id` from `UserInfo` instead',
      jsonSchemaDeprecated: true,
    }),
  isGranted: Schema.Boolean.annotate({ description: 'Is user granted room permissions' }),
  login: Schema.String.annotate({
    description: '&#128679; Deprecated since v4.11.0\n\nUser login name',
    jsonSchemaDeprecated: true,
  }),
  permissions: Schema.optionalKey(NodePermissionsSchema),
  publicKeyContainer: Schema.optionalKey(PublicKeyContainerSchema),
  userInfo: UserInfoSchema,
})
  .annotate({ description: 'User information' })
  .annotate({ identifier: 'RoomUser' })

export type RoomUser = Schema.Schema.Type<typeof RoomUserSchema>

export const RoomUserListSchema = Schema.Struct({
  items: Schema.Array(RoomUserSchema).annotate({ description: 'List of room-user mappings' }),
  range: RangeSchema,
})
  .annotate({ description: 'List of users' })
  .annotate({ identifier: 'RoomUserList' })

export type RoomUserList = Schema.Schema.Type<typeof RoomUserListSchema>

export const RoomUsersAddBatchRequestItemSchema = Schema.Struct({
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
    .annotate({ description: 'Unique identifier for the user' }),
  permissions: NodePermissionsSchema,
})
  .annotate({ description: 'Request item model for granting user to the room' })
  .annotate({ identifier: 'RoomUsersAddBatchRequestItem' })

export type RoomUsersAddBatchRequestItem = Schema.Schema.Type<
  typeof RoomUsersAddBatchRequestItemSchema
>

export const RoomUsersAddBatchRequestSchema = Schema.Struct({
  items: Schema.Array(RoomUsersAddBatchRequestItemSchema).annotate({
    description: 'List of room-user mappings',
  }),
})
  .annotate({ description: 'Request model for granting user(s) to the room' })
  .annotate({ identifier: 'RoomUsersAddBatchRequest' })

export type RoomUsersAddBatchRequest = Schema.Schema.Type<typeof RoomUsersAddBatchRequestSchema>

export const RoomUsersDeleteBatchRequestSchema = Schema.Struct({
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
      )
      .annotate({ description: 'List of user IDs' }),
  ).annotate({ description: 'List of user IDs' }),
})
  .annotate({ description: 'Request model for revoking user(s) from the room' })
  .annotate({ identifier: 'RoomUsersDeleteBatchRequest' })

export type RoomUsersDeleteBatchRequest = Schema.Schema.Type<
  typeof RoomUsersDeleteBatchRequestSchema
>

export const WebhookSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation date' }),
  createdBy: Schema.optionalKey(UserInfoSchema),
  eventTypeNames: Schema.Array(
    Schema.String.annotate({ description: 'List of names of event types' }),
  ).annotate({ description: 'List of names of event types' }),
  expireAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Expiration date / time' }),
  failStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Last HTTP status code when a webhook is disabled due to delivery failures',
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
    .annotate({ description: 'ID' }),
  isEnabled: Schema.Boolean.annotate({ description: 'Is enabled' }),
  name: Schema.String.annotate({ description: 'Name' }),
  secret: Schema.optionalKey(
    Schema.String.annotate({ description: 'Secret; used for event message signatures' }),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Modification date' }),
  updatedBy: Schema.optionalKey(UserInfoSchema),
  url: Schema.String.annotate({ description: 'URL' }),
})
  .annotate({ description: 'Webhook information' })
  .annotate({ identifier: 'Webhook' })

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const RoomWebhookSchema = Schema.Struct({
  isAssigned: Schema.Boolean.annotate({
    description: 'Determines whether webhook is assigned to the room.',
  }),
  webhook: WebhookSchema,
})
  .annotate({ description: 'Webhook information' })
  .annotate({ identifier: 'RoomWebhook' })

export type RoomWebhook = Schema.Schema.Type<typeof RoomWebhookSchema>

export const RoomWebhookAssignmentSchema = Schema.Struct({
  isAssigned: Schema.Boolean.annotate({
    description: 'Determines whether webhook is assigned to the room.',
  }),
  webhookId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Webhook ID' }),
})
  .annotate({ description: 'Request model for handling webhook assignments' })
  .annotate({ identifier: 'RoomWebhookAssignment' })

export type RoomWebhookAssignment = Schema.Schema.Type<typeof RoomWebhookAssignmentSchema>

export const RoomWebhookListSchema = Schema.Struct({
  items: Schema.Array(RoomWebhookSchema).annotate({ description: 'List of webhooks' }),
  range: RangeSchema,
})
  .annotate({ description: 'List of webhooks' })
  .annotate({ identifier: 'RoomWebhookList' })

export type RoomWebhookList = Schema.Schema.Type<typeof RoomWebhookListSchema>

export const S3ConfigSchema = Schema.Struct({
  accessKeyDefined: Schema.Boolean.annotate({
    description: 'Determines whether Access Key ID is defined',
  }),
  bucketName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '&#128679; Deprecated since v4.24.0\n\nS3 bucket name\n\nuse `bucketUrl` instead',
      jsonSchemaDeprecated: true,
    }),
  ),
  bucketUrl: Schema.String.annotate({ description: 'S3 object storage bucket URL' }),
  endpointUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '&#128679; Deprecated since v4.24.0\n\nS3 object storage endpoint URL\n\nuse `bucketUrl` instead',
      jsonSchemaDeprecated: true,
    }),
  ),
  region: Schema.optionalKey(Schema.String.annotate({ description: 'S3 region' })),
  secretKeyDefined: Schema.Boolean.annotate({
    description: 'Determines whether Access Secret Key is defined',
  }),
})
  .annotate({ description: 'S3 configuration' })
  .annotate({ identifier: 'S3Config' })

export type S3Config = Schema.Schema.Type<typeof S3ConfigSchema>

export const S3ConfigCreateRequestSchema = Schema.Struct({
  accessKey: Schema.String.annotate({ description: 'Access Key ID' }),
  bucketName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '&#128679; Deprecated since v4.24.0\n\nS3 bucket name\n\nuse `bucketUrl` instead',
      jsonSchemaDeprecated: true,
    }),
  ),
  bucketUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'S3 object storage bucket URL' }),
  ),
  endpointUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '&#128679; Deprecated since v4.24.0\n\nS3 object storage endpoint URL\n\nuse `bucketUrl` instead',
      jsonSchemaDeprecated: true,
    }),
  ),
  region: Schema.optionalKey(Schema.String.annotate({ description: 'S3 region' })),
  secretKey: Schema.String.annotate({ description: 'Secret Access Key' }),
})
  .annotate({ description: 'Request model for creating a S3 configuration' })
  .annotate({ identifier: 'S3ConfigCreateRequest' })

export type S3ConfigCreateRequest = Schema.Schema.Type<typeof S3ConfigCreateRequestSchema>

export const S3ConfigUpdateRequestSchema = Schema.Struct({
  accessKey: Schema.optionalKey(Schema.String.annotate({ description: 'Access Key ID' })),
  bucketName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '&#128679; Deprecated since v4.24.0\n\nS3 bucket name\n\nuse `bucketUrl` instead',
      jsonSchemaDeprecated: true,
    }),
  ),
  bucketUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'S3 object storage bucket URL' }),
  ),
  endpointUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '&#128679; Deprecated since v4.24.0\n\nS3 object storage endpoint URL\n\nuse `bucketUrl` instead',
      jsonSchemaDeprecated: true,
    }),
  ),
  region: Schema.optionalKey(Schema.String.annotate({ description: 'S3 region' })),
  secretKey: Schema.optionalKey(Schema.String.annotate({ description: 'Secret Access Key' })),
})
  .annotate({ description: 'Request model for updating a S3 configuration' })
  .annotate({ identifier: 'S3ConfigUpdateRequest' })

export type S3ConfigUpdateRequest = Schema.Schema.Type<typeof S3ConfigUpdateRequestSchema>

export const S3FileUploadStatusSchema = Schema.Struct({
  errorDetails: Schema.optionalKey(ErrorResponseSchema),
  node: Schema.optionalKey(NodeSchema),
  status: Schema.String.annotate({
    description:
      'S3 file upload status:\n\n* `transfer` - upload in progress\n\n* `finishing` - completing file upload\n\n* `done` - file upload successully done\n\n* `error` - an error occurred while file upload',
  }),
})
  .annotate({ description: 'S3 file upload status information' })
  .annotate({ identifier: 'S3FileUploadStatus' })

export type S3FileUploadStatus = Schema.Schema.Type<typeof S3FileUploadStatusSchema>

export const S3ShareUploadStatusSchema = Schema.Struct({
  errorDetails: Schema.optionalKey(ErrorResponseSchema),
  fileName: Schema.String.annotate({ description: 'File name' }),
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
      .annotate({ description: 'File size in byte' }),
  ),
  status: Schema.String.annotate({
    description:
      'S3 file upload status:\n\n* `transfer` - upload in progress\n\n* `finishing` - completing file upload\n\n* `done` - file upload successully done\n\n* `error` - an error occurred while file upload',
  }),
})
  .annotate({ description: 'S3 file upload status information' })
  .annotate({ identifier: 'S3ShareUploadStatus' })

export type S3ShareUploadStatus = Schema.Schema.Type<typeof S3ShareUploadStatusSchema>

export const S3TagSchema = Schema.Struct({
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
      .annotate({ description: 'S3 tag ID' }),
  ),
  isMandatory: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Determines whether S3 is mandatory or not',
  }),
  key: Schema.optionalKey(Schema.String.annotate({ description: 'S3 tag key' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'S3 tag value' })),
})
  .annotate({ description: 'S3 tag information' })
  .annotate({ identifier: 'S3Tag' })

export type S3Tag = Schema.Schema.Type<typeof S3TagSchema>

export const S3TagCreateRequestSchema = Schema.Struct({
  isMandatory: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Determines whether S3 is mandatory or not',
  }),
  key: Schema.String.annotate({ description: 'S3 tag key' }),
  value: Schema.String.annotate({ description: 'S3 tag value' }),
})
  .annotate({ description: 'Request model for creating a S3 tag' })
  .annotate({ identifier: 'S3TagCreateRequest' })

export type S3TagCreateRequest = Schema.Schema.Type<typeof S3TagCreateRequestSchema>

export const S3TagIdsSchema = Schema.Struct({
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
      )
      .annotate({ description: 'List of S3 tag IDs' }),
  ).annotate({ description: 'List of S3 tag IDs' }),
})
  .annotate({ description: 'List of S3 tag IDs' })
  .annotate({ identifier: 'S3TagIds' })

export type S3TagIds = Schema.Schema.Type<typeof S3TagIdsSchema>

export const S3TagListSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(S3TagSchema).annotate({ description: 'List of configured S3 tags' }),
  ),
})
  .annotate({ description: 'List of S3 tags' })
  .annotate({ identifier: 'S3TagList' })

export type S3TagList = Schema.Schema.Type<typeof S3TagListSchema>

export const SdsServerTimeSchema = Schema.Struct({
  time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'DRACOON server time' }),
  ),
})
  .annotate({ description: 'DRACOON server time' })
  .annotate({ identifier: 'SdsServerTime' })

export type SdsServerTime = Schema.Schema.Type<typeof SdsServerTimeSchema>

export const SoftwareVersionDataSchema = Schema.Struct({
  buildDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Build date' }),
  isDracoonCloud: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '&#128640; Since v4.24.0\n\nDetermines if the DRACOON Core is deployed in the cloud environment',
    }),
  ),
  restApiVersion: Schema.String.annotate({ description: 'REST API version' }),
  scmRevisionNumber: Schema.String.annotate({ description: 'Revision number' }),
  sdsServerVersion: Schema.String.annotate({ description: 'DRACOON server version' }),
})
  .annotate({ description: 'Software version information' })
  .annotate({ identifier: 'SoftwareVersionData' })

export type SoftwareVersionData = Schema.Schema.Type<typeof SoftwareVersionDataSchema>

export const SubscribedDownloadShareSchema = Schema.Struct({
  authParentId: Schema.optionalKey(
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
      .annotate({ description: 'Auth parent room ID' }),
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
    .annotate({ description: 'Share ID' }),
})
  .annotate({ description: 'Subscribed download share information' })
  .annotate({ identifier: 'SubscribedDownloadShare' })

export type SubscribedDownloadShare = Schema.Schema.Type<typeof SubscribedDownloadShareSchema>

export const SubscribedDownloadShareListSchema = Schema.Struct({
  items: Schema.Array(SubscribedDownloadShareSchema).annotate({
    description: 'List of subscribed download shares',
  }),
  range: RangeSchema,
})
  .annotate({ description: 'List of subscribed download shares' })
  .annotate({ identifier: 'SubscribedDownloadShareList' })

export type SubscribedDownloadShareList = Schema.Schema.Type<
  typeof SubscribedDownloadShareListSchema
>

export const SubscribedNodeSchema = Schema.Struct({
  authParentId: Schema.optionalKey(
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
      .annotate({ description: 'Auth parent room ID' }),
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
    .annotate({ description: 'Node ID' }),
  type: Schema.optionalKey(
    Schema.Literals(['room', 'folder', 'file']).annotate({ description: 'Node type' }),
  ),
})
  .annotate({ description: 'Subscribed node information' })
  .annotate({ identifier: 'SubscribedNode' })

export type SubscribedNode = Schema.Schema.Type<typeof SubscribedNodeSchema>

export const SubscribedNodeListSchema = Schema.Struct({
  items: Schema.Array(SubscribedNodeSchema).annotate({ description: 'List of subscribed nodes' }),
  range: RangeSchema,
})
  .annotate({ description: 'List of subscribed nodes' })
  .annotate({ identifier: 'SubscribedNodeList' })

export type SubscribedNodeList = Schema.Schema.Type<typeof SubscribedNodeListSchema>

export const SubscribedUploadShareSchema = Schema.Struct({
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
    .annotate({ description: 'Share ID' }),
  targetNodeId: Schema.optionalKey(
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
      .annotate({ description: 'Target room or folder ID' }),
  ),
})
  .annotate({ description: 'Subscribed upload share information' })
  .annotate({ identifier: 'SubscribedUploadShare' })

export type SubscribedUploadShare = Schema.Schema.Type<typeof SubscribedUploadShareSchema>

export const SubscribedUploadShareListSchema = Schema.Struct({
  items: Schema.Array(SubscribedUploadShareSchema).annotate({
    description: 'List of subscribed upload shares',
  }),
  range: RangeSchema,
})
  .annotate({ description: 'List of subscribed upload shares' })
  .annotate({ identifier: 'SubscribedUploadShareList' })

export type SubscribedUploadShareList = Schema.Schema.Type<typeof SubscribedUploadShareListSchema>

export const SubscriptionPlanRequestSchema = Schema.Struct({
  subscriptionPlanId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'subscription plan id',
  }),
}).annotate({ identifier: 'SubscriptionPlanRequest' })

export type SubscriptionPlanRequest = Schema.Schema.Type<typeof SubscriptionPlanRequestSchema>

export const SubscriptionPlanResponseSchema = Schema.Struct({
  subscriptionPlanId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'subscription plan id',
  }),
}).annotate({ identifier: 'SubscriptionPlanResponse' })

export type SubscriptionPlanResponse = Schema.Schema.Type<typeof SubscriptionPlanResponseSchema>

export const SyslogConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is syslog enabled?' })),
  host: Schema.optionalKey(Schema.String.annotate({ description: 'Syslog server (IP or FQDN)' })),
  logIpEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Determines whether user’s IP address is logged.' }),
  ),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Syslog server port' }),
  ),
  protocol: Schema.optionalKey(
    Schema.Literals(['TCP', 'UDP']).annotate({
      description: 'Protocol to connect to syslog server',
    }),
  ),
})
  .annotate({ description: 'Syslog settings' })
  .annotate({ identifier: 'SyslogConfig' })

export type SyslogConfig = Schema.Schema.Type<typeof SyslogConfigSchema>

export const SystemDefaultsSchema = Schema.Struct({
  downloadShareDefaultExpirationPeriod: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Default expiration period for Download Shares in days.',
    }),
  ),
  fileDefaultExpirationPeriod: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Default expiration period for all uploaded files in days.',
    }),
  ),
  hideLoginInputFields: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '&#128679; Deprecated since v4.42.0\n\nDefines if login fields should be hidden',
      jsonSchemaDeprecated: true,
    }),
  ),
  languageDefault: Schema.optionalKey(
    Schema.String.annotate({ description: 'Define which language should be default.' }),
  ),
  nonmemberViewerDefault: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '&#128640; Since v4.12.0\n\nDefines if new users get the role Non Member Viewer by default',
    }),
  ),
  uploadShareDefaultExpirationPeriod: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Default expiration period for Upload Shares in days.',
    }),
  ),
})
  .annotate({ description: 'System defaults' })
  .annotate({ identifier: 'SystemDefaults' })

export type SystemDefaults = Schema.Schema.Type<typeof SystemDefaultsSchema>

export const SystemInfoSchema = Schema.Struct({
  authMethods: Schema.Array(AuthMethodSchema).annotate({
    description:
      '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
    jsonSchemaDeprecated: true,
  }),
  hideLoginInputFields: Schema.Boolean.annotate({
    description: '&#128679; Deprecated since v4.42.0\n\nDefines if login fields should be hidden',
    jsonSchemaDeprecated: true,
  }),
  languageDefault: Schema.String.annotate({
    description: 'System default language\n\ncf. [RFC 5646](https://tools.ietf.org/html/rfc5646)',
  }),
  s3EnforceDirectUpload: Schema.Boolean.annotate({
    description:
      '&#128640; Since v4.15.0\n\nDetermines whether S3 direct upload is enforced or not',
  }),
  s3Hosts: Schema.Array(
    Schema.String.annotate({ description: 'List of S3 Hosts for CSP header' }),
  ).annotate({ description: '&#128640; Since v4.14.0\n\nList of S3 Hosts for CSP header' }),
  useS3Storage: Schema.Boolean.annotate({
    description: '&#128640; Since v4.21.0\n\nDefines if S3 is used as storage backend',
  }),
})
  .annotate({ description: 'System information (default language and authentication methods)' })
  .annotate({ identifier: 'SystemInfo' })

export type SystemInfo = Schema.Schema.Type<typeof SystemInfoSchema>

export const TestActiveDirectoryConfigRequestSchema = Schema.Struct({
  ldapUsersDomain: Schema.String.annotate({
    description: 'Search scope of Active Directory; only users below this node can log on.',
  }),
  serverAdminName: Schema.String.annotate({
    description: 'Distinguished Name (DN) of Active Directory administrative account',
  }),
  serverAdminPassword: Schema.String.annotate({
    description: 'Password of Active Directory administrative account',
  }),
  serverIp: Schema.String.annotate({ description: 'IPv4 or IPv6 address or host name' }),
  serverPort: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Port' }),
  sslFingerPrint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
    }),
  ),
  useLdaps: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Determines whether LDAPS should be used instead of plain LDAP.',
  }),
})
  .annotate({
    description: 'Request model for testing connection for Active Directory configuration',
  })
  .annotate({ identifier: 'TestActiveDirectoryConfigRequest' })

export type TestActiveDirectoryConfigRequest = Schema.Schema.Type<
  typeof TestActiveDirectoryConfigRequestSchema
>

export const TestActiveDirectoryConfigResponseSchema = Schema.Struct({
  ldapUsersDomain: Schema.String.annotate({
    description: 'Search scope of Active Directory; only users below this node can log on.',
  }),
  serverAdminName: Schema.String.annotate({
    description: 'Distinguished Name (DN) of Active Directory administrative account',
  }),
  serverAdminPassword: Schema.String.annotate({
    description: 'Password of Active Directory administrative account',
  }),
  serverIp: Schema.String.annotate({ description: 'IPv4 or IPv6 address or host name' }),
  serverPort: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Port' }),
  sslFingerPrint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
    }),
  ),
  useLdaps: Schema.Boolean.annotate({
    description: 'Determines whether LDAPS should be used instead of plain LDAP.',
  }),
})
  .annotate({
    description: 'Response model for testing connection for Active Directory configuration',
  })
  .annotate({ identifier: 'TestActiveDirectoryConfigResponse' })

export type TestActiveDirectoryConfigResponse = Schema.Schema.Type<
  typeof TestActiveDirectoryConfigResponseSchema
>

export const ThirdPartyDependenciesDataSchema = Schema.Struct({
  artifactId: Schema.String.annotate({ description: 'Third party dependencies artifactId' }),
  description: Schema.String.annotate({ description: 'Third party dependencies description' }),
  groupId: Schema.String.annotate({ description: 'Third party dependencies groupId' }),
  id: Schema.String.annotate({ description: 'Third party dependencies id' }),
  licenses: Schema.Array(
    Schema.String.annotate({ description: 'Third party dependencies licenses type' }),
  ).annotate({ description: 'Third party dependencies licenses type' }),
  name: Schema.String.annotate({ description: 'Third party dependencies name' }),
  type: Schema.String.annotate({ description: 'Third party dependencies type' }),
  url: Schema.String.annotate({ description: 'Third party dependencies url' }),
  version: Schema.String.annotate({ description: 'Third party dependencies version' }),
})
  .annotate({ description: 'Third-party dependency information' })
  .annotate({ identifier: 'ThirdPartyDependenciesData' })

export type ThirdPartyDependenciesData = Schema.Schema.Type<typeof ThirdPartyDependenciesDataSchema>

export const TotpSetupResponseSchema = Schema.Struct({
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
    .annotate({ description: 'ID' }),
  otpUri: Schema.String.annotate({
    description: 'URI containing secret key, issuer and account information',
  }),
  qrCode: Schema.String.annotate({ description: 'TOTP data URL (QR Code)' }),
  secret: Schema.String.annotate({
    description: 'Secret key used for setup of TOTP authentication',
  }),
})
  .annotate({ description: 'Contains QR code URL and OTP URI for TOTP setup' })
  .annotate({ identifier: 'TotpSetupResponse' })

export type TotpSetupResponse = Schema.Schema.Type<typeof TotpSetupResponseSchema>

export const UpdateActiveDirectoryConfigRequestSchema = Schema.Struct({
  adExportGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If `userImport` is set to `true`,\n\nthe user must be member of this Active Directory group to receive a newly created DRACOON account.',
    }),
  ),
  alias: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique name for an Active Directory configuration' }),
  ),
  createHomeFolder: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    {
      description:
        "DEPRECATED, will be ignored\n\nDetermines whether a room is created for each user that is created by automatic import (like a home folder).\n\nRoom's name will equal the user's login name.",
    },
  ),
  homeFolderParent: Schema.optionalKey(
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
          'DEPRECATED, will be ignored\n\nID of the room in which the individual rooms for users will be created.',
      }),
  ),
  ldapUsersDomain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Search scope of Active Directory; only users below this node can log on.',
    }),
  ),
  sdsImportGroup: Schema.optionalKey(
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
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
      }),
  ),
  serverAdminName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Distinguished Name (DN) of Active Directory administrative account',
    }),
  ),
  serverAdminPassword: Schema.optionalKey(
    Schema.String.annotate({ description: 'Password of Active Directory administrative account' }),
  ),
  serverIp: Schema.optionalKey(
    Schema.String.annotate({ description: 'IPv4 or IPv6 address or host name' }),
  ),
  serverPort: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Port' }),
  ),
  sslFingerPrint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
    }),
  ),
  useLdaps: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines whether LDAPS should be used instead of plain LDAP.',
    }),
  ),
  userFilter: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of Active Directory attribute that is used as login name.',
    }),
  ),
  userImport: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
    }),
  ),
})
  .annotate({ description: 'Request model for updating an Active Directory configuration' })
  .annotate({ identifier: 'UpdateActiveDirectoryConfigRequest' })

export type UpdateActiveDirectoryConfigRequest = Schema.Schema.Type<
  typeof UpdateActiveDirectoryConfigRequestSchema
>

export const UpdateAuthTokenRestrictionsSchema = Schema.Struct({
  accessTokenValidity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: '&#128640; Since v4.13.0\n\nRestricted OAuth access token validity (in seconds)',
    }),
  ),
  overwriteEnabled: Schema.Boolean.annotate({
    description: '&#128640; Since v4.13.0\n\nDefines if OAuth token restrictions are enabled',
  }),
  refreshTokenValidity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '&#128640; Since v4.13.0\n\nRestricted OAuth refresh token validity (in seconds)',
    }),
  ),
})
  .annotate({ description: 'Request model for updating auth token settings' })
  .annotate({ identifier: 'UpdateAuthTokenRestrictions' })

export type UpdateAuthTokenRestrictions = Schema.Schema.Type<
  typeof UpdateAuthTokenRestrictionsSchema
>

export const UpdateClassificationPoliciesConfigSchema = Schema.Struct({
  shareClassificationPolicies: Schema.optionalKey(ShareClassificationPoliciesSchema),
})
  .annotate({ description: 'Set of classification policies' })
  .annotate({ identifier: 'UpdateClassificationPoliciesConfig' })

export type UpdateClassificationPoliciesConfig = Schema.Schema.Type<
  typeof UpdateClassificationPoliciesConfigSchema
>

export const UpdateCustomerRequestSchema = Schema.Struct({
  companyName: Schema.optionalKey(Schema.String.annotate({ description: 'Company name' })),
  customerContractType: Schema.Literals(['demo', 'free', 'pay']).annotate({
    description: 'Customer type',
  }),
  isLocked: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
  }),
  lockStatus: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
    jsonSchemaDeprecated: true,
  }),
  providerCustomerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Provider customer ID' }),
  ),
  quotaMax: Schema.optionalKey(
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
          'Maximal disc space which can be allocated by customer in bytes. -1 for unlimited',
      }),
  ),
  userMax: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Maximal number of users' }),
  ),
  webhooksMax: Schema.optionalKey(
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
      .annotate({ description: '&#128640; Since v4.19.0\n\nMaximal number of webhooks' }),
  ),
})
  .annotate({ description: 'Request model for updating a customer' })
  .annotate({ identifier: 'UpdateCustomerRequest' })

export type UpdateCustomerRequest = Schema.Schema.Type<typeof UpdateCustomerRequestSchema>

export const UpdateCustomerResponseSchema = Schema.Struct({
  activationCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '&#128679; Deprecated since v4.8.0\n\nCustomer activation code string:\n\n* valid only for types `free` and `demo`\n\n* for `pay` customers it is empty',
      jsonSchemaDeprecated: true,
    }),
  ),
  companyName: Schema.String.annotate({ description: 'Company name' }),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Creation date' }),
  ),
  customerAttributes: Schema.optionalKey(CustomerAttributesSchema),
  customerContractType: Schema.Literals(['demo', 'free', 'pay']).annotate({
    description: 'Customer type',
  }),
  customerUuid: Schema.String.annotate({ description: '&#128640; Since v4.21.0\n\nCustomer UUID' }),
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
    .annotate({ description: 'Unique identifier for the customer' }),
  isLocked: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
  }),
  lockStatus: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
    jsonSchemaDeprecated: true,
  }),
  providerCustomerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Provider customer ID' }),
  ),
  quotaMax: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
        'Maximal disc space which can be allocated by customer in bytes. -1 for unlimited',
    }),
  trialDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of days left for trial period (relevant only for type `demo`)\n\n(not used)',
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Modification date' }),
  ),
  userMax: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Maximal number of users',
  }),
  webhooksMax: Schema.optionalKey(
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
      .annotate({ description: '&#128640; Since v4.19.0\n\nMaximal number of webhooks' }),
  ),
})
  .annotate({ description: 'Customer information' })
  .annotate({ identifier: 'UpdateCustomerResponse' })

export type UpdateCustomerResponse = Schema.Schema.Type<typeof UpdateCustomerResponseSchema>

export const UpdateDownloadShareRequestSchema = Schema.Struct({
  defaultCountry: Schema.optionalKey(
    Schema.String.annotate({ description: 'Country shorthand symbol (cf. ISO 3166-2)' }),
  ),
  expiration: Schema.optionalKey(ObjectExpirationSchema),
  internalNotes: Schema.optionalKey(
    Schema.String.annotate({ description: '&#128640; Since v4.11.0\n\nInternal notes' }),
  ),
  maxDownloads: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Max allowed downloads' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Alias name' })),
  notes: Schema.optionalKey(Schema.String.annotate({ description: 'User notes' })),
  notifyCreator: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '&#128679; Deprecated since v4.20.0\n\nNotify creator on every download.',
      jsonSchemaDeprecated: true,
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({ description: 'Access password, not allowed for encrypted shares' }),
  ),
  receiverLanguage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Language tag for messages to receiver' }),
  ),
  resetMaxDownloads: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Set 'true' to reset 'maxDownloads' for Download Share.",
    }),
  ),
  resetPassword: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Set 'true' to reset 'password' for Download Share." }),
  ),
  showCreatorName: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Show creator first and last name.' }),
  ),
  showCreatorUsername: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Show creator email address.' }),
  ),
  textMessageRecipients: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'List of recipient FQTNs\n\nE.123 / E.164 Format' }),
    ).annotate({ description: 'List of recipient FQTNs\n\nE.123 / E.164 Format' }),
  ),
})
  .annotate({ description: 'Request model for updating a Download Share' })
  .annotate({ identifier: 'UpdateDownloadShareRequest' })

export type UpdateDownloadShareRequest = Schema.Schema.Type<typeof UpdateDownloadShareRequestSchema>

export const UpdateDownloadSharesBulkRequestSchema = Schema.Struct({
  expiration: Schema.optionalKey(ObjectExpirationSchema),
  maxDownloads: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Max allowed downloads' }),
  ),
  objectIds: Schema.Array(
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
      .annotate({ description: 'List of ids' }),
  ).annotate({ description: 'List of ids' }),
  resetMaxDownloads: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Set 'true' to reset 'maxDownloads' for Download Share.",
    }),
  ),
  showCreatorName: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Show creator first and last name.' }),
  ),
  showCreatorUsername: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Show creator email address.' }),
  ),
})
  .annotate({ description: 'Request model for updating a list of Download Shares' })
  .annotate({ identifier: 'UpdateDownloadSharesBulkRequest' })

export type UpdateDownloadSharesBulkRequest = Schema.Schema.Type<
  typeof UpdateDownloadSharesBulkRequestSchema
>

export const UpdateEncryptionPasswordPoliciesSchema = Schema.Struct({
  characterRules: Schema.optionalKey(CharacterRulesSchema),
  minLength: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1024),
    ).annotate({ description: 'Minimum number of characters a password must contain' }),
  ),
  rejectKeyboardPatterns: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
    }),
  ),
  rejectUserInfo: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
    }),
  ),
})
  .annotate({ description: 'Request model for updating encryption password policies' })
  .annotate({ identifier: 'UpdateEncryptionPasswordPolicies' })

export type UpdateEncryptionPasswordPolicies = Schema.Schema.Type<
  typeof UpdateEncryptionPasswordPoliciesSchema
>

export const UpdateEventlogConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is eventlog enabled?' })),
  logIpEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Determines whether user’s IP address is logged.' }),
  ),
  retentionPeriod: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Retention period (in days) of event log entries.\n\nAfter that period, all entries are deleted.\n\nRecommended value: 7',
    }),
  ),
})
  .annotate({ description: 'Request model for updating eventlog settings' })
  .annotate({ identifier: 'UpdateEventlogConfig' })

export type UpdateEventlogConfig = Schema.Schema.Type<typeof UpdateEventlogConfigSchema>

export const UpdateFavoritesBulkRequestSchema = Schema.Struct({
  isFavorite: Schema.Boolean.annotate({
    description: 'Sets the favorite attribute to true or false on each file in an array of nodes.',
  }),
  objectIds: Schema.Array(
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
      .annotate({ description: 'List of ids' }),
  ).annotate({ description: 'List of ids' }),
})
  .annotate({ description: 'Request model for updating favorites' })
  .annotate({ identifier: 'UpdateFavoritesBulkRequest' })

export type UpdateFavoritesBulkRequest = Schema.Schema.Type<typeof UpdateFavoritesBulkRequestSchema>

export const UpdateFileRequestSchema = Schema.Struct({
  classification: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential',
    }),
  ),
  expiration: Schema.optionalKey(ObjectExpirationSchema),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'File name' })),
  notes: Schema.optionalKey(
    Schema.String.annotate({ description: 'User notes\n\nUse empty string to remove.' }),
  ),
  timestampCreation: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
    }),
  ),
  timestampModification: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
    }),
  ),
})
  .annotate({ description: "Request model for updating file's metadata" })
  .annotate({ identifier: 'UpdateFileRequest' })

export type UpdateFileRequest = Schema.Schema.Type<typeof UpdateFileRequestSchema>

export const UpdateFilesBulkRequestSchema = Schema.Struct({
  classification: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential',
    }),
  ),
  expiration: Schema.optionalKey(ObjectExpirationSchema),
  objectIds: Schema.Array(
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
      .annotate({ description: 'List of ids' }),
  ).annotate({ description: 'List of ids' }),
})
  .annotate({ description: 'Request model for updating files' })
  .annotate({ identifier: 'UpdateFilesBulkRequest' })

export type UpdateFilesBulkRequest = Schema.Schema.Type<typeof UpdateFilesBulkRequestSchema>

export const UpdateFolderRequestSchema = Schema.Struct({
  classification: Schema.optionalKey(
    Schema.Literals([1, 2, 3, 4]).annotate({
      description:
        '&#128640; Since v4.30.0\n\nClassification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Folder name' })),
  notes: Schema.optionalKey(
    Schema.String.annotate({ description: 'User notes\n\nUse empty string to remove.' }),
  ),
  timestampCreation: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
    }),
  ),
  timestampModification: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
    }),
  ),
})
  .annotate({ description: "Request model for updating folder's metadata" })
  .annotate({ identifier: 'UpdateFolderRequest' })

export type UpdateFolderRequest = Schema.Schema.Type<typeof UpdateFolderRequestSchema>

export const UpdateGeneralSettingsSchema = Schema.Struct({
  authTokenRestrictions: Schema.optionalKey(UpdateAuthTokenRestrictionsSchema),
  cryptoEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Activation status of client-side encryption.\n\nCan only be enabled once; disabling is not possible.',
    }),
  ),
  emailNotificationButtonEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable email notification button' }),
  ),
  eulaEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Each user has to confirm the EULA at first login.' }),
  ),
  hideLoginInputFields: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '&#128679; Deprecated since v4.13.0\n\nDefines if login fields should be hidden',
      jsonSchemaDeprecated: true,
    }),
  ),
  mediaServerEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '&#128679; Deprecated since v4.12.0\n\nDetermines if the media server is enabled',
      jsonSchemaDeprecated: true,
    }),
  ),
  s3TagsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '&#128640; Since v4.9.0\n\nDefines if S3 tags are enabled',
    }),
  ),
  sharePasswordSmsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow sending of share passwords via SMS' }),
  ),
  weakPasswordEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '&#128679; Deprecated since v4.14.0\n\nAllow weak password\n\n* A weak password has to fulfill the following criteria:\n\n   * is at least 8 characters long\n\n   * contains letters and numbers\n\n* A strong password has to fulfill the following criteria in addition:\n\n   * contains at least one special character\n\n   * contains upper and lower case characters\n\nPlease use `PUT /system/config/policies/passwords` API to change configured password policies.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'Request model for updating general settings' })
  .annotate({ identifier: 'UpdateGeneralSettings' })

export type UpdateGeneralSettings = Schema.Schema.Type<typeof UpdateGeneralSettingsSchema>

export const UpdateGroupRequestSchema = Schema.Struct({
  expiration: Schema.optionalKey(ObjectExpirationSchema),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Group name' })),
})
  .annotate({ description: "Request model for updating group's metadata" })
  .annotate({ identifier: 'UpdateGroupRequest' })

export type UpdateGroupRequest = Schema.Schema.Type<typeof UpdateGroupRequestSchema>

export const UpdateGuestUsersPoliciesConfigSchema = Schema.Struct({
  isInviteUsersEnabled: Schema.Boolean.annotate({
    description: 'Determines whether the invite of users to rooms is enabled.',
  }),
})
  .annotate({ description: 'Set of guest user policies' })
  .annotate({ identifier: 'UpdateGuestUsersPoliciesConfig' })

export type UpdateGuestUsersPoliciesConfig = Schema.Schema.Type<
  typeof UpdateGuestUsersPoliciesConfigSchema
>

export const UpdateLoginPasswordPoliciesSchema = Schema.Struct({
  characterRules: Schema.optionalKey(CharacterRulesSchema),
  enforceLoginPasswordChange: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      '&#128679; Deprecated since v4.24.0\n\nDetermines whether a login password change should be enforced for all users\n\nOnly takes effect, if login password policies get stricter',
    jsonSchemaDeprecated: true,
  }),
  minLength: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1024),
    ).annotate({ description: 'Minimum number of characters a password must contain' }),
  ),
  numberOfArchivedPasswords: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10),
    ).annotate({
      description:
        'Number of passwords to archive\n\n(must be between `0` and `10`; `0` means that password history is disabled)',
    }),
  ),
  passwordExpiration: Schema.optionalKey(PasswordExpirationSchema),
  rejectDictionaryWords: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines whether a password must NOT contain word(s) from a dictionary',
    }),
  ),
  rejectKeyboardPatterns: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
    }),
  ),
  rejectUserInfo: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
    }),
  ),
  userLockout: Schema.optionalKey(UserLockoutSchema),
})
  .annotate({ description: 'Request model for updating login password policies' })
  .annotate({ identifier: 'UpdateLoginPasswordPolicies' })

export type UpdateLoginPasswordPolicies = Schema.Schema.Type<
  typeof UpdateLoginPasswordPoliciesSchema
>

export const UpdateMfaPoliciesConfigSchema = Schema.Struct({
  isMfaEnforced: Schema.Boolean.annotate({
    description: 'Determines whether multi-factor authentication is enforced',
  }),
})
  .annotate({ description: 'Set of multi-factor authentication policies' })
  .annotate({ identifier: 'UpdateMfaPoliciesConfig' })

export type UpdateMfaPoliciesConfig = Schema.Schema.Type<typeof UpdateMfaPoliciesConfigSchema>

export const UpdateOAuthClientRequestSchema = Schema.Struct({
  accessTokenValidity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Validity of the access token in seconds.',
    }),
  ),
  approvalValidity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: '&#128640; Since v4.22.0\n\nValidity of the approval interval in seconds.',
    }),
  ),
  clientName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name, which is shown at the client configuration and authorization.',
    }),
  ),
  clientSecret: Schema.optionalKey(
    Schema.String.annotate({ description: 'Secret, which client uses at authentication.' }),
  ),
  clientType: Schema.optionalKey(
    Schema.Literals(['confidential', 'public']).annotate({
      description: 'Determines whether client is a confidential or public client.',
    }),
  ),
  grantTypes: Schema.Union([
    Schema.Literal('authorization_code'),
    Schema.Literal('client_credentials'),
    Schema.Literal('implicit'),
    Schema.Literal('password'),
    Schema.Literal('refresh_token'),
  ]).annotate({
    description:
      'Authorized grant types\n\n* `authorization_code`\n\n* `implicit`\n\n* `password`\n\n* `client_credentials`\n\n* `refresh_token`\n\n\n\ncf. [RFC 6749](https://tools.ietf.org/html/rfc6749)',
  }),
  isEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Determines whether client is enabled.' }),
  ),
  redirectUris: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'URIs, to which a user is redirected after authorization.',
      }),
    ).annotate({ description: 'URIs, to which a user is redirected after authorization.' }),
  ),
  refreshTokenValidity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Validity of the refresh token in seconds.',
    }),
  ),
})
  .annotate({ description: 'Request model for updating an OAuth client' })
  .annotate({ identifier: 'UpdateOAuthClientRequest' })

export type UpdateOAuthClientRequest = Schema.Schema.Type<typeof UpdateOAuthClientRequestSchema>

export const UpdateOpenIdIdpConfigRequestSchema = Schema.Struct({
  authorizationEndPointUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of the authorization endpoint' }),
  ),
  clientId: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the OpenID client' })),
  clientSecret: Schema.optionalKey(
    Schema.String.annotate({ description: 'Secret, which client uses at authentication.' }),
  ),
  fallbackMappingClaim: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the claim which is used for the user mapping fallback.',
    }),
  ),
  flow: Schema.optionalKey(
    Schema.Literals(['authorization_code', 'hybrid']).annotate({
      description: '&#128640; Since v4.11.0\n\nFlow, which is used at authentication',
    }),
  ),
  issuer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Issuer identifier of the IDP\n\nThe value is a case sensitive URL.',
    }),
  ),
  jwksEndPointUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of the JWKS endpoint' }),
  ),
  mappingClaim: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the claim which is used for the user mapping.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the IDP' })),
  pkceChallengeMethod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'PKCE code challenge method.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
    }),
  ),
  pkceEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Determines whether PKCE is enabled.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
  }),
  redirectUris: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'URIs, to which a user is redirected after authorization.',
      }),
    ).annotate({ description: 'URIs, to which a user is redirected after authorization.' }),
  ),
  resetFallbackMappingClaim: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Set `true` to reset `fallbackMappingClaim`.' }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description:
          'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
      }),
    ).annotate({
      description:
        'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
    }),
  ),
  tokenEndPointUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of the token endpoint' }),
  ),
  userImportEnabled: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
  }),
  userImportGroup: Schema.optionalKey(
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
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
      }),
  ),
  userInfoEndPointUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of the user info endpoint' }),
  ),
  userInfoSource: Schema.optionalKey(
    Schema.Literals(['user_info_endpoint', 'id_token']).annotate({
      description:
        '&#128640; Since v4.23.0\n\nSource, which is used to get user information at the import or update of a user.',
    }),
  ),
  userManagementUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL of the user management UI.\n\nUse empty string to remove.',
    }),
  ),
  userUpdateEnabled: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Determines if the DRACOON account is updated with data from AD / IDP.\n\nFor OpenID Connect, the scopes `email` and `profile` are needed.',
  }),
})
  .annotate({ description: 'Request model for updating an OpenID Connect IDP configuration' })
  .annotate({ identifier: 'UpdateOpenIdIdpConfigRequest' })

export type UpdateOpenIdIdpConfigRequest = Schema.Schema.Type<
  typeof UpdateOpenIdIdpConfigRequestSchema
>

export const UpdateSharesPasswordPoliciesSchema = Schema.Struct({
  characterRules: Schema.optionalKey(CharacterRulesSchema),
  minLength: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1024),
    ).annotate({ description: 'Minimum number of characters a password must contain' }),
  ),
  rejectDictionaryWords: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines whether a password must NOT contain word(s) from a dictionary',
    }),
  ),
  rejectKeyboardPatterns: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
    }),
  ),
  rejectUserInfo: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
    }),
  ),
})
  .annotate({ description: 'Request model for updating shares password policies' })
  .annotate({ identifier: 'UpdateSharesPasswordPolicies' })

export type UpdateSharesPasswordPolicies = Schema.Schema.Type<
  typeof UpdateSharesPasswordPoliciesSchema
>

export const UpdatePasswordPoliciesConfigSchema = Schema.Struct({
  encryptionPasswordPolicies: Schema.optionalKey(UpdateEncryptionPasswordPoliciesSchema),
  loginPasswordPolicies: Schema.optionalKey(UpdateLoginPasswordPoliciesSchema),
  sharesPasswordPolicies: Schema.optionalKey(UpdateSharesPasswordPoliciesSchema),
})
  .annotate({ description: 'Request model for updating a set of password policies' })
  .annotate({ identifier: 'UpdatePasswordPoliciesConfig' })

export type UpdatePasswordPoliciesConfig = Schema.Schema.Type<
  typeof UpdatePasswordPoliciesConfigSchema
>

export const UpdateRoomRequestSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name' })),
  notes: Schema.optionalKey(
    Schema.String.annotate({ description: 'User notes\n\nUse empty string to remove.' }),
  ),
  quota: Schema.optionalKey(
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
      .annotate({ description: 'Quota in byte' }),
  ),
  timestampCreation: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: '&#128640; Since v4.22.0\n\nTime the node was created on external file system',
    }),
  ),
  timestampModification: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system',
    }),
  ),
})
  .annotate({ description: "Request model for updating room's metadata" })
  .annotate({ identifier: 'UpdateRoomRequest' })

export type UpdateRoomRequest = Schema.Schema.Type<typeof UpdateRoomRequestSchema>

export const UpdateRoomWebhookRequestSchema = Schema.Struct({
  items: Schema.Array(RoomWebhookAssignmentSchema).annotate({
    description: 'Assign a webhook to a room to use it for node actions within the room ',
  }),
})
  .annotate({ description: 'Request model for handling webhook assignments' })
  .annotate({ identifier: 'UpdateRoomWebhookRequest' })

export type UpdateRoomWebhookRequest = Schema.Schema.Type<typeof UpdateRoomWebhookRequestSchema>

export const UpdateSubscriptionsBulkRequestSchema = Schema.Struct({
  isSubscribed: Schema.Boolean.annotate({
    description: 'Creates or deletes a subscription on each item in an array of objects.',
  }),
  objectIds: Schema.Array(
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
      .annotate({ description: 'List of ids' }),
  ).annotate({ description: 'List of ids' }),
})
  .annotate({ description: 'Request model for updating subscriptions' })
  .annotate({ identifier: 'UpdateSubscriptionsBulkRequest' })

export type UpdateSubscriptionsBulkRequest = Schema.Schema.Type<
  typeof UpdateSubscriptionsBulkRequestSchema
>

export const UpdateSyslogConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is syslog enabled?' })),
  host: Schema.optionalKey(Schema.String.annotate({ description: 'Syslog server (IP or FQDN)' })),
  logIpEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Determines whether user’s IP address is logged.' }),
  ),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Syslog server port' }),
  ),
  protocol: Schema.optionalKey(
    Schema.Literals(['TCP', 'UDP']).annotate({
      description: 'Protocol to connect to syslog server',
    }),
  ),
})
  .annotate({ description: 'Request model for updating syslog settings' })
  .annotate({ identifier: 'UpdateSyslogConfig' })

export type UpdateSyslogConfig = Schema.Schema.Type<typeof UpdateSyslogConfigSchema>

export const UpdateSystemDefaultsSchema = Schema.Struct({
  downloadShareDefaultExpirationPeriod: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Default expiration period for Download Shares in days.',
    }),
  ),
  fileDefaultExpirationPeriod: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Default expiration period for all uploaded files in days.',
    }),
  ),
  languageDefault: Schema.optionalKey(
    Schema.String.annotate({ description: 'Define which language should be default.' }),
  ),
  nonmemberViewerDefault: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '&#128640; Since v4.12.0\n\nDefines if new users get the role Non Member Viewer by default',
    }),
  ),
  uploadShareDefaultExpirationPeriod: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Default expiration period for Upload Shares in days.',
    }),
  ),
})
  .annotate({ description: 'Request model for updating system defaults' })
  .annotate({ identifier: 'UpdateSystemDefaults' })

export type UpdateSystemDefaults = Schema.Schema.Type<typeof UpdateSystemDefaultsSchema>

export const UpdateUploadShareRequestSchema = Schema.Struct({
  defaultCountry: Schema.optionalKey(
    Schema.String.annotate({ description: 'Country shorthand symbol (cf. ISO 3166-2)' }),
  ),
  expiration: Schema.optionalKey(ObjectExpirationSchema),
  filesExpiryPeriod: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of days after which uploaded files expire',
    }),
  ),
  internalNotes: Schema.optionalKey(
    Schema.String.annotate({ description: '&#128640; Since v4.11.0\n\nInternal notes' }),
  ),
  maxSize: Schema.optionalKey(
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
      .annotate({ description: 'Maximal total size of uploaded files (in bytes)' }),
  ),
  maxSlots: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximal amount of files to upload',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Alias name' })),
  notes: Schema.optionalKey(Schema.String.annotate({ description: 'User notes' })),
  notifyCreator: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '&#128679; Deprecated since v4.20.0\n\nNotify creator on every upload.',
      jsonSchemaDeprecated: true,
    }),
  ),
  password: Schema.optionalKey(Schema.String.annotate({ description: 'Password' })),
  receiverLanguage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Language tag for messages to receiver' }),
  ),
  resetFilesExpiryPeriod: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Set 'true' to reset 'filesExpiryPeriod' for Upload Share",
    }),
  ),
  resetMaxSize: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Set 'true' to reset 'maxSize' for Upload Share" }),
  ),
  resetMaxSlots: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Set 'true' to reset 'maxSlots' for Upload Share" }),
  ),
  resetPassword: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Set 'true' to reset 'password' for Upload Share." }),
  ),
  showCreatorName: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Show creator first and last name.' }),
  ),
  showCreatorUsername: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Show creator email address.' }),
  ),
  showUploadedFiles: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow display of already uploaded files' }),
  ),
  textMessageRecipients: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'List of recipient FQTNs\n\nE.123 / E.164 Format' }),
    ).annotate({ description: 'List of recipient FQTNs\n\nE.123 / E.164 Format' }),
  ),
})
  .annotate({ description: 'Request model for updating an Upload Share' })
  .annotate({ identifier: 'UpdateUploadShareRequest' })

export type UpdateUploadShareRequest = Schema.Schema.Type<typeof UpdateUploadShareRequestSchema>

export const UpdateUploadSharesBulkRequestSchema = Schema.Struct({
  expiration: Schema.optionalKey(ObjectExpirationSchema),
  filesExpiryPeriod: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of days after which uploaded files expire',
    }),
  ),
  maxSize: Schema.optionalKey(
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
      .annotate({ description: 'Maximal total size of uploaded files (in bytes)' }),
  ),
  maxSlots: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximal amount of files to upload',
    }),
  ),
  objectIds: Schema.Array(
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
      .annotate({ description: 'List of ids' }),
  ).annotate({ description: 'List of ids' }),
  resetFilesExpiryPeriod: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Set 'true' to reset 'filesExpiryPeriod' for Upload Share",
    }),
  ),
  resetMaxSize: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Set 'true' to reset 'maxSize' for Upload Share" }),
  ),
  resetMaxSlots: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Set 'true' to reset 'maxSlots' for Upload Share" }),
  ),
  showCreatorName: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Show creator first and last name.' }),
  ),
  showCreatorUsername: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Show creator email address.' }),
  ),
  showUploadedFiles: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow display of already uploaded files' }),
  ),
})
  .annotate({ description: 'Request model for updating a list of Download Shares' })
  .annotate({ identifier: 'UpdateUploadSharesBulkRequest' })

export type UpdateUploadSharesBulkRequest = Schema.Schema.Type<
  typeof UpdateUploadSharesBulkRequestSchema
>

export const UpdateUserAccountRequestSchema = Schema.Struct({
  acceptEULA: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Accept EULA\n\nPresent, if EULA is system global active.\n\ncf. `GET system/config/settings/general` - `eulaEnabled`\n\nIf accepted can not be undone.',
    }),
  ),
  email: Schema.optionalKey(Schema.String.annotate({ description: 'Email ' })),
  firstName: Schema.optionalKey(Schema.String.annotate({ description: 'User first name' })),
  gender: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('n'))).annotate({
    description:
      '&#128679; Deprecated since v4.12.0\n\nGender\n\nDo NOT use `gender`! It will be ignored.',
    jsonSchemaDeprecated: true,
  }),
  language: Schema.optionalKey(
    Schema.String.annotate({ description: '&#128640; Since v4.20.0\n\nIETF language tag' }),
  ),
  lastName: Schema.optionalKey(Schema.String.annotate({ description: 'User last name' })),
  login: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.13.0\n\nUser login name',
      jsonSchemaDeprecated: true,
    }),
  ),
  phone: Schema.optionalKey(Schema.String.annotate({ description: 'Phone number' })),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.18.0\n\nJob title',
      jsonSchemaDeprecated: true,
    }),
  ),
  userName: Schema.optionalKey(
    Schema.String.annotate({ description: '&#128640; Since v4.13.0\n\nUsername' }),
  ),
})
  .annotate({ description: 'Request model for updating user account information' })
  .annotate({ identifier: 'UpdateUserAccountRequest' })

export type UpdateUserAccountRequest = Schema.Schema.Type<typeof UpdateUserAccountRequestSchema>

export const UserAuthDataUpdateRequestSchema = Schema.Struct({
  adConfigId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: "ID of the user's Active Directory.",
    }),
  ),
  login: Schema.optionalKey(Schema.String.annotate({ description: 'User login name' })),
  method: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Authentication method\n\n\n\nAuthentication methods:\n\n* `basic`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`',
    }),
  ),
  oidConfigId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: "ID of the user's OIDC provider.",
    }),
  ),
})
  .annotate({ description: 'User Authentication Data Update Request' })
  .annotate({ identifier: 'UserAuthDataUpdateRequest' })

export type UserAuthDataUpdateRequest = Schema.Schema.Type<typeof UserAuthDataUpdateRequestSchema>

export const UpdateUserRequestSchema = Schema.Struct({
  authData: Schema.optionalKey(UserAuthDataUpdateRequestSchema),
  authMethods: Schema.optionalKey(
    Schema.Array(UserAuthMethodSchema).annotate({
      description:
        '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
      jsonSchemaDeprecated: true,
    }),
  ),
  email: Schema.optionalKey(Schema.String.annotate({ description: 'Email ' })),
  expiration: Schema.optionalKey(ObjectExpirationSchema),
  firstName: Schema.optionalKey(Schema.String.annotate({ description: 'User first name' })),
  gender: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('n'))).annotate({
    description:
      '&#128679; Deprecated since v4.12.0\n\nGender\n\nDo NOT use `gender`! It will be ignored.',
    jsonSchemaDeprecated: true,
  }),
  isLocked: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'User is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nUser is locked and can not login anymore.',
  }),
  lastName: Schema.optionalKey(Schema.String.annotate({ description: 'User last name' })),
  lockStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '&#128679; Deprecated since v4.7.0\n\nUser lock status:\n\n* `0` - locked\n\n* `1` - Web access allowed\n\n* `2` - Web and mobile access allowed\n\n\n\nPlease use `isLocked` instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  mfaConfig: Schema.optionalKey(MfaConfigSchema),
  phone: Schema.optionalKey(Schema.String.annotate({ description: 'Phone number' })),
  receiverLanguage: Schema.optionalKey(
    Schema.String.annotate({ description: 'IETF language tag' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.18.0\n\nJob title',
      jsonSchemaDeprecated: true,
    }),
  ),
  userName: Schema.optionalKey(
    Schema.String.annotate({ description: '&#128640; Since v4.13.0\n\nUsername' }),
  ),
})
  .annotate({ description: "Request model for updating user's metadata" })
  .annotate({ identifier: 'UpdateUserRequest' })

export type UpdateUserRequest = Schema.Schema.Type<typeof UpdateUserRequestSchema>

export const UpdateWebhookRequestSchema = Schema.Struct({
  eventTypeNames: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'List of names of event types' })).annotate({
      description: 'List of names of event types',
    }),
  ),
  isEnabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is enabled' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name' })),
  secret: Schema.optionalKey(
    Schema.String.annotate({ description: 'Secret; used for event message signatures' }),
  ),
  triggerExampleEvent: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If set to true, an example event is being created' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL (must begin with the `HTTPS` scheme)' }),
  ),
})
  .annotate({ description: 'Request model for updating a webhook' })
  .annotate({ identifier: 'UpdateWebhookRequest' })

export type UpdateWebhookRequest = Schema.Schema.Type<typeof UpdateWebhookRequestSchema>

export const UploadShareSchema = Schema.Struct({
  accessKey: Schema.String.annotate({ description: 'Share access key to generate secure link' }),
  cntFiles: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total amount of existing files uploaded with this share.',
    }),
  ),
  cntUploads: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total amount of uploads conducted with this share.',
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation date' }),
  createdBy: UserInfoSchema,
  dataUrl: Schema.optionalKey(Schema.String.annotate({ description: 'Upload Share URL' })),
  expireAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Expiration date' }),
  ),
  filesExpiryPeriod: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of days after which uploaded files expire',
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
    .annotate({ description: 'Share ID' }),
  internalNotes: Schema.optionalKey(
    Schema.String.annotate({ description: '&#128640; Since v4.11.0\n\nInternal notes' }),
  ),
  isEncrypted: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Encryption state' })),
  isProtected: Schema.Boolean.annotate({ description: 'Is share protected by password' }),
  maxSize: Schema.optionalKey(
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
      .annotate({ description: 'Maximal total size of uploaded files (in bytes)' }),
  ),
  maxSlots: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximal amount of files to upload',
    }),
  ),
  name: Schema.String.annotate({ description: 'Alias name' }),
  notes: Schema.optionalKey(Schema.String.annotate({ description: 'User notes' })),
  notifyCreator: Schema.Boolean.annotate({
    description: '&#128679; Deprecated since v4.20.0\n\nNotify creator on every upload.',
    jsonSchemaDeprecated: true,
  }),
  recipients: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient email addresses',
      jsonSchemaDeprecated: true,
    }),
  ),
  showCreatorName: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '&#128640; Since v4.11.0\n\nShow creator first and last name.',
    }),
  ),
  showCreatorUsername: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '&#128640; Since v4.11.0\n\nShow creator email address.',
    }),
  ),
  showUploadedFiles: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow display of already uploaded files' }),
  ),
  smsRecipients: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient MSISDNs',
      jsonSchemaDeprecated: true,
    }),
  ),
  targetId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Target room or folder ID' }),
  targetPath: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path to shared upload node' }),
  ),
  targetType: Schema.optionalKey(Schema.String.annotate({ description: 'Node type' })),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Modification date' }),
  ),
  updatedBy: Schema.optionalKey(UserInfoSchema),
})
  .annotate({ description: 'Upload Share information' })
  .annotate({ identifier: 'UploadShare' })

export type UploadShare = Schema.Schema.Type<typeof UploadShareSchema>

export const UploadShareLinkEmailSchema = Schema.Struct({
  body: Schema.String.annotate({ description: 'Notification email content' }),
  receiverLanguage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Language tag for messages to receiver' }),
  ),
  recipients: Schema.Array(
    Schema.String.annotate({ description: 'List of recipient email addresses' }),
  ).annotate({ description: 'List of recipient email addresses' }),
})
  .annotate({ description: 'Request model for sending an email of an Upload Share link' })
  .annotate({ identifier: 'UploadShareLinkEmail' })

export type UploadShareLinkEmail = Schema.Schema.Type<typeof UploadShareLinkEmailSchema>

export const UploadShareListSchema = Schema.Struct({
  items: Schema.Array(UploadShareSchema).annotate({ description: 'List of Upload Shares' }),
  range: RangeSchema,
})
  .annotate({ description: 'List of Upload Shares' })
  .annotate({ identifier: 'UploadShareList' })

export type UploadShareList = Schema.Schema.Type<typeof UploadShareListSchema>

export const UserAttributesSchema = Schema.Struct({
  items: Schema.Array(KeyValueEntrySchema).annotate({ description: 'List of key-value pairs' }),
})
  .annotate({
    description: 'User custom attributes (list of key-value pairs)',
    jsonSchemaDeprecated: true,
  })
  .annotate({ identifier: 'UserAttributes' })

export type UserAttributes = Schema.Schema.Type<typeof UserAttributesSchema>

export const UserGroupSchema = Schema.Struct({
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
    .annotate({ description: 'Unique identifier for the group' }),
  isMember: Schema.Boolean.annotate({
    description: 'Determines whether user is a member of the group or not',
  }),
  name: Schema.String.annotate({ description: 'Group name' }),
})
  .annotate({ description: 'Group information' })
  .annotate({ identifier: 'UserGroup' })

export type UserGroup = Schema.Schema.Type<typeof UserGroupSchema>

export const UserAccountSchema = Schema.Struct({
  authData: UserAuthDataSchema,
  authMethods: Schema.optionalKey(
    Schema.Array(UserAuthMethodSchema).annotate({
      description:
        '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
      jsonSchemaDeprecated: true,
    }),
  ),
  email: Schema.optionalKey(Schema.String.annotate({ description: 'Email ' })),
  expireAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Expiration date' }),
  ),
  firstName: Schema.String.annotate({ description: 'User first name' }),
  gender: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('n'))).annotate({
    description: '&#128679; Deprecated since v4.12.0\n\nGender',
    jsonSchemaDeprecated: true,
  }),
  hasManageableRooms: Schema.Boolean.annotate({ description: 'User has manageable rooms' }),
  homeRoomId: Schema.optionalKey(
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
      .annotate({ description: 'Homeroom ID' }),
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
    .annotate({ description: 'Unique identifier for the user' }),
  isEncryptionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'User has generated private key.\n\nPossible if client-side encryption is active for this customer',
    }),
  ),
  isLocked: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'User is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nUser is locked and can not login anymore.',
  }),
  language: Schema.String.annotate({ description: '&#128640; Since v4.20.0\n\nIETF language tag' }),
  lastLoginFailAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last failed logon date' }),
  ),
  lastLoginFailIp: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.6.0\n\nLast failed logon IP address',
      jsonSchemaDeprecated: true,
    }),
  ),
  lastLoginSuccessAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last successful logon date' }),
  ),
  lastLoginSuccessIp: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.6.0\n\nLast successful logon IP address',
      jsonSchemaDeprecated: true,
    }),
  ),
  lastName: Schema.String.annotate({ description: 'User last name' }),
  lockStatus: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      '&#128679; Deprecated since v4.7.0\n\nUser lock status:\n\n* `0` - locked\n\n* `1` - Web access allowed\n\n* `2` - Web and mobile access allowed\n\n\n\nPlease use `isLocked` instead.',
    jsonSchemaDeprecated: true,
  }),
  login: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.13.0\n\nUser login name',
      jsonSchemaDeprecated: true,
    }),
  ),
  mustSetEmail: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      '&#128640; Since v4.13.0\n\nIf `true`, the user must set the `email` at the first login.',
  }),
  needsToAcceptEULA: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'User has accepted EULA.\n\nPresent, if EULA is system global active.\n\ncf. `GET system/config/settings/general` - `eulaEnabled`',
    }),
  ),
  needsToChangePassword: Schema.Boolean.annotate({
    description:
      '&#128679; Deprecated since v4.13.0\n\nDetermines whether user has to change his / her password',
    jsonSchemaDeprecated: true,
  }),
  needsToChangeUserName: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      '&#128679; Deprecated since v4.13.0\n\nIf `true`, the user must change the `userName` at the first login.',
    jsonSchemaDeprecated: true,
  }),
  phone: Schema.optionalKey(Schema.String.annotate({ description: 'Phone number' })),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.18.0\n\nJob title',
      jsonSchemaDeprecated: true,
    }),
  ),
  userAttributes: Schema.optionalKey(UserAttributesSchema),
  userGroups: Schema.optionalKey(
    Schema.Array(UserGroupSchema).annotate({ description: 'All groups the user is member of' }),
  ),
  userName: Schema.String.annotate({ description: '&#128640; Since v4.13.0\n\nUsername' }),
  userRoles: RoleListSchema,
})
  .annotate({ description: 'User information' })
  .annotate({ identifier: 'UserAccount' })

export type UserAccount = Schema.Schema.Type<typeof UserAccountSchema>

export const UserDataSchema = Schema.Struct({
  authData: UserAuthDataSchema,
  authMethods: Schema.optionalKey(
    Schema.Array(UserAuthMethodSchema).annotate({
      description:
        '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
      jsonSchemaDeprecated: true,
    }),
  ),
  avatarUuid: Schema.String.annotate({ description: '&#128640; Since v4.11.0\n\nAvatar UUID' }),
  email: Schema.optionalKey(Schema.String.annotate({ description: 'Email ' })),
  expireAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Expiration date' }),
  ),
  firstName: Schema.String.annotate({ description: 'User first name' }),
  gender: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('n'))).annotate({
    description: '&#128679; Deprecated since v4.12.0\n\nGender',
    jsonSchemaDeprecated: true,
  }),
  hasManageableRooms: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'User has manageable rooms' }),
  ),
  homeRoomId: Schema.optionalKey(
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
      .annotate({ description: 'Homeroom ID' }),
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
    .annotate({ description: 'Unique identifier for the user' }),
  isEncryptionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'User has generated private key.\n\nPossible if client-side encryption is active for this customer',
    }),
  ),
  isLocked: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'User is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nUser is locked and can not login anymore.',
  }),
  isMfaEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines whether multi-factor authentication is enabled',
    }),
  ),
  isMfaEnforced: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines whether multi-factor authentication is enforced',
    }),
  ),
  lastLoginSuccessAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last successful logon date' }),
  ),
  lastName: Schema.String.annotate({ description: 'User last name' }),
  lockStatus: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      '&#128679; Deprecated since v4.7.0\n\nUser lock status:\n\n* `0` - locked\n\n* `1` - Web access allowed\n\n* `2` - Web and mobile access allowed\n\n\n\nPlease use `isLocked` instead.',
    jsonSchemaDeprecated: true,
  }),
  login: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.13.0\n\nUser login name',
      jsonSchemaDeprecated: true,
    }),
  ),
  phone: Schema.optionalKey(Schema.String.annotate({ description: 'Phone number' })),
  publicKeyContainer: Schema.optionalKey(PublicKeyContainerSchema),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.18.0\n\nJob title',
      jsonSchemaDeprecated: true,
    }),
  ),
  userAttributes: Schema.optionalKey(UserAttributesSchema),
  userName: Schema.String.annotate({ description: '&#128640; Since v4.13.0\n\nUsername' }),
  userRoles: Schema.optionalKey(RoleListSchema),
})
  .annotate({ description: 'User information' })
  .annotate({ identifier: 'UserData' })

export type UserData = Schema.Schema.Type<typeof UserDataSchema>

export const UserFileKeySetRequestSchema = Schema.Struct({
  fileId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'File ID' }),
  fileKey: FileKeySchema,
  userId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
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
    .annotate({ description: 'Unique identifier for the user' }),
})
  .annotate({ description: 'Request model for setting a user file key' })
  .annotate({ identifier: 'UserFileKeySetRequest' })

export type UserFileKeySetRequest = Schema.Schema.Type<typeof UserFileKeySetRequestSchema>

export const UserFileKeySetBatchRequestSchema = Schema.Struct({
  items: Schema.Array(UserFileKeySetRequestSchema).annotate({
    description: 'List of user file keys',
  }),
})
  .annotate({ description: 'List of request models for setting a user file key(s)' })
  .annotate({ identifier: 'UserFileKeySetBatchRequest' })

export type UserFileKeySetBatchRequest = Schema.Schema.Type<typeof UserFileKeySetBatchRequestSchema>

export const UserGroupListSchema = Schema.Struct({
  items: Schema.Array(UserGroupSchema).annotate({ description: 'List of user-group mappings' }),
  range: RangeSchema,
})
  .annotate({ description: 'List of groups' })
  .annotate({ identifier: 'UserGroupList' })

export type UserGroupList = Schema.Schema.Type<typeof UserGroupListSchema>

export const UserIdsSchema = Schema.Struct({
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
      )
      .annotate({ description: 'List of user IDs' }),
  ).annotate({ description: 'List of user IDs' }),
})
  .annotate({ description: 'User IDs' })
  .annotate({ identifier: 'UserIds' })

export type UserIds = Schema.Schema.Type<typeof UserIdsSchema>

export const UserItemSchema = Schema.Struct({
  avatarUuid: Schema.String.annotate({ description: '&#128640; Since v4.11.0\n\nAvatar UUID' }),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Creation date' }),
  ),
  email: Schema.optionalKey(Schema.String.annotate({ description: 'Email ' })),
  expireAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Expiration date' }),
  ),
  firstName: Schema.String.annotate({ description: 'User first name' }),
  gender: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('n'))).annotate({
    description: '&#128679; Deprecated since v4.12.0\n\nGender',
    jsonSchemaDeprecated: true,
  }),
  hasManageableRooms: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '&#128679; Deprecated since v4.27.0\n\nUser has manageable rooms',
      jsonSchemaDeprecated: true,
    }),
  ),
  homeRoomId: Schema.optionalKey(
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
      .annotate({ description: 'Homeroom ID' }),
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
    .annotate({ description: 'Unique identifier for the user' }),
  isEncryptionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'User has generated private key.\n\nPossible if client-side encryption is active for this customer',
    }),
  ),
  isLocked: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'User is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nUser is locked and can not login anymore.',
  }),
  lastLoginSuccessAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last successful logon date' }),
  ),
  lastName: Schema.String.annotate({ description: 'User last name' }),
  lockStatus: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      '&#128679; Deprecated since v4.7.0\n\nUser lock status:\n\n* `0` - locked\n\n* `1` - Web access allowed\n\n* `2` - Web and mobile access allowed\n\n\n\nPlease use `isLocked` instead.',
    jsonSchemaDeprecated: true,
  }),
  login: Schema.String.annotate({
    description: '&#128679; Deprecated since v4.13.0\n\nUser login name',
    jsonSchemaDeprecated: true,
  }),
  phone: Schema.optionalKey(Schema.String.annotate({ description: 'Phone number' })),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: '&#128679; Deprecated since v4.18.0\n\nJob title',
      jsonSchemaDeprecated: true,
    }),
  ),
  userAttributes: Schema.optionalKey(UserAttributesSchema),
  userName: Schema.String.annotate({ description: '&#128640; Since v4.13.0\n\nUsername' }),
  userRoles: Schema.optionalKey(RoleListSchema),
})
  .annotate({ description: 'User information' })
  .annotate({ identifier: 'UserItem' })

export type UserItem = Schema.Schema.Type<typeof UserItemSchema>

export const UserListSchema = Schema.Struct({
  items: Schema.Array(UserItemSchema).annotate({ description: 'List of users' }),
  range: RangeSchema,
})
  .annotate({ description: 'List of users' })
  .annotate({ identifier: 'UserList' })

export type UserList = Schema.Schema.Type<typeof UserListSchema>

export const UserMfaStatusResponseSchema = Schema.Struct({
  mfaEnforced: Schema.Boolean.annotate({
    description: 'Determines whether multi-factor authentication is enforced',
  }),
  mfaSetups: Schema.Array(MfaSetupStatusSchema).annotate({
    description: 'Information about the second factor authentication method setup by the user',
  }),
})
  .annotate({ description: "Contains information about the user's MFA status" })
  .annotate({ identifier: 'UserMfaStatusResponse' })

export type UserMfaStatusResponse = Schema.Schema.Type<typeof UserMfaStatusResponseSchema>

export const WebhookListSchema = Schema.Struct({
  items: Schema.Array(WebhookSchema).annotate({ description: 'List of webhooks' }),
  range: RangeSchema,
})
  .annotate({ description: 'List of webhooks' })
  .annotate({ identifier: 'WebhookList' })

export type WebhookList = Schema.Schema.Type<typeof WebhookListSchema>

export const ZipDownloadRequestSchema = Schema.Struct({
  nodeIds: Schema.Array(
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
      .annotate({ description: 'List of node IDs' }),
  ).annotate({ description: 'List of node IDs' }),
})
  .annotate({ description: 'Request model for ZIP download' })
  .annotate({ identifier: 'ZipDownloadRequest' })

export type ZipDownloadRequest = Schema.Schema.Type<typeof ZipDownloadRequestSchema>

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
