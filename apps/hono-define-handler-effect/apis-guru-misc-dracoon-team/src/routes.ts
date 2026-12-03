import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ActiveDirectorySchema = Schema.Struct({
  alias: Schema.String.annotate({
    description: 'Unique name for an Active Directory configuration',
  }),
  id: Schema.Number.check(Schema.isInt32()).annotate({ description: 'ID' }),
  isGlobalAvailable: Schema.Boolean.annotate({ description: 'Is available for all customers' }),
}).annotate({ description: 'Active Directory information' })

export type ActiveDirectory = Schema.Schema.Type<typeof ActiveDirectorySchema>

export const ActiveDirectoryAuthInfoSchema = Schema.Struct({
  items: Schema.Array(ActiveDirectorySchema).annotate({
    description: 'List of available Active Directories',
  }),
}).annotate({ description: 'List of Active Directories' })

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
}).annotate({ description: 'Active Directory configuration' })

export type ActiveDirectoryConfig = Schema.Schema.Type<typeof ActiveDirectoryConfigSchema>

export const ActiveDirectoryConfigListSchema = Schema.Struct({
  items: Schema.Array(ActiveDirectoryConfigSchema).annotate({
    description: 'List of Active Directory configurations',
  }),
}).annotate({ description: 'List of Active Directory configurations' })

export type ActiveDirectoryConfigList = Schema.Schema.Type<typeof ActiveDirectoryConfigListSchema>

export const AlgorithmVersionInfoSchema = Schema.Struct({
  description: Schema.String.annotate({ description: 'Algorithm description' }),
  status: Schema.Literals(['REQUIRED', 'DISCOURAGED']).annotate({
    description: 'Algorithm status\n\nDerived from preference value and threshold',
  }),
  version: Schema.String.annotate({ description: 'Algorithm version' }),
}).annotate({ description: 'Algorithm information' })

export type AlgorithmVersionInfo = Schema.Schema.Type<typeof AlgorithmVersionInfoSchema>

export const AlgorithmVersionInfoListSchema = Schema.Struct({
  fileKeyAlgorithms: Schema.Array(AlgorithmVersionInfoSchema).annotate({
    description: 'List of file key algorithms',
  }),
  keyPairAlgorithms: Schema.Array(AlgorithmVersionInfoSchema).annotate({
    description: 'List of key pair algorithms',
  }),
}).annotate({ description: 'Information of all available algorithms' })

export type AlgorithmVersionInfoList = Schema.Schema.Type<typeof AlgorithmVersionInfoListSchema>

export const KeyValueEntrySchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'Entry key' }),
  value: Schema.String.annotate({ description: 'Entry value' }),
}).annotate({ description: 'Key-value pair' })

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
}).annotate({ description: 'Range information' })

export type Range = Schema.Schema.Type<typeof RangeSchema>

export const AttributesResponseSchema = Schema.Struct({
  items: Schema.Array(KeyValueEntrySchema).annotate({ description: 'List of key-value pairs' }),
  range: RangeSchema,
}).annotate({ description: 'Ranged list of attributes' })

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
}).annotate({ description: 'Audit node info' })

export type AuditNodeInfo = Schema.Schema.Type<typeof AuditNodeInfoSchema>

export const AuditNodeInfoResponseSchema = Schema.Struct({
  items: Schema.Array(AuditNodeInfoSchema).annotate({
    description: 'List of audit node info items',
  }),
  range: RangeSchema,
})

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
}).annotate({ description: 'Node permissions' })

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
}).annotate({ description: 'Audit user permissions report' })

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
}).annotate({ description: 'User information' })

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
}).annotate({ description: 'Audit node report' })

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
}).annotate({ description: 'Authentication method' })

export type AuthMethod = Schema.Schema.Type<typeof AuthMethodSchema>

export const AuthConfigSchema = Schema.Struct({
  authMethods: Schema.Array(AuthMethodSchema).annotate({
    description: 'List of authentication methods',
  }),
}).annotate({ description: 'Authentication settings' })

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
}).annotate({ description: 'Auth token restrictions' })

export type AuthTokenRestrictions = Schema.Schema.Type<typeof AuthTokenRestrictionsSchema>

export const AvatarSchema = Schema.Struct({
  avatarUri: Schema.String.annotate({ description: 'Avatar URI' }),
  avatarUuid: Schema.String.annotate({ description: 'Avatar UUID' }),
  isCustomAvatar: Schema.Boolean.annotate({
    description: 'Determines whether user updated his / her avatar with own image',
  }),
}).annotate({ description: 'User avatar information' })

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
}).annotate({ description: 'List of user IDs' })

export type ChangeGroupMembersRequest = Schema.Schema.Type<typeof ChangeGroupMembersRequestSchema>

export const ChangeNodeCommentRequestSchema = Schema.Struct({
  text: Schema.String.annotate({ description: 'Comment text' }),
}).annotate({ description: 'Request model for updating a node comment' })

export type ChangeNodeCommentRequest = Schema.Schema.Type<typeof ChangeNodeCommentRequestSchema>

export const ChangeUserPasswordRequestSchema = Schema.Struct({
  newPassword: Schema.String.annotate({ description: 'New password' }),
  oldPassword: Schema.String.annotate({ description: 'Old password' }),
}).annotate({ description: "Request model for updating user's password" })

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
}).annotate({ description: 'Password character rules' })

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
}).annotate({ description: 'Chunk upload response' })

export type ChunkUploadResponse = Schema.Schema.Type<typeof ChunkUploadResponseSchema>

export const ShareClassificationPoliciesSchema = Schema.Struct({
  classificationRequiresSharePassword: Schema.optionalKey(
    Schema.Literals([0, 1, 2, 3, 4]).annotate({
      description:
        '&#128640; Since v4.30.0\n\nMinimum classification that causes download shares to require a password. `0` means no password will be enforced.',
    }),
  ),
}).annotate({ description: 'Shares classification policies' })

export type ShareClassificationPolicies = Schema.Schema.Type<
  typeof ShareClassificationPoliciesSchema
>

export const ClassificationPoliciesConfigSchema = Schema.Struct({
  shareClassificationPolicies: Schema.optionalKey(ShareClassificationPoliciesSchema),
}).annotate({ description: 'Set of classification policies' })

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
}).annotate({ description: 'Node comment information' })

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const CommentListSchema = Schema.Struct({
  items: Schema.Array(CommentSchema).annotate({ description: 'List of node comments' }),
  range: RangeSchema,
}).annotate({ description: 'List of node comments' })

export type CommentList = Schema.Schema.Type<typeof CommentListSchema>

export const FileKeySchema = Schema.Struct({
  iv: Schema.String.annotate({ description: 'Initial vector' }),
  key: Schema.String.annotate({ description: 'Encryption key' }),
  tag: Schema.String.annotate({
    description: 'Authentication tag\n\n(needed with authenticated encryption)',
  }),
  version: Schema.String.annotate({ description: 'Version' }),
}).annotate({ description: 'File key information' })

export type FileKey = Schema.Schema.Type<typeof FileKeySchema>

export const S3FileUploadPartSchema = Schema.Struct({
  partEtag: Schema.String.annotate({ description: 'Corresponding part ETag' }),
  partNumber: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Corresponding part number',
  }),
}).annotate({ description: 'S3 file upload part information' })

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
}).annotate({ description: 'Request model for completing a S3 file upload' })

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
}).annotate({ description: 'User file key' })

export type UserFileKey = Schema.Schema.Type<typeof UserFileKeySchema>

export const CompleteS3ShareUploadRequestSchema = Schema.Struct({
  parts: Schema.Array(S3FileUploadPartSchema).annotate({
    description: 'List of S3 file upload parts',
  }),
  userFileKeyList: Schema.optionalKey(
    Schema.Array(UserFileKeySchema).annotate({ description: 'List of user file keys' }),
  ),
}).annotate({ description: 'Request model for completing a S3 file upload' })

export type CompleteS3ShareUploadRequest = Schema.Schema.Type<
  typeof CompleteS3ShareUploadRequestSchema
>

export const UserFileKeyListSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(UserFileKeySchema).annotate({ description: 'List of user file keys' }),
  ),
}).annotate({ description: 'Mandatory for encrypted shares', jsonSchemaDeprecated: true })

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
}).annotate({
  description:
    'The body must be empty if public upload token is used.\n\nThe `resolutionStrategy` in that case will be always `autorename`',
})

export type CompleteUploadRequest = Schema.Schema.Type<typeof CompleteUploadRequestSchema>

export const ConfigOptionListSchema = Schema.Struct({
  items: Schema.Array(KeyValueEntrySchema).annotate({ description: 'List of key-value pairs' }),
}).annotate({ description: 'List of key-value pairs' })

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
}).annotate({ description: 'Request model for configuring a room' })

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
}).annotate({ description: 'Copied node information' })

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
}).annotate({ description: 'Request model for copying nodes' })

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
}).annotate({ description: 'Request model for creating an Active Directory configuration' })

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
}).annotate({ description: 'Expiration information' })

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
}).annotate({ description: 'Private key container' })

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
}).annotate({ description: 'Public key container' })

export type PublicKeyContainer = Schema.Schema.Type<typeof PublicKeyContainerSchema>

export const UserKeyPairContainerSchema = Schema.Struct({
  privateKeyContainer: PrivateKeyContainerSchema,
  publicKeyContainer: PublicKeyContainerSchema,
}).annotate({ description: 'Key pair container' })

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
}).annotate({ description: 'Request model for creating a Download Share' })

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
}).annotate({ description: 'Request model for creating an upload channel' })

export type CreateFileUploadRequest = Schema.Schema.Type<typeof CreateFileUploadRequestSchema>

export const CreateFileUploadResponseSchema = Schema.Struct({
  token: Schema.String.annotate({ description: 'Upload token' }),
  uploadId: Schema.String.annotate({ description: 'Upload (channel) ID' }),
  uploadUrl: Schema.String.annotate({ description: '(public) Upload URL' }),
}).annotate({ description: 'Upload channel information' })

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
}).annotate({ description: 'Request model for creating a folder' })

export type CreateFolderRequest = Schema.Schema.Type<typeof CreateFolderRequestSchema>

export const CreateGroupRequestSchema = Schema.Struct({
  expiration: Schema.optionalKey(ObjectExpirationSchema),
  name: Schema.String.annotate({ description: 'Group name' }),
}).annotate({ description: 'Request model for creating a group' })

export type CreateGroupRequest = Schema.Schema.Type<typeof CreateGroupRequestSchema>

export const CreateKeyPairRequestSchema = Schema.Struct({
  previousPrivateKey: PrivateKeyContainerSchema,
  privateKeyContainer: PrivateKeyContainerSchema,
  publicKeyContainer: PublicKeyContainerSchema,
}).annotate({ description: 'Request model for creating a key pair' })

export type CreateKeyPairRequest = Schema.Schema.Type<typeof CreateKeyPairRequestSchema>

export const CreateNodeCommentRequestSchema = Schema.Struct({
  text: Schema.String.annotate({ description: 'Comment text' }),
}).annotate({ description: 'Request model for creating a node comment' })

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
}).annotate({ description: 'Request model for creating an OAuth client' })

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
}).annotate({ description: 'Request model for creating an OpenID Connect IDP configuration' })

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
}).annotate({ description: 'Request model for creating a room' })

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
}).annotate({ description: 'Request model for creating an upload channel' })

export type CreateShareUploadChannelRequest = Schema.Schema.Type<
  typeof CreateShareUploadChannelRequestSchema
>

export const CreateShareUploadChannelResponseSchema = Schema.Struct({
  uploadId: Schema.String.annotate({ description: 'Upload (channel) ID' }),
  uploadUrl: Schema.String.annotate({ description: '(public) Upload URL' }),
}).annotate({ description: 'Upload channel information' })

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
}).annotate({ description: 'Request model for creating an Upload Share' })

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
}).annotate({ description: 'User Authentication Data' })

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
}).annotate({ description: 'Authentication method', jsonSchemaDeprecated: true })

export type UserAuthMethod = Schema.Schema.Type<typeof UserAuthMethodSchema>

export const MfaConfigSchema = Schema.Struct({
  mfaEnforced: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'Multi-factor authentication configuration' })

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
}).annotate({ description: 'Request model for creating an user' })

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
}).annotate({ description: 'Request model for creating a webhook' })

export type CreateWebhookRequest = Schema.Schema.Type<typeof CreateWebhookRequestSchema>

export const CustomerAttributesSchema = Schema.Struct({
  items: Schema.Array(KeyValueEntrySchema).annotate({ description: 'List of customer attributes' }),
}).annotate({ description: 'List of customer attributes' })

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
}).annotate({ description: 'Customer information' })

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
}).annotate({ description: 'Customer information' })

export type CustomerData = Schema.Schema.Type<typeof CustomerDataSchema>

export const CustomerListSchema = Schema.Struct({
  items: Schema.Array(CustomerSchema).annotate({ description: 'List of customers' }),
  range: RangeSchema,
}).annotate({ description: 'List of customers' })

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
}).annotate({ description: 'Request model for setting the customer settings' })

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
}).annotate({ description: 'Customer settings' })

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
}).annotate({ description: 'Request model for deleting nodes from recycle bin' })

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
}).annotate({ description: 'Request model for deleting Download Shares' })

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
}).annotate({ description: 'Request model for deleting nodes' })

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
}).annotate({ description: 'Request model for deleting Upload Shares' })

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
}).annotate({ description: 'Deleted node information (Deleted node can be a folder or file)' })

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
}).annotate({ description: 'Deleted node information (Deleted node can be a folder or file)' })

export type DeletedNodeSummary = Schema.Schema.Type<typeof DeletedNodeSummarySchema>

export const DeletedNodeSummaryListSchema = Schema.Struct({
  items: Schema.Array(DeletedNodeSummarySchema).annotate({
    description: 'List of deleted nodes (summary)',
  }),
  range: RangeSchema,
}).annotate({ description: 'List of deleted nodes' })

export type DeletedNodeSummaryList = Schema.Schema.Type<typeof DeletedNodeSummaryListSchema>

export const DeletedNodeVersionsListSchema = Schema.Struct({
  items: Schema.Array(DeletedNodeSchema).annotate({ description: 'List of deleted nodes' }),
  range: RangeSchema,
}).annotate({ description: 'List of deleted versions of nodes' })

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
}).annotate({ description: 'Download Share information' })

export type DownloadShare = Schema.Schema.Type<typeof DownloadShareSchema>

export const DownloadShareLinkEmailSchema = Schema.Struct({
  body: Schema.String.annotate({ description: 'Notification email content' }),
  receiverLanguage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Language tag for messages to receiver' }),
  ),
  recipients: Schema.Array(
    Schema.String.annotate({ description: 'List of recipient email addresses' }),
  ).annotate({ description: 'List of recipient email addresses' }),
}).annotate({ description: 'Request model for sending an email of a Download Share link' })

export type DownloadShareLinkEmail = Schema.Schema.Type<typeof DownloadShareLinkEmailSchema>

export const DownloadShareListSchema = Schema.Struct({
  items: Schema.Array(DownloadShareSchema).annotate({ description: 'List of Download Shares' }),
  range: RangeSchema,
}).annotate({ description: 'List of Download Shares' })

export type DownloadShareList = Schema.Schema.Type<typeof DownloadShareListSchema>

export const DownloadTokenGenerateResponseSchema = Schema.Struct({
  downloadUrl: Schema.String.annotate({ description: 'Download URL' }),
}).annotate({ description: 'Download URL' })

export type DownloadTokenGenerateResponse = Schema.Schema.Type<
  typeof DownloadTokenGenerateResponseSchema
>

export const EmergencyMfaCodeResponseSchema = Schema.Struct({
  code: Schema.String.annotate({
    description: 'Emergency TOTP code which can be used instead of standard TOTP code',
  }),
}).annotate({ description: 'Emergency TOTP code' })

export type EmergencyMfaCodeResponse = Schema.Schema.Type<typeof EmergencyMfaCodeResponseSchema>

export const EnableCustomerEncryptionRequestSchema = Schema.Struct({
  dataSpaceRescueKey: UserKeyPairContainerSchema,
  enableCustomerEncryption: Schema.Boolean.annotate({
    description: 'Set `true` to enable encryption for this customer',
  }),
}).annotate({ description: 'Request model for enabling customer encryption' })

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
}).annotate({ description: 'Request model for handling encryption settings for a room' })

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
}).annotate({ description: 'Encryption states' })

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
}).annotate({ description: 'Encryption password policies' })

export type EncryptionPasswordPolicies = Schema.Schema.Type<typeof EncryptionPasswordPoliciesSchema>

export const ErrorResponseSchema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt32()).annotate({ description: 'HTTP status code' }),
  debugInfo: Schema.optionalKey(Schema.String.annotate({ description: 'Debug information' })),
  errorCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Internal error code' }),
  ),
  message: Schema.String.annotate({ description: 'HTTP status code description' }),
}).annotate({ description: 'Error information' })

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
}).annotate({ description: 'Event type information' })

export type EventType = Schema.Schema.Type<typeof EventTypeSchema>

export const EventTypeListSchema = Schema.Struct({
  items: Schema.Array(EventTypeSchema).annotate({ description: 'List of event types' }),
}).annotate({ description: 'List of event types' })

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
}).annotate({ description: 'Eventlog settings' })

export type EventlogConfig = Schema.Schema.Type<typeof EventlogConfigSchema>

export const FailoverServerSchema = Schema.Struct({
  failoverEnabled: Schema.Boolean.annotate({ description: 'RADIUS Failover Server is active' }),
  failoverIpAddress: Schema.String.annotate({
    description: 'RADIUS Failover Server IP Address\n\nRequired if failover server is enabled.',
  }),
  failoverPort: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'RADIUS Failover Server Port\n\nRequired if failover server is enabled.',
  }),
}).annotate({ description: 'Failover server information' })

export type FailoverServer = Schema.Schema.Type<typeof FailoverServerSchema>

export const FeatureSchema = Schema.Struct({
  featureId: Schema.Number.check(Schema.isInt32()).annotate({ description: 'ID' }),
  featureName: Schema.String.annotate({ description: 'Name' }),
  isAvailable: Schema.Boolean.annotate({ description: 'Is Available' }),
}).annotate({ description: 'Feature' })

export type Feature = Schema.Schema.Type<typeof FeatureSchema>

export const FeaturedOAuthClientSchema = Schema.Struct({
  isAvailable: Schema.Boolean.annotate({ description: 'Is Available' }),
  oauthClientName: Schema.optionalKey(Schema.String),
}).annotate({ description: 'OAuthClientInfo' })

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
}).annotate({ description: 'File key container' })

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
}).annotate({ description: 'File key information' })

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
}).annotate({ description: 'List of File Versions' })

export type FileVersion = Schema.Schema.Type<typeof FileVersionSchema>

export const FileVersionListSchema = Schema.Struct({
  items: Schema.Array(FileVersionSchema).annotate({ description: 'List of file versions' }),
  range: RangeSchema,
}).annotate({ description: 'List of File Versions' })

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
}).annotate({ description: 'First administrator user' })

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
}).annotate({ description: 'General settings' })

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
}).annotate({ description: 'General settings' })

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
}).annotate({ description: 'Request model for generating presigned URLs' })

export type GeneratePresignedUrlsRequest = Schema.Schema.Type<
  typeof GeneratePresignedUrlsRequestSchema
>

export const RightSchema = Schema.Struct({
  description: Schema.String.annotate({ description: 'Right description' }),
  id: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Unique identifier for the right',
  }),
  name: Schema.String.annotate({ description: 'Right (unique) name' }),
}).annotate({ description: 'Right information' })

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
}).annotate({ description: 'Role information' })

export type Role = Schema.Schema.Type<typeof RoleSchema>

export const RoleListSchema = Schema.Struct({
  items: Schema.Array(RoleSchema).annotate({ description: 'List of roles' }),
}).annotate({ description: 'List of roles' })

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
}).annotate({ description: 'Group information' })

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
}).annotate({ description: 'Group IDs' })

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
}).annotate({ description: 'Group information' })

export type GroupInfo = Schema.Schema.Type<typeof GroupInfoSchema>

export const GroupListSchema = Schema.Struct({
  items: Schema.Array(GroupSchema).annotate({ description: 'List of groups' }),
  range: RangeSchema,
}).annotate({ description: 'List of groups' })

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
}).annotate({ description: 'User information' })

export type GroupUser = Schema.Schema.Type<typeof GroupUserSchema>

export const GroupUserListSchema = Schema.Struct({
  items: Schema.Array(GroupUserSchema).annotate({ description: 'List of group-user mappings' }),
  range: RangeSchema,
}).annotate({ description: 'List of users' })

export type GroupUserList = Schema.Schema.Type<typeof GroupUserListSchema>

export const GuestUsersPoliciesConfigSchema = Schema.Struct({
  isInviteUsersEnabled: Schema.Boolean.annotate({
    description: 'Determines whether the invite of users to rooms is enabled.',
  }),
}).annotate({ description: 'Set of guest user policies' })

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
}).annotate({ description: 'Infrastructure properties' })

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
}).annotate({ description: 'Room information' })

export type LastAdminGroupRoom = Schema.Schema.Type<typeof LastAdminGroupRoomSchema>

export const LastAdminGroupRoomListSchema = Schema.Struct({
  items: Schema.Array(LastAdminGroupRoomSchema).annotate({
    description: 'List of last admin rooms',
  }),
}).annotate({ description: 'List of (last admin group) rooms' })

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
}).annotate({ description: 'Room information' })

export type LastAdminUserRoom = Schema.Schema.Type<typeof LastAdminUserRoomSchema>

export const LastAdminUserRoomListSchema = Schema.Struct({
  items: Schema.Array(LastAdminUserRoomSchema).annotate({
    description: 'List of last admin rooms',
  }),
}).annotate({ description: 'List of (last admin user) rooms' })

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
}).annotate({ description: 'Log event information' })

export type LogEvent = Schema.Schema.Type<typeof LogEventSchema>

export const LogEventListSchema = Schema.Struct({
  items: Schema.Array(LogEventSchema).annotate({ description: 'List of log events' }),
  range: RangeSchema,
}).annotate({ description: 'List of log events' })

export type LogEventList = Schema.Schema.Type<typeof LogEventListSchema>

export const LogOperationSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Operation type ID' }),
  isDeprecated: Schema.Boolean.annotate({
    description: 'Determines whether log operation is deprecated or not',
  }),
  name: Schema.String.annotate({ description: 'Operation name' }),
}).annotate({ description: 'Log operation' })

export type LogOperation = Schema.Schema.Type<typeof LogOperationSchema>

export const LogOperationListSchema = Schema.Struct({
  operationList: Schema.Array(LogOperationSchema).annotate({
    description: 'List of all log operations',
  }),
}).annotate({ description: 'List of log operations' })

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
}).annotate({ description: 'Password expiration information' })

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
}).annotate({ description: 'User lockout information' })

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
}).annotate({ description: 'Login password policies' })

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
}).annotate({ description: 'User credentials' })

export type LoginRequest = Schema.Schema.Type<typeof LoginRequestSchema>

export const LoginResponseSchema = Schema.Struct({
  token: Schema.String.annotate({ description: 'Authentication token' }),
}).annotate({ description: 'Authentication token' })

export type LoginResponse = Schema.Schema.Type<typeof LoginResponseSchema>

export const MfaPoliciesConfigSchema = Schema.Struct({
  isMfaEnforced: Schema.Boolean.annotate({
    description: 'Determines whether multi-factor authentication is enforced',
  }),
}).annotate({ description: 'Set of multi-factor authentication policies' })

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
}).annotate({ description: 'Contains the save-to-send-out information of a MFA-setup' })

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
})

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
}).annotate({ description: 'User ID and file ID mapping' })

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
}).annotate({ description: 'Public key information' })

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
}).annotate({ description: 'Missing keys information' })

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
}).annotate({ description: 'Moved node information' })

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
}).annotate({ description: 'Request model for moving nodes' })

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
}).annotate({ description: 'Request model for creating a customer' })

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
}).annotate({ description: 'Customer information' })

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
}).annotate({ description: 'Node information (Node can be a room, folder or file)' })

export type Node = Schema.Schema.Type<typeof NodeSchema>

export const NodeListSchema = Schema.Struct({
  items: Schema.Array(NodeSchema).annotate({ description: 'List of nodes' }),
  range: RangeSchema,
}).annotate({ description: 'List of nodes' })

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
}).annotate({ description: 'Parent node' })

export type NodeParent = Schema.Schema.Type<typeof NodeParentSchema>

export const NodeParentListSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(NodeParentSchema).annotate({ description: 'List of node parents' }),
  ),
}).annotate({ description: 'List of parent nodes' })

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
}).annotate({ description: 'Notification channel information' })

export type NotificationChannel = Schema.Schema.Type<typeof NotificationChannelSchema>

export const NotificationChannelActivationRequestSchema = Schema.Struct({
  channelId: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Channel ID' }),
  isEnabled: Schema.Boolean.annotate({ description: 'Determines whether channel is enabled' }),
}).annotate({ description: 'Request model for switching notification channel status' })

export type NotificationChannelActivationRequest = Schema.Schema.Type<
  typeof NotificationChannelActivationRequestSchema
>

export const NotificationChannelListSchema = Schema.Struct({
  items: Schema.Array(NotificationChannelSchema).annotate({
    description: 'List of notification channels',
  }),
}).annotate({ description: 'List of notification channels' })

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
}).annotate({ description: 'Notification configuration information' })

export type NotificationConfig = Schema.Schema.Type<typeof NotificationConfigSchema>

export const NotificationConfigChangeRequestSchema = Schema.Struct({
  channelIds: Schema.Array(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'List of notification channel IDs.\n\nLeave empty to disable notifications.',
    }),
  ).annotate({
    description: 'List of notification channel IDs.\n\nLeave empty to disable notifications.',
  }),
}).annotate({ description: 'Request model for updating notification configuration' })

export type NotificationConfigChangeRequest = Schema.Schema.Type<
  typeof NotificationConfigChangeRequestSchema
>

export const NotificationConfigListSchema = Schema.Struct({
  items: Schema.Array(NotificationConfigSchema).annotate({
    description: 'List of notification configurations',
  }),
}).annotate({ description: 'List of notification configurations' })

export type NotificationConfigList = Schema.Schema.Type<typeof NotificationConfigListSchema>

export const NotificationScopeSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Scope ID' }),
  name: Schema.String.annotate({ description: 'Name' }),
}).annotate({ description: 'Notification scope information' })

export type NotificationScope = Schema.Schema.Type<typeof NotificationScopeSchema>

export const NotificationScopeListSchema = Schema.Struct({
  items: Schema.Array(NotificationScopeSchema).annotate({
    description: 'List of notification scopes',
  }),
}).annotate({ description: 'List of notification scopes' })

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
}).annotate({ description: 'OAuth client approval information' })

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
}).annotate({ description: 'OAuth authorization' })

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
}).annotate({ description: 'OAuth client information' })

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
}).annotate({ description: 'OpenID Connect provider information' })

export type OpenIdProvider = Schema.Schema.Type<typeof OpenIdProviderSchema>

export const OpenIdAuthInfoSchema = Schema.Struct({
  items: Schema.Array(OpenIdProviderSchema).annotate({
    description: 'List of available OpenID Connect identity providers',
  }),
}).annotate({ description: 'List of OpenID Connect providers' })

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
}).annotate({ description: 'OpenID Connect IDP configuration' })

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
}).annotate({ description: 'Shares password policies' })

export type SharesPasswordPolicies = Schema.Schema.Type<typeof SharesPasswordPoliciesSchema>

export const PasswordPoliciesConfigSchema = Schema.Struct({
  encryptionPasswordPolicies: Schema.optionalKey(EncryptionPasswordPoliciesSchema),
  loginPasswordPolicies: Schema.optionalKey(LoginPasswordPoliciesSchema),
  sharesPasswordPolicies: Schema.optionalKey(SharesPasswordPoliciesSchema),
}).annotate({ description: 'Set of password policies' })

export type PasswordPoliciesConfig = Schema.Schema.Type<typeof PasswordPoliciesConfigSchema>

export const ViolatedPasswordPolicySchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Message from password validator' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the violated password policy' }),
  ),
}).annotate({ description: 'Violated password policy information' })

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
}).annotate({ description: 'List of violated password policies' })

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
}).annotate({ description: 'Pending assignment information' })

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
}).annotate({ description: 'Pending group information', jsonSchemaDeprecated: true })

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
}).annotate({ description: 'Pending user information', jsonSchemaDeprecated: true })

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
}).annotate({ description: 'Pending assignment information' })

export type PendingAssignmentData = Schema.Schema.Type<typeof PendingAssignmentDataSchema>

export const PendingAssignmentListSchema = Schema.Struct({
  items: Schema.Array(PendingAssignmentDataSchema).annotate({
    description: 'List of pending assignment information',
  }),
  range: Schema.optionalKey(RangeSchema),
}).annotate({ description: 'List of pending assignments' })

export type PendingAssignmentList = Schema.Schema.Type<typeof PendingAssignmentListSchema>

export const PendingAssignmentsRequestSchema = Schema.Struct({
  items: Schema.Array(PendingAssignmentSchema).annotate({
    description: 'List of pending assignments',
  }),
}).annotate({ description: 'Request model for handling pending assignments' })

export type PendingAssignmentsRequest = Schema.Schema.Type<typeof PendingAssignmentsRequestSchema>

export const PresignedUrlSchema = Schema.Struct({
  partNumber: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Corresponding part number',
  }),
  url: Schema.String.annotate({ description: 'S3 presigned URL' }),
}).annotate({ description: 'Presigned URL information' })

export type PresignedUrl = Schema.Schema.Type<typeof PresignedUrlSchema>

export const PresignedUrlListSchema = Schema.Struct({
  urls: Schema.Array(PresignedUrlSchema).annotate({ description: 'List of S3 presigned URLs' }),
}).annotate({ description: 'List of generated presigned URLs' })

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
}).annotate({ description: 'ProductPackageResponse' })

export type ProductPackageResponse = Schema.Schema.Type<typeof ProductPackageResponseSchema>

export const ProductPackageResponseListSchema = Schema.Struct({
  packages: Schema.Array(ProductPackageResponseSchema).annotate({ description: 'Packages' }),
}).annotate({ description: 'ProductPackageResponseList' })

export type ProductPackageResponseList = Schema.Schema.Type<typeof ProductPackageResponseListSchema>

export const ProfileAttributesSchema = Schema.Struct({
  items: Schema.Array(KeyValueEntrySchema).annotate({ description: 'List of key-value pairs' }),
  range: RangeSchema,
}).annotate({ description: 'User profile attributes' })

export type ProfileAttributes = Schema.Schema.Type<typeof ProfileAttributesSchema>

export const ProfileAttributesRequestSchema = Schema.Struct({
  items: Schema.Array(KeyValueEntrySchema).annotate({ description: 'List of key-value pairs' }),
}).annotate({ description: 'Request model for setting user profile attributes' })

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
}).annotate({ description: 'Download Share information' })

export type PublicDownloadShare = Schema.Schema.Type<typeof PublicDownloadShareSchema>

export const PublicDownloadTokenGenerateRequestSchema = Schema.Struct({
  password: Schema.optionalKey(
    Schema.String.annotate({ description: 'Password (only for password-protected shares)' }),
  ),
}).annotate({ description: 'Request model for generating download URL' })

export type PublicDownloadTokenGenerateRequest = Schema.Schema.Type<
  typeof PublicDownloadTokenGenerateRequestSchema
>

export const PublicDownloadTokenGenerateResponseSchema = Schema.Struct({
  downloadUrl: Schema.optionalKey(Schema.String.annotate({ description: 'Download URL' })),
}).annotate({ description: 'Download URL' })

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
}).annotate({ description: 'File information' })

export type PublicUploadedFileData = Schema.Schema.Type<typeof PublicUploadedFileDataSchema>

export const UserUserPublicKeyListSchema = Schema.Struct({
  items: Schema.Array(UserUserPublicKeySchema).annotate({
    description: 'List of user public keys',
  }),
}).annotate({ description: 'List of user public keys' })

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
}).annotate({ description: 'Upload Share information' })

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
}).annotate({ description: 'RADIUS challenge reply' })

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
}).annotate({ description: 'RADIUS configuration' })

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
}).annotate({ description: 'Request model for creating a RADIUS configuration' })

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
}).annotate({ description: 'Request model for updating a RADIUS configuration' })

export type RadiusConfigUpdateRequest = Schema.Schema.Type<typeof RadiusConfigUpdateRequestSchema>

export const RecoverUserNameRequestSchema = Schema.Struct({
  creatorLanguage: Schema.optionalKey(Schema.String.annotate({ description: 'IETF language tag' })),
  email: Schema.String.annotate({ description: 'Email ' }),
}).annotate({ description: 'Recover usernames for email' })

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
}).annotate({ description: "Request model for reseting user's login password" })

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
}).annotate({ description: 'Password reset information' })

export type ResetPasswordTokenValidateResponse = Schema.Schema.Type<
  typeof ResetPasswordTokenValidateResponseSchema
>

export const ResetPasswordWithTokenRequestSchema = Schema.Struct({
  password: Schema.String.annotate({ description: 'New password' }),
}).annotate({ description: 'New password' })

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
}).annotate({ description: 'Request model for restoring deleted nodes' })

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
}).annotate({ description: 'Group information' })

export type RoleGroup = Schema.Schema.Type<typeof RoleGroupSchema>

export const RoleGroupListSchema = Schema.Struct({
  items: Schema.Array(RoleGroupSchema).annotate({ description: 'List of role-group mappings' }),
  range: RangeSchema,
}).annotate({ description: 'List of groups with assigned role' })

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
}).annotate({ description: 'User information' })

export type RoleUser = Schema.Schema.Type<typeof RoleUserSchema>

export const RoleUserListSchema = Schema.Struct({
  items: Schema.Array(RoleUserSchema).annotate({ description: 'List of role-user mappings' }),
  range: RangeSchema,
}).annotate({ description: 'List of users with assigned role' })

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
}).annotate({ description: 'Room information' })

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
}).annotate({ description: 'Group information' })

export type RoomGroup = Schema.Schema.Type<typeof RoomGroupSchema>

export const RoomGroupListSchema = Schema.Struct({
  items: Schema.Array(RoomGroupSchema).annotate({ description: 'List of room-group mappings' }),
  range: RangeSchema,
}).annotate({ description: 'List of groups' })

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
}).annotate({ description: 'Request item model for granting group to the room' })

export type RoomGroupsAddBatchRequestItem = Schema.Schema.Type<
  typeof RoomGroupsAddBatchRequestItemSchema
>

export const RoomGroupsAddBatchRequestSchema = Schema.Struct({
  items: Schema.Array(RoomGroupsAddBatchRequestItemSchema).annotate({
    description: 'List of room-group mappings',
  }),
}).annotate({ description: 'Request model for granting group(s) to the room' })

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
}).annotate({ description: 'Request model for revoking group(s) from the room' })

export type RoomGroupsDeleteBatchRequest = Schema.Schema.Type<
  typeof RoomGroupsDeleteBatchRequestSchema
>

export const RoomGuestUserInvitationSchema = Schema.Struct({
  email: Schema.String.annotate({ description: 'Email ' }),
  firstName: Schema.String.annotate({ description: 'User first name' }),
  lastName: Schema.String.annotate({ description: 'User last name' }),
}).annotate({ description: 'Request item model for inviting a guest user to a room' })

export type RoomGuestUserInvitation = Schema.Schema.Type<typeof RoomGuestUserInvitationSchema>

export const RoomGuestUserAddRequestSchema = Schema.Struct({
  roomGuestInvitations: Schema.Array(RoomGuestUserInvitationSchema).annotate({
    description: 'List of room-user mappings',
  }),
}).annotate({ description: 'Request model for adding a guest user to the room' })

export type RoomGuestUserAddRequest = Schema.Schema.Type<typeof RoomGuestUserAddRequestSchema>

export const RoomPoliciesSchema = Schema.Struct({
  defaultExpirationPeriod: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'Default policy room expiration period in seconds.\n\nAll files in a room will have their expiration date set to this period after their respective upload. \n\n0 means no default expiration policy is set.',
  }),
}).annotate({ description: 'Room Polices' })

export type RoomPolicies = Schema.Schema.Type<typeof RoomPoliciesSchema>

export const RoomPoliciesRequestSchema = Schema.Struct({
  defaultExpirationPeriod: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Default policy room expiration period in seconds.\n\nAll files in a room will have their expiration date set to this period after their respective upload. \n\n0 means no default expiration policy is set.',
    }),
  ),
}).annotate({ description: 'Room Policies' })

export type RoomPoliciesRequest = Schema.Schema.Type<typeof RoomPoliciesRequestSchema>

export const RoomTreeDataListSchema = Schema.Struct({
  items: Schema.Array(RoomDataSchema).annotate({ description: 'List of room data information' }),
  range: RangeSchema,
}).annotate({ description: 'List of rooms' })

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
}).annotate({ description: 'User information' })

export type RoomUser = Schema.Schema.Type<typeof RoomUserSchema>

export const RoomUserListSchema = Schema.Struct({
  items: Schema.Array(RoomUserSchema).annotate({ description: 'List of room-user mappings' }),
  range: RangeSchema,
}).annotate({ description: 'List of users' })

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
}).annotate({ description: 'Request item model for granting user to the room' })

export type RoomUsersAddBatchRequestItem = Schema.Schema.Type<
  typeof RoomUsersAddBatchRequestItemSchema
>

export const RoomUsersAddBatchRequestSchema = Schema.Struct({
  items: Schema.Array(RoomUsersAddBatchRequestItemSchema).annotate({
    description: 'List of room-user mappings',
  }),
}).annotate({ description: 'Request model for granting user(s) to the room' })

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
}).annotate({ description: 'Request model for revoking user(s) from the room' })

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
}).annotate({ description: 'Webhook information' })

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const RoomWebhookSchema = Schema.Struct({
  isAssigned: Schema.Boolean.annotate({
    description: 'Determines whether webhook is assigned to the room.',
  }),
  webhook: WebhookSchema,
}).annotate({ description: 'Webhook information' })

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
}).annotate({ description: 'Request model for handling webhook assignments' })

export type RoomWebhookAssignment = Schema.Schema.Type<typeof RoomWebhookAssignmentSchema>

export const RoomWebhookListSchema = Schema.Struct({
  items: Schema.Array(RoomWebhookSchema).annotate({ description: 'List of webhooks' }),
  range: RangeSchema,
}).annotate({ description: 'List of webhooks' })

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
}).annotate({ description: 'S3 configuration' })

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
}).annotate({ description: 'Request model for creating a S3 configuration' })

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
}).annotate({ description: 'Request model for updating a S3 configuration' })

export type S3ConfigUpdateRequest = Schema.Schema.Type<typeof S3ConfigUpdateRequestSchema>

export const S3FileUploadStatusSchema = Schema.Struct({
  errorDetails: Schema.optionalKey(ErrorResponseSchema),
  node: Schema.optionalKey(NodeSchema),
  status: Schema.String.annotate({
    description:
      'S3 file upload status:\n\n* `transfer` - upload in progress\n\n* `finishing` - completing file upload\n\n* `done` - file upload successully done\n\n* `error` - an error occurred while file upload',
  }),
}).annotate({ description: 'S3 file upload status information' })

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
}).annotate({ description: 'S3 file upload status information' })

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
}).annotate({ description: 'S3 tag information' })

export type S3Tag = Schema.Schema.Type<typeof S3TagSchema>

export const S3TagCreateRequestSchema = Schema.Struct({
  isMandatory: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Determines whether S3 is mandatory or not',
  }),
  key: Schema.String.annotate({ description: 'S3 tag key' }),
  value: Schema.String.annotate({ description: 'S3 tag value' }),
}).annotate({ description: 'Request model for creating a S3 tag' })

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
}).annotate({ description: 'List of S3 tag IDs' })

export type S3TagIds = Schema.Schema.Type<typeof S3TagIdsSchema>

export const S3TagListSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(S3TagSchema).annotate({ description: 'List of configured S3 tags' }),
  ),
}).annotate({ description: 'List of S3 tags' })

export type S3TagList = Schema.Schema.Type<typeof S3TagListSchema>

export const SdsServerTimeSchema = Schema.Struct({
  time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'DRACOON server time' }),
  ),
}).annotate({ description: 'DRACOON server time' })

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
}).annotate({ description: 'Software version information' })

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
}).annotate({ description: 'Subscribed download share information' })

export type SubscribedDownloadShare = Schema.Schema.Type<typeof SubscribedDownloadShareSchema>

export const SubscribedDownloadShareListSchema = Schema.Struct({
  items: Schema.Array(SubscribedDownloadShareSchema).annotate({
    description: 'List of subscribed download shares',
  }),
  range: RangeSchema,
}).annotate({ description: 'List of subscribed download shares' })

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
}).annotate({ description: 'Subscribed node information' })

export type SubscribedNode = Schema.Schema.Type<typeof SubscribedNodeSchema>

export const SubscribedNodeListSchema = Schema.Struct({
  items: Schema.Array(SubscribedNodeSchema).annotate({ description: 'List of subscribed nodes' }),
  range: RangeSchema,
}).annotate({ description: 'List of subscribed nodes' })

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
}).annotate({ description: 'Subscribed upload share information' })

export type SubscribedUploadShare = Schema.Schema.Type<typeof SubscribedUploadShareSchema>

export const SubscribedUploadShareListSchema = Schema.Struct({
  items: Schema.Array(SubscribedUploadShareSchema).annotate({
    description: 'List of subscribed upload shares',
  }),
  range: RangeSchema,
}).annotate({ description: 'List of subscribed upload shares' })

export type SubscribedUploadShareList = Schema.Schema.Type<typeof SubscribedUploadShareListSchema>

export const SubscriptionPlanRequestSchema = Schema.Struct({
  subscriptionPlanId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'subscription plan id',
  }),
})

export type SubscriptionPlanRequest = Schema.Schema.Type<typeof SubscriptionPlanRequestSchema>

export const SubscriptionPlanResponseSchema = Schema.Struct({
  subscriptionPlanId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'subscription plan id',
  }),
})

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
}).annotate({ description: 'Syslog settings' })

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
}).annotate({ description: 'System defaults' })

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
}).annotate({ description: 'System information (default language and authentication methods)' })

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
}).annotate({
  description: 'Request model for testing connection for Active Directory configuration',
})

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
}).annotate({
  description: 'Response model for testing connection for Active Directory configuration',
})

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
}).annotate({ description: 'Third-party dependency information' })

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
}).annotate({ description: 'Contains QR code URL and OTP URI for TOTP setup' })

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
}).annotate({ description: 'Request model for updating an Active Directory configuration' })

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
}).annotate({ description: 'Request model for updating auth token settings' })

export type UpdateAuthTokenRestrictions = Schema.Schema.Type<
  typeof UpdateAuthTokenRestrictionsSchema
>

export const UpdateClassificationPoliciesConfigSchema = Schema.Struct({
  shareClassificationPolicies: Schema.optionalKey(ShareClassificationPoliciesSchema),
}).annotate({ description: 'Set of classification policies' })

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
}).annotate({ description: 'Request model for updating a customer' })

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
}).annotate({ description: 'Customer information' })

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
}).annotate({ description: 'Request model for updating a Download Share' })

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
}).annotate({ description: 'Request model for updating a list of Download Shares' })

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
}).annotate({ description: 'Request model for updating encryption password policies' })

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
}).annotate({ description: 'Request model for updating eventlog settings' })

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
}).annotate({ description: 'Request model for updating favorites' })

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
}).annotate({ description: "Request model for updating file's metadata" })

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
}).annotate({ description: 'Request model for updating files' })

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
}).annotate({ description: "Request model for updating folder's metadata" })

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
}).annotate({ description: 'Request model for updating general settings' })

export type UpdateGeneralSettings = Schema.Schema.Type<typeof UpdateGeneralSettingsSchema>

export const UpdateGroupRequestSchema = Schema.Struct({
  expiration: Schema.optionalKey(ObjectExpirationSchema),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Group name' })),
}).annotate({ description: "Request model for updating group's metadata" })

export type UpdateGroupRequest = Schema.Schema.Type<typeof UpdateGroupRequestSchema>

export const UpdateGuestUsersPoliciesConfigSchema = Schema.Struct({
  isInviteUsersEnabled: Schema.Boolean.annotate({
    description: 'Determines whether the invite of users to rooms is enabled.',
  }),
}).annotate({ description: 'Set of guest user policies' })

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
}).annotate({ description: 'Request model for updating login password policies' })

export type UpdateLoginPasswordPolicies = Schema.Schema.Type<
  typeof UpdateLoginPasswordPoliciesSchema
>

export const UpdateMfaPoliciesConfigSchema = Schema.Struct({
  isMfaEnforced: Schema.Boolean.annotate({
    description: 'Determines whether multi-factor authentication is enforced',
  }),
}).annotate({ description: 'Set of multi-factor authentication policies' })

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
}).annotate({ description: 'Request model for updating an OAuth client' })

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
}).annotate({ description: 'Request model for updating an OpenID Connect IDP configuration' })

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
}).annotate({ description: 'Request model for updating shares password policies' })

export type UpdateSharesPasswordPolicies = Schema.Schema.Type<
  typeof UpdateSharesPasswordPoliciesSchema
>

export const UpdatePasswordPoliciesConfigSchema = Schema.Struct({
  encryptionPasswordPolicies: Schema.optionalKey(UpdateEncryptionPasswordPoliciesSchema),
  loginPasswordPolicies: Schema.optionalKey(UpdateLoginPasswordPoliciesSchema),
  sharesPasswordPolicies: Schema.optionalKey(UpdateSharesPasswordPoliciesSchema),
}).annotate({ description: 'Request model for updating a set of password policies' })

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
}).annotate({ description: "Request model for updating room's metadata" })

export type UpdateRoomRequest = Schema.Schema.Type<typeof UpdateRoomRequestSchema>

export const UpdateRoomWebhookRequestSchema = Schema.Struct({
  items: Schema.Array(RoomWebhookAssignmentSchema).annotate({
    description: 'Assign a webhook to a room to use it for node actions within the room ',
  }),
}).annotate({ description: 'Request model for handling webhook assignments' })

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
}).annotate({ description: 'Request model for updating subscriptions' })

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
}).annotate({ description: 'Request model for updating syslog settings' })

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
}).annotate({ description: 'Request model for updating system defaults' })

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
}).annotate({ description: 'Request model for updating an Upload Share' })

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
}).annotate({ description: 'Request model for updating a list of Download Shares' })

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
}).annotate({ description: 'Request model for updating user account information' })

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
}).annotate({ description: 'User Authentication Data Update Request' })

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
}).annotate({ description: "Request model for updating user's metadata" })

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
}).annotate({ description: 'Request model for updating a webhook' })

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
}).annotate({ description: 'Upload Share information' })

export type UploadShare = Schema.Schema.Type<typeof UploadShareSchema>

export const UploadShareLinkEmailSchema = Schema.Struct({
  body: Schema.String.annotate({ description: 'Notification email content' }),
  receiverLanguage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Language tag for messages to receiver' }),
  ),
  recipients: Schema.Array(
    Schema.String.annotate({ description: 'List of recipient email addresses' }),
  ).annotate({ description: 'List of recipient email addresses' }),
}).annotate({ description: 'Request model for sending an email of an Upload Share link' })

export type UploadShareLinkEmail = Schema.Schema.Type<typeof UploadShareLinkEmailSchema>

export const UploadShareListSchema = Schema.Struct({
  items: Schema.Array(UploadShareSchema).annotate({ description: 'List of Upload Shares' }),
  range: RangeSchema,
}).annotate({ description: 'List of Upload Shares' })

export type UploadShareList = Schema.Schema.Type<typeof UploadShareListSchema>

export const UserAttributesSchema = Schema.Struct({
  items: Schema.Array(KeyValueEntrySchema).annotate({ description: 'List of key-value pairs' }),
}).annotate({
  description: 'User custom attributes (list of key-value pairs)',
  jsonSchemaDeprecated: true,
})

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
}).annotate({ description: 'Group information' })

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
}).annotate({ description: 'User information' })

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
}).annotate({ description: 'User information' })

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
}).annotate({ description: 'Request model for setting a user file key' })

export type UserFileKeySetRequest = Schema.Schema.Type<typeof UserFileKeySetRequestSchema>

export const UserFileKeySetBatchRequestSchema = Schema.Struct({
  items: Schema.Array(UserFileKeySetRequestSchema).annotate({
    description: 'List of user file keys',
  }),
}).annotate({ description: 'List of request models for setting a user file key(s)' })

export type UserFileKeySetBatchRequest = Schema.Schema.Type<typeof UserFileKeySetBatchRequestSchema>

export const UserGroupListSchema = Schema.Struct({
  items: Schema.Array(UserGroupSchema).annotate({ description: 'List of user-group mappings' }),
  range: RangeSchema,
}).annotate({ description: 'List of groups' })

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
}).annotate({ description: 'User IDs' })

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
}).annotate({ description: 'User information' })

export type UserItem = Schema.Schema.Type<typeof UserItemSchema>

export const UserListSchema = Schema.Struct({
  items: Schema.Array(UserItemSchema).annotate({ description: 'List of users' }),
  range: RangeSchema,
}).annotate({ description: 'List of users' })

export type UserList = Schema.Schema.Type<typeof UserListSchema>

export const UserMfaStatusResponseSchema = Schema.Struct({
  mfaEnforced: Schema.Boolean.annotate({
    description: 'Determines whether multi-factor authentication is enforced',
  }),
  mfaSetups: Schema.Array(MfaSetupStatusSchema).annotate({
    description: 'Information about the second factor authentication method setup by the user',
  }),
}).annotate({ description: "Contains information about the user's MFA status" })

export type UserMfaStatusResponse = Schema.Schema.Type<typeof UserMfaStatusResponseSchema>

export const WebhookListSchema = Schema.Struct({
  items: Schema.Array(WebhookSchema).annotate({ description: 'List of webhooks' }),
  range: RangeSchema,
}).annotate({ description: 'List of webhooks' })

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
}).annotate({ description: 'Request model for ZIP download' })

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

export const postV4AuthLoginHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LoginRequestSchema),
  response: Schema.toStandardSchemaV1(LoginResponseSchema),
})

export const getV4AuthOpenidLoginHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      issuer: Schema.String,
      redirect_uri: Schema.String,
      language: Schema.String,
      test: Schema.String.check(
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
    }),
  ),
})

export const postV4AuthOpenidLoginHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.String,
      id_token: Schema.optionalKey(Schema.String),
      state: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(LoginResponseSchema),
})

export const getV4AuthPingHandler = defineHandler({})

export const postV4AuthRecoverUsernameHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RecoverUserNameRequestSchema),
})

export const postV4AuthResetPasswordHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ResetPasswordRequestSchema),
})

export const getV4AuthResetPasswordTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(ResetPasswordTokenValidateResponseSchema),
})

export const putV4AuthResetPasswordTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  json: Schema.toStandardSchemaV1(ResetPasswordWithTokenRequestSchema),
})

export const getV4ConfigInfoDefaultsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SystemDefaultsSchema),
})

export const getV4ConfigInfoGeneralHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(GeneralSettingsInfoSchema),
})

export const getV4ConfigInfoInfrastructureHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(InfrastructurePropertiesSchema),
})

export const getV4ConfigInfoNotificationsChannelsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(NotificationChannelListSchema),
})

export const getV4ConfigInfoPoliciesAlgorithmsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(AlgorithmVersionInfoListSchema),
})

export const getV4ConfigInfoPoliciesClassificationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ClassificationPoliciesConfigSchema),
})

export const getV4ConfigInfoPoliciesGuestUsersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(GuestUsersPoliciesConfigSchema),
})

export const getV4ConfigInfoPoliciesPasswordsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PasswordPoliciesConfigSchema),
})

export const getV4ConfigInfoProductPackagesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ProductPackageResponseListSchema),
})

export const getV4ConfigInfoProductPackagesCurrentHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ProductPackageResponseListSchema),
})

export const getV4ConfigInfoS3TagsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(S3TagListSchema),
})

export const getV4ConfigSettingsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ConfigOptionListSchema),
})

export const putV4ConfigSettingsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ConfigOptionListSchema),
})

export const getV4DownloadsAvatarUserIdUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      uuid: Schema.String,
    }),
  ),
})

export const getV4DownloadsZipTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
})

export const getV4DownloadsTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      generic_mimetype: Schema.optionalKey(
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
      inline: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ range: Schema.optionalKey(Schema.String) })),
})

export const headV4DownloadsTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      generic_mimetype: Schema.optionalKey(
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
      inline: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ range: Schema.optionalKey(Schema.String) })),
})

export const getV4EventlogAuditsNodeInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      parent_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(AuditNodeInfoResponseSchema),
})

export const getV4EventlogAuditsNodesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AuditNodeResponseSchema)),
})

export const getV4EventlogEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      date_start: Schema.optionalKey(Schema.String),
      date_end: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      user_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      status: Schema.optionalKey(Schema.Literals(['0', '2'])),
      user_client: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LogEventListSchema),
})

export const getV4EventlogOperationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      is_deprecated: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(LogOperationListSchema),
})

export const getV4GroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GroupListSchema),
})

export const postV4GroupsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateGroupRequestSchema),
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const getV4GroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const putV4GroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateGroupRequestSchema),
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const deleteV4GroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV4GroupsGroupIdLastAdminRoomsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(LastAdminGroupRoomListSchema),
})

export const getV4GroupsGroupIdRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(RoleListSchema),
})

export const getV4GroupsGroupIdRoomsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      filter: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RoomTreeDataListSchema),
})

export const getV4GroupsGroupIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      filter: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(GroupUserListSchema),
})

export const postV4GroupsGroupIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChangeGroupMembersRequestSchema),
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const deleteV4GroupsGroupIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChangeGroupMembersRequestSchema),
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const getV4InternalTenantSubscriptionPlanHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-sds-service-token': Schema.String })),
  response: Schema.toStandardSchemaV1(SubscriptionPlanResponseSchema),
})

export const putV4InternalTenantSubscriptionPlanHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-sds-service-token': Schema.String })),
  json: Schema.toStandardSchemaV1(SubscriptionPlanRequestSchema),
  response: Schema.toStandardSchemaV1(SubscriptionPlanResponseSchema),
})

export const getV4NodesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      depth_level: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      parent_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      room_manager: Schema.optionalKey(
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
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(NodeListSchema),
})

export const deleteV4NodesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DeleteNodesRequestSchema),
})

export const putV4NodesCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      comment_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChangeNodeCommentRequestSchema),
  response: Schema.toStandardSchemaV1(CommentSchema),
})

export const deleteV4NodesCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      comment_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const deleteV4NodesDeletedNodesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DeleteDeletedNodesRequestSchema),
})

export const postV4NodesDeletedNodesActionsRestoreHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(RestoreDeletedNodesRequestSchema),
})

export const getV4NodesDeletedNodesDeletedNodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      deleted_node_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeletedNodeSchema),
})

export const putV4NodesFavoritesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateFavoritesBulkRequestSchema),
})

export const putV4NodesFilesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateFilesBulkRequestSchema),
})

export const postV4NodesFilesKeysHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UserFileKeySetBatchRequestSchema),
})

export const postV4NodesFilesUploadsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CreateFileUploadRequestSchema),
  response: Schema.toStandardSchemaV1(CreateFileUploadResponseSchema),
})

export const getV4NodesFilesUploadsUploadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ upload_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(S3FileUploadStatusSchema),
})

export const putV4NodesFilesUploadsUploadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ upload_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CompleteUploadRequestSchema),
  response: Schema.toStandardSchemaV1(NodeSchema),
})

export const postV4NodesFilesUploadsUploadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ upload_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-range': Schema.optionalKey(Schema.String),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ file: Schema.instanceOf(File).annotate({ description: 'File' }) }),
  ),
  response: Schema.toStandardSchemaV1(ChunkUploadResponseSchema),
})

export const deleteV4NodesFilesUploadsUploadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ upload_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const putV4NodesFilesUploadsUploadIdS3Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ upload_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CompleteS3FileUploadRequestSchema),
})

export const postV4NodesFilesUploadsUploadIdS3UrlsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ upload_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(GeneratePresignedUrlsRequestSchema),
  response: Schema.toStandardSchemaV1(PresignedUrlListSchema),
})

export const getV4NodesFilesVersionsReferenceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      reference_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FileVersionListSchema),
})

export const putV4NodesFilesFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      file_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateFileRequestSchema),
  response: Schema.toStandardSchemaV1(NodeSchema),
})

export const getV4NodesFilesFileIdDataRoomFileKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      file_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(FileKeySchema),
})

export const getV4NodesFilesFileIdDataSpaceFileKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      file_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(FileKeySchema),
})

export const postV4NodesFilesFileIdDownloadsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      file_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(DownloadTokenGenerateResponseSchema),
})

export const getV4NodesFilesFileIdUserFileKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      file_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(FileKeySchema),
})

export const postV4NodesFoldersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateFolderRequestSchema),
  response: Schema.toStandardSchemaV1(NodeSchema),
})

export const putV4NodesFoldersFolderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateFolderRequestSchema),
  response: Schema.toStandardSchemaV1(NodeSchema),
})

export const getV4NodesMissingFileKeysHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      room_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      file_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      user_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      use_key: Schema.optionalKey(
        Schema.Literals([
          'room_rescue_key',
          'system_rescue_key',
          'previous_user_key',
          'previous_room_rescue_key',
          'previous_system_rescue_key',
        ]),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(MissingKeysResponseSchema),
})

export const postV4NodesRoomsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateRoomRequestSchema),
  response: Schema.toStandardSchemaV1(NodeSchema),
})

export const getV4NodesRoomsPendingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PendingAssignmentListSchema),
})

export const putV4NodesRoomsPendingHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(PendingAssignmentsRequestSchema),
})

export const putV4NodesRoomsRoomIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      room_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateRoomRequestSchema),
  response: Schema.toStandardSchemaV1(NodeSchema),
})

export const putV4NodesRoomsRoomIdConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      room_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ConfigRoomRequestSchema),
  response: Schema.toStandardSchemaV1(NodeSchema),
})

export const putV4NodesRoomsRoomIdEncryptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      room_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EncryptRoomRequestSchema),
  response: Schema.toStandardSchemaV1(NodeSchema),
})

export const getV4NodesRoomsRoomIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      room_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      date_start: Schema.optionalKey(Schema.String),
      date_end: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      user_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      status: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LogEventListSchema),
})

export const getV4NodesRoomsRoomIdGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      room_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(RoomGroupListSchema),
})

export const putV4NodesRoomsRoomIdGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      room_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(RoomGroupsAddBatchRequestSchema),
})

export const deleteV4NodesRoomsRoomIdGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      room_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RoomGroupsDeleteBatchRequestSchema),
})

export const putV4NodesRoomsRoomIdGuestUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      room_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(RoomGuestUserAddRequestSchema),
})

export const getV4NodesRoomsRoomIdKeypairHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      room_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserKeyPairContainerSchema),
})

export const postV4NodesRoomsRoomIdKeypairHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      room_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UserKeyPairContainerSchema),
})

export const deleteV4NodesRoomsRoomIdKeypairHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      room_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV4NodesRoomsRoomIdKeypairsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      room_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserKeyPairContainerSchema)),
})

export const postV4NodesRoomsRoomIdKeypairsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      room_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CreateKeyPairRequestSchema),
})

export const getV4NodesRoomsRoomIdPoliciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      room_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(RoomPoliciesSchema),
})

export const putV4NodesRoomsRoomIdPoliciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      room_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(RoomPoliciesRequestSchema),
})

export const getV4NodesRoomsRoomIdS3TagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      room_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(S3TagListSchema),
})

export const postV4NodesRoomsRoomIdS3TagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      room_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(S3TagIdsSchema),
  response: Schema.toStandardSchemaV1(S3TagListSchema),
})

export const getV4NodesRoomsRoomIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      room_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(RoomUserListSchema),
})

export const putV4NodesRoomsRoomIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      room_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(RoomUsersAddBatchRequestSchema),
})

export const deleteV4NodesRoomsRoomIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      room_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(RoomUsersDeleteBatchRequestSchema),
})

export const getV4NodesRoomsRoomIdWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      room_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      filter: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RoomWebhookListSchema),
})

export const putV4NodesRoomsRoomIdWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      room_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateRoomWebhookRequestSchema),
  response: Schema.toStandardSchemaV1(RoomWebhookListSchema),
})

export const getV4NodesSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search_string: Schema.String,
      depth_level: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      parent_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(NodeListSchema),
})

export const postV4NodesZipHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ZipDownloadRequestSchema),
  response: Schema.toStandardSchemaV1(DownloadTokenGenerateResponseSchema),
})

export const postV4NodesZipDownloadHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ZipDownloadRequestSchema),
})

export const getV4NodesNodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      node_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(NodeSchema),
})

export const deleteV4NodesNodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      node_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV4NodesNodeIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      node_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      hide_deleted: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommentListSchema),
})

export const postV4NodesNodeIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      node_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateNodeCommentRequestSchema),
  response: Schema.toStandardSchemaV1(CommentSchema),
})

export const postV4NodesNodeIdCopyToHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      node_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CopyNodesRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Union([NodeSchema, Schema.String])),
})

export const getV4NodesNodeIdDeletedNodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      node_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeletedNodeSummaryListSchema),
})

export const deleteV4NodesNodeIdDeletedNodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      node_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV4NodesNodeIdDeletedNodesVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      node_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.String,
      name: Schema.String,
      sort: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeletedNodeVersionsListSchema),
})

export const postV4NodesNodeIdFavoriteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      node_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(NodeSchema),
})

export const deleteV4NodesNodeIdFavoriteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      node_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const postV4NodesNodeIdMoveToHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      node_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(MoveNodesRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Union([NodeSchema, Schema.String])),
})

export const getV4NodesNodeIdParentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      node_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(NodeParentListSchema),
})

export const getV4ProvisioningCustomersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
      include_attributes: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-service-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomerListSchema),
})

export const postV4ProvisioningCustomersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-service-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(NewCustomerRequestSchema),
  response: Schema.toStandardSchemaV1(NewCustomerResponseSchema),
})

export const getV4ProvisioningCustomersCustomerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customer_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_attributes: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-service-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomerSchema),
})

export const putV4ProvisioningCustomersCustomerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customer_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-service-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateCustomerRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateCustomerResponseSchema),
})

export const deleteV4ProvisioningCustomersCustomerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customer_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-service-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV4ProvisioningCustomersCustomerIdCustomerAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customer_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-service-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(AttributesResponseSchema),
})

export const putV4ProvisioningCustomersCustomerIdCustomerAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customer_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-service-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CustomerAttributesSchema),
  response: Schema.toStandardSchemaV1(CustomerSchema),
})

export const postV4ProvisioningCustomersCustomerIdCustomerAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customer_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-service-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CustomerAttributesSchema),
  response: Schema.toStandardSchemaV1(CustomerSchema),
})

export const deleteV4ProvisioningCustomersCustomerIdCustomerAttributesKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customer_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      key: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-service-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV4ProvisioningCustomersCustomerIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customer_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
      include_attributes: Schema.optionalKey(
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
      include_roles: Schema.optionalKey(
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
      include_manageable_rooms: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-service-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserListSchema),
})

export const getV4ProvisioningWebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-service-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhookListSchema),
})

export const postV4ProvisioningWebhooksHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-service-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateWebhookRequestSchema),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const getV4ProvisioningWebhooksEventTypesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-service-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(EventTypeListSchema),
})

export const getV4ProvisioningWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      webhook_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-service-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const putV4ProvisioningWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      webhook_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-service-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateWebhookRequestSchema),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const deleteV4ProvisioningWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      webhook_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-service-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const postV4ProvisioningWebhooksWebhookIdResetLifetimeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      webhook_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-service-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const getV4PublicSharesDownloadsAccessKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ access_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicDownloadShareSchema),
})

export const postV4PublicSharesDownloadsAccessKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ access_key: Schema.String })),
  json: Schema.toStandardSchemaV1(PublicDownloadTokenGenerateRequestSchema),
  response: Schema.toStandardSchemaV1(PublicDownloadTokenGenerateResponseSchema),
})

export const headV4PublicSharesDownloadsAccessKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ access_key: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ password: Schema.optionalKey(Schema.String) })),
})

export const getV4PublicSharesDownloadsAccessKeyTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ access_key: Schema.String, token: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      generic_mimetype: Schema.optionalKey(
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
      inline: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ range: Schema.optionalKey(Schema.String) })),
})

export const headV4PublicSharesDownloadsAccessKeyTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ access_key: Schema.String, token: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      generic_mimetype: Schema.optionalKey(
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
      inline: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ range: Schema.optionalKey(Schema.String) })),
})

export const getV4PublicSharesUploadsAccessKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ access_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-share-password': Schema.optionalKey(Schema.String),
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicUploadShareSchema),
})

export const postV4PublicSharesUploadsAccessKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ access_key: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateShareUploadChannelRequestSchema),
  response: Schema.toStandardSchemaV1(CreateShareUploadChannelResponseSchema),
})

export const getV4PublicSharesUploadsAccessKeyUploadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ access_key: Schema.String, upload_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(S3ShareUploadStatusSchema),
})

export const putV4PublicSharesUploadsAccessKeyUploadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ access_key: Schema.String, upload_id: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserFileKeyListSchema),
  response: Schema.toStandardSchemaV1(PublicUploadedFileDataSchema),
})

export const postV4PublicSharesUploadsAccessKeyUploadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ access_key: Schema.String, upload_id: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-range': Schema.optionalKey(Schema.String),
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ file: Schema.instanceOf(File).annotate({ description: 'File' }) }),
  ),
  response: Schema.toStandardSchemaV1(ChunkUploadResponseSchema),
})

export const deleteV4PublicSharesUploadsAccessKeyUploadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ access_key: Schema.String, upload_id: Schema.String }),
  ),
})

export const putV4PublicSharesUploadsAccessKeyUploadIdS3Handler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ access_key: Schema.String, upload_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(CompleteS3ShareUploadRequestSchema),
})

export const postV4PublicSharesUploadsAccessKeyUploadIdS3UrlsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ access_key: Schema.String, upload_id: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GeneratePresignedUrlsRequestSchema),
  response: Schema.toStandardSchemaV1(PresignedUrlListSchema),
})

export const getV4PublicSoftwareThirdPartyDependenciesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ThirdPartyDependenciesDataSchema)),
})

export const getV4PublicSoftwareVersionHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SoftwareVersionDataSchema),
})

export const getV4PublicSystemInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      is_enabled: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(SystemInfoSchema),
})

export const getV4PublicSystemInfoAuthAdHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      is_global_available: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(ActiveDirectoryAuthInfoSchema),
})

export const getV4PublicSystemInfoAuthOpenidHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      is_global_available: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(OpenIdAuthInfoSchema),
})

export const getV4PublicTimeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SdsServerTimeSchema),
})

export const getV4ResourcesUserNotificationsScopesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(NotificationScopeListSchema),
})

export const getV4ResourcesUsersUserIdAvatarUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      uuid: Schema.String,
      user_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AvatarSchema),
})

export const getV4RolesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(RoleListSchema),
})

export const getV4RolesRoleIdGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      role_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      filter: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(RoleGroupListSchema),
})

export const postV4RolesRoleIdGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      role_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(GroupIdsSchema),
  response: Schema.toStandardSchemaV1(RoleGroupListSchema),
})

export const deleteV4RolesRoleIdGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      role_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(GroupIdsSchema),
  response: Schema.toStandardSchemaV1(RoleGroupListSchema),
})

export const getV4RolesRoleIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      role_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      filter: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(RoleUserListSchema),
})

export const postV4RolesRoleIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      role_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UserIdsSchema),
  response: Schema.toStandardSchemaV1(RoleUserListSchema),
})

export const deleteV4RolesRoleIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      role_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UserIdsSchema),
  response: Schema.toStandardSchemaV1(RoleUserListSchema),
})

export const getV4SettingsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(CustomerSettingsResponseSchema),
})

export const putV4SettingsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CustomerSettingsRequestSchema),
  response: Schema.toStandardSchemaV1(CustomerSettingsResponseSchema),
})

export const getV4SettingsKeypairHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserKeyPairContainerSchema),
})

export const postV4SettingsKeypairHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UserKeyPairContainerSchema),
})

export const deleteV4SettingsKeypairHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV4SettingsKeypairsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserKeyPairContainerSchema)),
})

export const postV4SettingsKeypairsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CreateKeyPairRequestSchema),
})

export const getV4SettingsNotificationsChannelsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(NotificationChannelListSchema),
})

export const putV4SettingsNotificationsChannelsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(NotificationChannelActivationRequestSchema),
  response: Schema.toStandardSchemaV1(NotificationChannelListSchema),
})

export const getV4SettingsWebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhookListSchema),
})

export const postV4SettingsWebhooksHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateWebhookRequestSchema),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const getV4SettingsWebhooksEventTypesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(EventTypeListSchema),
})

export const getV4SettingsWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      webhook_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const putV4SettingsWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      webhook_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateWebhookRequestSchema),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const deleteV4SettingsWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      webhook_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const postV4SettingsWebhooksWebhookIdResetLifetimeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      webhook_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const getV4SharesDownloadsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DownloadShareListSchema),
})

export const putV4SharesDownloadsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateDownloadSharesBulkRequestSchema),
})

export const postV4SharesDownloadsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateDownloadShareRequestSchema),
  response: Schema.toStandardSchemaV1(DownloadShareSchema),
})

export const deleteV4SharesDownloadsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DeleteDownloadSharesRequestSchema),
})

export const getV4SharesDownloadsShareIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      share_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DownloadShareSchema),
})

export const putV4SharesDownloadsShareIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      share_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateDownloadShareRequestSchema),
  response: Schema.toStandardSchemaV1(DownloadShareSchema),
})

export const deleteV4SharesDownloadsShareIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      share_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const postV4SharesDownloadsShareIdEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      share_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DownloadShareLinkEmailSchema),
})

export const getV4SharesDownloadsShareIdQrHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      share_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DownloadShareSchema),
})

export const getV4SharesUploadsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UploadShareListSchema),
})

export const putV4SharesUploadsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateUploadSharesBulkRequestSchema),
})

export const postV4SharesUploadsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateUploadShareRequestSchema),
  response: Schema.toStandardSchemaV1(UploadShareSchema),
})

export const deleteV4SharesUploadsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DeleteUploadSharesRequestSchema),
})

export const getV4SharesUploadsShareIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      share_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UploadShareSchema),
})

export const putV4SharesUploadsShareIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      share_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateUploadShareRequestSchema),
  response: Schema.toStandardSchemaV1(UploadShareSchema),
})

export const deleteV4SharesUploadsShareIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      share_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const postV4SharesUploadsShareIdEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      share_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UploadShareLinkEmailSchema),
})

export const getV4SharesUploadsShareIdQrHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      share_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UploadShareSchema),
})

export const postV4SystemConfigActionsTestAdHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(TestActiveDirectoryConfigRequestSchema),
  response: Schema.toStandardSchemaV1(TestActiveDirectoryConfigResponseSchema),
})

export const postV4SystemConfigActionsTestRadiusHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV4SystemConfigAuthAdsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ActiveDirectoryConfigListSchema),
})

export const postV4SystemConfigAuthAdsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CreateActiveDirectoryConfigRequestSchema),
  response: Schema.toStandardSchemaV1(ActiveDirectoryConfigSchema),
})

export const getV4SystemConfigAuthAdsAdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ad_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ActiveDirectoryConfigSchema),
})

export const putV4SystemConfigAuthAdsAdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ad_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateActiveDirectoryConfigRequestSchema),
  response: Schema.toStandardSchemaV1(ActiveDirectoryConfigSchema),
})

export const deleteV4SystemConfigAuthAdsAdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ad_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV4SystemConfigAuthOpenidIdpsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OpenIdIdpConfigSchema)),
})

export const postV4SystemConfigAuthOpenidIdpsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CreateOpenIdIdpConfigRequestSchema),
  response: Schema.toStandardSchemaV1(OpenIdIdpConfigSchema),
})

export const getV4SystemConfigAuthOpenidIdpsIdpIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      idp_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(OpenIdIdpConfigSchema),
})

export const putV4SystemConfigAuthOpenidIdpsIdpIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      idp_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateOpenIdIdpConfigRequestSchema),
  response: Schema.toStandardSchemaV1(OpenIdIdpConfigSchema),
})

export const deleteV4SystemConfigAuthOpenidIdpsIdpIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      idp_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV4SystemConfigAuthRadiusHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(RadiusConfigSchema),
})

export const putV4SystemConfigAuthRadiusHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(RadiusConfigUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(RadiusConfigSchema),
})

export const postV4SystemConfigAuthRadiusHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(RadiusConfigCreateRequestSchema),
  response: Schema.toStandardSchemaV1(RadiusConfigSchema),
})

export const deleteV4SystemConfigAuthRadiusHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV4SystemConfigOauthClientsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OAuthClientSchema)),
})

export const postV4SystemConfigOauthClientsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CreateOAuthClientRequestSchema),
  response: Schema.toStandardSchemaV1(OAuthClientSchema),
})

export const getV4SystemConfigOauthClientsClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(OAuthClientSchema),
})

export const putV4SystemConfigOauthClientsClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateOAuthClientRequestSchema),
  response: Schema.toStandardSchemaV1(OAuthClientSchema),
})

export const deleteV4SystemConfigOauthClientsClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV4SystemConfigPoliciesClassificationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ClassificationPoliciesConfigSchema),
})

export const putV4SystemConfigPoliciesClassificationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateClassificationPoliciesConfigSchema),
  response: Schema.toStandardSchemaV1(ClassificationPoliciesConfigSchema),
})

export const getV4SystemConfigPoliciesGuestUsersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(GuestUsersPoliciesConfigSchema),
})

export const putV4SystemConfigPoliciesGuestUsersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateGuestUsersPoliciesConfigSchema),
  response: Schema.toStandardSchemaV1(GuestUsersPoliciesConfigSchema),
})

export const getV4SystemConfigPoliciesMfaHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(MfaPoliciesConfigSchema),
})

export const putV4SystemConfigPoliciesMfaHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateMfaPoliciesConfigSchema),
  response: Schema.toStandardSchemaV1(MfaPoliciesConfigSchema),
})

export const getV4SystemConfigPoliciesPasswordsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PasswordPoliciesConfigSchema),
})

export const putV4SystemConfigPoliciesPasswordsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UpdatePasswordPoliciesConfigSchema),
  response: Schema.toStandardSchemaV1(PasswordPoliciesConfigSchema),
})

export const postV4SystemConfigPoliciesPasswordsEnforceChangeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV4SystemConfigPoliciesPasswordsPasswordTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ password_type: Schema.Literals(['login', 'encryption', 'shares']) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PasswordPoliciesConfigSchema),
})

export const getV4SystemConfigSettingsAuthHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(AuthConfigSchema),
})

export const putV4SystemConfigSettingsAuthHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(AuthConfigSchema),
  response: Schema.toStandardSchemaV1(AuthConfigSchema),
})

export const getV4SystemConfigSettingsDefaultsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SystemDefaultsSchema),
})

export const putV4SystemConfigSettingsDefaultsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateSystemDefaultsSchema),
  response: Schema.toStandardSchemaV1(SystemDefaultsSchema),
})

export const getV4SystemConfigSettingsEventlogHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(EventlogConfigSchema),
})

export const putV4SystemConfigSettingsEventlogHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateEventlogConfigSchema),
  response: Schema.toStandardSchemaV1(EventlogConfigSchema),
})

export const getV4SystemConfigSettingsGeneralHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(GeneralSettingsSchema),
})

export const putV4SystemConfigSettingsGeneralHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateGeneralSettingsSchema),
  response: Schema.toStandardSchemaV1(GeneralSettingsSchema),
})

export const getV4SystemConfigSettingsInfrastructureHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(InfrastructurePropertiesSchema),
})

export const getV4SystemConfigSettingsSyslogHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SyslogConfigSchema),
})

export const putV4SystemConfigSettingsSyslogHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateSyslogConfigSchema),
  response: Schema.toStandardSchemaV1(SyslogConfigSchema),
})

export const getV4SystemConfigStorageS3Handler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(S3ConfigSchema),
})

export const putV4SystemConfigStorageS3Handler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(S3ConfigUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(S3ConfigSchema),
})

export const postV4SystemConfigStorageS3Handler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(S3ConfigCreateRequestSchema),
  response: Schema.toStandardSchemaV1(S3ConfigSchema),
})

export const getV4SystemConfigStorageS3TagsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(S3TagListSchema),
})

export const postV4SystemConfigStorageS3TagsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(S3TagCreateRequestSchema),
  response: Schema.toStandardSchemaV1(S3TagSchema),
})

export const getV4SystemConfigStorageS3TagsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(S3TagSchema),
})

export const deleteV4SystemConfigStorageS3TagsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const putV4UploadsTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CompleteUploadRequestSchema),
  response: Schema.toStandardSchemaV1(NodeSchema),
})

export const postV4UploadsTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'content-range': Schema.optionalKey(Schema.String) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ file: Schema.instanceOf(File).annotate({ description: 'File' }) }),
  ),
  response: Schema.toStandardSchemaV1(ChunkUploadResponseSchema),
})

export const deleteV4UploadsTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
})

export const getV4UserAccountHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      more_info: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserAccountSchema),
})

export const putV4UserAccountHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateUserAccountRequestSchema),
  response: Schema.toStandardSchemaV1(UserAccountSchema),
})

export const getV4UserAccountAvatarHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(AvatarSchema),
})

export const postV4UserAccountAvatarHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ file: Schema.instanceOf(File).annotate({ description: 'File' }) }),
  ),
  response: Schema.toStandardSchemaV1(AvatarSchema),
})

export const deleteV4UserAccountAvatarHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(AvatarSchema),
})

export const getV4UserAccountCustomerHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(CustomerDataSchema),
})

export const putV4UserAccountCustomerHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(EnableCustomerEncryptionRequestSchema),
  response: Schema.toStandardSchemaV1(CustomerDataSchema),
})

export const getV4UserAccountCustomerKeypairHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(UserKeyPairContainerSchema),
})

export const getV4UserAccountKeypairHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserKeyPairContainerSchema),
})

export const postV4UserAccountKeypairHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UserKeyPairContainerSchema),
})

export const deleteV4UserAccountKeypairHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV4UserAccountKeypairsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserKeyPairContainerSchema)),
})

export const postV4UserAccountKeypairsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CreateKeyPairRequestSchema),
})

export const getV4UserAccountMfaHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(UserMfaStatusResponseSchema),
})

export const deleteV4UserAccountMfaHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ emergency_code: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV4UserAccountMfaTotpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(TotpSetupResponseSchema),
})

export const postV4UserAccountMfaTotpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(MfaTotpConfirmationRequestSchema),
})

export const deleteV4UserAccountMfaTotpIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ valid_otp: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const putV4UserAccountPasswordHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ChangeUserPasswordRequestSchema),
})

export const postV4UserLogoutHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      everywhere: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV4UserNotificationsConfigHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(NotificationConfigListSchema),
})

export const putV4UserNotificationsConfigIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(NotificationConfigChangeRequestSchema),
  response: Schema.toStandardSchemaV1(NotificationConfigSchema),
})

export const getV4UserOauthApprovalsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ sort: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OAuthApprovalSchema)),
})

export const deleteV4UserOauthApprovalsClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV4UserOauthAuthorizationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OAuthAuthorizationSchema)),
})

export const deleteV4UserOauthAuthorizationsClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const deleteV4UserOauthAuthorizationsClientIdAuthorizationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.String,
      authorization_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV4UserPingHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV4UserProfileAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(AttributesResponseSchema),
})

export const putV4UserProfileAttributesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ProfileAttributesRequestSchema),
  response: Schema.toStandardSchemaV1(ProfileAttributesSchema),
})

export const postV4UserProfileAttributesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ProfileAttributesRequestSchema),
  response: Schema.toStandardSchemaV1(ProfileAttributesSchema),
})

export const deleteV4UserProfileAttributesKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV4UserSubscriptionsDownloadSharesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SubscribedDownloadShareListSchema),
})

export const putV4UserSubscriptionsDownloadSharesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateSubscriptionsBulkRequestSchema),
})

export const postV4UserSubscriptionsDownloadSharesShareIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      share_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SubscribedDownloadShareSchema),
})

export const deleteV4UserSubscriptionsDownloadSharesShareIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      share_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV4UserSubscriptionsNodesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SubscribedNodeListSchema),
})

export const putV4UserSubscriptionsNodesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateSubscriptionsBulkRequestSchema),
})

export const postV4UserSubscriptionsNodesNodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      node_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SubscribedNodeSchema),
})

export const deleteV4UserSubscriptionsNodesNodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      node_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV4UserSubscriptionsUploadSharesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SubscribedUploadShareListSchema),
})

export const putV4UserSubscriptionsUploadSharesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateSubscriptionsBulkRequestSchema),
})

export const postV4UserSubscriptionsUploadSharesShareIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      share_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SubscribedUploadShareSchema),
})

export const deleteV4UserSubscriptionsUploadSharesShareIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      share_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV4UsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
      include_attributes: Schema.optionalKey(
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
      include_roles: Schema.optionalKey(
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
      include_manageable_rooms: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserListSchema),
})

export const postV4UsersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateUserRequestSchema),
  response: Schema.toStandardSchemaV1(UserDataSchema),
})

export const getV4UsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      effective_roles: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserDataSchema),
})

export const putV4UsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateUserRequestSchema),
  response: Schema.toStandardSchemaV1(UserDataSchema),
})

export const deleteV4UsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV4UsersUserIdGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      filter: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(UserGroupListSchema),
})

export const getV4UsersUserIdLastAdminRoomsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(LastAdminUserRoomListSchema),
})

export const postV4UsersUserIdMfaEmergencyCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(EmergencyMfaCodeResponseSchema),
})

export const getV4UsersUserIdRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(RoleListSchema),
})

export const getV4UsersUserIdRoomsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      filter: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RoomTreeDataListSchema),
})

export const getV4UsersUserIdUserAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(AttributesResponseSchema),
})

export const putV4UsersUserIdUserAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserAttributesSchema),
  response: Schema.toStandardSchemaV1(UserDataSchema),
})

export const postV4UsersUserIdUserAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sds-date-format': Schema.optionalKey(
        Schema.Literals(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      ),
      'x-sds-auth-token': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserAttributesSchema),
  response: Schema.toStandardSchemaV1(UserDataSchema),
})

export const deleteV4UsersUserIdUserAttributesKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      key: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sds-auth-token': Schema.optionalKey(Schema.String) }),
  ),
})
