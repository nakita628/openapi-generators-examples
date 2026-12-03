import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActiveDirectorySchema = v.pipe(
  v.object({
    alias: v.pipe(v.string(), v.description('Unique name for an Active Directory configuration')),
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('ID'),
    ),
    isGlobalAvailable: v.pipe(v.boolean(), v.description('Is available for all customers')),
  }),
  v.description('Active Directory information'),
)

export type ActiveDirectory = v.InferOutput<typeof ActiveDirectorySchema>

export const ActiveDirectoryAuthInfoSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(ActiveDirectorySchema),
      v.description('List of available Active Directories'),
    ),
  }),
  v.description('List of Active Directories'),
)

export type ActiveDirectoryAuthInfo = v.InferOutput<typeof ActiveDirectoryAuthInfoSchema>

export const ActiveDirectoryConfigSchema = v.pipe(
  v.object({
    adExportGroup: v.pipe(
      v.string(),
      v.description(
        'If `userImport` is set to `true`,\n\nthe user must be member of this Active Directory group to receive a newly created DRACOON account.',
      ),
    ),
    alias: v.pipe(v.string(), v.description('Unique name for an Active Directory configuration')),
    createHomeFolder: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "&#128679; Deprecated since v4.10.0\n\nDEPRECATED, will be ignored\n\nDetermines whether a room is created for each user that is created by automatic import (like a home folder).\n\nRoom's name will equal the user's login name.",
      ),
      v.metadata({ deprecated: true }),
    ),
    homeFolderParent: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          '&#128679; Deprecated since v4.10.0\n\nDEPRECATED, will be ignored\n\nID of the room in which the individual rooms for users will be created.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('ID'),
    ),
    ldapUsersDomain: v.pipe(
      v.string(),
      v.description('Search scope of Active Directory; only users below this node can log on.'),
    ),
    sdsImportGroup: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
        ),
      ),
    ),
    serverAdminName: v.pipe(
      v.string(),
      v.description('Distinguished Name (DN) of Active Directory administrative account'),
    ),
    serverIp: v.pipe(v.string(), v.description('IPv4 or IPv6 address or host name')),
    serverPort: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(65535),
      ),
      v.description('Port'),
    ),
    sslFingerPrint: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
        ),
      ),
    ),
    useLdaps: v.pipe(
      v.boolean(),
      v.description('Determines whether LDAPS should be used instead of plain LDAP.'),
    ),
    userFilter: v.pipe(
      v.string(),
      v.description('Name of Active Directory attribute that is used as login name.'),
    ),
    userImport: v.pipe(
      v.boolean(),
      v.description(
        'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
      ),
    ),
  }),
  v.description('Active Directory configuration'),
)

export type ActiveDirectoryConfig = v.InferOutput<typeof ActiveDirectoryConfigSchema>

export const ActiveDirectoryConfigListSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(ActiveDirectoryConfigSchema),
      v.description('List of Active Directory configurations'),
    ),
  }),
  v.description('List of Active Directory configurations'),
)

export type ActiveDirectoryConfigList = v.InferOutput<typeof ActiveDirectoryConfigListSchema>

export const AlgorithmVersionInfoSchema = v.pipe(
  v.object({
    description: v.pipe(v.string(), v.description('Algorithm description')),
    status: v.pipe(
      v.picklist(['REQUIRED', 'DISCOURAGED']),
      v.description('Algorithm status\n\nDerived from preference value and threshold'),
    ),
    version: v.pipe(v.string(), v.description('Algorithm version')),
  }),
  v.description('Algorithm information'),
)

export type AlgorithmVersionInfo = v.InferOutput<typeof AlgorithmVersionInfoSchema>

export const AlgorithmVersionInfoListSchema = v.pipe(
  v.object({
    fileKeyAlgorithms: v.pipe(
      v.array(AlgorithmVersionInfoSchema),
      v.description('List of file key algorithms'),
    ),
    keyPairAlgorithms: v.pipe(
      v.array(AlgorithmVersionInfoSchema),
      v.description('List of key pair algorithms'),
    ),
  }),
  v.description('Information of all available algorithms'),
)

export type AlgorithmVersionInfoList = v.InferOutput<typeof AlgorithmVersionInfoListSchema>

export const KeyValueEntrySchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('Entry key')),
    value: v.pipe(v.string(), v.description('Entry value')),
  }),
  v.description('Key-value pair'),
)

export type KeyValueEntry = v.InferOutput<typeof KeyValueEntrySchema>

export const RangeSchema = v.pipe(
  v.object({
    limit: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Range limit. Maximum 500.'),
    ),
    offset: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Range offset'),
    ),
    total: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total items available'),
    ),
  }),
  v.description('Range information'),
)

export type Range = v.InferOutput<typeof RangeSchema>

export const AttributesResponseSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(KeyValueEntrySchema), v.description('List of key-value pairs')),
    range: RangeSchema,
  }),
  v.description('Ranged list of attributes'),
)

export type AttributesResponse = v.InferOutput<typeof AttributesResponseSchema>

export const AuditNodeInfoSchema = v.pipe(
  v.object({
    countChildren: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of direct children\n\n(no recursion; for rooms only)'),
      ),
    ),
    nodeId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Node ID'),
    ),
    nodeIsEncrypted: v.optional(v.pipe(v.boolean(), v.description('Encryption state'))),
    nodeName: v.pipe(v.string(), v.description('Node name')),
    nodeParentId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Parent room ID'),
      ),
    ),
    nodeParentPath: v.pipe(
      v.string(),
      v.description('Parent node path\n\n`/` if node is a root node (room)'),
    ),
  }),
  v.description('Audit node info'),
)

export type AuditNodeInfo = v.InferOutput<typeof AuditNodeInfoSchema>

export const AuditNodeInfoResponseSchema = v.object({
  items: v.pipe(v.array(AuditNodeInfoSchema), v.description('List of audit node info items')),
  range: RangeSchema,
})

export type AuditNodeInfoResponse = v.InferOutput<typeof AuditNodeInfoResponseSchema>

export const NodePermissionsSchema = v.pipe(
  v.object({
    change: v.pipe(
      v.boolean(),
      v.description(
        'User / Group may update metadata of nodes: rename files and folders, change classification, etc.',
      ),
    ),
    create: v.pipe(
      v.boolean(),
      v.description(
        'User / Group may upload files, create folders and copy / move files to this room, overwriting is not possible.',
      ),
    ),
    delete: v.pipe(
      v.boolean(),
      v.description(
        'User / Group may overwrite and remove files / folders, move files from this room.',
      ),
    ),
    deleteRecycleBin: v.pipe(
      v.boolean(),
      v.description('User / Group may permanently remove files / folders from the recycle bin.'),
    ),
    manage: v.pipe(
      v.boolean(),
      v.description(
        'User / Group may grant all of the above permissions to other users and groups independently,\n\nmay update room metadata and create / update / delete subordinary rooms, has all permissions.',
      ),
    ),
    manageDownloadShare: v.pipe(
      v.boolean(),
      v.description(
        'User / Group may create Download Shares for files and containers view all previously created Download Shares in this room.',
      ),
    ),
    manageUploadShare: v.pipe(
      v.boolean(),
      v.description(
        'User / Group may create Upload Shares for containers, view all previously created Upload Shares in this room.',
      ),
    ),
    read: v.pipe(
      v.boolean(),
      v.description(
        'User / Group may see all rooms, files and folders in the room and download everything, copy files from this room.',
      ),
    ),
    readRecycleBin: v.pipe(
      v.boolean(),
      v.description('User / Group may look up files / folders in the recycle bin.'),
    ),
    restoreRecycleBin: v.pipe(
      v.boolean(),
      v.description(
        'User / Group may restore files / folders from recycle bin - room permissions required.',
      ),
    ),
  }),
  v.description('Node permissions'),
)

export type NodePermissions = v.InferOutput<typeof NodePermissionsSchema>

export const AuditUserPermissionSchema = v.pipe(
  v.object({
    permissions: NodePermissionsSchema,
    userFirstName: v.pipe(v.string(), v.description('User first name')),
    userId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique identifier for the user'),
    ),
    userLastName: v.pipe(v.string(), v.description('User last name')),
    userLogin: v.pipe(v.string(), v.description('User login name')),
  }),
  v.description('Audit user permissions report'),
)

export type AuditUserPermission = v.InferOutput<typeof AuditUserPermissionSchema>

export const UserInfoSchema = v.pipe(
  v.object({
    avatarUuid: v.pipe(v.string(), v.description('&#128640; Since v4.11.0\n\nAvatar UUID')),
    displayName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '&#128679; Deprecated since v4.11.0\n\nDisplay name\n\nuse other fields from `UserInfo` instead to combine a display name',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    email: v.optional(v.pipe(v.string(), v.description('&#128640; Since v4.11.0\n\nEmail '))),
    firstName: v.pipe(
      v.string(),
      v.description(
        '&#128640; Since v4.11.0\n\nUser first name (mandatory if `userType` is `internal`)',
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique identifier for the user'),
    ),
    lastName: v.pipe(
      v.string(),
      v.description(
        '&#128640; Since v4.11.0\n\nUser last name (mandatory if `userType` is `internal`)',
      ),
    ),
    title: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.18.0\n\nJob title'),
        v.metadata({ deprecated: true }),
      ),
    ),
    userName: v.pipe(
      v.string(),
      v.description('&#128640; Since v4.13.0\n\nUsername (only returned for `internal` users)'),
    ),
    userType: v.pipe(
      v.picklist(['system', 'internal', 'external', 'deleted']),
      v.description(
        '&#128640; Since v4.11.0\n\nUser type:\n\n* `internal` - ordinary DRACOON user\n\n* `external` - external user without DRACOON account\n\n* `system` - system user (non human &#128125;)\n\n* `deleted` - deleted DRACOON user',
      ),
    ),
  }),
  v.description('User information'),
)

export type UserInfo = v.InferOutput<typeof UserInfoSchema>

export const AuditNodeResponseSchema = v.pipe(
  v.object({
    auditUserPermissionList: v.pipe(
      v.array(AuditUserPermissionSchema),
      v.description('List of assigned users with permissions'),
    ),
    nodeCntChildren: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of direct children\n\n(no recursion; for rooms only)'),
    ),
    nodeCreatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Creation date'),
      ),
    ),
    nodeCreatedBy: v.optional(UserInfoSchema),
    nodeHasActivitiesLog: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Is activities log active (for rooms only)'),
    ),
    nodeHasRecycleBin: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '&#128679; Deprecated since v4.10.0\n\nIs recycle bin active (for rooms only)\n\nRecycle bin is always on (disabling is not possible).',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    nodeId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Node ID'),
    ),
    nodeIsEncrypted: v.optional(v.pipe(v.boolean(), v.description('Encryption state'))),
    nodeName: v.pipe(v.string(), v.description('Node name')),
    nodeParentId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Parent node ID (room or folder)'),
      ),
    ),
    nodeParentPath: v.pipe(
      v.string(),
      v.description('Parent node path\n\n`/` if node is a root node (room)'),
    ),
    nodeQuota: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Quota in byte'),
      ),
    ),
    nodeRecycleBinRetentionPeriod: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(9999),
        ),
        v.description('Retention period for deleted nodes in days'),
      ),
    ),
    nodeSize: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Node size in byte'),
      ),
    ),
    nodeUpdatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Modification date'),
      ),
    ),
    nodeUpdatedBy: v.optional(UserInfoSchema),
  }),
  v.description('Audit node report'),
)

export type AuditNodeResponse = v.InferOutput<typeof AuditNodeResponseSchema>

export const AuthMethodSchema = v.pipe(
  v.object({
    isEnabled: v.pipe(v.boolean(), v.description('Is enabled')),
    name: v.pipe(
      v.string(),
      v.description(
        'Authentication methods:\n\n* `basic`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`',
      ),
    ),
    priority: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Priority (smaller values have higher priority)'),
    ),
  }),
  v.description('Authentication method'),
)

export type AuthMethod = v.InferOutput<typeof AuthMethodSchema>

export const AuthConfigSchema = v.pipe(
  v.object({
    authMethods: v.pipe(v.array(AuthMethodSchema), v.description('List of authentication methods')),
  }),
  v.description('Authentication settings'),
)

export type AuthConfig = v.InferOutput<typeof AuthConfigSchema>

export const AuthTokenRestrictionsSchema = v.pipe(
  v.partial(
    v.object({
      accessTokenValidity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          '&#128640; Since v4.13.0\n\nRestricted OAuth access token validity (in seconds)',
        ),
      ),
      refreshTokenValidity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          '&#128640; Since v4.13.0\n\nRestricted OAuth refresh token validity (in seconds)',
        ),
      ),
      restrictionEnabled: v.pipe(
        v.boolean(),
        v.description('&#128640; Since v4.13.0\n\nDefines if OAuth token restrictions are enabled'),
      ),
    }),
  ),
  v.description('Auth token restrictions'),
)

export type AuthTokenRestrictions = v.InferOutput<typeof AuthTokenRestrictionsSchema>

export const AvatarSchema = v.pipe(
  v.object({
    avatarUri: v.pipe(v.string(), v.description('Avatar URI')),
    avatarUuid: v.pipe(v.string(), v.description('Avatar UUID')),
    isCustomAvatar: v.pipe(
      v.boolean(),
      v.description('Determines whether user updated his / her avatar with own image'),
    ),
  }),
  v.description('User avatar information'),
)

export type Avatar = v.InferOutput<typeof AvatarSchema>

export const ChangeGroupMembersRequestSchema = v.pipe(
  v.object({
    ids: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('List of user IDs'),
        ),
      ),
      v.description('List of user IDs'),
    ),
  }),
  v.description('List of user IDs'),
)

export type ChangeGroupMembersRequest = v.InferOutput<typeof ChangeGroupMembersRequestSchema>

export const ChangeNodeCommentRequestSchema = v.pipe(
  v.object({ text: v.pipe(v.string(), v.description('Comment text')) }),
  v.description('Request model for updating a node comment'),
)

export type ChangeNodeCommentRequest = v.InferOutput<typeof ChangeNodeCommentRequestSchema>

export const ChangeUserPasswordRequestSchema = v.pipe(
  v.object({
    newPassword: v.pipe(v.string(), v.description('New password')),
    oldPassword: v.pipe(v.string(), v.description('Old password')),
  }),
  v.description("Request model for updating user's password"),
)

export type ChangeUserPasswordRequest = v.InferOutput<typeof ChangeUserPasswordRequestSchema>

export const CharacterRulesSchema = v.pipe(
  v.object({
    mustContainCharacters: v.pipe(
      v.union([
        v.literal('alpha'),
        v.literal('uppercase'),
        v.literal('lowercase'),
        v.literal('numeric'),
        v.literal('special'),
        v.literal('all'),
        v.literal('none'),
      ]),
      v.description(
        'Characters which a password must contain:\n\n* `alpha` - at least one alphabetical character (`uppercase` OR `lowercase`)\n\n* `uppercase` - at least one uppercase character\n\n* `lowercase` - at least one lowercase character\n\n* `numeric` - at least one numeric character\n\n* `special` - at least one special character (letters and digits excluded)\n\n* `all` - combination of `uppercase`, `lowercase`, `numeric` and `special` (available only in request models)\n\n* `none` - none of the above',
      ),
    ),
    numberOfCharacteristicsToEnforce: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(4),
      ),
      v.description(
        'Number of characteristics to enforce\n\ne.g. from `["uppercase", "lowercase", "numeric", "special"]`\n\nall 4 character sets can be enforced; but also only 2 of them',
      ),
    ),
  }),
  v.description('Password character rules'),
)

export type CharacterRules = v.InferOutput<typeof CharacterRulesSchema>

export const ChunkUploadResponseSchema = v.pipe(
  v.object({
    hash: v.optional(v.pipe(v.string(), v.description('Hash value of transferred chunk'))),
    size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Chunk size'),
    ),
  }),
  v.description('Chunk upload response'),
)

export type ChunkUploadResponse = v.InferOutput<typeof ChunkUploadResponseSchema>

export const ShareClassificationPoliciesSchema = v.pipe(
  v.partial(
    v.object({
      classificationRequiresSharePassword: v.pipe(
        v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        v.description(
          '&#128640; Since v4.30.0\n\nMinimum classification that causes download shares to require a password. `0` means no password will be enforced.',
        ),
      ),
    }),
  ),
  v.description('Shares classification policies'),
)

export type ShareClassificationPolicies = v.InferOutput<typeof ShareClassificationPoliciesSchema>

export const ClassificationPoliciesConfigSchema = v.pipe(
  v.partial(v.object({ shareClassificationPolicies: ShareClassificationPoliciesSchema })),
  v.description('Set of classification policies'),
)

export type ClassificationPoliciesConfig = v.InferOutput<typeof ClassificationPoliciesConfigSchema>

export const CommentSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation date'),
    ),
    createdBy: UserInfoSchema,
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Comment ID'),
    ),
    isChanged: v.pipe(v.boolean(), v.description('Determines whether comment was edited or not')),
    isDeleted: v.pipe(v.boolean(), v.description('Determines whether comment was deleted or not')),
    text: v.pipe(v.string(), v.description('Comment text')),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Modification date'),
    ),
    updatedBy: UserInfoSchema,
  }),
  v.description('Node comment information'),
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const CommentListSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(CommentSchema), v.description('List of node comments')),
    range: RangeSchema,
  }),
  v.description('List of node comments'),
)

export type CommentList = v.InferOutput<typeof CommentListSchema>

export const FileKeySchema = v.pipe(
  v.object({
    iv: v.pipe(v.string(), v.description('Initial vector')),
    key: v.pipe(v.string(), v.description('Encryption key')),
    tag: v.pipe(
      v.string(),
      v.description('Authentication tag\n\n(needed with authenticated encryption)'),
    ),
    version: v.pipe(v.string(), v.description('Version')),
  }),
  v.description('File key information'),
)

export type FileKey = v.InferOutput<typeof FileKeySchema>

export const S3FileUploadPartSchema = v.pipe(
  v.object({
    partEtag: v.pipe(v.string(), v.description('Corresponding part ETag')),
    partNumber: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Corresponding part number'),
    ),
  }),
  v.description('S3 file upload part information'),
)

export type S3FileUploadPart = v.InferOutput<typeof S3FileUploadPartSchema>

export const CompleteS3FileUploadRequestSchema = v.pipe(
  v.object({
    fileKey: v.optional(FileKeySchema),
    fileName: v.optional(v.pipe(v.string(), v.description('New file name to store with'))),
    keepShareLinks: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Preserve Download Share Links and point them to the new node.'),
    ),
    parts: v.pipe(v.array(S3FileUploadPartSchema), v.description('List of S3 file upload parts')),
    resolutionStrategy: v.pipe(
      v.optional(v.picklist(['autorename', 'overwrite', 'fail']), 'autorename'),
      v.description(
        'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
      ),
    ),
  }),
  v.description('Request model for completing a S3 file upload'),
)

export type CompleteS3FileUploadRequest = v.InferOutput<typeof CompleteS3FileUploadRequestSchema>

export const UserFileKeySchema = v.pipe(
  v.object({
    fileKey: FileKeySchema,
    userId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique identifier for the user'),
    ),
  }),
  v.description('User file key'),
)

export type UserFileKey = v.InferOutput<typeof UserFileKeySchema>

export const CompleteS3ShareUploadRequestSchema = v.pipe(
  v.object({
    parts: v.pipe(v.array(S3FileUploadPartSchema), v.description('List of S3 file upload parts')),
    userFileKeyList: v.optional(
      v.pipe(v.array(UserFileKeySchema), v.description('List of user file keys')),
    ),
  }),
  v.description('Request model for completing a S3 file upload'),
)

export type CompleteS3ShareUploadRequest = v.InferOutput<typeof CompleteS3ShareUploadRequestSchema>

export const UserFileKeyListSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(v.array(UserFileKeySchema), v.description('List of user file keys')),
    }),
  ),
  v.description('Mandatory for encrypted shares'),
  v.metadata({ deprecated: true }),
)

export type UserFileKeyList = v.InferOutput<typeof UserFileKeyListSchema>

export const CompleteUploadRequestSchema = v.pipe(
  v.object({
    fileKey: v.optional(FileKeySchema),
    fileName: v.optional(v.pipe(v.string(), v.description('New file name to store with'))),
    keepShareLinks: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Preserve Download Share Links and point them to the new node.'),
    ),
    resolutionStrategy: v.pipe(
      v.optional(v.picklist(['autorename', 'overwrite', 'fail']), 'autorename'),
      v.description(
        'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
      ),
    ),
    userFileKeyList: v.optional(UserFileKeyListSchema),
  }),
  v.description(
    'The body must be empty if public upload token is used.\n\nThe `resolutionStrategy` in that case will be always `autorename`',
  ),
)

export type CompleteUploadRequest = v.InferOutput<typeof CompleteUploadRequestSchema>

export const ConfigOptionListSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(KeyValueEntrySchema), v.description('List of key-value pairs')),
  }),
  v.description('List of key-value pairs'),
)

export type ConfigOptionList = v.InferOutput<typeof ConfigOptionListSchema>

export const ConfigRoomRequestSchema = v.pipe(
  v.object({
    adminGroupIds: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'List of group ids\n\nA room requires at least one admin (user or group)',
            ),
          ),
        ),
        v.description('List of group ids\n\nA room requires at least one admin (user or group)'),
      ),
    ),
    adminIds: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('List of user ids\n\nA room requires at least one admin (user or group)'),
          ),
        ),
        v.description('List of user ids\n\nA room requires at least one admin (user or group)'),
      ),
    ),
    classification: v.pipe(
      v.optional(v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]), 2),
      v.description(
        'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
      ),
    ),
    hasActivitiesLog: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Is activities log active (for rooms only)'),
    ),
    inheritPermissions: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Inherit permissions from parent room\n\n(default: `false` if `parentId` is `0`; otherwise: `true`)',
        ),
      ),
    ),
    newGroupMemberAcceptance: v.pipe(
      v.optional(v.picklist(['autoallow', 'pending']), 'autoallow'),
      v.description(
        'Behaviour when new users are added to the group:\n\n* `autoallow`\n\n* `pending`\n\n\n\nOnly relevant if `adminGroupIds` has items.',
      ),
    ),
    recycleBinRetentionPeriod: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(9999),
        ),
        v.description('Retention period for deleted nodes in days'),
      ),
    ),
    takeOverPermissions: v.optional(
      v.pipe(v.boolean(), v.description('Take over existing permissions')),
    ),
  }),
  v.description('Request model for configuring a room'),
)

export type ConfigRoomRequest = v.InferOutput<typeof ConfigRoomRequestSchema>

export const CopyNodeSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Source node ID'),
    ),
    name: v.optional(v.pipe(v.string(), v.description('New node name'))),
    timestampCreation: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
        ),
      ),
    ),
    timestampModification: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
        ),
      ),
    ),
  }),
  v.description('Copied node information'),
)

export type CopyNode = v.InferOutput<typeof CopyNodeSchema>

export const CopyNodesRequestSchema = v.pipe(
  v.object({
    items: v.optional(v.pipe(v.array(CopyNodeSchema), v.description('List of nodes to be copied'))),
    keepShareLinks: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Preserve Download Share Links and point them to the new node.'),
    ),
    nodeIds: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Node IDs\n\nPlease use `items` instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        v.description(
          '&#128679; Deprecated since v4.5.0\n\nNode IDs\n\nPlease use `items` instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    resolutionStrategy: v.pipe(
      v.optional(v.picklist(['autorename', 'overwrite', 'fail']), 'autorename'),
      v.description(
        'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
      ),
    ),
  }),
  v.description('Request model for copying nodes'),
)

export type CopyNodesRequest = v.InferOutput<typeof CopyNodesRequestSchema>

export const CreateActiveDirectoryConfigRequestSchema = v.pipe(
  v.object({
    adExportGroup: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If `userImport` is set to `true`,\n\nthe user must be member of this Active Directory group to receive a newly created DRACOON account.',
        ),
      ),
    ),
    alias: v.pipe(v.string(), v.description('Unique name for an Active Directory configuration')),
    createHomeFolder: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "DEPRECATED, will be ignored\n\nDetermines whether a room is created for each user that is created by automatic import (like a home folder).\n\nRoom's name will equal the user's login name.",
      ),
    ),
    homeFolderParent: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'DEPRECATED, will be ignored\n\nID of the room in which the individual rooms for users will be created.',
        ),
      ),
    ),
    ldapUsersDomain: v.pipe(
      v.string(),
      v.description('Search scope of Active Directory; only users below this node can log on.'),
    ),
    sdsImportGroup: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
        ),
      ),
    ),
    serverAdminName: v.pipe(
      v.string(),
      v.description('Distinguished Name (DN) of Active Directory administrative account'),
    ),
    serverAdminPassword: v.pipe(
      v.string(),
      v.description('Password of Active Directory administrative account'),
    ),
    serverIp: v.pipe(v.string(), v.description('IPv4 or IPv6 address or host name')),
    serverPort: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Port'),
    ),
    sslFingerPrint: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
        ),
      ),
    ),
    useLdaps: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Determines whether LDAPS should be used instead of plain LDAP.'),
    ),
    userFilter: v.pipe(
      v.string(),
      v.description('Name of Active Directory attribute that is used as login name.'),
    ),
    userImport: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
      ),
    ),
  }),
  v.description('Request model for creating an Active Directory configuration'),
)

export type CreateActiveDirectoryConfigRequest = v.InferOutput<
  typeof CreateActiveDirectoryConfigRequestSchema
>

export const ObjectExpirationSchema = v.pipe(
  v.object({
    enableExpiration: v.pipe(v.boolean(), v.description('enabled / disabled')),
    expireAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Expiration date'),
      ),
    ),
  }),
  v.description('Expiration information'),
)

export type ObjectExpiration = v.InferOutput<typeof ObjectExpirationSchema>

export const PrivateKeyContainerSchema = v.pipe(
  v.object({
    createdAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('&#128640; Since v4.24.0\n\nCreation date'),
      ),
    ),
    createdBy: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('&#128640; Since v4.24.0\n\nCreated by user'),
      ),
    ),
    privateKey: v.pipe(v.string(), v.description('Private key')),
    version: v.pipe(v.string(), v.description('Version')),
  }),
  v.description('Private key container'),
)

export type PrivateKeyContainer = v.InferOutput<typeof PrivateKeyContainerSchema>

export const PublicKeyContainerSchema = v.pipe(
  v.object({
    createdAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('&#128640; Since v4.24.0\n\nCreation date'),
      ),
    ),
    createdBy: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('&#128640; Since v4.24.0\n\nCreated by user'),
      ),
    ),
    publicKey: v.pipe(v.string(), v.description('Public key')),
    version: v.pipe(v.string(), v.description('Version')),
  }),
  v.description('Public key container'),
)

export type PublicKeyContainer = v.InferOutput<typeof PublicKeyContainerSchema>

export const UserKeyPairContainerSchema = v.pipe(
  v.object({
    privateKeyContainer: PrivateKeyContainerSchema,
    publicKeyContainer: PublicKeyContainerSchema,
  }),
  v.description('Key pair container'),
)

export type UserKeyPairContainer = v.InferOutput<typeof UserKeyPairContainerSchema>

export const CreateDownloadShareRequestSchema = v.pipe(
  v.object({
    creatorLanguage: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.20.0\n\nLanguage tag for messages to creator'),
        v.metadata({ deprecated: true }),
      ),
    ),
    expiration: v.optional(ObjectExpirationSchema),
    fileKey: v.optional(FileKeySchema),
    internalNotes: v.optional(
      v.pipe(v.string(), v.description('&#128640; Since v4.11.0\n\nInternal notes')),
    ),
    keyPair: v.optional(UserKeyPairContainerSchema),
    mailBody: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.11.0\n\nNotification email content'),
        v.metadata({ deprecated: true }),
      ),
    ),
    mailRecipients: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient email addresses',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    mailSubject: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.11.0\n\nNotification email subject'),
        v.metadata({ deprecated: true }),
      ),
    ),
    maxDownloads: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Max allowed downloads'),
      ),
    ),
    name: v.optional(
      v.pipe(v.string(), v.description('Alias name\n\n(default: name of the shared node)')),
    ),
    nodeId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Source node ID'),
    ),
    notes: v.optional(v.pipe(v.string(), v.description('User notes'))),
    notifyCreator: v.pipe(
      v.optional(v.boolean(), false),
      v.description('&#128679; Deprecated since v4.20.0\n\nNotify creator on every download.'),
      v.metadata({ deprecated: true }),
    ),
    password: v.optional(
      v.pipe(v.string(), v.description('Access password, not allowed for encrypted shares')),
    ),
    receiverLanguage: v.optional(
      v.pipe(v.string(), v.description('Language tag for messages to receiver')),
    ),
    sendMail: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        '&#128679; Deprecated since v4.11.0\n\nNotify recipients via email\n\nPlease use `POST /shares/downloads/{share_id}/email` API instead.',
      ),
      v.metadata({ deprecated: true }),
    ),
    sendSms: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        '&#128679; Deprecated since v4.11.0\n\nSend share password via SMS\n\nPlease use `textMessageRecipients` attribute instead.',
      ),
      v.metadata({ deprecated: true }),
    ),
    showCreatorName: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Show creator first and last name.'),
    ),
    showCreatorUsername: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Show creator email address.'),
    ),
    smsRecipients: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.11.0\n\nCSV string of recipient MSISDNs'),
        v.metadata({ deprecated: true }),
      ),
    ),
    textMessageRecipients: v.optional(
      v.pipe(
        v.array(
          v.pipe(v.string(), v.description('List of recipient FQTNs\n\nE.123 / E.164 Format')),
        ),
        v.description('&#128640; Since v4.11.0\n\nList of recipient FQTNs\n\nE.123 / E.164 Format'),
      ),
    ),
  }),
  v.description('Request model for creating a Download Share'),
)

export type CreateDownloadShareRequest = v.InferOutput<typeof CreateDownloadShareRequestSchema>

export const CreateFileUploadRequestSchema = v.pipe(
  v.object({
    classification: v.optional(
      v.pipe(
        v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        v.description(
          'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\n(default: classification from parent room)',
        ),
      ),
    ),
    directS3Upload: v.pipe(
      v.optional(v.boolean(), false),
      v.description('&#128640; Since v4.15.0\n\nUpload direct to S3'),
    ),
    expiration: v.optional(ObjectExpirationSchema),
    name: v.pipe(v.string(), v.description('File name')),
    notes: v.optional(
      v.pipe(v.string(), v.description('User notes\n\nUse empty string to remove.')),
    ),
    parentId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Parent node ID (room or folder)'),
    ),
    size: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('File size in byte'),
      ),
    ),
    timestampCreation: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
        ),
      ),
    ),
    timestampModification: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
        ),
      ),
    ),
  }),
  v.description('Request model for creating an upload channel'),
)

export type CreateFileUploadRequest = v.InferOutput<typeof CreateFileUploadRequestSchema>

export const CreateFileUploadResponseSchema = v.pipe(
  v.object({
    token: v.pipe(v.string(), v.description('Upload token')),
    uploadId: v.pipe(v.string(), v.description('Upload (channel) ID')),
    uploadUrl: v.pipe(v.string(), v.description('(public) Upload URL')),
  }),
  v.description('Upload channel information'),
)

export type CreateFileUploadResponse = v.InferOutput<typeof CreateFileUploadResponseSchema>

export const CreateFolderRequestSchema = v.pipe(
  v.object({
    classification: v.optional(
      v.pipe(
        v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        v.description(
          '&#128640; Since v4.30.0\n\nClassification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
        ),
      ),
    ),
    name: v.pipe(v.string(), v.description('Name')),
    notes: v.optional(
      v.pipe(v.string(), v.description('User notes\n\nUse empty string to remove.')),
    ),
    parentId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Parent node ID (room or folder)'),
    ),
    timestampCreation: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
        ),
      ),
    ),
    timestampModification: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
        ),
      ),
    ),
  }),
  v.description('Request model for creating a folder'),
)

export type CreateFolderRequest = v.InferOutput<typeof CreateFolderRequestSchema>

export const CreateGroupRequestSchema = v.pipe(
  v.object({
    expiration: v.optional(ObjectExpirationSchema),
    name: v.pipe(v.string(), v.description('Group name')),
  }),
  v.description('Request model for creating a group'),
)

export type CreateGroupRequest = v.InferOutput<typeof CreateGroupRequestSchema>

export const CreateKeyPairRequestSchema = v.pipe(
  v.object({
    previousPrivateKey: PrivateKeyContainerSchema,
    privateKeyContainer: PrivateKeyContainerSchema,
    publicKeyContainer: PublicKeyContainerSchema,
  }),
  v.description('Request model for creating a key pair'),
)

export type CreateKeyPairRequest = v.InferOutput<typeof CreateKeyPairRequestSchema>

export const CreateNodeCommentRequestSchema = v.pipe(
  v.object({ text: v.pipe(v.string(), v.description('Comment text')) }),
  v.description('Request model for creating a node comment'),
)

export type CreateNodeCommentRequest = v.InferOutput<typeof CreateNodeCommentRequestSchema>

export const CreateOAuthClientRequestSchema = v.pipe(
  v.object({
    accessTokenValidity: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Validity of the access token in seconds.'),
      ),
    ),
    approvalValidity: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('&#128640; Since v4.22.0\n\nValidity of the approval interval in seconds.'),
      ),
    ),
    clientId: v.optional(v.pipe(v.string(), v.description('ID of the OAuth client'))),
    clientName: v.pipe(
      v.string(),
      v.description('Name, which is shown at the client configuration and authorization.'),
    ),
    clientSecret: v.optional(
      v.pipe(v.string(), v.description('Secret, which client uses at authentication.')),
    ),
    clientType: v.optional(
      v.pipe(
        v.picklist(['confidential', 'public']),
        v.description('Determines whether client is a confidential or public client.'),
      ),
    ),
    grantTypes: v.pipe(
      v.union([
        v.literal('authorization_code'),
        v.literal('client_credentials'),
        v.literal('implicit'),
        v.literal('password'),
        v.literal('refresh_token'),
      ]),
      v.description(
        'Authorized grant types\n\n* `authorization_code`\n\n* `implicit`\n\n* `password`\n\n* `client_credentials`\n\n* `refresh_token`\n\n\n\ncf. [RFC 6749](https://tools.ietf.org/html/rfc6749)',
      ),
    ),
    redirectUris: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.description('URIs, to which a user is redirected after authorization.'),
        ),
      ),
      v.description('URIs, to which a user is redirected after authorization.'),
    ),
    refreshTokenValidity: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Validity of the refresh token in seconds.'),
      ),
    ),
  }),
  v.description('Request model for creating an OAuth client'),
)

export type CreateOAuthClientRequest = v.InferOutput<typeof CreateOAuthClientRequestSchema>

export const CreateOpenIdIdpConfigRequestSchema = v.pipe(
  v.object({
    authorizationEndPointUrl: v.pipe(
      v.string(),
      v.description('URL of the authorization endpoint'),
    ),
    clientId: v.pipe(v.string(), v.description('ID of the OpenID client')),
    clientSecret: v.pipe(v.string(), v.description('Secret, which client uses at authentication.')),
    fallbackMappingClaim: v.optional(
      v.pipe(
        v.string(),
        v.description('Name of the claim which is used for the user mapping fallback.'),
      ),
    ),
    flow: v.optional(
      v.pipe(
        v.picklist(['authorization_code', 'hybrid']),
        v.description('&#128640; Since v4.11.0\n\nFlow, which is used at authentication'),
      ),
    ),
    issuer: v.pipe(
      v.string(),
      v.description('Issuer identifier of the IDP\n\nThe value is a case sensitive URL.'),
    ),
    jwksEndPointUrl: v.pipe(v.string(), v.description('URL of the JWKS endpoint')),
    mappingClaim: v.pipe(
      v.string(),
      v.description('Name of the claim which is used for the user mapping.'),
    ),
    name: v.pipe(v.string(), v.description('Name of the IDP')),
    pkceChallengeMethod: v.pipe(
      v.optional(v.string(), 'plain'),
      v.description(
        'PKCE code challenge method.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
      ),
    ),
    pkceEnabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Determines whether PKCE is enabled.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
      ),
    ),
    redirectUris: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.description('URIs, to which a user is redirected after authorization.'),
        ),
      ),
      v.description('URIs, to which a user is redirected after authorization.'),
    ),
    scopes: v.pipe(
      v.array(v.pipe(v.string(), v.description('List of requested scopes'))),
      v.description('List of requested scopes'),
    ),
    tokenEndPointUrl: v.pipe(v.string(), v.description('URL of the token endpoint')),
    userImportEnabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
      ),
    ),
    userImportGroup: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
        ),
      ),
    ),
    userInfoEndPointUrl: v.pipe(v.string(), v.description('URL of the user info endpoint')),
    userInfoSource: v.optional(
      v.pipe(
        v.picklist(['user_info_endpoint', 'id_token']),
        v.description(
          '&#128640; Since v4.23.0\n\nSource, which is used to get user information at the import or update of a user.',
        ),
      ),
    ),
    userManagementUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('URL of the user management UI.\n\nUse empty string to remove.'),
      ),
    ),
    userUpdateEnabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Determines if the DRACOON account is updated with data from AD / IDP.\n\nFor OpenID Connect, the scopes `email` and `profile` are needed.',
      ),
    ),
  }),
  v.description('Request model for creating an OpenID Connect IDP configuration'),
)

export type CreateOpenIdIdpConfigRequest = v.InferOutput<typeof CreateOpenIdIdpConfigRequestSchema>

export const CreateRoomRequestSchema = v.pipe(
  v.object({
    adminGroupIds: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'List of group ids\n\nA room requires at least one admin (user or group)',
            ),
          ),
        ),
        v.description('List of group ids\n\nA room requires at least one admin (user or group)'),
      ),
    ),
    adminIds: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('List of user ids\n\nA room requires at least one admin (user or group)'),
          ),
        ),
        v.description('List of user ids\n\nA room requires at least one admin (user or group)'),
      ),
    ),
    classification: v.pipe(
      v.optional(v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]), 2),
      v.description(
        'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
      ),
    ),
    hasActivitiesLog: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Is activities log active (for rooms only)'),
    ),
    hasRecycleBin: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '&#128679; Deprecated since v4.10.0\n\nIs recycle bin active (for rooms only)\n\nRecycle bin is always on (disabling is not possible).',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    inheritPermissions: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Inherit permissions from parent room\n\n(default: `false` if `parentId` is `0`; otherwise: `true`)',
        ),
      ),
    ),
    name: v.pipe(v.string(), v.description('Name')),
    newGroupMemberAcceptance: v.pipe(
      v.optional(v.picklist(['autoallow', 'pending']), 'autoallow'),
      v.description(
        'Behaviour when new users are added to the group:\n\n* `autoallow`\n\n* `pending`\n\n\n\nOnly relevant if `adminGroupIds` has items.',
      ),
    ),
    notes: v.optional(
      v.pipe(v.string(), v.description('User notes\n\nUse empty string to remove.')),
    ),
    parentId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Parent room ID or `null` (not 0) to create a top level room'),
      ),
    ),
    quota: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Quota in byte'),
      ),
    ),
    recycleBinRetentionPeriod: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(9999),
        ),
        v.description('Retention period for deleted nodes in days'),
      ),
    ),
    timestampCreation: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
        ),
      ),
    ),
    timestampModification: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
        ),
      ),
    ),
  }),
  v.description('Request model for creating a room'),
)

export type CreateRoomRequest = v.InferOutput<typeof CreateRoomRequestSchema>

export const CreateShareUploadChannelRequestSchema = v.pipe(
  v.object({
    directS3Upload: v.pipe(
      v.optional(v.boolean(), false),
      v.description('&#128640; Since v4.15.0\n\nUpload direct to S3'),
    ),
    name: v.pipe(v.string(), v.description('File name')),
    password: v.optional(v.pipe(v.string(), v.description('Password'))),
    size: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('File size in byte'),
      ),
    ),
    timestampCreation: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
        ),
      ),
    ),
    timestampModification: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
        ),
      ),
    ),
  }),
  v.description('Request model for creating an upload channel'),
)

export type CreateShareUploadChannelRequest = v.InferOutput<
  typeof CreateShareUploadChannelRequestSchema
>

export const CreateShareUploadChannelResponseSchema = v.pipe(
  v.object({
    uploadId: v.pipe(v.string(), v.description('Upload (channel) ID')),
    uploadUrl: v.pipe(v.string(), v.description('(public) Upload URL')),
  }),
  v.description('Upload channel information'),
)

export type CreateShareUploadChannelResponse = v.InferOutput<
  typeof CreateShareUploadChannelResponseSchema
>

export const CreateUploadShareRequestSchema = v.pipe(
  v.object({
    creatorLanguage: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.20.0\n\nLanguage tag for messages to creator'),
        v.metadata({ deprecated: true }),
      ),
    ),
    expiration: v.optional(ObjectExpirationSchema),
    filesExpiryPeriod: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of days after which uploaded files expire'),
      ),
    ),
    internalNotes: v.optional(
      v.pipe(v.string(), v.description('&#128640; Since v4.11.0\n\nInternal notes')),
    ),
    mailBody: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.11.0\n\nNotification email content'),
        v.metadata({ deprecated: true }),
      ),
    ),
    mailRecipients: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient email addresses',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    mailSubject: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.11.0\n\nNotification email subject'),
        v.metadata({ deprecated: true }),
      ),
    ),
    maxSize: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Maximal total size of uploaded files (in bytes)'),
      ),
    ),
    maxSlots: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximal amount of files to upload'),
      ),
    ),
    name: v.optional(
      v.pipe(v.string(), v.description('Alias name\n\n(default: name of the shared node)')),
    ),
    notes: v.optional(v.pipe(v.string(), v.description('User notes'))),
    notifyCreator: v.pipe(
      v.optional(v.boolean(), false),
      v.description('&#128679; Deprecated since v4.20.0\n\nNotify creator on every upload.'),
      v.metadata({ deprecated: true }),
    ),
    password: v.optional(v.pipe(v.string(), v.description('Password'))),
    receiverLanguage: v.optional(
      v.pipe(v.string(), v.description('Language tag for messages to receiver')),
    ),
    sendMail: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        '&#128679; Deprecated since v4.11.0\n\nNotify recipients via email\n\nPlease use `POST /shares/uploads/{share_id}/email` API instead.',
      ),
      v.metadata({ deprecated: true }),
    ),
    sendSms: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        '&#128679; Deprecated since v4.11.0\n\nSend share password via SMS\n\nPlease use `textMessageRecipients` attribute instead.',
      ),
      v.metadata({ deprecated: true }),
    ),
    showCreatorName: v.pipe(
      v.optional(v.boolean(), false),
      v.description('&#128640; Since v4.11.0\n\nShow creator first and last name.'),
    ),
    showCreatorUsername: v.pipe(
      v.optional(v.boolean(), false),
      v.description('&#128640; Since v4.11.0\n\nShow creator email address.'),
    ),
    showUploadedFiles: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Allow display of already uploaded files'),
    ),
    smsRecipients: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.11.0\n\nCSV string of recipient MSISDNs'),
        v.metadata({ deprecated: true }),
      ),
    ),
    targetId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Target room or folder ID'),
    ),
    textMessageRecipients: v.optional(
      v.pipe(
        v.array(
          v.pipe(v.string(), v.description('List of recipient FQTNs\n\nE.123 / E.164 Format')),
        ),
        v.description('&#128640; Since v4.11.0\n\nList of recipient FQTNs\n\nE.123 / E.164 Format'),
      ),
    ),
  }),
  v.description('Request model for creating an Upload Share'),
)

export type CreateUploadShareRequest = v.InferOutput<typeof CreateUploadShareRequestSchema>

export const UserAuthDataSchema = v.pipe(
  v.object({
    adConfigId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description("ID of the user's Active Directory."),
      ),
    ),
    login: v.optional(v.pipe(v.string(), v.description('User login name'))),
    method: v.pipe(
      v.string(),
      v.description(
        'Authentication method\n\n\n\nAuthentication methods:\n\n* `basic`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`',
      ),
    ),
    mustChangePassword: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Determines whether user has to change his / her password\n\n* default: `true` for `basic` auth type\n\n* default: `false` for `active_directory`, `openid` and `radius` auth types',
        ),
      ),
    ),
    oidConfigId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description("ID of the user's OIDC provider."),
      ),
    ),
    password: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Password (only relevant for `basic` authentication type)\n\n*NOT* your Active Directory, OpenID or RADIUS password!',
        ),
      ),
    ),
  }),
  v.description('User Authentication Data'),
)

export type UserAuthData = v.InferOutput<typeof UserAuthDataSchema>

export const UserAuthMethodSchema = v.pipe(
  v.object({
    authId: v.pipe(
      v.string(),
      v.description(
        'Authentication method\n\n\n\nAuthentication methods:\n\n* `basic`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`',
      ),
    ),
    isEnabled: v.pipe(v.boolean(), v.description('Is enabled')),
    options: v.optional(
      v.pipe(v.array(KeyValueEntrySchema), v.description('Authentication method options')),
    ),
  }),
  v.description('Authentication method'),
  v.metadata({ deprecated: true }),
)

export type UserAuthMethod = v.InferOutput<typeof UserAuthMethodSchema>

export const MfaConfigSchema = v.pipe(
  v.partial(v.object({ mfaEnforced: v.boolean() })),
  v.description('Multi-factor authentication configuration'),
)

export type MfaConfig = v.InferOutput<typeof MfaConfigSchema>

export const CreateUserRequestSchema = v.pipe(
  v.object({
    authData: v.optional(UserAuthDataSchema),
    authMethods: v.optional(
      v.pipe(
        v.array(UserAuthMethodSchema),
        v.description(
          '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    email: v.optional(v.pipe(v.string(), v.description('Email '))),
    expiration: v.optional(ObjectExpirationSchema),
    firstName: v.pipe(v.string(), v.description('User first name')),
    gender: v.pipe(
      v.optional(v.string(), 'n'),
      v.description(
        '&#128679; Deprecated since v4.12.0\n\nGender\n\nDo NOT use `gender`! It will be ignored.',
      ),
      v.metadata({ deprecated: true }),
    ),
    isNonmemberViewer: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '&#128640; Since v4.12.0\n\nDetermines whether user has the role NONMEMBER_VIEWER',
        ),
      ),
    ),
    lastName: v.pipe(v.string(), v.description('User last name')),
    login: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.13.0\n\nUser login name'),
        v.metadata({ deprecated: true }),
      ),
    ),
    mfaConfig: v.optional(MfaConfigSchema),
    needsToChangePassword: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '&#128679; Deprecated since v4.13.0\n\nDetermines whether user has to change his / her initial password.\n\nuse `authDate.mustChangePassword` instead',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    notifyUser: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '&#128640; Since v4.9.0\n\nNotify user about his new account\n\n* default: `true` for `basic` auth type\n\n* default: `false` for `active_directory`, `openid` and `radius` auth types',
        ),
      ),
    ),
    password: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '&#128679; Deprecated since v4.13.0\n\nAn initial password may be preset\n\nuse `authData` instead',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    phone: v.optional(v.pipe(v.string(), v.description('Phone number'))),
    receiverLanguage: v.optional(v.pipe(v.string(), v.description('IETF language tag'))),
    title: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.18.0\n\nJob title'),
        v.metadata({ deprecated: true }),
      ),
    ),
    userName: v.optional(v.pipe(v.string(), v.description('&#128640; Since v4.13.0\n\nUsername'))),
  }),
  v.description('Request model for creating an user'),
)

export type CreateUserRequest = v.InferOutput<typeof CreateUserRequestSchema>

export const CreateWebhookRequestSchema = v.pipe(
  v.object({
    eventTypeNames: v.pipe(
      v.array(v.pipe(v.string(), v.description('List of names of event types'))),
      v.description('List of names of event types'),
    ),
    isEnabled: v.optional(v.pipe(v.boolean(), v.description('Is enabled'))),
    name: v.pipe(v.string(), v.description('Name')),
    secret: v.optional(
      v.pipe(v.string(), v.description('Secret; used for event message signatures')),
    ),
    triggerExampleEvent: v.optional(
      v.pipe(v.boolean(), v.description('If set to true, an example event is being created')),
    ),
    url: v.pipe(v.string(), v.description('URL (must begin with the `HTTPS` scheme)')),
  }),
  v.description('Request model for creating a webhook'),
)

export type CreateWebhookRequest = v.InferOutput<typeof CreateWebhookRequestSchema>

export const CustomerAttributesSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(KeyValueEntrySchema), v.description('List of customer attributes')),
  }),
  v.description('List of customer attributes'),
)

export type CustomerAttributes = v.InferOutput<typeof CustomerAttributesSchema>

export const CustomerSchema = v.pipe(
  v.object({
    activationCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '&#128679; Deprecated since v4.8.0\n\nCustomer activation code string:\n\n* valid only for types `free` and `demo`\n\n* for `pay` customers it is empty',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    cntGuestUser: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of guest user accounts'),
    ),
    cntInternalUser: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of internal user accounts'),
    ),
    companyName: v.pipe(v.string(), v.description('Company name')),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation date'),
    ),
    customerAttributes: v.optional(CustomerAttributesSchema),
    customerContractType: v.pipe(
      v.picklist(['demo', 'free', 'pay']),
      v.description('Customer type'),
    ),
    customerUuid: v.pipe(v.string(), v.description('&#128640; Since v4.21.0\n\nCustomer UUID')),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique identifier for the customer'),
    ),
    isLocked: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
      ),
    ),
    lastLoginAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date of last seen login for the customer'),
      ),
    ),
    lockStatus: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
      ),
      v.metadata({ deprecated: true }),
    ),
    providerCustomerId: v.optional(v.pipe(v.string(), v.description('Provider customer ID'))),
    quotaMax: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Maximal disc space which can be allocated by customer in bytes. -1 for unlimited',
      ),
    ),
    quotaUsed: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Used amount of disc space in bytes'),
    ),
    trialDaysLeft: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of days left for trial period (relevant only for type `demo`)\n\n(not used)',
        ),
      ),
    ),
    updatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Modification date'),
      ),
    ),
    userMax: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Maximal number of users'),
    ),
    userUsed: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of users which are already allocated.'),
    ),
    webhooksMax: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('&#128640; Since v4.19.0\n\nMaximal number of webhooks'),
      ),
    ),
  }),
  v.description('Customer information'),
)

export type Customer = v.InferOutput<typeof CustomerSchema>

export const CustomerDataSchema = v.pipe(
  v.object({
    accountsLimit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('User accounts limit'),
    ),
    accountsUsed: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('User accounts used'),
    ),
    cntGuestUser: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of guest user accounts'),
    ),
    cntInternalUser: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of internal user accounts'),
    ),
    customerEncryptionEnabled: v.pipe(
      v.boolean(),
      v.description('Clientside encryption for customer enabled'),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique identifier for the customer'),
    ),
    isProviderCustomer: v.pipe(v.boolean(), v.description('Customer is Provider Customer')),
    name: v.pipe(v.string(), v.description('Customer name')),
    spaceLimit: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Space limit (in bytes). -1 for unlimited'),
    ),
    spaceUsed: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Space used (in bytes)'),
    ),
  }),
  v.description('Customer information'),
)

export type CustomerData = v.InferOutput<typeof CustomerDataSchema>

export const CustomerListSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(CustomerSchema), v.description('List of customers')),
    range: RangeSchema,
  }),
  v.description('List of customers'),
)

export type CustomerList = v.InferOutput<typeof CustomerListSchema>

export const CustomerSettingsRequestSchema = v.pipe(
  v.partial(
    v.object({
      homeRoomParentName: v.pipe(v.string(), v.description('Homeroom Parent Name')),
      homeRoomQuota: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Homeroom Quota in bytes'),
      ),
      homeRoomsActive: v.pipe(v.boolean(), v.description('Homerooms active')),
    }),
  ),
  v.description('Request model for setting the customer settings'),
)

export type CustomerSettingsRequest = v.InferOutput<typeof CustomerSettingsRequestSchema>

export const CustomerSettingsResponseSchema = v.pipe(
  v.object({
    homeRoomParentId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Homeroom Parent ID'),
      ),
    ),
    homeRoomParentName: v.optional(v.pipe(v.string(), v.description('Homeroom Parent Name'))),
    homeRoomQuota: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Homeroom Quota in bytes'),
      ),
    ),
    homeRoomsActive: v.pipe(v.boolean(), v.description('Homerooms active')),
  }),
  v.description('Customer settings'),
)

export type CustomerSettingsResponse = v.InferOutput<typeof CustomerSettingsResponseSchema>

export const DeleteDeletedNodesRequestSchema = v.pipe(
  v.object({
    deletedNodeIds: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('List of deleted node IDs'),
        ),
      ),
      v.description('List of deleted node IDs'),
    ),
  }),
  v.description('Request model for deleting nodes from recycle bin'),
)

export type DeleteDeletedNodesRequest = v.InferOutput<typeof DeleteDeletedNodesRequestSchema>

export const DeleteDownloadSharesRequestSchema = v.pipe(
  v.object({
    shareIds: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('List of share IDs'),
        ),
      ),
      v.description('List of share IDs'),
    ),
  }),
  v.description('Request model for deleting Download Shares'),
)

export type DeleteDownloadSharesRequest = v.InferOutput<typeof DeleteDownloadSharesRequestSchema>

export const DeleteNodesRequestSchema = v.pipe(
  v.object({
    nodeIds: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('List of node IDs'),
        ),
      ),
      v.description('List of node IDs'),
    ),
  }),
  v.description('Request model for deleting nodes'),
)

export type DeleteNodesRequest = v.InferOutput<typeof DeleteNodesRequestSchema>

export const DeleteUploadSharesRequestSchema = v.pipe(
  v.object({
    shareIds: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('List of share IDs'),
        ),
      ),
      v.description('List of share IDs'),
    ),
  }),
  v.description('Request model for deleting Upload Shares'),
)

export type DeleteUploadSharesRequest = v.InferOutput<typeof DeleteUploadSharesRequestSchema>

export const DeletedNodeSchema = v.pipe(
  v.object({
    accessedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Last access date'),
      ),
    ),
    classification: v.optional(
      v.pipe(
        v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        v.description(
          'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\n(default: classification from parent room)',
        ),
      ),
    ),
    createdAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Creation date'),
      ),
    ),
    createdBy: v.optional(UserInfoSchema),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Deletion date'),
      ),
    ),
    deletedBy: v.optional(UserInfoSchema),
    expireAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Expiration date'),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Node ID'),
      ),
    ),
    isEncrypted: v.optional(v.pipe(v.boolean(), v.description('Encryption state'))),
    name: v.pipe(v.string(), v.description('Node name')),
    notes: v.optional(v.pipe(v.string(), v.description('User notes'))),
    parentId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Parent node ID (room or folder)'),
    ),
    parentPath: v.pipe(
      v.string(),
      v.description('Parent node path\n\n`/` if node is a root node (room)'),
    ),
    referenceId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          '&#128640; Since v4.37.0\n\nReference ID. Identical across all versions of a file',
        ),
      ),
    ),
    size: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Node size in byte'),
      ),
    ),
    type: v.pipe(v.picklist(['folder', 'file']), v.description('Node type')),
    updatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Modification date'),
      ),
    ),
    updatedBy: v.optional(UserInfoSchema),
  }),
  v.description('Deleted node information (Deleted node can be a folder or file)'),
)

export type DeletedNode = v.InferOutput<typeof DeletedNodeSchema>

export const DeletedNodeSummarySchema = v.pipe(
  v.object({
    cntVersions: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of deleted versions of this file'),
    ),
    firstDeletedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('First deleted version'),
    ),
    lastDeletedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Last deleted version'),
    ),
    lastDeletedNodeId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Node ID of last deleted version'),
    ),
    name: v.pipe(v.string(), v.description('Node name')),
    parentId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Parent node ID (room or folder)'),
    ),
    parentPath: v.pipe(
      v.string(),
      v.description('Parent node path\n\n`/` if node is a root node (room)'),
    ),
    referenceId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          '&#128640; Since v4.37.0\n\nReference ID. Identical across all versions of a file',
        ),
      ),
    ),
    timestampCreation: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system',
        ),
      ),
    ),
    timestampModification: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system',
        ),
      ),
    ),
    type: v.pipe(v.picklist(['folder', 'file']), v.description('Node type')),
  }),
  v.description('Deleted node information (Deleted node can be a folder or file)'),
)

export type DeletedNodeSummary = v.InferOutput<typeof DeletedNodeSummarySchema>

export const DeletedNodeSummaryListSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(DeletedNodeSummarySchema),
      v.description('List of deleted nodes (summary)'),
    ),
    range: RangeSchema,
  }),
  v.description('List of deleted nodes'),
)

export type DeletedNodeSummaryList = v.InferOutput<typeof DeletedNodeSummaryListSchema>

export const DeletedNodeVersionsListSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(DeletedNodeSchema), v.description('List of deleted nodes')),
    range: RangeSchema,
  }),
  v.description('List of deleted versions of nodes'),
)

export type DeletedNodeVersionsList = v.InferOutput<typeof DeletedNodeVersionsListSchema>

export const DownloadShareSchema = v.pipe(
  v.object({
    accessKey: v.pipe(v.string(), v.description('Share access key to generate secure link')),
    classification: v.optional(
      v.pipe(
        v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        v.description(
          '&#128679; Deprecated since v4.11.0\n\nClassification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\n(default: classification from parent room)',
        ),
      ),
    ),
    cntDownloads: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Downloads counter (incremented on each download)'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation date'),
    ),
    createdBy: UserInfoSchema,
    dataUrl: v.optional(v.pipe(v.string(), v.description('Path to shared download node'))),
    expireAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Expiration date'),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Share ID'),
    ),
    internalNotes: v.optional(
      v.pipe(v.string(), v.description('&#128640; Since v4.11.0\n\nInternal notes')),
    ),
    isEncrypted: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Encrypted share\n\n(this only applies to shared files, not folders)'),
      ),
    ),
    isProtected: v.optional(v.pipe(v.boolean(), v.description('Is share protected by password'))),
    maxDownloads: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Max allowed downloads'),
      ),
    ),
    name: v.pipe(v.string(), v.description('Alias name')),
    nodeId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Source node ID'),
    ),
    nodePath: v.optional(v.pipe(v.string(), v.description('Path to shared download node'))),
    nodeType: v.optional(v.pipe(v.string(), v.description('Node type'))),
    notes: v.optional(v.pipe(v.string(), v.description('User notes'))),
    notifyCreator: v.pipe(
      v.boolean(),
      v.description('&#128679; Deprecated since v4.20.0\n\nNotify creator on every download.'),
      v.metadata({ deprecated: true }),
    ),
    recipients: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient email addresses',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    showCreatorName: v.optional(
      v.pipe(v.boolean(), v.description('Show creator first and last name.')),
    ),
    showCreatorUsername: v.optional(
      v.pipe(v.boolean(), v.description('Show creator email address.')),
    ),
    smsRecipients: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.11.0\n\nCSV string of recipient MSISDNs'),
        v.metadata({ deprecated: true }),
      ),
    ),
    updatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Modification date'),
      ),
    ),
    updatedBy: v.optional(UserInfoSchema),
  }),
  v.description('Download Share information'),
)

export type DownloadShare = v.InferOutput<typeof DownloadShareSchema>

export const DownloadShareLinkEmailSchema = v.pipe(
  v.object({
    body: v.pipe(v.string(), v.description('Notification email content')),
    receiverLanguage: v.optional(
      v.pipe(v.string(), v.description('Language tag for messages to receiver')),
    ),
    recipients: v.pipe(
      v.array(v.pipe(v.string(), v.description('List of recipient email addresses'))),
      v.description('List of recipient email addresses'),
    ),
  }),
  v.description('Request model for sending an email of a Download Share link'),
)

export type DownloadShareLinkEmail = v.InferOutput<typeof DownloadShareLinkEmailSchema>

export const DownloadShareListSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(DownloadShareSchema), v.description('List of Download Shares')),
    range: RangeSchema,
  }),
  v.description('List of Download Shares'),
)

export type DownloadShareList = v.InferOutput<typeof DownloadShareListSchema>

export const DownloadTokenGenerateResponseSchema = v.pipe(
  v.object({ downloadUrl: v.pipe(v.string(), v.description('Download URL')) }),
  v.description('Download URL'),
)

export type DownloadTokenGenerateResponse = v.InferOutput<
  typeof DownloadTokenGenerateResponseSchema
>

export const EmergencyMfaCodeResponseSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.string(),
      v.description('Emergency TOTP code which can be used instead of standard TOTP code'),
    ),
  }),
  v.description('Emergency TOTP code'),
)

export type EmergencyMfaCodeResponse = v.InferOutput<typeof EmergencyMfaCodeResponseSchema>

export const EnableCustomerEncryptionRequestSchema = v.pipe(
  v.object({
    dataSpaceRescueKey: UserKeyPairContainerSchema,
    enableCustomerEncryption: v.pipe(
      v.boolean(),
      v.description('Set `true` to enable encryption for this customer'),
    ),
  }),
  v.description('Request model for enabling customer encryption'),
)

export type EnableCustomerEncryptionRequest = v.InferOutput<
  typeof EnableCustomerEncryptionRequestSchema
>

export const EncryptRoomRequestSchema = v.pipe(
  v.object({
    dataRoomRescueKey: v.optional(UserKeyPairContainerSchema),
    isEncrypted: v.pipe(v.boolean(), v.description('Encryption state')),
    useDataSpaceRescueKey: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Use system emergency password (rescue key) for files in this room'),
      ),
    ),
  }),
  v.description('Request model for handling encryption settings for a room'),
)

export type EncryptRoomRequest = v.InferOutput<typeof EncryptRoomRequestSchema>

export const EncryptionInfoSchema = v.pipe(
  v.object({
    dataSpaceKeyState: v.pipe(
      v.picklist(['none', 'available', 'pending']),
      v.description('DRACOON key state'),
    ),
    roomKeyState: v.pipe(
      v.picklist(['none', 'available', 'pending']),
      v.description('Room key state'),
    ),
    userKeyState: v.pipe(
      v.picklist(['none', 'available', 'pending']),
      v.description('User key state'),
    ),
  }),
  v.description('Encryption states'),
)

export type EncryptionInfo = v.InferOutput<typeof EncryptionInfoSchema>

export const EncryptionPasswordPoliciesSchema = v.pipe(
  v.partial(
    v.object({
      characterRules: CharacterRulesSchema,
      minLength: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1024),
        ),
        v.description('Minimum number of characters a password must contain'),
      ),
      rejectKeyboardPatterns: v.pipe(
        v.boolean(),
        v.description(
          'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
        ),
      ),
      rejectUserInfo: v.pipe(
        v.boolean(),
        v.description(
          'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
        ),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Modification date'),
      ),
      updatedBy: UserInfoSchema,
    }),
  ),
  v.description('Encryption password policies'),
)

export type EncryptionPasswordPolicies = v.InferOutput<typeof EncryptionPasswordPoliciesSchema>

export const ErrorResponseSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('HTTP status code'),
    ),
    debugInfo: v.optional(v.pipe(v.string(), v.description('Debug information'))),
    errorCode: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Internal error code'),
      ),
    ),
    message: v.pipe(v.string(), v.description('HTTP status code description')),
  }),
  v.description('Error information'),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const EventTypeSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('ID'),
    ),
    name: v.pipe(v.string(), v.description('Name')),
    usableCustomerAdminWebhook: v.pipe(
      v.boolean(),
      v.description('Usable as customer admin webhook'),
    ),
    usableNodeWebhook: v.pipe(v.boolean(), v.description('Usable as node webhook')),
    usablePushNotification: v.pipe(v.boolean(), v.description('Usable as push notification')),
    usableTenantWebhook: v.pipe(v.boolean(), v.description('Usable as tenant webhook')),
  }),
  v.description('Event type information'),
)

export type EventType = v.InferOutput<typeof EventTypeSchema>

export const EventTypeListSchema = v.pipe(
  v.object({ items: v.pipe(v.array(EventTypeSchema), v.description('List of event types')) }),
  v.description('List of event types'),
)

export type EventTypeList = v.InferOutput<typeof EventTypeListSchema>

export const EventlogConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(v.boolean(), v.description('Is eventlog enabled?')),
      logIpEnabled: v.pipe(
        v.boolean(),
        v.description('Determines whether user’s IP address is logged.'),
      ),
      retentionPeriod: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Retention period (in days) of event log entries.\n\nAfter that period, all entries are deleted.\n\nRecommended value: 7',
        ),
      ),
    }),
  ),
  v.description('Eventlog settings'),
)

export type EventlogConfig = v.InferOutput<typeof EventlogConfigSchema>

export const FailoverServerSchema = v.pipe(
  v.object({
    failoverEnabled: v.pipe(v.boolean(), v.description('RADIUS Failover Server is active')),
    failoverIpAddress: v.pipe(
      v.string(),
      v.description('RADIUS Failover Server IP Address\n\nRequired if failover server is enabled.'),
    ),
    failoverPort: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('RADIUS Failover Server Port\n\nRequired if failover server is enabled.'),
    ),
  }),
  v.description('Failover server information'),
)

export type FailoverServer = v.InferOutput<typeof FailoverServerSchema>

export const FeatureSchema = v.pipe(
  v.object({
    featureId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('ID'),
    ),
    featureName: v.pipe(v.string(), v.description('Name')),
    isAvailable: v.pipe(v.boolean(), v.description('Is Available')),
  }),
  v.description('Feature'),
)

export type Feature = v.InferOutput<typeof FeatureSchema>

export const FeaturedOAuthClientSchema = v.pipe(
  v.object({
    isAvailable: v.pipe(v.boolean(), v.description('Is Available')),
    oauthClientName: v.optional(v.string()),
  }),
  v.description('OAuthClientInfo'),
)

export type FeaturedOAuthClient = v.InferOutput<typeof FeaturedOAuthClientSchema>

export const FileKeyContainerSchema = v.pipe(
  v.object({
    iv: v.pipe(v.string(), v.description('Initial vector')),
    key: v.pipe(v.string(), v.description('Encryption key')),
    tag: v.optional(
      v.pipe(
        v.string(),
        v.description('Authentication tag\n\n(needed with authenticated encryption)'),
      ),
    ),
    version: v.pipe(v.string(), v.description('Version')),
  }),
  v.description('File key container'),
)

export type FileKeyContainer = v.InferOutput<typeof FileKeyContainerSchema>

export const FileFileKeysSchema = v.pipe(
  v.partial(
    v.object({
      fileKeyContainer: FileKeyContainerSchema,
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('File ID'),
      ),
    }),
  ),
  v.description('File key information'),
)

export type FileFileKeys = v.InferOutput<typeof FileFileKeysSchema>

export const FileVersionSchema = v.pipe(
  v.object({
    deleted: v.optional(v.boolean()),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Node ID'),
    ),
    name: v.pipe(v.string(), v.description('Name')),
    parentId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Parent node ID (room or folder)'),
      ),
    ),
    referenceId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Reference ID. Identical across all versions of a file'),
    ),
  }),
  v.description('List of File Versions'),
)

export type FileVersion = v.InferOutput<typeof FileVersionSchema>

export const FileVersionListSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(FileVersionSchema), v.description('List of file versions')),
    range: RangeSchema,
  }),
  v.description('List of File Versions'),
)

export type FileVersionList = v.InferOutput<typeof FileVersionListSchema>

export const FirstAdminUserSchema = v.pipe(
  v.object({
    authData: v.optional(UserAuthDataSchema),
    authMethods: v.optional(
      v.pipe(
        v.array(UserAuthMethodSchema),
        v.description(
          '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    email: v.optional(v.pipe(v.string(), v.description('Email '))),
    firstName: v.pipe(v.string(), v.description('User first name')),
    gender: v.pipe(
      v.optional(v.string(), 'n'),
      v.description('&#128679; Deprecated since v4.12.0\n\nGender'),
      v.metadata({ deprecated: true }),
    ),
    language: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.7.0\n\nLanguage ID or ISO 639-1 code'),
        v.metadata({ deprecated: true }),
      ),
    ),
    lastName: v.pipe(v.string(), v.description('User last name')),
    login: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.13.0\n\nUser login name'),
        v.metadata({ deprecated: true }),
      ),
    ),
    needsToChangePassword: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '&#128679; Deprecated since v4.13.0\n\nDetermines whether user has to change his / her initial password.\n\nuse `authDate.mustChangePassword` instead',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    needsToChangeUserName: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        '&#128679; Deprecated since v4.13.0\n\nIf `true`, the user must change the `userName` at the first login.',
      ),
      v.metadata({ deprecated: true }),
    ),
    notifyUser: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Notify user about his new account\n\n* default: `true` for `basic` auth type\n\n* default: `false` for `active_directory`, `openid` and `radius` auth types',
        ),
      ),
    ),
    password: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '&#128679; Deprecated since v4.13.0\n\nAn initial password may be preset\n\nuse `authData` instead',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    phone: v.optional(v.pipe(v.string(), v.description('Phone number'))),
    receiverLanguage: v.optional(v.pipe(v.string(), v.description('IETF language tag'))),
    title: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.18.0\n\nJob title'),
        v.metadata({ deprecated: true }),
      ),
    ),
    userName: v.optional(v.pipe(v.string(), v.description('&#128640; Since v4.13.0\n\nUsername'))),
  }),
  v.description('First administrator user'),
)

export type FirstAdminUser = v.InferOutput<typeof FirstAdminUserSchema>

export const GeneralSettingsSchema = v.pipe(
  v.partial(
    v.object({
      authTokenRestrictions: AuthTokenRestrictionsSchema,
      cryptoEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Activation status of client-side encryption.\n\nCan only be enabled once; disabling is not possible.',
        ),
      ),
      emailNotificationButtonEnabled: v.pipe(
        v.boolean(),
        v.description('Enable email notification button'),
      ),
      eulaEnabled: v.pipe(
        v.boolean(),
        v.description('Each user has to confirm the EULA at first login.'),
      ),
      hideLoginInputFields: v.pipe(
        v.boolean(),
        v.description(
          '&#128679; Deprecated since v4.42.0\n\nDefines if login fields should be hidden',
        ),
        v.metadata({ deprecated: true }),
      ),
      mediaServerEnabled: v.pipe(
        v.boolean(),
        v.description(
          '&#128679; Deprecated since v4.12.0\n\nDetermines if the media server is enabled',
        ),
        v.metadata({ deprecated: true }),
      ),
      s3TagsEnabled: v.pipe(
        v.boolean(),
        v.description('&#128640; Since v4.9.0\n\nDefines if S3 tags are enabled'),
      ),
      sharePasswordSmsEnabled: v.pipe(
        v.boolean(),
        v.description('Allow sending of share passwords via SMS'),
      ),
      useS3Storage: v.pipe(v.boolean(), v.description('Defines if S3 is used as storage backend')),
      weakPasswordEnabled: v.pipe(
        v.boolean(),
        v.description(
          '&#128679; Deprecated since v4.14.0\n\nAllow weak password\n\n* A weak password has to fulfill the following criteria:\n\n   * is at least 8 characters long\n\n   * contains letters and numbers\n\n* A strong password has to fulfill the following criteria in addition:\n\n   * contains at least one special character\n\n   * contains upper and lower case characters\n\nPlease use `GET /system/config/policies/passwords` API to get configured password policies.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('General settings'),
)

export type GeneralSettings = v.InferOutput<typeof GeneralSettingsSchema>

export const GeneralSettingsInfoSchema = v.pipe(
  v.object({
    authTokenRestrictions: v.optional(AuthTokenRestrictionsSchema),
    cryptoEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Activation status of client-side encryption.\n\nCan only be enabled once; disabling is not possible.',
        ),
      ),
    ),
    emailNotificationButtonEnabled: v.optional(
      v.pipe(v.boolean(), v.description('Enable email notification button')),
    ),
    eulaEnabled: v.optional(
      v.pipe(v.boolean(), v.description('Each user has to confirm the EULA at first login.')),
    ),
    hideLoginInputFields: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '&#128679; Deprecated since v4.42.0\n\nDefines if login fields should be hidden',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    homeRoomParentId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('&#128640; Since v4.10.0\n\nHomeroom Parent ID'),
        v.metadata({ readOnly: true }),
      ),
    ),
    homeRoomsActive: v.pipe(
      v.boolean(),
      v.description('&#128640; Since v4.10.0\n\nHomerooms active'),
      v.metadata({ readOnly: true }),
    ),
    mediaServerEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '&#128679; Deprecated since v4.12.0\n\nDetermines if the media server is enabled',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    s3TagsEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('&#128640; Since v4.9.0\n\nDefines if S3 tags are enabled'),
      ),
    ),
    sharePasswordSmsEnabled: v.optional(
      v.pipe(v.boolean(), v.description('Allow sending of share passwords via SMS')),
    ),
    subscriptionPlan: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('&#128640; Since v4.30.0\n\nSubscription Plan'),
      v.metadata({ readOnly: true }),
    ),
    useS3Storage: v.optional(
      v.pipe(v.boolean(), v.description('Defines if S3 is used as storage backend')),
    ),
    weakPasswordEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '&#128679; Deprecated since v4.14.0\n\nAllow weak password\n\n* A weak password has to fulfill the following criteria:\n\n   * is at least 8 characters long\n\n   * contains letters and numbers\n\n* A strong password has to fulfill the following criteria in addition:\n\n   * contains at least one special character\n\n   * contains upper and lower case characters\n\nPlease use `GET /system/config/policies/passwords` API to get configured password policies.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description('General settings'),
)

export type GeneralSettingsInfo = v.InferOutput<typeof GeneralSettingsInfoSchema>

export const GeneratePresignedUrlsRequestSchema = v.pipe(
  v.object({
    firstPartNumber: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('First part number of a range of requested presigned URLs (for S3 it is: `1`)'),
    ),
    lastPartNumber: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Last part number of a range of requested presigned URLs'),
    ),
    size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        '`Content-Length` header size for each presigned URL (in bytes)\n\n*MUST* be >= 5 MB except the last part.',
      ),
    ),
  }),
  v.description('Request model for generating presigned URLs'),
)

export type GeneratePresignedUrlsRequest = v.InferOutput<typeof GeneratePresignedUrlsRequestSchema>

export const RightSchema = v.pipe(
  v.object({
    description: v.pipe(v.string(), v.description('Right description')),
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Unique identifier for the right'),
    ),
    name: v.pipe(v.string(), v.description('Right (unique) name')),
  }),
  v.description('Right information'),
)

export type Right = v.InferOutput<typeof RightSchema>

export const RoleSchema = v.pipe(
  v.object({
    description: v.pipe(v.string(), v.description('Role description')),
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Unique identifier for the role'),
    ),
    items: v.optional(
      v.pipe(v.array(RightSchema), v.description('List of reachable right over role')),
    ),
    name: v.pipe(v.string(), v.description('Role (unique) name')),
  }),
  v.description('Role information'),
)

export type Role = v.InferOutput<typeof RoleSchema>

export const RoleListSchema = v.pipe(
  v.object({ items: v.pipe(v.array(RoleSchema), v.description('List of roles')) }),
  v.description('List of roles'),
)

export type RoleList = v.InferOutput<typeof RoleListSchema>

export const GroupSchema = v.pipe(
  v.object({
    cntUsers: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Amount of users'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation date'),
    ),
    createdBy: UserInfoSchema,
    expireAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Expiration date'),
      ),
    ),
    groupRoles: v.optional(RoleListSchema),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique identifier for the group'),
    ),
    name: v.pipe(v.string(), v.description('Group name')),
    updatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Modification date'),
      ),
    ),
    updatedBy: v.optional(UserInfoSchema),
  }),
  v.description('Group information'),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const GroupIdsSchema = v.pipe(
  v.object({
    ids: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('List of group IDs'),
        ),
      ),
      v.description('List of group IDs'),
    ),
  }),
  v.description('Group IDs'),
)

export type GroupIds = v.InferOutput<typeof GroupIdsSchema>

export const GroupInfoSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique identifier for the group'),
    ),
    name: v.pipe(v.string(), v.description('Group name')),
  }),
  v.description('Group information'),
)

export type GroupInfo = v.InferOutput<typeof GroupInfoSchema>

export const GroupListSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(GroupSchema), v.description('List of groups')),
    range: RangeSchema,
  }),
  v.description('List of groups'),
)

export type GroupList = v.InferOutput<typeof GroupListSchema>

export const GroupUserSchema = v.pipe(
  v.object({
    displayName: v.pipe(
      v.string(),
      v.description(
        '&#128679; Deprecated since v4.11.0\n\nDisplay name\n\nuse information from `UserInfo` instead to combine a display name',
      ),
      v.metadata({ deprecated: true }),
    ),
    email: v.pipe(
      v.string(),
      v.description(
        '&#128679; Deprecated since v4.11.0\n\nEmail \n\nuse `email` from `UserInfo` instead',
      ),
      v.metadata({ deprecated: true }),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        '&#128679; Deprecated since v4.11.0\n\nUnique identifier for the user\n\nuse `id` from `UserInfo` instead',
      ),
      v.metadata({ deprecated: true }),
    ),
    isMember: v.pipe(
      v.boolean(),
      v.description('Determines whether user is a member of the group or not'),
    ),
    login: v.pipe(
      v.string(),
      v.description('&#128679; Deprecated since v4.11.0\n\nUser login name'),
      v.metadata({ deprecated: true }),
    ),
    userInfo: UserInfoSchema,
  }),
  v.description('User information'),
)

export type GroupUser = v.InferOutput<typeof GroupUserSchema>

export const GroupUserListSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(GroupUserSchema), v.description('List of group-user mappings')),
    range: RangeSchema,
  }),
  v.description('List of users'),
)

export type GroupUserList = v.InferOutput<typeof GroupUserListSchema>

export const GuestUsersPoliciesConfigSchema = v.pipe(
  v.object({
    isInviteUsersEnabled: v.pipe(
      v.boolean(),
      v.description('Determines whether the invite of users to rooms is enabled.'),
    ),
  }),
  v.description('Set of guest user policies'),
)

export type GuestUsersPoliciesConfig = v.InferOutput<typeof GuestUsersPoliciesConfigSchema>

export const InfrastructurePropertiesSchema = v.pipe(
  v.partial(
    v.object({
      isDracoonCloud: v.pipe(
        v.boolean(),
        v.description(
          '&#128640; Since v4.21.0\n\nDetermines if the DRACOON Core is deployed in the cloud environment',
        ),
      ),
      mediaServerConfigEnabled: v.pipe(
        v.boolean(),
        v.description('Determines if the media server is enabled'),
      ),
      s3DefaultRegion: v.pipe(v.string(), v.description('Suggested S3 Region')),
      s3EnforceDirectUpload: v.pipe(
        v.boolean(),
        v.description('&#128640; Since v4.15.0\n\nEnforce direct upload to S3'),
      ),
      smsConfigEnabled: v.pipe(
        v.boolean(),
        v.description('Allow sending of share passwords via SMS'),
      ),
      tenantUuid: v.pipe(
        v.string(),
        v.description('&#128640; Since v4.21.0\n\nCurrent tenant UUID'),
      ),
    }),
  ),
  v.description('Infrastructure properties'),
)

export type InfrastructureProperties = v.InferOutput<typeof InfrastructurePropertiesSchema>

export const LastAdminGroupRoomSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Room ID'),
    ),
    name: v.pipe(v.string(), v.description('Room name')),
    parentId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Parent room ID'),
      ),
    ),
    parentPath: v.pipe(
      v.string(),
      v.description('Parent node path\n\n`/` if node is a root node (room)'),
    ),
  }),
  v.description('Room information'),
)

export type LastAdminGroupRoom = v.InferOutput<typeof LastAdminGroupRoomSchema>

export const LastAdminGroupRoomListSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(LastAdminGroupRoomSchema), v.description('List of last admin rooms')),
  }),
  v.description('List of (last admin group) rooms'),
)

export type LastAdminGroupRoomList = v.InferOutput<typeof LastAdminGroupRoomListSchema>

export const LastAdminUserRoomSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Room ID'),
    ),
    lastAdminInGroup: v.pipe(
      v.boolean(),
      v.description(
        'Determines whether user is last admin of a room due to being the last member of last admin group',
      ),
    ),
    lastAdminInGroupId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'ID of the last admin group where the user is the only remaining member\n\n(returned only if `lastAdminInGroup` is `true`)',
        ),
      ),
    ),
    name: v.pipe(v.string(), v.description('Room name')),
    parentId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Parent room ID'),
      ),
    ),
    parentPath: v.pipe(
      v.string(),
      v.description('Parent node path\n\n`/` if node is a root node (room)'),
    ),
  }),
  v.description('Room information'),
)

export type LastAdminUserRoom = v.InferOutput<typeof LastAdminUserRoomSchema>

export const LastAdminUserRoomListSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(LastAdminUserRoomSchema), v.description('List of last admin rooms')),
  }),
  v.description('List of (last admin user) rooms'),
)

export type LastAdminUserRoomList = v.InferOutput<typeof LastAdminUserRoomListSchema>

export const LogEventSchema = v.pipe(
  v.object({
    attribute1: v.optional(v.pipe(v.string(), v.description('Attribute 1'))),
    attribute2: v.optional(v.pipe(v.string(), v.description('Attribute 2'))),
    attribute3: v.optional(v.pipe(v.string(), v.description('Attribute 3'))),
    authParentSource: v.optional(v.pipe(v.string(), v.description('Auth parent source ID'))),
    authParentTarget: v.optional(v.pipe(v.string(), v.description('Auth parent target ID'))),
    customerId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unique identifier for the customer'),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Event ID'),
    ),
    message: v.pipe(v.string(), v.description('Event description')),
    objectId1: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Object ID 1'),
      ),
    ),
    objectId2: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Object ID 2'),
      ),
    ),
    objectName1: v.optional(v.pipe(v.string(), v.description('Object name 1'))),
    objectName2: v.optional(v.pipe(v.string(), v.description('Object name 2'))),
    objectType1: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Object type 1'),
      ),
    ),
    objectType2: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Object type 2'),
      ),
    ),
    operationId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Operation type ID'),
      ),
    ),
    operationName: v.optional(v.pipe(v.string(), v.description('Operation name'))),
    status: v.optional(
      v.pipe(
        v.union([v.literal(0), v.literal(2)]),
        v.description('Operation status:\n\n* `0` - Success\n\n* `2` - Error'),
      ),
    ),
    time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Event timestamp'),
    ),
    userClient: v.optional(v.pipe(v.string(), v.description('Client'))),
    userId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique identifier for the user'),
    ),
    userIp: v.optional(v.pipe(v.string(), v.description('User IP'))),
    userName: v.optional(v.pipe(v.string(), v.description('Username'))),
  }),
  v.description('Log event information'),
)

export type LogEvent = v.InferOutput<typeof LogEventSchema>

export const LogEventListSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(LogEventSchema), v.description('List of log events')),
    range: RangeSchema,
  }),
  v.description('List of log events'),
)

export type LogEventList = v.InferOutput<typeof LogEventListSchema>

export const LogOperationSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Operation type ID'),
    ),
    isDeprecated: v.pipe(
      v.boolean(),
      v.description('Determines whether log operation is deprecated or not'),
    ),
    name: v.pipe(v.string(), v.description('Operation name')),
  }),
  v.description('Log operation'),
)

export type LogOperation = v.InferOutput<typeof LogOperationSchema>

export const LogOperationListSchema = v.pipe(
  v.object({
    operationList: v.pipe(v.array(LogOperationSchema), v.description('List of all log operations')),
  }),
  v.description('List of log operations'),
)

export type LogOperationList = v.InferOutput<typeof LogOperationListSchema>

export const PasswordExpirationSchema = v.pipe(
  v.object({
    enabled: v.pipe(
      v.boolean(),
      v.description('Determines whether password expiration is enabled'),
    ),
    maxPasswordAge: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum allowed password age (in days)'),
      ),
    ),
  }),
  v.description('Password expiration information'),
)

export type PasswordExpiration = v.InferOutput<typeof PasswordExpirationSchema>

export const UserLockoutSchema = v.pipe(
  v.object({
    enabled: v.pipe(v.boolean(), v.description('Determines whether user lockout is enabled')),
    lockoutPeriod: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Amount of minutes a user has to wait to make another login attempt after `maxNumberOfLoginFailures` has been exceeded',
        ),
      ),
    ),
    maxNumberOfLoginFailures: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum allowed number of failed login attempts'),
      ),
    ),
  }),
  v.description('User lockout information'),
)

export type UserLockout = v.InferOutput<typeof UserLockoutSchema>

export const LoginPasswordPoliciesSchema = v.pipe(
  v.object({
    characterRules: CharacterRulesSchema,
    minLength: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(1024),
      ),
      v.description('Minimum number of characters a password must contain'),
    ),
    numberOfArchivedPasswords: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(10),
      ),
      v.description(
        'Number of passwords to archive\n\n(must be between `0` and `10`; `0` means that password history is disabled)',
      ),
    ),
    passwordExpiration: PasswordExpirationSchema,
    rejectDictionaryWords: v.pipe(
      v.boolean(),
      v.description('Determines whether a password must NOT contain word(s) from a dictionary'),
    ),
    rejectKeyboardPatterns: v.pipe(
      v.boolean(),
      v.description(
        'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
      ),
    ),
    rejectUserInfo: v.pipe(
      v.boolean(),
      v.description(
        'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
      ),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Modification date'),
    ),
    updatedBy: UserInfoSchema,
    userLockout: UserLockoutSchema,
  }),
  v.description('Login password policies'),
)

export type LoginPasswordPolicies = v.InferOutput<typeof LoginPasswordPoliciesSchema>

export const LoginRequestSchema = v.pipe(
  v.object({
    authType: v.optional(
      v.pipe(
        v.picklist(['basic', 'active_directory', 'radius']),
        v.description('Authentication methods'),
      ),
    ),
    language: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.7.0\n\nLanguage ID or ISO 639-1 code'),
        v.metadata({ deprecated: true }),
      ),
    ),
    login: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.7.0\n\nUser login name'),
        v.metadata({ deprecated: true }),
      ),
    ),
    password: v.pipe(v.string(), v.description('Password')),
    state: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'For RADIUS Access-Challenge\n\nIf a `replyState` is returned, it must be included as `state` in the following request.',
        ),
      ),
    ),
    token: v.optional(v.pipe(v.string(), v.description('RADIUS Token'))),
    userName: v.optional(v.pipe(v.string(), v.description('&#128640; Since v4.13.0\n\nUsername'))),
  }),
  v.description('User credentials'),
)

export type LoginRequest = v.InferOutput<typeof LoginRequestSchema>

export const LoginResponseSchema = v.pipe(
  v.object({ token: v.pipe(v.string(), v.description('Authentication token')) }),
  v.description('Authentication token'),
)

export type LoginResponse = v.InferOutput<typeof LoginResponseSchema>

export const MfaPoliciesConfigSchema = v.pipe(
  v.object({
    isMfaEnforced: v.pipe(
      v.boolean(),
      v.description('Determines whether multi-factor authentication is enforced'),
    ),
  }),
  v.description('Set of multi-factor authentication policies'),
)

export type MfaPoliciesConfig = v.InferOutput<typeof MfaPoliciesConfigSchema>

export const MfaSetupStatusSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation date'),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('ID'),
    ),
    mfaType: v.pipe(
      v.picklist(['TOTP', 'EMERGENCY', 'U2F']),
      v.description('Type of second factor authentication'),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'A name to identify the MFA setup by the user. Default is MFA-type followed by a number',
      ),
    ),
  }),
  v.description('Contains the save-to-send-out information of a MFA-setup'),
)

export type MfaSetupStatus = v.InferOutput<typeof MfaSetupStatusSchema>

export const MfaTotpConfirmationRequestSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('ID'),
  ),
  otp: v.pipe(v.string(), v.description('Generated valid OTP')),
})

export type MfaTotpConfirmationRequest = v.InferOutput<typeof MfaTotpConfirmationRequestSchema>

export const UserIdFileIdItemSchema = v.pipe(
  v.partial(
    v.object({
      fileId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('File ID'),
      ),
      userId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unique identifier for the user'),
      ),
    }),
  ),
  v.description('User ID and file ID mapping'),
)

export type UserIdFileIdItem = v.InferOutput<typeof UserIdFileIdItemSchema>

export const UserUserPublicKeySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unique identifier for the user'),
      ),
      publicKeyContainer: PublicKeyContainerSchema,
    }),
  ),
  v.description('Public key information'),
)

export type UserUserPublicKey = v.InferOutput<typeof UserUserPublicKeySchema>

export const MissingKeysResponseSchema = v.pipe(
  v.partial(
    v.object({
      files: v.pipe(v.array(FileFileKeysSchema), v.description('List of file keys')),
      items: v.pipe(
        v.array(UserIdFileIdItemSchema),
        v.description('List of user ID and file ID mappings'),
      ),
      range: RangeSchema,
      users: v.pipe(v.array(UserUserPublicKeySchema), v.description('List of user public keys')),
    }),
  ),
  v.description('Missing keys information'),
)

export type MissingKeysResponse = v.InferOutput<typeof MissingKeysResponseSchema>

export const MoveNodeSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Source node ID'),
    ),
    name: v.optional(v.pipe(v.string(), v.description('New node name'))),
    timestampCreation: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
        ),
      ),
    ),
    timestampModification: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
        ),
      ),
    ),
  }),
  v.description('Moved node information'),
)

export type MoveNode = v.InferOutput<typeof MoveNodeSchema>

export const MoveNodesRequestSchema = v.pipe(
  v.object({
    items: v.optional(v.pipe(v.array(MoveNodeSchema), v.description('List of nodes to be moved'))),
    keepShareLinks: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Preserve Download Share Links and point them to the new node.'),
    ),
    nodeIds: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Node IDs\n\nPlease use `items` instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        v.description(
          '&#128679; Deprecated since v4.5.0\n\nNode IDs\n\nPlease use `items` instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    resolutionStrategy: v.pipe(
      v.optional(v.picklist(['autorename', 'overwrite', 'fail']), 'autorename'),
      v.description(
        'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
      ),
    ),
  }),
  v.description('Request model for moving nodes'),
)

export type MoveNodesRequest = v.InferOutput<typeof MoveNodesRequestSchema>

export const NewCustomerRequestSchema = v.pipe(
  v.object({
    activationCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '&#128679; Deprecated since v4.8.0\n\nCustomer activation code string:\n\n* valid only for types `free` and `demo`\n\n* for `pay` customers it is empty',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    companyName: v.optional(v.pipe(v.string(), v.description('Company name'))),
    customerAttributes: v.optional(CustomerAttributesSchema),
    customerContractType: v.pipe(
      v.picklist(['demo', 'free', 'pay']),
      v.description('Customer type'),
    ),
    firstAdminUser: FirstAdminUserSchema,
    isLocked: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
      ),
    ),
    lockStatus: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
      ),
      v.metadata({ deprecated: true }),
    ),
    providerCustomerId: v.optional(v.pipe(v.string(), v.description('Provider customer ID'))),
    quotaMax: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Maximal disc space which can be allocated by customer in bytes. -1 for unlimited',
      ),
    ),
    trialDays: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of days left for trial period (relevant only for type `demo`)\n\n(not used)',
        ),
      ),
    ),
    userMax: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Maximal number of users'),
    ),
    webhooksMax: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('&#128640; Since v4.19.0\n\nMaximal number of webhooks'),
      ),
    ),
  }),
  v.description('Request model for creating a customer'),
)

export type NewCustomerRequest = v.InferOutput<typeof NewCustomerRequestSchema>

export const NewCustomerResponseSchema = v.pipe(
  v.object({
    activationCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '&#128679; Deprecated since v4.8.0\n\nCustomer activation code string:\n\n* valid only for types `free` and `demo`\n\n* for `pay` customers it is empty',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    companyName: v.pipe(v.string(), v.description('Company name')),
    createdAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Creation date'),
      ),
    ),
    customerAttributes: v.optional(CustomerAttributesSchema),
    customerContractType: v.pipe(
      v.picklist(['demo', 'free', 'pay']),
      v.description('Customer type'),
    ),
    customerUuid: v.pipe(v.string(), v.description('&#128640; Since v4.21.0\n\nCustomer UUID')),
    firstAdminUser: FirstAdminUserSchema,
    id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unique identifier for the customer'),
      ),
    ),
    isLocked: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
      ),
    ),
    lockStatus: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
      ),
      v.metadata({ deprecated: true }),
    ),
    providerCustomerId: v.optional(v.pipe(v.string(), v.description('Provider customer ID'))),
    quotaMax: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Maximal disc space which can be allocated by customer in bytes. -1 for unlimited',
      ),
    ),
    trialDays: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of days left for trial period (relevant only for type `demo`)\n\n(not used)',
        ),
      ),
    ),
    userMax: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Maximal number of users'),
    ),
    webhooksMax: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('&#128640; Since v4.19.0\n\nMaximal number of webhooks'),
      ),
    ),
  }),
  v.description('Customer information'),
)

export type NewCustomerResponse = v.InferOutput<typeof NewCustomerResponseSchema>

type NodeType = {
  authParentId?: number | undefined
  branchVersion?: number | undefined
  children?: NodeType[] | undefined
  classification?: 1 | 2 | 3 | 4 | undefined
  cntChildren?: number | undefined
  cntComments?: number | undefined
  cntDeletedVersions?: number | undefined
  cntDownloadShares?: number | undefined
  cntFiles?: number | undefined
  cntFolders?: number | undefined
  cntRooms?: number | undefined
  cntUploadShares?: number | undefined
  createdAt?: string | undefined
  createdBy?: v.InferOutput<typeof UserInfoSchema> | undefined
  encryptionInfo?: v.InferOutput<typeof EncryptionInfoSchema> | undefined
  expireAt?: string | undefined
  fileType?: string | undefined
  hasActivitiesLog?: boolean | undefined
  hash?: string | undefined
  id: number
  inheritPermissions?: boolean | undefined
  isBrowsable?: boolean | undefined
  isEncrypted?: boolean | undefined
  isFavorite?: boolean | undefined
  mediaToken?: string | undefined
  mediaType?: string | undefined
  name: string
  notes?: string | undefined
  parentId?: number | undefined
  parentPath?: string | undefined
  permissions?: v.InferOutput<typeof NodePermissionsSchema> | undefined
  quota?: number | undefined
  recycleBinRetentionPeriod?: number | undefined
  referenceId?: number | undefined
  size?: number | undefined
  timestampCreation?: string | undefined
  timestampModification?: string | undefined
  type: 'room' | 'folder' | 'file'
  updatedAt?: string | undefined
  updatedBy?: v.InferOutput<typeof UserInfoSchema> | undefined
}

export const NodeSchema: v.GenericSchema<NodeType> = v.pipe(
  v.object({
    authParentId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('&#128640; Since v4.15.0\n\nAuth parent room ID'),
      ),
    ),
    branchVersion: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Version of last change in this node or a node further down the tree.'),
      ),
    ),
    children: v.optional(
      v.pipe(
        v.array(v.lazy(() => NodeSchema)),
        v.description(
          '&#128679; Deprecated since v4.10.0\n\nChild nodes list (if requested)\n\n(for rooms / folders only)',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    classification: v.optional(
      v.pipe(
        v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        v.description(
          'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential',
        ),
      ),
    ),
    cntChildren: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          '&#128679; Deprecated since v4.11.0\n\nNumber of direct children\n\n(no recursion; for rooms / folders only)',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    cntComments: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Returns the number of comments of this node.'),
      ),
    ),
    cntDeletedVersions: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of deleted versions of this file / folder\n\n(for rooms / folders only)',
        ),
      ),
    ),
    cntDownloadShares: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Returns the number of Download Shares of this node.'),
      ),
    ),
    cntFiles: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          '&#128640; Since v4.11.0\n\nAmount of direct child files where this node is the parent node\n\n(no recursion; for rooms / folders only)',
        ),
      ),
    ),
    cntFolders: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          '&#128640; Since v4.11.0\n\nAmount of direct child folders where this node is the parent node\n\n(no recursion; for rooms / folders only)',
        ),
      ),
    ),
    cntRooms: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          '&#128640; Since v4.11.0\n\nAmount of direct child rooms where this node is the parent node\n\n(no recursion; for rooms only)',
        ),
      ),
    ),
    cntUploadShares: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Returns the number of Upload Shares of this node.'),
      ),
    ),
    createdAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Creation date'),
      ),
    ),
    createdBy: v.optional(UserInfoSchema),
    encryptionInfo: v.optional(EncryptionInfoSchema),
    expireAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Expiration date'),
      ),
    ),
    fileType: v.optional(
      v.pipe(v.string(), v.description('File type / extension (for files only)')),
    ),
    hasActivitiesLog: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Is activities log active (for rooms only)'),
    ),
    hash: v.optional(v.pipe(v.string(), v.description('MD5 hash of file'))),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Node ID'),
    ),
    inheritPermissions: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Inherit permissions from parent room\n\n(default: `false` if `parentId` is `0`; otherwise: `true`)',
        ),
      ),
    ),
    isBrowsable: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '&#128640; Since v4.11.0\n\nDetermines whether node is browsable by client (for rooms only)',
        ),
      ),
    ),
    isEncrypted: v.optional(v.pipe(v.boolean(), v.description('Encryption state'))),
    isFavorite: v.optional(
      v.pipe(v.boolean(), v.description('Node is marked as favorite (for rooms / folders only)')),
    ),
    mediaToken: v.optional(v.pipe(v.string(), v.description('Media server media token'))),
    mediaType: v.optional(v.pipe(v.string(), v.description('File media type (for files only)'))),
    name: v.pipe(v.string(), v.description('Name')),
    notes: v.optional(v.pipe(v.string(), v.description('User notes'))),
    parentId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Parent node ID (room or folder)'),
      ),
    ),
    parentPath: v.optional(
      v.pipe(v.string(), v.description('Parent node path\n\n`/` if node is a root node (room)')),
    ),
    permissions: v.optional(NodePermissionsSchema),
    quota: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Quota in byte'),
      ),
    ),
    recycleBinRetentionPeriod: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(9999),
        ),
        v.description('Retention period for deleted nodes in days'),
      ),
    ),
    referenceId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          '&#128640; Since v4.37.0\n\nReference ID. Identical across all versions of a file',
        ),
      ),
    ),
    size: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Node size in byte'),
      ),
    ),
    timestampCreation: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system',
        ),
      ),
    ),
    timestampModification: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system',
        ),
      ),
    ),
    type: v.pipe(v.picklist(['room', 'folder', 'file']), v.description('Node type')),
    updatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Modification date'),
      ),
    ),
    updatedBy: v.optional(UserInfoSchema),
  }),
  v.description('Node information (Node can be a room, folder or file)'),
)

export type Node = v.InferOutput<typeof NodeSchema>

export const NodeListSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(NodeSchema), v.description('List of nodes')),
    range: RangeSchema,
  }),
  v.description('List of nodes'),
)

export type NodeList = v.InferOutput<typeof NodeListSchema>

export const NodeParentSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Node ID'),
    ),
    name: v.pipe(v.string(), v.description('Node name')),
    parentId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Parent node ID (room or folder)'),
      ),
    ),
    type: v.pipe(v.string(), v.description('Node type')),
  }),
  v.description('Parent node'),
)

export type NodeParent = v.InferOutput<typeof NodeParentSchema>

export const NodeParentListSchema = v.pipe(
  v.partial(
    v.object({ items: v.pipe(v.array(NodeParentSchema), v.description('List of node parents')) }),
  ),
  v.description('List of parent nodes'),
)

export type NodeParentList = v.InferOutput<typeof NodeParentListSchema>

export const NotificationChannelSchema = v.pipe(
  v.object({
    frequency: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Channel frequency (aggregation window size in minutes)'),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Channel ID'),
    ),
    isEnabled: v.pipe(v.boolean(), v.description('Determines whether channel is enabled')),
    name: v.pipe(v.string(), v.description('Name')),
    type: v.pipe(v.string(), v.description('Channel type (only `EMAIL` available at the moment)')),
  }),
  v.description('Notification channel information'),
)

export type NotificationChannel = v.InferOutput<typeof NotificationChannelSchema>

export const NotificationChannelActivationRequestSchema = v.pipe(
  v.object({
    channelId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Channel ID'),
    ),
    isEnabled: v.pipe(v.boolean(), v.description('Determines whether channel is enabled')),
  }),
  v.description('Request model for switching notification channel status'),
)

export type NotificationChannelActivationRequest = v.InferOutput<
  typeof NotificationChannelActivationRequestSchema
>

export const NotificationChannelListSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(NotificationChannelSchema),
      v.description('List of notification channels'),
    ),
  }),
  v.description('List of notification channels'),
)

export type NotificationChannelList = v.InferOutput<typeof NotificationChannelListSchema>

export const NotificationConfigSchema = v.pipe(
  v.object({
    channelIds: v.pipe(
      v.array(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('List of notification channel IDs'),
        ),
      ),
      v.description('List of notification channel IDs'),
    ),
    eventTypeName: v.pipe(v.string(), v.description('Event type name')),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Notification configuration ID'),
    ),
    scopeId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Scope ID'),
    ),
  }),
  v.description('Notification configuration information'),
)

export type NotificationConfig = v.InferOutput<typeof NotificationConfigSchema>

export const NotificationConfigChangeRequestSchema = v.pipe(
  v.object({
    channelIds: v.pipe(
      v.array(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'List of notification channel IDs.\n\nLeave empty to disable notifications.',
          ),
        ),
      ),
      v.description('List of notification channel IDs.\n\nLeave empty to disable notifications.'),
    ),
  }),
  v.description('Request model for updating notification configuration'),
)

export type NotificationConfigChangeRequest = v.InferOutput<
  typeof NotificationConfigChangeRequestSchema
>

export const NotificationConfigListSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(NotificationConfigSchema),
      v.description('List of notification configurations'),
    ),
  }),
  v.description('List of notification configurations'),
)

export type NotificationConfigList = v.InferOutput<typeof NotificationConfigListSchema>

export const NotificationScopeSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Scope ID'),
    ),
    name: v.pipe(v.string(), v.description('Name')),
  }),
  v.description('Notification scope information'),
)

export type NotificationScope = v.InferOutput<typeof NotificationScopeSchema>

export const NotificationScopeListSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(NotificationScopeSchema), v.description('List of notification scopes')),
  }),
  v.description('List of notification scopes'),
)

export type NotificationScopeList = v.InferOutput<typeof NotificationScopeListSchema>

export const OAuthApprovalSchema = v.pipe(
  v.object({
    clientId: v.pipe(v.string(), v.description('ID of the OAuth client')),
    clientName: v.pipe(
      v.string(),
      v.description('Name, which is shown at the client configuration and authorization.'),
    ),
    expiresAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Expiration date of the approval'),
      ),
    ),
  }),
  v.description('OAuth client approval information'),
)

export type OAuthApproval = v.InferOutput<typeof OAuthApprovalSchema>

export const OAuthAuthorizationSchema = v.pipe(
  v.object({
    clientId: v.pipe(v.string(), v.description('ID of the OAuth client')),
    clientName: v.pipe(
      v.string(),
      v.description('Name, which is shown at the client configuration and authorization.'),
    ),
    createdAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('&#128640; Since v4.13.0\n\nCreation date of the authorization'),
      ),
    ),
    expiresAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Expiration date of the authorization'),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('&#128640; Since v4.12.0\n\nID of the OAuth authorization'),
      ),
    ),
    isCurrentAuthorization: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '&#128640; Since v4.25.0\n\nDetermines whether authorization matches the one from Authorization Header',
        ),
      ),
    ),
    isStandard: v.optional(
      v.pipe(
        v.boolean(),
        v.description('&#128640; Since v4.12.0\n\nDetermines whether client is a standard client.'),
      ),
    ),
    usedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '&#128640; Since v4.13.0\n\nUsage date of the authorization\n\n(Time of last usage.)',
        ),
      ),
    ),
    userAgentCategory: v.pipe(
      v.picklist(['browser', 'native', 'unknown']),
      v.description('&#128640; Since v4.12.0\n\nUser agent category.'),
    ),
    userAgentInfo: v.optional(
      v.pipe(v.string(), v.description('&#128640; Since v4.12.0\n\nUser agent info.')),
    ),
    userAgentOs: v.optional(
      v.pipe(v.string(), v.description('&#128640; Since v4.12.0\n\nUser agent OS.')),
    ),
    userAgentType: v.optional(
      v.pipe(v.string(), v.description('&#128640; Since v4.12.0\n\nUser agent type.')),
    ),
  }),
  v.description('OAuth authorization'),
)

export type OAuthAuthorization = v.InferOutput<typeof OAuthAuthorizationSchema>

export const OAuthClientSchema = v.pipe(
  v.object({
    accessTokenValidity: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Validity of the access token in seconds.'),
      ),
    ),
    approvalValidity: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('&#128640; Since v4.22.0\n\nValidity of the approval interval in seconds.'),
      ),
    ),
    clientId: v.pipe(v.string(), v.description('ID of the OAuth client')),
    clientName: v.optional(
      v.pipe(
        v.string(),
        v.description('Name, which is shown at the client configuration and authorization.'),
      ),
    ),
    clientSecret: v.optional(
      v.pipe(v.string(), v.description('Secret, which client uses at authentication.')),
    ),
    clientType: v.optional(
      v.pipe(
        v.picklist(['confidential', 'public']),
        v.description('Determines whether client is a confidential or public client.'),
      ),
    ),
    grantTypes: v.pipe(
      v.union([
        v.literal('authorization_code'),
        v.literal('client_credentials'),
        v.literal('implicit'),
        v.literal('password'),
        v.literal('refresh_token'),
      ]),
      v.description(
        'Authorized grant types\n\n* `authorization_code`\n\n* `implicit`\n\n* `password`\n\n* `client_credentials`\n\n* `refresh_token`\n\n\n\ncf. [RFC 6749](https://tools.ietf.org/html/rfc6749)',
      ),
    ),
    isEnabled: v.optional(
      v.pipe(v.boolean(), v.description('Determines whether client is enabled.')),
    ),
    isExternal: v.optional(
      v.pipe(v.boolean(), v.description('Determines whether client is an external client.')),
    ),
    isStandard: v.optional(
      v.pipe(v.boolean(), v.description('Determines whether client is a standard client.')),
    ),
    redirectUris: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('URIs, to which a user is redirected after authorization.'),
          ),
        ),
        v.description('URIs, to which a user is redirected after authorization.'),
      ),
    ),
    refreshTokenValidity: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Validity of the refresh token in seconds.'),
      ),
    ),
  }),
  v.description('OAuth client information'),
)

export type OAuthClient = v.InferOutput<typeof OAuthClientSchema>

export const OpenIdProviderSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('ID'),
    ),
    isGlobalAvailable: v.pipe(v.boolean(), v.description('Is available for all customers')),
    issuer: v.pipe(
      v.string(),
      v.description('Issuer identifier of the IDP\n\nThe value is a case sensitive URL.'),
    ),
    mappingClaim: v.pipe(
      v.string(),
      v.description('Name of the claim which is used for the user mapping.'),
    ),
    name: v.pipe(v.string(), v.description('Name of the IDP')),
    userManagementUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('URL of the user management UI.\n\nUse empty string to remove.'),
      ),
    ),
  }),
  v.description('OpenID Connect provider information'),
)

export type OpenIdProvider = v.InferOutput<typeof OpenIdProviderSchema>

export const OpenIdAuthInfoSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(OpenIdProviderSchema),
      v.description('List of available OpenID Connect identity providers'),
    ),
  }),
  v.description('List of OpenID Connect providers'),
)

export type OpenIdAuthInfo = v.InferOutput<typeof OpenIdAuthInfoSchema>

export const OpenIdIdpConfigSchema = v.pipe(
  v.object({
    authorizationEndPointUrl: v.optional(
      v.pipe(v.string(), v.description('URL of the authorization endpoint')),
    ),
    clientId: v.optional(v.pipe(v.string(), v.description('ID of the OpenID client'))),
    clientSecret: v.optional(
      v.pipe(v.string(), v.description('Secret, which client uses at authentication.')),
    ),
    fallbackMappingClaim: v.optional(
      v.pipe(
        v.string(),
        v.description('Name of the claim which is used for the user mapping fallback.'),
      ),
    ),
    flow: v.optional(
      v.pipe(
        v.picklist(['authorization_code', 'hybrid']),
        v.description('&#128640; Since v4.11.0\n\nFlow, which is used at authentication'),
      ),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('ID'),
    ),
    issuer: v.optional(
      v.pipe(
        v.string(),
        v.description('Issuer identifier of the IDP\n\nThe value is a case sensitive URL.'),
      ),
    ),
    jwksEndPointUrl: v.optional(v.pipe(v.string(), v.description('URL of the JWKS endpoint'))),
    mappingClaim: v.optional(
      v.pipe(v.string(), v.description('Name of the claim which is used for the user mapping.')),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Name of the IDP'))),
    pkceChallengeMethod: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'PKCE code challenge method.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
        ),
      ),
    ),
    pkceEnabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Determines whether PKCE is enabled.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
      ),
    ),
    redirectUris: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('URIs, to which a user is redirected after authorization.'),
          ),
        ),
        v.description('URIs, to which a user is redirected after authorization.'),
      ),
    ),
    scopes: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description(
              'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
            ),
          ),
        ),
        v.description(
          'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
        ),
      ),
    ),
    tokenEndPointUrl: v.optional(v.pipe(v.string(), v.description('URL of the token endpoint'))),
    userImportEnabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
      ),
    ),
    userImportGroup: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
        ),
      ),
    ),
    userInfoEndPointUrl: v.optional(
      v.pipe(v.string(), v.description('URL of the user info endpoint')),
    ),
    userInfoSource: v.optional(
      v.pipe(
        v.picklist(['user_info_endpoint', 'id_token']),
        v.description(
          '&#128640; Since v4.23.0\n\nSource, which is used to get user information at the import or update of a user.',
        ),
      ),
    ),
    userManagementUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('URL of the user management UI.\n\nUse empty string to remove.'),
      ),
    ),
    userUpdateEnabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Determines if the DRACOON account is updated with data from AD / IDP.\n\nFor OpenID Connect, the scopes `email` and `profile` are needed.',
      ),
    ),
  }),
  v.description('OpenID Connect IDP configuration'),
)

export type OpenIdIdpConfig = v.InferOutput<typeof OpenIdIdpConfigSchema>

export const SharesPasswordPoliciesSchema = v.pipe(
  v.partial(
    v.object({
      characterRules: CharacterRulesSchema,
      minLength: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1024),
        ),
        v.description('Minimum number of characters a password must contain'),
      ),
      rejectDictionaryWords: v.pipe(
        v.boolean(),
        v.description('Determines whether a password must NOT contain word(s) from a dictionary'),
      ),
      rejectKeyboardPatterns: v.pipe(
        v.boolean(),
        v.description(
          'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
        ),
      ),
      rejectUserInfo: v.pipe(
        v.boolean(),
        v.description(
          'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
        ),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Modification date'),
      ),
      updatedBy: UserInfoSchema,
    }),
  ),
  v.description('Shares password policies'),
)

export type SharesPasswordPolicies = v.InferOutput<typeof SharesPasswordPoliciesSchema>

export const PasswordPoliciesConfigSchema = v.pipe(
  v.partial(
    v.object({
      encryptionPasswordPolicies: EncryptionPasswordPoliciesSchema,
      loginPasswordPolicies: LoginPasswordPoliciesSchema,
      sharesPasswordPolicies: SharesPasswordPoliciesSchema,
    }),
  ),
  v.description('Set of password policies'),
)

export type PasswordPoliciesConfig = v.InferOutput<typeof PasswordPoliciesConfigSchema>

export const ViolatedPasswordPolicySchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(v.string(), v.description('Message from password validator')),
      name: v.pipe(v.string(), v.description('Name of the violated password policy')),
    }),
  ),
  v.description('Violated password policy information'),
)

export type ViolatedPasswordPolicy = v.InferOutput<typeof ViolatedPasswordPolicySchema>

export const PasswordPolicyViolationResponseSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('HTTP status code'),
    ),
    debugInfo: v.optional(v.pipe(v.string(), v.description('Debug information'))),
    errorCode: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Internal error code'),
      ),
    ),
    message: v.pipe(v.string(), v.description('HTTP status code description')),
    violatedPasswordPolicies: v.optional(
      v.pipe(
        v.array(ViolatedPasswordPolicySchema),
        v.description('List of violated password policies'),
      ),
    ),
  }),
  v.description('List of violated password policies'),
)

export type PasswordPolicyViolationResponse = v.InferOutput<
  typeof PasswordPolicyViolationResponseSchema
>

export const PendingAssignmentSchema = v.pipe(
  v.object({
    groupId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique identifier for the group'),
    ),
    roomId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Room ID'),
    ),
    roomName: v.pipe(v.string(), v.description('Room name')),
    state: v.pipe(
      v.picklist(['ACCEPTED', 'DENIED', 'WAITING']),
      v.description('Acceptance state:\n\n* `ACCEPTED`\n\n* `WAITING`\n\n* `DENIED`'),
    ),
    userId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique identifier for the user'),
    ),
  }),
  v.description('Pending assignment information'),
)

export type PendingAssignment = v.InferOutput<typeof PendingAssignmentSchema>

export const PendingGroupDataSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique identifier for the group\n\nuse `id` from `GroupInfo` instead'),
    ),
    name: v.pipe(v.string(), v.description('Group name\n\nuse `name` from `GroupInfo` instead')),
  }),
  v.description('Pending group information'),
  v.metadata({ deprecated: true }),
)

export type PendingGroupData = v.InferOutput<typeof PendingGroupDataSchema>

export const PendingUserDataSchema = v.pipe(
  v.object({
    displayName: v.pipe(
      v.string(),
      v.description(
        'Display name\n\nuse information from `UserInfo` instead to combine a display name',
      ),
    ),
    email: v.pipe(v.string(), v.description('Email \n\nuse `email` from `UserInfo` instead')),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique identifier for the user'),
    ),
    login: v.pipe(v.string(), v.description('User login name')),
  }),
  v.description('Pending user information'),
  v.metadata({ deprecated: true }),
)

export type PendingUserData = v.InferOutput<typeof PendingUserDataSchema>

export const PendingAssignmentDataSchema = v.pipe(
  v.object({
    groupInfo: GroupInfoSchema,
    pendingGroupData: PendingGroupDataSchema,
    pendingUserData: PendingUserDataSchema,
    roomId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Room ID'),
    ),
    roomName: v.pipe(v.string(), v.description('Room name')),
    state: v.pipe(
      v.picklist(['ACCEPTED', 'DENIED', 'WAITING']),
      v.description('Acceptance state:\n\n* `ACCEPTED`\n\n* `WAITING`\n\n* `DENIED`'),
    ),
    userInfo: UserInfoSchema,
  }),
  v.description('Pending assignment information'),
)

export type PendingAssignmentData = v.InferOutput<typeof PendingAssignmentDataSchema>

export const PendingAssignmentListSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(PendingAssignmentDataSchema),
      v.description('List of pending assignment information'),
    ),
    range: v.optional(RangeSchema),
  }),
  v.description('List of pending assignments'),
)

export type PendingAssignmentList = v.InferOutput<typeof PendingAssignmentListSchema>

export const PendingAssignmentsRequestSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(PendingAssignmentSchema), v.description('List of pending assignments')),
  }),
  v.description('Request model for handling pending assignments'),
)

export type PendingAssignmentsRequest = v.InferOutput<typeof PendingAssignmentsRequestSchema>

export const PresignedUrlSchema = v.pipe(
  v.object({
    partNumber: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Corresponding part number'),
    ),
    url: v.pipe(v.string(), v.description('S3 presigned URL')),
  }),
  v.description('Presigned URL information'),
)

export type PresignedUrl = v.InferOutput<typeof PresignedUrlSchema>

export const PresignedUrlListSchema = v.pipe(
  v.object({
    urls: v.pipe(v.array(PresignedUrlSchema), v.description('List of S3 presigned URLs')),
  }),
  v.description('List of generated presigned URLs'),
)

export type PresignedUrlList = v.InferOutput<typeof PresignedUrlListSchema>

export const ProductPackageResponseSchema = v.pipe(
  v.object({
    clients: v.pipe(v.array(FeaturedOAuthClientSchema), v.description('OAuth Client Information')),
    features: v.pipe(v.array(FeatureSchema), v.description('Features')),
    productPackageId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('ID'),
    ),
    productPackageName: v.pipe(v.string(), v.description('Name')),
  }),
  v.description('ProductPackageResponse'),
)

export type ProductPackageResponse = v.InferOutput<typeof ProductPackageResponseSchema>

export const ProductPackageResponseListSchema = v.pipe(
  v.object({ packages: v.pipe(v.array(ProductPackageResponseSchema), v.description('Packages')) }),
  v.description('ProductPackageResponseList'),
)

export type ProductPackageResponseList = v.InferOutput<typeof ProductPackageResponseListSchema>

export const ProfileAttributesSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(KeyValueEntrySchema), v.description('List of key-value pairs')),
    range: RangeSchema,
  }),
  v.description('User profile attributes'),
)

export type ProfileAttributes = v.InferOutput<typeof ProfileAttributesSchema>

export const ProfileAttributesRequestSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(KeyValueEntrySchema), v.description('List of key-value pairs')),
  }),
  v.description('Request model for setting user profile attributes'),
)

export type ProfileAttributesRequest = v.InferOutput<typeof ProfileAttributesRequestSchema>

export const PublicDownloadShareSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation date'),
    ),
    creatorName: v.pipe(v.string(), v.description('Creator name')),
    creatorUsername: v.optional(v.pipe(v.string(), v.description('Creator username'))),
    expireAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Expiration date'),
      ),
    ),
    fileKey: v.optional(FileKeySchema),
    fileName: v.pipe(v.string(), v.description('File name')),
    hasDownloadLimit: v.pipe(
      v.boolean(),
      v.description(
        '&#128640; Since v4.11.0\n\nDetermines whether Download Share has a limit for amount of downloads',
      ),
    ),
    isEncrypted: v.optional(v.pipe(v.boolean(), v.description('Encryption state'))),
    isProtected: v.pipe(v.boolean(), v.description('Is share protected by password')),
    limitReached: v.pipe(v.boolean(), v.description('Downloads limit reached')),
    mediaType: v.pipe(
      v.string(),
      v.description(
        '&#128640; Since v4.11.0\n\n* `application/zip` (for folders and rooms)\n\n* actual file media type (for files only)',
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Share display name (alias name)'))),
    notes: v.optional(v.pipe(v.string(), v.description('User notes'))),
    privateKeyContainer: v.optional(PrivateKeyContainerSchema),
    size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('File size or container size not compressed (in bytes)'),
    ),
  }),
  v.description('Download Share information'),
)

export type PublicDownloadShare = v.InferOutput<typeof PublicDownloadShareSchema>

export const PublicDownloadTokenGenerateRequestSchema = v.pipe(
  v.partial(
    v.object({
      password: v.pipe(v.string(), v.description('Password (only for password-protected shares)')),
    }),
  ),
  v.description('Request model for generating download URL'),
)

export type PublicDownloadTokenGenerateRequest = v.InferOutput<
  typeof PublicDownloadTokenGenerateRequestSchema
>

export const PublicDownloadTokenGenerateResponseSchema = v.pipe(
  v.partial(v.object({ downloadUrl: v.pipe(v.string(), v.description('Download URL')) })),
  v.description('Download URL'),
)

export type PublicDownloadTokenGenerateResponse = v.InferOutput<
  typeof PublicDownloadTokenGenerateResponseSchema
>

export const PublicUploadedFileDataSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation date'),
    ),
    hash: v.optional(v.pipe(v.string(), v.description('Hash value of transferred file'))),
    name: v.pipe(v.string(), v.description('Name')),
    size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('File size in byte'),
    ),
  }),
  v.description('File information'),
)

export type PublicUploadedFileData = v.InferOutput<typeof PublicUploadedFileDataSchema>

export const UserUserPublicKeyListSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(UserUserPublicKeySchema), v.description('List of user public keys')),
  }),
  v.description('List of user public keys'),
)

export type UserUserPublicKeyList = v.InferOutput<typeof UserUserPublicKeyListSchema>

export const PublicUploadShareSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation date'),
    ),
    creatorName: v.pipe(v.string(), v.description('&#128640; Since v4.11.0\n\nCreator name')),
    creatorUsername: v.optional(
      v.pipe(v.string(), v.description('&#128640; Since v4.11.0\n\nCreator username')),
    ),
    expireAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Expiration date'),
      ),
    ),
    isEncrypted: v.optional(v.pipe(v.boolean(), v.description('Encryption state'))),
    isProtected: v.pipe(v.boolean(), v.description('Is share protected by password')),
    name: v.optional(v.pipe(v.string(), v.description('Share display name (alias name)'))),
    notes: v.optional(v.pipe(v.string(), v.description('User notes'))),
    remainingSize: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Remaining size'),
      ),
    ),
    remainingSlots: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Remaining slots'),
      ),
    ),
    showUploadedFiles: v.optional(
      v.pipe(v.boolean(), v.description('Allow display of already uploaded files')),
    ),
    uploadedFiles: v.optional(
      v.pipe(
        v.array(PublicUploadedFileDataSchema),
        v.description('List of (public) uploaded files'),
      ),
    ),
    userUserPublicKeyList: v.optional(UserUserPublicKeyListSchema),
  }),
  v.description('Upload Share information'),
)

export type PublicUploadShare = v.InferOutput<typeof PublicUploadShareSchema>

export const RadiusChallengeResponseSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('HTTP status code'),
    ),
    debugInfo: v.optional(v.pipe(v.string(), v.description('Debug information'))),
    errorCode: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Internal error code'),
      ),
    ),
    message: v.pipe(v.string(), v.description('HTTP status code description')),
    replyMessage: v.pipe(
      v.string(),
      v.description('RADIUS Reply-Message\n\nInstruction how to handle the situation.'),
    ),
    replyState: v.pipe(
      v.string(),
      v.description(
        'For RADIUS Access-Challenge\n\nIf a `replyState` is returned, it must be included as `state` in the following request.',
      ),
    ),
  }),
  v.description('RADIUS challenge reply'),
)

export type RadiusChallengeResponse = v.InferOutput<typeof RadiusChallengeResponseSchema>

export const RadiusConfigSchema = v.pipe(
  v.object({
    failoverServer: v.optional(FailoverServerSchema),
    ipAddress: v.pipe(v.string(), v.description('RADIUS Server IP Address')),
    otpPinFirst: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Sequence order of concatenated PIN and one-time token'),
    ),
    port: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('RADIUS Server Port'),
    ),
    sharedSecret: v.pipe(v.string(), v.description('Shared Secret to access the RADIUS server')),
  }),
  v.description('RADIUS configuration'),
)

export type RadiusConfig = v.InferOutput<typeof RadiusConfigSchema>

export const RadiusConfigCreateRequestSchema = v.pipe(
  v.object({
    failoverServer: v.optional(FailoverServerSchema),
    ipAddress: v.pipe(v.string(), v.description('RADIUS Server IP Address')),
    otpPinFirst: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Sequence order of concatenated PIN and one-time token'),
    ),
    port: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('RADIUS Server Port'),
    ),
    sharedSecret: v.pipe(v.string(), v.description('Shared Secret to access the RADIUS server')),
  }),
  v.description('Request model for creating a RADIUS configuration'),
)

export type RadiusConfigCreateRequest = v.InferOutput<typeof RadiusConfigCreateRequestSchema>

export const RadiusConfigUpdateRequestSchema = v.pipe(
  v.object({
    failoverServer: v.optional(FailoverServerSchema),
    ipAddress: v.optional(v.pipe(v.string(), v.description('RADIUS Server IP Address'))),
    otpPinFirst: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Sequence order of concatenated PIN and one-time token'),
    ),
    port: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('RADIUS Server Port'),
      ),
    ),
    sharedSecret: v.optional(
      v.pipe(v.string(), v.description('Shared Secret to access the RADIUS server')),
    ),
  }),
  v.description('Request model for updating a RADIUS configuration'),
)

export type RadiusConfigUpdateRequest = v.InferOutput<typeof RadiusConfigUpdateRequestSchema>

export const RecoverUserNameRequestSchema = v.pipe(
  v.object({
    creatorLanguage: v.optional(v.pipe(v.string(), v.description('IETF language tag'))),
    email: v.pipe(v.string(), v.description('Email ')),
  }),
  v.description('Recover usernames for email'),
)

export type RecoverUserNameRequest = v.InferOutput<typeof RecoverUserNameRequestSchema>

export const ResetPasswordRequestSchema = v.pipe(
  v.partial(
    v.object({
      creatorLanguage: v.pipe(v.string(), v.description('IETF language tag')),
      language: v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.7.0\n\nLanguage ID or ISO 639-1 code'),
        v.metadata({ deprecated: true }),
      ),
      login: v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.13.0\n\nUser login name'),
        v.metadata({ deprecated: true }),
      ),
      userName: v.pipe(v.string(), v.description('&#128640; Since v4.13.0\n\nUsername')),
    }),
  ),
  v.description("Request model for reseting user's login password"),
)

export type ResetPasswordRequest = v.InferOutput<typeof ResetPasswordRequestSchema>

export const ResetPasswordTokenValidateResponseSchema = v.pipe(
  v.object({
    allowSystemGlobalWeakPassword: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '&#128679; Deprecated since v4.14.0\n\nAllow weak password\n\nPlease use `loginPasswordPolicies` instead',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    firstName: v.pipe(v.string(), v.description('User first name')),
    gender: v.pipe(
      v.optional(v.string(), 'n'),
      v.description('&#128679; Deprecated since v4.12.0\n\nGender'),
      v.metadata({ deprecated: true }),
    ),
    lastName: v.pipe(v.string(), v.description('User last name')),
    loginPasswordPolicies: v.optional(LoginPasswordPoliciesSchema),
    title: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.18.0\n\nJob title'),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description('Password reset information'),
)

export type ResetPasswordTokenValidateResponse = v.InferOutput<
  typeof ResetPasswordTokenValidateResponseSchema
>

export const ResetPasswordWithTokenRequestSchema = v.pipe(
  v.object({ password: v.pipe(v.string(), v.description('New password')) }),
  v.description('New password'),
)

export type ResetPasswordWithTokenRequest = v.InferOutput<
  typeof ResetPasswordWithTokenRequestSchema
>

export const RestoreDeletedNodesRequestSchema = v.pipe(
  v.object({
    deletedNodeIds: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('List of deleted node IDs'),
        ),
      ),
      v.description('List of deleted node IDs'),
    ),
    keepShareLinks: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Preserve Download Share Links and point them to the new node.'),
    ),
    parentId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Node parent ID\n\n(default: previous parent ID)'),
      ),
    ),
    resolutionStrategy: v.pipe(
      v.optional(v.picklist(['autorename', 'overwrite', 'fail']), 'autorename'),
      v.description(
        'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
      ),
    ),
  }),
  v.description('Request model for restoring deleted nodes'),
)

export type RestoreDeletedNodesRequest = v.InferOutput<typeof RestoreDeletedNodesRequestSchema>

export const RoleGroupSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique identifier for the group'),
    ),
    isMember: v.pipe(v.boolean(), v.description('Is group member of the role')),
    name: v.pipe(v.string(), v.description('Group name')),
  }),
  v.description('Group information'),
)

export type RoleGroup = v.InferOutput<typeof RoleGroupSchema>

export const RoleGroupListSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(RoleGroupSchema), v.description('List of role-group mappings')),
    range: RangeSchema,
  }),
  v.description('List of groups with assigned role'),
)

export type RoleGroupList = v.InferOutput<typeof RoleGroupListSchema>

export const RoleUserSchema = v.pipe(
  v.object({
    displayName: v.pipe(
      v.string(),
      v.description(
        '&#128679; Deprecated since v4.11.0\n\nDisplay name\n\nuse information from `UserInfo` instead to combine a display name',
      ),
      v.metadata({ deprecated: true }),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        '&#128679; Deprecated since v4.11.0\n\nUnique identifier for the user\n\nuse `id` from `UserInfo` instead',
      ),
      v.metadata({ deprecated: true }),
    ),
    isMember: v.pipe(v.boolean(), v.description('Is user member of the role')),
    userInfo: UserInfoSchema,
  }),
  v.description('User information'),
)

export type RoleUser = v.InferOutput<typeof RoleUserSchema>

export const RoleUserListSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(RoleUserSchema), v.description('List of role-user mappings')),
    range: RangeSchema,
  }),
  v.description('List of users with assigned role'),
)

export type RoleUserList = v.InferOutput<typeof RoleUserListSchema>

type RoomDataType = {
  children?: RoomDataType[] | undefined
  cntDownloadShares?: number | undefined
  cntUploadShares?: number | undefined
  createdAt?: string | undefined
  createdBy?: v.InferOutput<typeof UserInfoSchema> | undefined
  hasRecycleBin: boolean
  id: number
  isEncrypted: boolean
  isFavorite?: boolean | undefined
  isGranted: boolean
  name: string
  parentId?: number | undefined
  permissions?: v.InferOutput<typeof NodePermissionsSchema> | undefined
  quota?: number | undefined
  recycleBinRetentionPeriod: number
  size?: number | undefined
  type?: 'room' | undefined
  updatedAt?: string | undefined
  updatedBy?: v.InferOutput<typeof UserInfoSchema> | undefined
}

export const RoomDataSchema: v.GenericSchema<RoomDataType> = v.pipe(
  v.object({
    children: v.optional(
      v.pipe(
        v.array(v.lazy(() => RoomDataSchema)),
        v.description(
          '&#128679; Deprecated since v4.10.0\n\nList of rooms, where this room is a parent (if exist)',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    cntDownloadShares: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Returns the number of Download Shares of this node.'),
      ),
    ),
    cntUploadShares: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Returns the number of Upload Shares of this node.'),
      ),
    ),
    createdAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Expiration date'),
      ),
    ),
    createdBy: v.optional(UserInfoSchema),
    hasRecycleBin: v.pipe(
      v.boolean(),
      v.description(
        '&#128679; Deprecated since v4.10.0\n\nIs recycle bin active (for rooms only)\n\nRecycle bin is always on (disabling is not possible).',
      ),
      v.metadata({ deprecated: true }),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Room ID'),
    ),
    isEncrypted: v.pipe(v.boolean(), v.description('Encryption state')),
    isFavorite: v.optional(
      v.pipe(v.boolean(), v.description('Node is marked as favorite (for rooms / folders only)')),
    ),
    isGranted: v.pipe(v.boolean(), v.description('Is user granted room permissions')),
    name: v.pipe(v.string(), v.description('Name')),
    parentId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Parent node ID (room or folder)'),
      ),
    ),
    permissions: v.optional(NodePermissionsSchema),
    quota: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Quota in byte'),
      ),
    ),
    recycleBinRetentionPeriod: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(9999),
      ),
      v.description('Retention period for deleted nodes in days'),
    ),
    size: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Room size'),
      ),
    ),
    type: v.optional(v.pipe(v.literal('room'), v.description('Node type'))),
    updatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Modification date'),
      ),
    ),
    updatedBy: v.optional(UserInfoSchema),
  }),
  v.description('Room information'),
)

export type RoomData = v.InferOutput<typeof RoomDataSchema>

export const RoomGroupSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique identifier for the group'),
    ),
    isGranted: v.pipe(v.boolean(), v.description('Is user granted room permissions')),
    name: v.pipe(v.string(), v.description('Group name')),
    newGroupMemberAcceptance: v.pipe(
      v.optional(v.picklist(['autoallow', 'pending']), 'autoallow'),
      v.description(
        'Behaviour when new users are added to the group:\n\n* `autoallow`\n\n* `pending`\n\n\n\nOnly relevant if `adminGroupIds` has items.',
      ),
    ),
    permissions: v.optional(NodePermissionsSchema),
  }),
  v.description('Group information'),
)

export type RoomGroup = v.InferOutput<typeof RoomGroupSchema>

export const RoomGroupListSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(RoomGroupSchema), v.description('List of room-group mappings')),
    range: RangeSchema,
  }),
  v.description('List of groups'),
)

export type RoomGroupList = v.InferOutput<typeof RoomGroupListSchema>

export const RoomGroupsAddBatchRequestItemSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique identifier for the group'),
    ),
    newGroupMemberAcceptance: v.pipe(
      v.optional(v.picklist(['autoallow', 'pending']), 'autoallow'),
      v.description(
        'Behaviour when new users are added to the group:\n\n* `autoallow`\n\n* `pending`\n\n\n\nOnly relevant if `adminGroupIds` has items.',
      ),
    ),
    permissions: NodePermissionsSchema,
  }),
  v.description('Request item model for granting group to the room'),
)

export type RoomGroupsAddBatchRequestItem = v.InferOutput<
  typeof RoomGroupsAddBatchRequestItemSchema
>

export const RoomGroupsAddBatchRequestSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(RoomGroupsAddBatchRequestItemSchema),
      v.description('List of room-group mappings'),
    ),
  }),
  v.description('Request model for granting group(s) to the room'),
)

export type RoomGroupsAddBatchRequest = v.InferOutput<typeof RoomGroupsAddBatchRequestSchema>

export const RoomGroupsDeleteBatchRequestSchema = v.pipe(
  v.object({
    ids: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('List of group IDs'),
        ),
      ),
      v.description('List of group IDs'),
    ),
  }),
  v.description('Request model for revoking group(s) from the room'),
)

export type RoomGroupsDeleteBatchRequest = v.InferOutput<typeof RoomGroupsDeleteBatchRequestSchema>

export const RoomGuestUserInvitationSchema = v.pipe(
  v.object({
    email: v.pipe(v.string(), v.description('Email ')),
    firstName: v.pipe(v.string(), v.description('User first name')),
    lastName: v.pipe(v.string(), v.description('User last name')),
  }),
  v.description('Request item model for inviting a guest user to a room'),
)

export type RoomGuestUserInvitation = v.InferOutput<typeof RoomGuestUserInvitationSchema>

export const RoomGuestUserAddRequestSchema = v.pipe(
  v.object({
    roomGuestInvitations: v.pipe(
      v.array(RoomGuestUserInvitationSchema),
      v.description('List of room-user mappings'),
    ),
  }),
  v.description('Request model for adding a guest user to the room'),
)

export type RoomGuestUserAddRequest = v.InferOutput<typeof RoomGuestUserAddRequestSchema>

export const RoomPoliciesSchema = v.pipe(
  v.object({
    defaultExpirationPeriod: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Default policy room expiration period in seconds.\n\nAll files in a room will have their expiration date set to this period after their respective upload. \n\n0 means no default expiration policy is set.',
      ),
    ),
  }),
  v.description('Room Polices'),
)

export type RoomPolicies = v.InferOutput<typeof RoomPoliciesSchema>

export const RoomPoliciesRequestSchema = v.pipe(
  v.partial(
    v.object({
      defaultExpirationPeriod: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Default policy room expiration period in seconds.\n\nAll files in a room will have their expiration date set to this period after their respective upload. \n\n0 means no default expiration policy is set.',
        ),
      ),
    }),
  ),
  v.description('Room Policies'),
)

export type RoomPoliciesRequest = v.InferOutput<typeof RoomPoliciesRequestSchema>

export const RoomTreeDataListSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(RoomDataSchema), v.description('List of room data information')),
    range: RangeSchema,
  }),
  v.description('List of rooms'),
)

export type RoomTreeDataList = v.InferOutput<typeof RoomTreeDataListSchema>

export const RoomUserSchema = v.pipe(
  v.object({
    displayName: v.pipe(
      v.string(),
      v.description(
        '&#128679; Deprecated since v4.11.0\n\nDisplay name\n\nuse information from `UserInfo` instead to combine a display name',
      ),
      v.metadata({ deprecated: true }),
    ),
    email: v.pipe(
      v.string(),
      v.description(
        '&#128679; Deprecated since v4.11.0\n\nEmail \n\nuse `email` from `UserInfo` instead',
      ),
      v.metadata({ deprecated: true }),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        '&#128679; Deprecated since v4.11.0\n\nUnique identifier for the user\n\nuse `id` from `UserInfo` instead',
      ),
      v.metadata({ deprecated: true }),
    ),
    isGranted: v.pipe(v.boolean(), v.description('Is user granted room permissions')),
    login: v.pipe(
      v.string(),
      v.description('&#128679; Deprecated since v4.11.0\n\nUser login name'),
      v.metadata({ deprecated: true }),
    ),
    permissions: v.optional(NodePermissionsSchema),
    publicKeyContainer: v.optional(PublicKeyContainerSchema),
    userInfo: UserInfoSchema,
  }),
  v.description('User information'),
)

export type RoomUser = v.InferOutput<typeof RoomUserSchema>

export const RoomUserListSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(RoomUserSchema), v.description('List of room-user mappings')),
    range: RangeSchema,
  }),
  v.description('List of users'),
)

export type RoomUserList = v.InferOutput<typeof RoomUserListSchema>

export const RoomUsersAddBatchRequestItemSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique identifier for the user'),
    ),
    permissions: NodePermissionsSchema,
  }),
  v.description('Request item model for granting user to the room'),
)

export type RoomUsersAddBatchRequestItem = v.InferOutput<typeof RoomUsersAddBatchRequestItemSchema>

export const RoomUsersAddBatchRequestSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(RoomUsersAddBatchRequestItemSchema),
      v.description('List of room-user mappings'),
    ),
  }),
  v.description('Request model for granting user(s) to the room'),
)

export type RoomUsersAddBatchRequest = v.InferOutput<typeof RoomUsersAddBatchRequestSchema>

export const RoomUsersDeleteBatchRequestSchema = v.pipe(
  v.object({
    ids: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('List of user IDs'),
        ),
      ),
      v.description('List of user IDs'),
    ),
  }),
  v.description('Request model for revoking user(s) from the room'),
)

export type RoomUsersDeleteBatchRequest = v.InferOutput<typeof RoomUsersDeleteBatchRequestSchema>

export const WebhookSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation date'),
    ),
    createdBy: v.optional(UserInfoSchema),
    eventTypeNames: v.pipe(
      v.array(v.pipe(v.string(), v.description('List of names of event types'))),
      v.description('List of names of event types'),
    ),
    expireAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Expiration date / time'),
    ),
    failStatus: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Last HTTP status code when a webhook is disabled due to delivery failures'),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('ID'),
    ),
    isEnabled: v.pipe(v.boolean(), v.description('Is enabled')),
    name: v.pipe(v.string(), v.description('Name')),
    secret: v.optional(
      v.pipe(v.string(), v.description('Secret; used for event message signatures')),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Modification date'),
    ),
    updatedBy: v.optional(UserInfoSchema),
    url: v.pipe(v.string(), v.description('URL')),
  }),
  v.description('Webhook information'),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const RoomWebhookSchema = v.pipe(
  v.object({
    isAssigned: v.pipe(
      v.boolean(),
      v.description('Determines whether webhook is assigned to the room.'),
    ),
    webhook: WebhookSchema,
  }),
  v.description('Webhook information'),
)

export type RoomWebhook = v.InferOutput<typeof RoomWebhookSchema>

export const RoomWebhookAssignmentSchema = v.pipe(
  v.object({
    isAssigned: v.pipe(
      v.boolean(),
      v.description('Determines whether webhook is assigned to the room.'),
    ),
    webhookId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Webhook ID'),
    ),
  }),
  v.description('Request model for handling webhook assignments'),
)

export type RoomWebhookAssignment = v.InferOutput<typeof RoomWebhookAssignmentSchema>

export const RoomWebhookListSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(RoomWebhookSchema), v.description('List of webhooks')),
    range: RangeSchema,
  }),
  v.description('List of webhooks'),
)

export type RoomWebhookList = v.InferOutput<typeof RoomWebhookListSchema>

export const S3ConfigSchema = v.pipe(
  v.object({
    accessKeyDefined: v.pipe(
      v.boolean(),
      v.description('Determines whether Access Key ID is defined'),
    ),
    bucketName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '&#128679; Deprecated since v4.24.0\n\nS3 bucket name\n\nuse `bucketUrl` instead',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    bucketUrl: v.pipe(v.string(), v.description('S3 object storage bucket URL')),
    endpointUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '&#128679; Deprecated since v4.24.0\n\nS3 object storage endpoint URL\n\nuse `bucketUrl` instead',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    region: v.optional(v.pipe(v.string(), v.description('S3 region'))),
    secretKeyDefined: v.pipe(
      v.boolean(),
      v.description('Determines whether Access Secret Key is defined'),
    ),
  }),
  v.description('S3 configuration'),
)

export type S3Config = v.InferOutput<typeof S3ConfigSchema>

export const S3ConfigCreateRequestSchema = v.pipe(
  v.object({
    accessKey: v.pipe(v.string(), v.description('Access Key ID')),
    bucketName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '&#128679; Deprecated since v4.24.0\n\nS3 bucket name\n\nuse `bucketUrl` instead',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    bucketUrl: v.optional(v.pipe(v.string(), v.description('S3 object storage bucket URL'))),
    endpointUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '&#128679; Deprecated since v4.24.0\n\nS3 object storage endpoint URL\n\nuse `bucketUrl` instead',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    region: v.optional(v.pipe(v.string(), v.description('S3 region'))),
    secretKey: v.pipe(v.string(), v.description('Secret Access Key')),
  }),
  v.description('Request model for creating a S3 configuration'),
)

export type S3ConfigCreateRequest = v.InferOutput<typeof S3ConfigCreateRequestSchema>

export const S3ConfigUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      accessKey: v.pipe(v.string(), v.description('Access Key ID')),
      bucketName: v.pipe(
        v.string(),
        v.description(
          '&#128679; Deprecated since v4.24.0\n\nS3 bucket name\n\nuse `bucketUrl` instead',
        ),
        v.metadata({ deprecated: true }),
      ),
      bucketUrl: v.pipe(v.string(), v.description('S3 object storage bucket URL')),
      endpointUrl: v.pipe(
        v.string(),
        v.description(
          '&#128679; Deprecated since v4.24.0\n\nS3 object storage endpoint URL\n\nuse `bucketUrl` instead',
        ),
        v.metadata({ deprecated: true }),
      ),
      region: v.pipe(v.string(), v.description('S3 region')),
      secretKey: v.pipe(v.string(), v.description('Secret Access Key')),
    }),
  ),
  v.description('Request model for updating a S3 configuration'),
)

export type S3ConfigUpdateRequest = v.InferOutput<typeof S3ConfigUpdateRequestSchema>

export const S3FileUploadStatusSchema = v.pipe(
  v.object({
    errorDetails: v.optional(ErrorResponseSchema),
    node: v.optional(NodeSchema),
    status: v.pipe(
      v.string(),
      v.description(
        'S3 file upload status:\n\n* `transfer` - upload in progress\n\n* `finishing` - completing file upload\n\n* `done` - file upload successully done\n\n* `error` - an error occurred while file upload',
      ),
    ),
  }),
  v.description('S3 file upload status information'),
)

export type S3FileUploadStatus = v.InferOutput<typeof S3FileUploadStatusSchema>

export const S3ShareUploadStatusSchema = v.pipe(
  v.object({
    errorDetails: v.optional(ErrorResponseSchema),
    fileName: v.pipe(v.string(), v.description('File name')),
    size: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('File size in byte'),
      ),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'S3 file upload status:\n\n* `transfer` - upload in progress\n\n* `finishing` - completing file upload\n\n* `done` - file upload successully done\n\n* `error` - an error occurred while file upload',
      ),
    ),
  }),
  v.description('S3 file upload status information'),
)

export type S3ShareUploadStatus = v.InferOutput<typeof S3ShareUploadStatusSchema>

export const S3TagSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('S3 tag ID'),
      ),
    ),
    isMandatory: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Determines whether S3 is mandatory or not'),
    ),
    key: v.optional(v.pipe(v.string(), v.description('S3 tag key'))),
    value: v.optional(v.pipe(v.string(), v.description('S3 tag value'))),
  }),
  v.description('S3 tag information'),
)

export type S3Tag = v.InferOutput<typeof S3TagSchema>

export const S3TagCreateRequestSchema = v.pipe(
  v.object({
    isMandatory: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Determines whether S3 is mandatory or not'),
    ),
    key: v.pipe(v.string(), v.description('S3 tag key')),
    value: v.pipe(v.string(), v.description('S3 tag value')),
  }),
  v.description('Request model for creating a S3 tag'),
)

export type S3TagCreateRequest = v.InferOutput<typeof S3TagCreateRequestSchema>

export const S3TagIdsSchema = v.pipe(
  v.object({
    ids: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('List of S3 tag IDs'),
        ),
      ),
      v.description('List of S3 tag IDs'),
    ),
  }),
  v.description('List of S3 tag IDs'),
)

export type S3TagIds = v.InferOutput<typeof S3TagIdsSchema>

export const S3TagListSchema = v.pipe(
  v.partial(
    v.object({ items: v.pipe(v.array(S3TagSchema), v.description('List of configured S3 tags')) }),
  ),
  v.description('List of S3 tags'),
)

export type S3TagList = v.InferOutput<typeof S3TagListSchema>

export const SdsServerTimeSchema = v.pipe(
  v.partial(
    v.object({
      time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('DRACOON server time'),
      ),
    }),
  ),
  v.description('DRACOON server time'),
)

export type SdsServerTime = v.InferOutput<typeof SdsServerTimeSchema>

export const SoftwareVersionDataSchema = v.pipe(
  v.object({
    buildDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Build date'),
    ),
    isDracoonCloud: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '&#128640; Since v4.24.0\n\nDetermines if the DRACOON Core is deployed in the cloud environment',
        ),
      ),
    ),
    restApiVersion: v.pipe(v.string(), v.description('REST API version')),
    scmRevisionNumber: v.pipe(v.string(), v.description('Revision number')),
    sdsServerVersion: v.pipe(v.string(), v.description('DRACOON server version')),
  }),
  v.description('Software version information'),
)

export type SoftwareVersionData = v.InferOutput<typeof SoftwareVersionDataSchema>

export const SubscribedDownloadShareSchema = v.pipe(
  v.object({
    authParentId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Auth parent room ID'),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Share ID'),
    ),
  }),
  v.description('Subscribed download share information'),
)

export type SubscribedDownloadShare = v.InferOutput<typeof SubscribedDownloadShareSchema>

export const SubscribedDownloadShareListSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(SubscribedDownloadShareSchema),
      v.description('List of subscribed download shares'),
    ),
    range: RangeSchema,
  }),
  v.description('List of subscribed download shares'),
)

export type SubscribedDownloadShareList = v.InferOutput<typeof SubscribedDownloadShareListSchema>

export const SubscribedNodeSchema = v.pipe(
  v.object({
    authParentId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Auth parent room ID'),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Node ID'),
    ),
    type: v.optional(v.pipe(v.picklist(['room', 'folder', 'file']), v.description('Node type'))),
  }),
  v.description('Subscribed node information'),
)

export type SubscribedNode = v.InferOutput<typeof SubscribedNodeSchema>

export const SubscribedNodeListSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(SubscribedNodeSchema), v.description('List of subscribed nodes')),
    range: RangeSchema,
  }),
  v.description('List of subscribed nodes'),
)

export type SubscribedNodeList = v.InferOutput<typeof SubscribedNodeListSchema>

export const SubscribedUploadShareSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Share ID'),
    ),
    targetNodeId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Target room or folder ID'),
      ),
    ),
  }),
  v.description('Subscribed upload share information'),
)

export type SubscribedUploadShare = v.InferOutput<typeof SubscribedUploadShareSchema>

export const SubscribedUploadShareListSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(SubscribedUploadShareSchema),
      v.description('List of subscribed upload shares'),
    ),
    range: RangeSchema,
  }),
  v.description('List of subscribed upload shares'),
)

export type SubscribedUploadShareList = v.InferOutput<typeof SubscribedUploadShareListSchema>

export const SubscriptionPlanRequestSchema = v.object({
  subscriptionPlanId: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('subscription plan id'),
  ),
})

export type SubscriptionPlanRequest = v.InferOutput<typeof SubscriptionPlanRequestSchema>

export const SubscriptionPlanResponseSchema = v.object({
  subscriptionPlanId: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('subscription plan id'),
  ),
})

export type SubscriptionPlanResponse = v.InferOutput<typeof SubscriptionPlanResponseSchema>

export const SyslogConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(v.boolean(), v.description('Is syslog enabled?')),
      host: v.pipe(v.string(), v.description('Syslog server (IP or FQDN)')),
      logIpEnabled: v.pipe(
        v.boolean(),
        v.description('Determines whether user’s IP address is logged.'),
      ),
      port: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Syslog server port'),
      ),
      protocol: v.pipe(
        v.picklist(['TCP', 'UDP']),
        v.description('Protocol to connect to syslog server'),
      ),
    }),
  ),
  v.description('Syslog settings'),
)

export type SyslogConfig = v.InferOutput<typeof SyslogConfigSchema>

export const SystemDefaultsSchema = v.pipe(
  v.partial(
    v.object({
      downloadShareDefaultExpirationPeriod: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Default expiration period for Download Shares in days.'),
      ),
      fileDefaultExpirationPeriod: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Default expiration period for all uploaded files in days.'),
      ),
      hideLoginInputFields: v.pipe(
        v.boolean(),
        v.description(
          '&#128679; Deprecated since v4.42.0\n\nDefines if login fields should be hidden',
        ),
        v.metadata({ deprecated: true }),
      ),
      languageDefault: v.pipe(
        v.string(),
        v.description('Define which language should be default.'),
      ),
      nonmemberViewerDefault: v.pipe(
        v.boolean(),
        v.description(
          '&#128640; Since v4.12.0\n\nDefines if new users get the role Non Member Viewer by default',
        ),
      ),
      uploadShareDefaultExpirationPeriod: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Default expiration period for Upload Shares in days.'),
      ),
    }),
  ),
  v.description('System defaults'),
)

export type SystemDefaults = v.InferOutput<typeof SystemDefaultsSchema>

export const SystemInfoSchema = v.pipe(
  v.object({
    authMethods: v.pipe(
      v.array(AuthMethodSchema),
      v.description(
        '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
      ),
      v.metadata({ deprecated: true }),
    ),
    hideLoginInputFields: v.pipe(
      v.boolean(),
      v.description(
        '&#128679; Deprecated since v4.42.0\n\nDefines if login fields should be hidden',
      ),
      v.metadata({ deprecated: true }),
    ),
    languageDefault: v.pipe(
      v.string(),
      v.description(
        'System default language\n\ncf. [RFC 5646](https://tools.ietf.org/html/rfc5646)',
      ),
    ),
    s3EnforceDirectUpload: v.pipe(
      v.boolean(),
      v.description(
        '&#128640; Since v4.15.0\n\nDetermines whether S3 direct upload is enforced or not',
      ),
    ),
    s3Hosts: v.pipe(
      v.array(v.pipe(v.string(), v.description('List of S3 Hosts for CSP header'))),
      v.description('&#128640; Since v4.14.0\n\nList of S3 Hosts for CSP header'),
    ),
    useS3Storage: v.pipe(
      v.boolean(),
      v.description('&#128640; Since v4.21.0\n\nDefines if S3 is used as storage backend'),
    ),
  }),
  v.description('System information (default language and authentication methods)'),
)

export type SystemInfo = v.InferOutput<typeof SystemInfoSchema>

export const TestActiveDirectoryConfigRequestSchema = v.pipe(
  v.object({
    ldapUsersDomain: v.pipe(
      v.string(),
      v.description('Search scope of Active Directory; only users below this node can log on.'),
    ),
    serverAdminName: v.pipe(
      v.string(),
      v.description('Distinguished Name (DN) of Active Directory administrative account'),
    ),
    serverAdminPassword: v.pipe(
      v.string(),
      v.description('Password of Active Directory administrative account'),
    ),
    serverIp: v.pipe(v.string(), v.description('IPv4 or IPv6 address or host name')),
    serverPort: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Port'),
    ),
    sslFingerPrint: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
        ),
      ),
    ),
    useLdaps: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Determines whether LDAPS should be used instead of plain LDAP.'),
    ),
  }),
  v.description('Request model for testing connection for Active Directory configuration'),
)

export type TestActiveDirectoryConfigRequest = v.InferOutput<
  typeof TestActiveDirectoryConfigRequestSchema
>

export const TestActiveDirectoryConfigResponseSchema = v.pipe(
  v.object({
    ldapUsersDomain: v.pipe(
      v.string(),
      v.description('Search scope of Active Directory; only users below this node can log on.'),
    ),
    serverAdminName: v.pipe(
      v.string(),
      v.description('Distinguished Name (DN) of Active Directory administrative account'),
    ),
    serverAdminPassword: v.pipe(
      v.string(),
      v.description('Password of Active Directory administrative account'),
    ),
    serverIp: v.pipe(v.string(), v.description('IPv4 or IPv6 address or host name')),
    serverPort: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Port'),
    ),
    sslFingerPrint: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
        ),
      ),
    ),
    useLdaps: v.pipe(
      v.boolean(),
      v.description('Determines whether LDAPS should be used instead of plain LDAP.'),
    ),
  }),
  v.description('Response model for testing connection for Active Directory configuration'),
)

export type TestActiveDirectoryConfigResponse = v.InferOutput<
  typeof TestActiveDirectoryConfigResponseSchema
>

export const ThirdPartyDependenciesDataSchema = v.pipe(
  v.object({
    artifactId: v.pipe(v.string(), v.description('Third party dependencies artifactId')),
    description: v.pipe(v.string(), v.description('Third party dependencies description')),
    groupId: v.pipe(v.string(), v.description('Third party dependencies groupId')),
    id: v.pipe(v.string(), v.description('Third party dependencies id')),
    licenses: v.pipe(
      v.array(v.pipe(v.string(), v.description('Third party dependencies licenses type'))),
      v.description('Third party dependencies licenses type'),
    ),
    name: v.pipe(v.string(), v.description('Third party dependencies name')),
    type: v.pipe(v.string(), v.description('Third party dependencies type')),
    url: v.pipe(v.string(), v.description('Third party dependencies url')),
    version: v.pipe(v.string(), v.description('Third party dependencies version')),
  }),
  v.description('Third-party dependency information'),
)

export type ThirdPartyDependenciesData = v.InferOutput<typeof ThirdPartyDependenciesDataSchema>

export const TotpSetupResponseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('ID'),
    ),
    otpUri: v.pipe(
      v.string(),
      v.description('URI containing secret key, issuer and account information'),
    ),
    qrCode: v.pipe(v.string(), v.description('TOTP data URL (QR Code)')),
    secret: v.pipe(v.string(), v.description('Secret key used for setup of TOTP authentication')),
  }),
  v.description('Contains QR code URL and OTP URI for TOTP setup'),
)

export type TotpSetupResponse = v.InferOutput<typeof TotpSetupResponseSchema>

export const UpdateActiveDirectoryConfigRequestSchema = v.pipe(
  v.object({
    adExportGroup: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If `userImport` is set to `true`,\n\nthe user must be member of this Active Directory group to receive a newly created DRACOON account.',
        ),
      ),
    ),
    alias: v.optional(
      v.pipe(v.string(), v.description('Unique name for an Active Directory configuration')),
    ),
    createHomeFolder: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "DEPRECATED, will be ignored\n\nDetermines whether a room is created for each user that is created by automatic import (like a home folder).\n\nRoom's name will equal the user's login name.",
      ),
    ),
    homeFolderParent: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'DEPRECATED, will be ignored\n\nID of the room in which the individual rooms for users will be created.',
        ),
      ),
    ),
    ldapUsersDomain: v.optional(
      v.pipe(
        v.string(),
        v.description('Search scope of Active Directory; only users below this node can log on.'),
      ),
    ),
    sdsImportGroup: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
        ),
      ),
    ),
    serverAdminName: v.optional(
      v.pipe(
        v.string(),
        v.description('Distinguished Name (DN) of Active Directory administrative account'),
      ),
    ),
    serverAdminPassword: v.optional(
      v.pipe(v.string(), v.description('Password of Active Directory administrative account')),
    ),
    serverIp: v.optional(v.pipe(v.string(), v.description('IPv4 or IPv6 address or host name'))),
    serverPort: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Port'),
      ),
    ),
    sslFingerPrint: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
        ),
      ),
    ),
    useLdaps: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Determines whether LDAPS should be used instead of plain LDAP.'),
      ),
    ),
    userFilter: v.optional(
      v.pipe(
        v.string(),
        v.description('Name of Active Directory attribute that is used as login name.'),
      ),
    ),
    userImport: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
        ),
      ),
    ),
  }),
  v.description('Request model for updating an Active Directory configuration'),
)

export type UpdateActiveDirectoryConfigRequest = v.InferOutput<
  typeof UpdateActiveDirectoryConfigRequestSchema
>

export const UpdateAuthTokenRestrictionsSchema = v.pipe(
  v.object({
    accessTokenValidity: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          '&#128640; Since v4.13.0\n\nRestricted OAuth access token validity (in seconds)',
        ),
      ),
    ),
    overwriteEnabled: v.pipe(
      v.boolean(),
      v.description('&#128640; Since v4.13.0\n\nDefines if OAuth token restrictions are enabled'),
    ),
    refreshTokenValidity: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          '&#128640; Since v4.13.0\n\nRestricted OAuth refresh token validity (in seconds)',
        ),
      ),
    ),
  }),
  v.description('Request model for updating auth token settings'),
)

export type UpdateAuthTokenRestrictions = v.InferOutput<typeof UpdateAuthTokenRestrictionsSchema>

export const UpdateClassificationPoliciesConfigSchema = v.pipe(
  v.partial(v.object({ shareClassificationPolicies: ShareClassificationPoliciesSchema })),
  v.description('Set of classification policies'),
)

export type UpdateClassificationPoliciesConfig = v.InferOutput<
  typeof UpdateClassificationPoliciesConfigSchema
>

export const UpdateCustomerRequestSchema = v.pipe(
  v.object({
    companyName: v.optional(v.pipe(v.string(), v.description('Company name'))),
    customerContractType: v.pipe(
      v.picklist(['demo', 'free', 'pay']),
      v.description('Customer type'),
    ),
    isLocked: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
      ),
    ),
    lockStatus: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
      ),
      v.metadata({ deprecated: true }),
    ),
    providerCustomerId: v.optional(v.pipe(v.string(), v.description('Provider customer ID'))),
    quotaMax: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Maximal disc space which can be allocated by customer in bytes. -1 for unlimited',
        ),
      ),
    ),
    userMax: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximal number of users'),
      ),
    ),
    webhooksMax: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('&#128640; Since v4.19.0\n\nMaximal number of webhooks'),
      ),
    ),
  }),
  v.description('Request model for updating a customer'),
)

export type UpdateCustomerRequest = v.InferOutput<typeof UpdateCustomerRequestSchema>

export const UpdateCustomerResponseSchema = v.pipe(
  v.object({
    activationCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '&#128679; Deprecated since v4.8.0\n\nCustomer activation code string:\n\n* valid only for types `free` and `demo`\n\n* for `pay` customers it is empty',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    companyName: v.pipe(v.string(), v.description('Company name')),
    createdAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Creation date'),
      ),
    ),
    customerAttributes: v.optional(CustomerAttributesSchema),
    customerContractType: v.pipe(
      v.picklist(['demo', 'free', 'pay']),
      v.description('Customer type'),
    ),
    customerUuid: v.pipe(v.string(), v.description('&#128640; Since v4.21.0\n\nCustomer UUID')),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique identifier for the customer'),
    ),
    isLocked: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
      ),
    ),
    lockStatus: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
      ),
      v.metadata({ deprecated: true }),
    ),
    providerCustomerId: v.optional(v.pipe(v.string(), v.description('Provider customer ID'))),
    quotaMax: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Maximal disc space which can be allocated by customer in bytes. -1 for unlimited',
      ),
    ),
    trialDays: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of days left for trial period (relevant only for type `demo`)\n\n(not used)',
        ),
      ),
    ),
    updatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Modification date'),
      ),
    ),
    userMax: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Maximal number of users'),
    ),
    webhooksMax: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('&#128640; Since v4.19.0\n\nMaximal number of webhooks'),
      ),
    ),
  }),
  v.description('Customer information'),
)

export type UpdateCustomerResponse = v.InferOutput<typeof UpdateCustomerResponseSchema>

export const UpdateDownloadShareRequestSchema = v.pipe(
  v.partial(
    v.object({
      defaultCountry: v.pipe(
        v.string(),
        v.description('Country shorthand symbol (cf. ISO 3166-2)'),
      ),
      expiration: ObjectExpirationSchema,
      internalNotes: v.pipe(v.string(), v.description('&#128640; Since v4.11.0\n\nInternal notes')),
      maxDownloads: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Max allowed downloads'),
      ),
      name: v.pipe(v.string(), v.description('Alias name')),
      notes: v.pipe(v.string(), v.description('User notes')),
      notifyCreator: v.pipe(
        v.boolean(),
        v.description('&#128679; Deprecated since v4.20.0\n\nNotify creator on every download.'),
        v.metadata({ deprecated: true }),
      ),
      password: v.pipe(
        v.string(),
        v.description('Access password, not allowed for encrypted shares'),
      ),
      receiverLanguage: v.pipe(v.string(), v.description('Language tag for messages to receiver')),
      resetMaxDownloads: v.pipe(
        v.boolean(),
        v.description("Set 'true' to reset 'maxDownloads' for Download Share."),
      ),
      resetPassword: v.pipe(
        v.boolean(),
        v.description("Set 'true' to reset 'password' for Download Share."),
      ),
      showCreatorName: v.pipe(v.boolean(), v.description('Show creator first and last name.')),
      showCreatorUsername: v.pipe(v.boolean(), v.description('Show creator email address.')),
      textMessageRecipients: v.pipe(
        v.array(
          v.pipe(v.string(), v.description('List of recipient FQTNs\n\nE.123 / E.164 Format')),
        ),
        v.description('List of recipient FQTNs\n\nE.123 / E.164 Format'),
      ),
    }),
  ),
  v.description('Request model for updating a Download Share'),
)

export type UpdateDownloadShareRequest = v.InferOutput<typeof UpdateDownloadShareRequestSchema>

export const UpdateDownloadSharesBulkRequestSchema = v.pipe(
  v.object({
    expiration: v.optional(ObjectExpirationSchema),
    maxDownloads: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Max allowed downloads'),
      ),
    ),
    objectIds: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('List of ids'),
        ),
      ),
      v.description('List of ids'),
    ),
    resetMaxDownloads: v.optional(
      v.pipe(v.boolean(), v.description("Set 'true' to reset 'maxDownloads' for Download Share.")),
    ),
    showCreatorName: v.optional(
      v.pipe(v.boolean(), v.description('Show creator first and last name.')),
    ),
    showCreatorUsername: v.optional(
      v.pipe(v.boolean(), v.description('Show creator email address.')),
    ),
  }),
  v.description('Request model for updating a list of Download Shares'),
)

export type UpdateDownloadSharesBulkRequest = v.InferOutput<
  typeof UpdateDownloadSharesBulkRequestSchema
>

export const UpdateEncryptionPasswordPoliciesSchema = v.pipe(
  v.partial(
    v.object({
      characterRules: CharacterRulesSchema,
      minLength: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1024),
        ),
        v.description('Minimum number of characters a password must contain'),
      ),
      rejectKeyboardPatterns: v.pipe(
        v.boolean(),
        v.description(
          'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
        ),
      ),
      rejectUserInfo: v.pipe(
        v.boolean(),
        v.description(
          'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
        ),
      ),
    }),
  ),
  v.description('Request model for updating encryption password policies'),
)

export type UpdateEncryptionPasswordPolicies = v.InferOutput<
  typeof UpdateEncryptionPasswordPoliciesSchema
>

export const UpdateEventlogConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(v.boolean(), v.description('Is eventlog enabled?')),
      logIpEnabled: v.pipe(
        v.boolean(),
        v.description('Determines whether user’s IP address is logged.'),
      ),
      retentionPeriod: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Retention period (in days) of event log entries.\n\nAfter that period, all entries are deleted.\n\nRecommended value: 7',
        ),
      ),
    }),
  ),
  v.description('Request model for updating eventlog settings'),
)

export type UpdateEventlogConfig = v.InferOutput<typeof UpdateEventlogConfigSchema>

export const UpdateFavoritesBulkRequestSchema = v.pipe(
  v.object({
    isFavorite: v.pipe(
      v.boolean(),
      v.description(
        'Sets the favorite attribute to true or false on each file in an array of nodes.',
      ),
    ),
    objectIds: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('List of ids'),
        ),
      ),
      v.description('List of ids'),
    ),
  }),
  v.description('Request model for updating favorites'),
)

export type UpdateFavoritesBulkRequest = v.InferOutput<typeof UpdateFavoritesBulkRequestSchema>

export const UpdateFileRequestSchema = v.pipe(
  v.partial(
    v.object({
      classification: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential',
        ),
      ),
      expiration: ObjectExpirationSchema,
      name: v.pipe(v.string(), v.description('File name')),
      notes: v.pipe(v.string(), v.description('User notes\n\nUse empty string to remove.')),
      timestampCreation: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
        ),
      ),
      timestampModification: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
        ),
      ),
    }),
  ),
  v.description("Request model for updating file's metadata"),
)

export type UpdateFileRequest = v.InferOutput<typeof UpdateFileRequestSchema>

export const UpdateFilesBulkRequestSchema = v.pipe(
  v.object({
    classification: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential',
        ),
      ),
    ),
    expiration: v.optional(ObjectExpirationSchema),
    objectIds: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('List of ids'),
        ),
      ),
      v.description('List of ids'),
    ),
  }),
  v.description('Request model for updating files'),
)

export type UpdateFilesBulkRequest = v.InferOutput<typeof UpdateFilesBulkRequestSchema>

export const UpdateFolderRequestSchema = v.pipe(
  v.partial(
    v.object({
      classification: v.pipe(
        v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        v.description(
          '&#128640; Since v4.30.0\n\nClassification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Folder name')),
      notes: v.pipe(v.string(), v.description('User notes\n\nUse empty string to remove.')),
      timestampCreation: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
        ),
      ),
      timestampModification: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
        ),
      ),
    }),
  ),
  v.description("Request model for updating folder's metadata"),
)

export type UpdateFolderRequest = v.InferOutput<typeof UpdateFolderRequestSchema>

export const UpdateGeneralSettingsSchema = v.pipe(
  v.partial(
    v.object({
      authTokenRestrictions: UpdateAuthTokenRestrictionsSchema,
      cryptoEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Activation status of client-side encryption.\n\nCan only be enabled once; disabling is not possible.',
        ),
      ),
      emailNotificationButtonEnabled: v.pipe(
        v.boolean(),
        v.description('Enable email notification button'),
      ),
      eulaEnabled: v.pipe(
        v.boolean(),
        v.description('Each user has to confirm the EULA at first login.'),
      ),
      hideLoginInputFields: v.pipe(
        v.boolean(),
        v.description(
          '&#128679; Deprecated since v4.13.0\n\nDefines if login fields should be hidden',
        ),
        v.metadata({ deprecated: true }),
      ),
      mediaServerEnabled: v.pipe(
        v.boolean(),
        v.description(
          '&#128679; Deprecated since v4.12.0\n\nDetermines if the media server is enabled',
        ),
        v.metadata({ deprecated: true }),
      ),
      s3TagsEnabled: v.pipe(
        v.boolean(),
        v.description('&#128640; Since v4.9.0\n\nDefines if S3 tags are enabled'),
      ),
      sharePasswordSmsEnabled: v.pipe(
        v.boolean(),
        v.description('Allow sending of share passwords via SMS'),
      ),
      weakPasswordEnabled: v.pipe(
        v.boolean(),
        v.description(
          '&#128679; Deprecated since v4.14.0\n\nAllow weak password\n\n* A weak password has to fulfill the following criteria:\n\n   * is at least 8 characters long\n\n   * contains letters and numbers\n\n* A strong password has to fulfill the following criteria in addition:\n\n   * contains at least one special character\n\n   * contains upper and lower case characters\n\nPlease use `PUT /system/config/policies/passwords` API to change configured password policies.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('Request model for updating general settings'),
)

export type UpdateGeneralSettings = v.InferOutput<typeof UpdateGeneralSettingsSchema>

export const UpdateGroupRequestSchema = v.pipe(
  v.partial(
    v.object({
      expiration: ObjectExpirationSchema,
      name: v.pipe(v.string(), v.description('Group name')),
    }),
  ),
  v.description("Request model for updating group's metadata"),
)

export type UpdateGroupRequest = v.InferOutput<typeof UpdateGroupRequestSchema>

export const UpdateGuestUsersPoliciesConfigSchema = v.pipe(
  v.object({
    isInviteUsersEnabled: v.pipe(
      v.boolean(),
      v.description('Determines whether the invite of users to rooms is enabled.'),
    ),
  }),
  v.description('Set of guest user policies'),
)

export type UpdateGuestUsersPoliciesConfig = v.InferOutput<
  typeof UpdateGuestUsersPoliciesConfigSchema
>

export const UpdateLoginPasswordPoliciesSchema = v.pipe(
  v.object({
    characterRules: v.optional(CharacterRulesSchema),
    enforceLoginPasswordChange: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        '&#128679; Deprecated since v4.24.0\n\nDetermines whether a login password change should be enforced for all users\n\nOnly takes effect, if login password policies get stricter',
      ),
      v.metadata({ deprecated: true }),
    ),
    minLength: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1024),
        ),
        v.description('Minimum number of characters a password must contain'),
      ),
    ),
    numberOfArchivedPasswords: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(10),
        ),
        v.description(
          'Number of passwords to archive\n\n(must be between `0` and `10`; `0` means that password history is disabled)',
        ),
      ),
    ),
    passwordExpiration: v.optional(PasswordExpirationSchema),
    rejectDictionaryWords: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Determines whether a password must NOT contain word(s) from a dictionary'),
      ),
    ),
    rejectKeyboardPatterns: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
        ),
      ),
    ),
    rejectUserInfo: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
        ),
      ),
    ),
    userLockout: v.optional(UserLockoutSchema),
  }),
  v.description('Request model for updating login password policies'),
)

export type UpdateLoginPasswordPolicies = v.InferOutput<typeof UpdateLoginPasswordPoliciesSchema>

export const UpdateMfaPoliciesConfigSchema = v.pipe(
  v.object({
    isMfaEnforced: v.pipe(
      v.boolean(),
      v.description('Determines whether multi-factor authentication is enforced'),
    ),
  }),
  v.description('Set of multi-factor authentication policies'),
)

export type UpdateMfaPoliciesConfig = v.InferOutput<typeof UpdateMfaPoliciesConfigSchema>

export const UpdateOAuthClientRequestSchema = v.pipe(
  v.object({
    accessTokenValidity: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Validity of the access token in seconds.'),
      ),
    ),
    approvalValidity: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('&#128640; Since v4.22.0\n\nValidity of the approval interval in seconds.'),
      ),
    ),
    clientName: v.optional(
      v.pipe(
        v.string(),
        v.description('Name, which is shown at the client configuration and authorization.'),
      ),
    ),
    clientSecret: v.optional(
      v.pipe(v.string(), v.description('Secret, which client uses at authentication.')),
    ),
    clientType: v.optional(
      v.pipe(
        v.picklist(['confidential', 'public']),
        v.description('Determines whether client is a confidential or public client.'),
      ),
    ),
    grantTypes: v.pipe(
      v.union([
        v.literal('authorization_code'),
        v.literal('client_credentials'),
        v.literal('implicit'),
        v.literal('password'),
        v.literal('refresh_token'),
      ]),
      v.description(
        'Authorized grant types\n\n* `authorization_code`\n\n* `implicit`\n\n* `password`\n\n* `client_credentials`\n\n* `refresh_token`\n\n\n\ncf. [RFC 6749](https://tools.ietf.org/html/rfc6749)',
      ),
    ),
    isEnabled: v.optional(
      v.pipe(v.boolean(), v.description('Determines whether client is enabled.')),
    ),
    redirectUris: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('URIs, to which a user is redirected after authorization.'),
          ),
        ),
        v.description('URIs, to which a user is redirected after authorization.'),
      ),
    ),
    refreshTokenValidity: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Validity of the refresh token in seconds.'),
      ),
    ),
  }),
  v.description('Request model for updating an OAuth client'),
)

export type UpdateOAuthClientRequest = v.InferOutput<typeof UpdateOAuthClientRequestSchema>

export const UpdateOpenIdIdpConfigRequestSchema = v.pipe(
  v.object({
    authorizationEndPointUrl: v.optional(
      v.pipe(v.string(), v.description('URL of the authorization endpoint')),
    ),
    clientId: v.optional(v.pipe(v.string(), v.description('ID of the OpenID client'))),
    clientSecret: v.optional(
      v.pipe(v.string(), v.description('Secret, which client uses at authentication.')),
    ),
    fallbackMappingClaim: v.optional(
      v.pipe(
        v.string(),
        v.description('Name of the claim which is used for the user mapping fallback.'),
      ),
    ),
    flow: v.optional(
      v.pipe(
        v.picklist(['authorization_code', 'hybrid']),
        v.description('&#128640; Since v4.11.0\n\nFlow, which is used at authentication'),
      ),
    ),
    issuer: v.optional(
      v.pipe(
        v.string(),
        v.description('Issuer identifier of the IDP\n\nThe value is a case sensitive URL.'),
      ),
    ),
    jwksEndPointUrl: v.optional(v.pipe(v.string(), v.description('URL of the JWKS endpoint'))),
    mappingClaim: v.optional(
      v.pipe(v.string(), v.description('Name of the claim which is used for the user mapping.')),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Name of the IDP'))),
    pkceChallengeMethod: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'PKCE code challenge method.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
        ),
      ),
    ),
    pkceEnabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Determines whether PKCE is enabled.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
      ),
    ),
    redirectUris: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('URIs, to which a user is redirected after authorization.'),
          ),
        ),
        v.description('URIs, to which a user is redirected after authorization.'),
      ),
    ),
    resetFallbackMappingClaim: v.optional(
      v.pipe(v.boolean(), v.description('Set `true` to reset `fallbackMappingClaim`.')),
    ),
    scopes: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description(
              'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
            ),
          ),
        ),
        v.description(
          'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
        ),
      ),
    ),
    tokenEndPointUrl: v.optional(v.pipe(v.string(), v.description('URL of the token endpoint'))),
    userImportEnabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
      ),
    ),
    userImportGroup: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
        ),
      ),
    ),
    userInfoEndPointUrl: v.optional(
      v.pipe(v.string(), v.description('URL of the user info endpoint')),
    ),
    userInfoSource: v.optional(
      v.pipe(
        v.picklist(['user_info_endpoint', 'id_token']),
        v.description(
          '&#128640; Since v4.23.0\n\nSource, which is used to get user information at the import or update of a user.',
        ),
      ),
    ),
    userManagementUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('URL of the user management UI.\n\nUse empty string to remove.'),
      ),
    ),
    userUpdateEnabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Determines if the DRACOON account is updated with data from AD / IDP.\n\nFor OpenID Connect, the scopes `email` and `profile` are needed.',
      ),
    ),
  }),
  v.description('Request model for updating an OpenID Connect IDP configuration'),
)

export type UpdateOpenIdIdpConfigRequest = v.InferOutput<typeof UpdateOpenIdIdpConfigRequestSchema>

export const UpdateSharesPasswordPoliciesSchema = v.pipe(
  v.partial(
    v.object({
      characterRules: CharacterRulesSchema,
      minLength: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1024),
        ),
        v.description('Minimum number of characters a password must contain'),
      ),
      rejectDictionaryWords: v.pipe(
        v.boolean(),
        v.description('Determines whether a password must NOT contain word(s) from a dictionary'),
      ),
      rejectKeyboardPatterns: v.pipe(
        v.boolean(),
        v.description(
          'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
        ),
      ),
      rejectUserInfo: v.pipe(
        v.boolean(),
        v.description(
          'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
        ),
      ),
    }),
  ),
  v.description('Request model for updating shares password policies'),
)

export type UpdateSharesPasswordPolicies = v.InferOutput<typeof UpdateSharesPasswordPoliciesSchema>

export const UpdatePasswordPoliciesConfigSchema = v.pipe(
  v.partial(
    v.object({
      encryptionPasswordPolicies: UpdateEncryptionPasswordPoliciesSchema,
      loginPasswordPolicies: UpdateLoginPasswordPoliciesSchema,
      sharesPasswordPolicies: UpdateSharesPasswordPoliciesSchema,
    }),
  ),
  v.description('Request model for updating a set of password policies'),
)

export type UpdatePasswordPoliciesConfig = v.InferOutput<typeof UpdatePasswordPoliciesConfigSchema>

export const UpdateRoomRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Name')),
      notes: v.pipe(v.string(), v.description('User notes\n\nUse empty string to remove.')),
      quota: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Quota in byte'),
      ),
      timestampCreation: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system',
        ),
      ),
      timestampModification: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system',
        ),
      ),
    }),
  ),
  v.description("Request model for updating room's metadata"),
)

export type UpdateRoomRequest = v.InferOutput<typeof UpdateRoomRequestSchema>

export const UpdateRoomWebhookRequestSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(RoomWebhookAssignmentSchema),
      v.description('Assign a webhook to a room to use it for node actions within the room '),
    ),
  }),
  v.description('Request model for handling webhook assignments'),
)

export type UpdateRoomWebhookRequest = v.InferOutput<typeof UpdateRoomWebhookRequestSchema>

export const UpdateSubscriptionsBulkRequestSchema = v.pipe(
  v.object({
    isSubscribed: v.pipe(
      v.boolean(),
      v.description('Creates or deletes a subscription on each item in an array of objects.'),
    ),
    objectIds: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('List of ids'),
        ),
      ),
      v.description('List of ids'),
    ),
  }),
  v.description('Request model for updating subscriptions'),
)

export type UpdateSubscriptionsBulkRequest = v.InferOutput<
  typeof UpdateSubscriptionsBulkRequestSchema
>

export const UpdateSyslogConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(v.boolean(), v.description('Is syslog enabled?')),
      host: v.pipe(v.string(), v.description('Syslog server (IP or FQDN)')),
      logIpEnabled: v.pipe(
        v.boolean(),
        v.description('Determines whether user’s IP address is logged.'),
      ),
      port: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Syslog server port'),
      ),
      protocol: v.pipe(
        v.picklist(['TCP', 'UDP']),
        v.description('Protocol to connect to syslog server'),
      ),
    }),
  ),
  v.description('Request model for updating syslog settings'),
)

export type UpdateSyslogConfig = v.InferOutput<typeof UpdateSyslogConfigSchema>

export const UpdateSystemDefaultsSchema = v.pipe(
  v.partial(
    v.object({
      downloadShareDefaultExpirationPeriod: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Default expiration period for Download Shares in days.'),
      ),
      fileDefaultExpirationPeriod: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Default expiration period for all uploaded files in days.'),
      ),
      languageDefault: v.pipe(
        v.string(),
        v.description('Define which language should be default.'),
      ),
      nonmemberViewerDefault: v.pipe(
        v.boolean(),
        v.description(
          '&#128640; Since v4.12.0\n\nDefines if new users get the role Non Member Viewer by default',
        ),
      ),
      uploadShareDefaultExpirationPeriod: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Default expiration period for Upload Shares in days.'),
      ),
    }),
  ),
  v.description('Request model for updating system defaults'),
)

export type UpdateSystemDefaults = v.InferOutput<typeof UpdateSystemDefaultsSchema>

export const UpdateUploadShareRequestSchema = v.pipe(
  v.partial(
    v.object({
      defaultCountry: v.pipe(
        v.string(),
        v.description('Country shorthand symbol (cf. ISO 3166-2)'),
      ),
      expiration: ObjectExpirationSchema,
      filesExpiryPeriod: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of days after which uploaded files expire'),
      ),
      internalNotes: v.pipe(v.string(), v.description('&#128640; Since v4.11.0\n\nInternal notes')),
      maxSize: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Maximal total size of uploaded files (in bytes)'),
      ),
      maxSlots: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximal amount of files to upload'),
      ),
      name: v.pipe(v.string(), v.description('Alias name')),
      notes: v.pipe(v.string(), v.description('User notes')),
      notifyCreator: v.pipe(
        v.boolean(),
        v.description('&#128679; Deprecated since v4.20.0\n\nNotify creator on every upload.'),
        v.metadata({ deprecated: true }),
      ),
      password: v.pipe(v.string(), v.description('Password')),
      receiverLanguage: v.pipe(v.string(), v.description('Language tag for messages to receiver')),
      resetFilesExpiryPeriod: v.pipe(
        v.boolean(),
        v.description("Set 'true' to reset 'filesExpiryPeriod' for Upload Share"),
      ),
      resetMaxSize: v.pipe(
        v.boolean(),
        v.description("Set 'true' to reset 'maxSize' for Upload Share"),
      ),
      resetMaxSlots: v.pipe(
        v.boolean(),
        v.description("Set 'true' to reset 'maxSlots' for Upload Share"),
      ),
      resetPassword: v.pipe(
        v.boolean(),
        v.description("Set 'true' to reset 'password' for Upload Share."),
      ),
      showCreatorName: v.pipe(v.boolean(), v.description('Show creator first and last name.')),
      showCreatorUsername: v.pipe(v.boolean(), v.description('Show creator email address.')),
      showUploadedFiles: v.pipe(
        v.boolean(),
        v.description('Allow display of already uploaded files'),
      ),
      textMessageRecipients: v.pipe(
        v.array(
          v.pipe(v.string(), v.description('List of recipient FQTNs\n\nE.123 / E.164 Format')),
        ),
        v.description('List of recipient FQTNs\n\nE.123 / E.164 Format'),
      ),
    }),
  ),
  v.description('Request model for updating an Upload Share'),
)

export type UpdateUploadShareRequest = v.InferOutput<typeof UpdateUploadShareRequestSchema>

export const UpdateUploadSharesBulkRequestSchema = v.pipe(
  v.object({
    expiration: v.optional(ObjectExpirationSchema),
    filesExpiryPeriod: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of days after which uploaded files expire'),
      ),
    ),
    maxSize: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Maximal total size of uploaded files (in bytes)'),
      ),
    ),
    maxSlots: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximal amount of files to upload'),
      ),
    ),
    objectIds: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('List of ids'),
        ),
      ),
      v.description('List of ids'),
    ),
    resetFilesExpiryPeriod: v.optional(
      v.pipe(
        v.boolean(),
        v.description("Set 'true' to reset 'filesExpiryPeriod' for Upload Share"),
      ),
    ),
    resetMaxSize: v.optional(
      v.pipe(v.boolean(), v.description("Set 'true' to reset 'maxSize' for Upload Share")),
    ),
    resetMaxSlots: v.optional(
      v.pipe(v.boolean(), v.description("Set 'true' to reset 'maxSlots' for Upload Share")),
    ),
    showCreatorName: v.optional(
      v.pipe(v.boolean(), v.description('Show creator first and last name.')),
    ),
    showCreatorUsername: v.optional(
      v.pipe(v.boolean(), v.description('Show creator email address.')),
    ),
    showUploadedFiles: v.optional(
      v.pipe(v.boolean(), v.description('Allow display of already uploaded files')),
    ),
  }),
  v.description('Request model for updating a list of Download Shares'),
)

export type UpdateUploadSharesBulkRequest = v.InferOutput<
  typeof UpdateUploadSharesBulkRequestSchema
>

export const UpdateUserAccountRequestSchema = v.pipe(
  v.object({
    acceptEULA: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Accept EULA\n\nPresent, if EULA is system global active.\n\ncf. `GET system/config/settings/general` - `eulaEnabled`\n\nIf accepted can not be undone.',
        ),
      ),
    ),
    email: v.optional(v.pipe(v.string(), v.description('Email '))),
    firstName: v.optional(v.pipe(v.string(), v.description('User first name'))),
    gender: v.pipe(
      v.optional(v.string(), 'n'),
      v.description(
        '&#128679; Deprecated since v4.12.0\n\nGender\n\nDo NOT use `gender`! It will be ignored.',
      ),
      v.metadata({ deprecated: true }),
    ),
    language: v.optional(
      v.pipe(v.string(), v.description('&#128640; Since v4.20.0\n\nIETF language tag')),
    ),
    lastName: v.optional(v.pipe(v.string(), v.description('User last name'))),
    login: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.13.0\n\nUser login name'),
        v.metadata({ deprecated: true }),
      ),
    ),
    phone: v.optional(v.pipe(v.string(), v.description('Phone number'))),
    title: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.18.0\n\nJob title'),
        v.metadata({ deprecated: true }),
      ),
    ),
    userName: v.optional(v.pipe(v.string(), v.description('&#128640; Since v4.13.0\n\nUsername'))),
  }),
  v.description('Request model for updating user account information'),
)

export type UpdateUserAccountRequest = v.InferOutput<typeof UpdateUserAccountRequestSchema>

export const UserAuthDataUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      adConfigId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description("ID of the user's Active Directory."),
      ),
      login: v.pipe(v.string(), v.description('User login name')),
      method: v.pipe(
        v.string(),
        v.description(
          'Authentication method\n\n\n\nAuthentication methods:\n\n* `basic`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`',
        ),
      ),
      oidConfigId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description("ID of the user's OIDC provider."),
      ),
    }),
  ),
  v.description('User Authentication Data Update Request'),
)

export type UserAuthDataUpdateRequest = v.InferOutput<typeof UserAuthDataUpdateRequestSchema>

export const UpdateUserRequestSchema = v.pipe(
  v.object({
    authData: v.optional(UserAuthDataUpdateRequestSchema),
    authMethods: v.optional(
      v.pipe(
        v.array(UserAuthMethodSchema),
        v.description(
          '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    email: v.optional(v.pipe(v.string(), v.description('Email '))),
    expiration: v.optional(ObjectExpirationSchema),
    firstName: v.optional(v.pipe(v.string(), v.description('User first name'))),
    gender: v.pipe(
      v.optional(v.string(), 'n'),
      v.description(
        '&#128679; Deprecated since v4.12.0\n\nGender\n\nDo NOT use `gender`! It will be ignored.',
      ),
      v.metadata({ deprecated: true }),
    ),
    isLocked: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'User is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nUser is locked and can not login anymore.',
      ),
    ),
    lastName: v.optional(v.pipe(v.string(), v.description('User last name'))),
    lockStatus: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          '&#128679; Deprecated since v4.7.0\n\nUser lock status:\n\n* `0` - locked\n\n* `1` - Web access allowed\n\n* `2` - Web and mobile access allowed\n\n\n\nPlease use `isLocked` instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    mfaConfig: v.optional(MfaConfigSchema),
    phone: v.optional(v.pipe(v.string(), v.description('Phone number'))),
    receiverLanguage: v.optional(v.pipe(v.string(), v.description('IETF language tag'))),
    title: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.18.0\n\nJob title'),
        v.metadata({ deprecated: true }),
      ),
    ),
    userName: v.optional(v.pipe(v.string(), v.description('&#128640; Since v4.13.0\n\nUsername'))),
  }),
  v.description("Request model for updating user's metadata"),
)

export type UpdateUserRequest = v.InferOutput<typeof UpdateUserRequestSchema>

export const UpdateWebhookRequestSchema = v.pipe(
  v.partial(
    v.object({
      eventTypeNames: v.pipe(
        v.array(v.pipe(v.string(), v.description('List of names of event types'))),
        v.description('List of names of event types'),
      ),
      isEnabled: v.pipe(v.boolean(), v.description('Is enabled')),
      name: v.pipe(v.string(), v.description('Name')),
      secret: v.pipe(v.string(), v.description('Secret; used for event message signatures')),
      triggerExampleEvent: v.pipe(
        v.boolean(),
        v.description('If set to true, an example event is being created'),
      ),
      url: v.pipe(v.string(), v.description('URL (must begin with the `HTTPS` scheme)')),
    }),
  ),
  v.description('Request model for updating a webhook'),
)

export type UpdateWebhookRequest = v.InferOutput<typeof UpdateWebhookRequestSchema>

export const UploadShareSchema = v.pipe(
  v.object({
    accessKey: v.pipe(v.string(), v.description('Share access key to generate secure link')),
    cntFiles: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total amount of existing files uploaded with this share.'),
      ),
    ),
    cntUploads: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total amount of uploads conducted with this share.'),
      ),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation date'),
    ),
    createdBy: UserInfoSchema,
    dataUrl: v.optional(v.pipe(v.string(), v.description('Upload Share URL'))),
    expireAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Expiration date'),
      ),
    ),
    filesExpiryPeriod: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of days after which uploaded files expire'),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Share ID'),
    ),
    internalNotes: v.optional(
      v.pipe(v.string(), v.description('&#128640; Since v4.11.0\n\nInternal notes')),
    ),
    isEncrypted: v.optional(v.pipe(v.boolean(), v.description('Encryption state'))),
    isProtected: v.pipe(v.boolean(), v.description('Is share protected by password')),
    maxSize: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Maximal total size of uploaded files (in bytes)'),
      ),
    ),
    maxSlots: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximal amount of files to upload'),
      ),
    ),
    name: v.pipe(v.string(), v.description('Alias name')),
    notes: v.optional(v.pipe(v.string(), v.description('User notes'))),
    notifyCreator: v.pipe(
      v.boolean(),
      v.description('&#128679; Deprecated since v4.20.0\n\nNotify creator on every upload.'),
      v.metadata({ deprecated: true }),
    ),
    recipients: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient email addresses',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    showCreatorName: v.optional(
      v.pipe(
        v.boolean(),
        v.description('&#128640; Since v4.11.0\n\nShow creator first and last name.'),
      ),
    ),
    showCreatorUsername: v.optional(
      v.pipe(v.boolean(), v.description('&#128640; Since v4.11.0\n\nShow creator email address.')),
    ),
    showUploadedFiles: v.optional(
      v.pipe(v.boolean(), v.description('Allow display of already uploaded files')),
    ),
    smsRecipients: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.11.0\n\nCSV string of recipient MSISDNs'),
        v.metadata({ deprecated: true }),
      ),
    ),
    targetId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Target room or folder ID'),
    ),
    targetPath: v.optional(v.pipe(v.string(), v.description('Path to shared upload node'))),
    targetType: v.optional(v.pipe(v.string(), v.description('Node type'))),
    updatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Modification date'),
      ),
    ),
    updatedBy: v.optional(UserInfoSchema),
  }),
  v.description('Upload Share information'),
)

export type UploadShare = v.InferOutput<typeof UploadShareSchema>

export const UploadShareLinkEmailSchema = v.pipe(
  v.object({
    body: v.pipe(v.string(), v.description('Notification email content')),
    receiverLanguage: v.optional(
      v.pipe(v.string(), v.description('Language tag for messages to receiver')),
    ),
    recipients: v.pipe(
      v.array(v.pipe(v.string(), v.description('List of recipient email addresses'))),
      v.description('List of recipient email addresses'),
    ),
  }),
  v.description('Request model for sending an email of an Upload Share link'),
)

export type UploadShareLinkEmail = v.InferOutput<typeof UploadShareLinkEmailSchema>

export const UploadShareListSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(UploadShareSchema), v.description('List of Upload Shares')),
    range: RangeSchema,
  }),
  v.description('List of Upload Shares'),
)

export type UploadShareList = v.InferOutput<typeof UploadShareListSchema>

export const UserAttributesSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(KeyValueEntrySchema), v.description('List of key-value pairs')),
  }),
  v.description('User custom attributes (list of key-value pairs)'),
  v.metadata({ deprecated: true }),
)

export type UserAttributes = v.InferOutput<typeof UserAttributesSchema>

export const UserGroupSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique identifier for the group'),
    ),
    isMember: v.pipe(
      v.boolean(),
      v.description('Determines whether user is a member of the group or not'),
    ),
    name: v.pipe(v.string(), v.description('Group name')),
  }),
  v.description('Group information'),
)

export type UserGroup = v.InferOutput<typeof UserGroupSchema>

export const UserAccountSchema = v.pipe(
  v.object({
    authData: UserAuthDataSchema,
    authMethods: v.optional(
      v.pipe(
        v.array(UserAuthMethodSchema),
        v.description(
          '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    email: v.optional(v.pipe(v.string(), v.description('Email '))),
    expireAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Expiration date'),
      ),
    ),
    firstName: v.pipe(v.string(), v.description('User first name')),
    gender: v.pipe(
      v.optional(v.string(), 'n'),
      v.description('&#128679; Deprecated since v4.12.0\n\nGender'),
      v.metadata({ deprecated: true }),
    ),
    hasManageableRooms: v.pipe(v.boolean(), v.description('User has manageable rooms')),
    homeRoomId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Homeroom ID'),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique identifier for the user'),
    ),
    isEncryptionEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'User has generated private key.\n\nPossible if client-side encryption is active for this customer',
        ),
      ),
    ),
    isLocked: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'User is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nUser is locked and can not login anymore.',
      ),
    ),
    language: v.pipe(v.string(), v.description('&#128640; Since v4.20.0\n\nIETF language tag')),
    lastLoginFailAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Last failed logon date'),
      ),
    ),
    lastLoginFailIp: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.6.0\n\nLast failed logon IP address'),
        v.metadata({ deprecated: true }),
      ),
    ),
    lastLoginSuccessAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Last successful logon date'),
      ),
    ),
    lastLoginSuccessIp: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.6.0\n\nLast successful logon IP address'),
        v.metadata({ deprecated: true }),
      ),
    ),
    lastName: v.pipe(v.string(), v.description('User last name')),
    lockStatus: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        '&#128679; Deprecated since v4.7.0\n\nUser lock status:\n\n* `0` - locked\n\n* `1` - Web access allowed\n\n* `2` - Web and mobile access allowed\n\n\n\nPlease use `isLocked` instead.',
      ),
      v.metadata({ deprecated: true }),
    ),
    login: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.13.0\n\nUser login name'),
        v.metadata({ deprecated: true }),
      ),
    ),
    mustSetEmail: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        '&#128640; Since v4.13.0\n\nIf `true`, the user must set the `email` at the first login.',
      ),
    ),
    needsToAcceptEULA: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'User has accepted EULA.\n\nPresent, if EULA is system global active.\n\ncf. `GET system/config/settings/general` - `eulaEnabled`',
        ),
      ),
    ),
    needsToChangePassword: v.pipe(
      v.boolean(),
      v.description(
        '&#128679; Deprecated since v4.13.0\n\nDetermines whether user has to change his / her password',
      ),
      v.metadata({ deprecated: true }),
    ),
    needsToChangeUserName: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        '&#128679; Deprecated since v4.13.0\n\nIf `true`, the user must change the `userName` at the first login.',
      ),
      v.metadata({ deprecated: true }),
    ),
    phone: v.optional(v.pipe(v.string(), v.description('Phone number'))),
    title: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.18.0\n\nJob title'),
        v.metadata({ deprecated: true }),
      ),
    ),
    userAttributes: v.optional(UserAttributesSchema),
    userGroups: v.optional(
      v.pipe(v.array(UserGroupSchema), v.description('All groups the user is member of')),
    ),
    userName: v.pipe(v.string(), v.description('&#128640; Since v4.13.0\n\nUsername')),
    userRoles: RoleListSchema,
  }),
  v.description('User information'),
)

export type UserAccount = v.InferOutput<typeof UserAccountSchema>

export const UserDataSchema = v.pipe(
  v.object({
    authData: UserAuthDataSchema,
    authMethods: v.optional(
      v.pipe(
        v.array(UserAuthMethodSchema),
        v.description(
          '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    avatarUuid: v.pipe(v.string(), v.description('&#128640; Since v4.11.0\n\nAvatar UUID')),
    email: v.optional(v.pipe(v.string(), v.description('Email '))),
    expireAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Expiration date'),
      ),
    ),
    firstName: v.pipe(v.string(), v.description('User first name')),
    gender: v.pipe(
      v.optional(v.string(), 'n'),
      v.description('&#128679; Deprecated since v4.12.0\n\nGender'),
      v.metadata({ deprecated: true }),
    ),
    hasManageableRooms: v.optional(v.pipe(v.boolean(), v.description('User has manageable rooms'))),
    homeRoomId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Homeroom ID'),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique identifier for the user'),
    ),
    isEncryptionEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'User has generated private key.\n\nPossible if client-side encryption is active for this customer',
        ),
      ),
    ),
    isLocked: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'User is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nUser is locked and can not login anymore.',
      ),
    ),
    isMfaEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Determines whether multi-factor authentication is enabled'),
      ),
    ),
    isMfaEnforced: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Determines whether multi-factor authentication is enforced'),
      ),
    ),
    lastLoginSuccessAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Last successful logon date'),
      ),
    ),
    lastName: v.pipe(v.string(), v.description('User last name')),
    lockStatus: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        '&#128679; Deprecated since v4.7.0\n\nUser lock status:\n\n* `0` - locked\n\n* `1` - Web access allowed\n\n* `2` - Web and mobile access allowed\n\n\n\nPlease use `isLocked` instead.',
      ),
      v.metadata({ deprecated: true }),
    ),
    login: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.13.0\n\nUser login name'),
        v.metadata({ deprecated: true }),
      ),
    ),
    phone: v.optional(v.pipe(v.string(), v.description('Phone number'))),
    publicKeyContainer: v.optional(PublicKeyContainerSchema),
    title: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.18.0\n\nJob title'),
        v.metadata({ deprecated: true }),
      ),
    ),
    userAttributes: v.optional(UserAttributesSchema),
    userName: v.pipe(v.string(), v.description('&#128640; Since v4.13.0\n\nUsername')),
    userRoles: v.optional(RoleListSchema),
  }),
  v.description('User information'),
)

export type UserData = v.InferOutput<typeof UserDataSchema>

export const UserFileKeySetRequestSchema = v.pipe(
  v.object({
    fileId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('File ID'),
    ),
    fileKey: FileKeySchema,
    userId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique identifier for the user'),
    ),
  }),
  v.description('Request model for setting a user file key'),
)

export type UserFileKeySetRequest = v.InferOutput<typeof UserFileKeySetRequestSchema>

export const UserFileKeySetBatchRequestSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(UserFileKeySetRequestSchema), v.description('List of user file keys')),
  }),
  v.description('List of request models for setting a user file key(s)'),
)

export type UserFileKeySetBatchRequest = v.InferOutput<typeof UserFileKeySetBatchRequestSchema>

export const UserGroupListSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(UserGroupSchema), v.description('List of user-group mappings')),
    range: RangeSchema,
  }),
  v.description('List of groups'),
)

export type UserGroupList = v.InferOutput<typeof UserGroupListSchema>

export const UserIdsSchema = v.pipe(
  v.object({
    ids: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('List of user IDs'),
        ),
      ),
      v.description('List of user IDs'),
    ),
  }),
  v.description('User IDs'),
)

export type UserIds = v.InferOutput<typeof UserIdsSchema>

export const UserItemSchema = v.pipe(
  v.object({
    avatarUuid: v.pipe(v.string(), v.description('&#128640; Since v4.11.0\n\nAvatar UUID')),
    createdAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Creation date'),
      ),
    ),
    email: v.optional(v.pipe(v.string(), v.description('Email '))),
    expireAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Expiration date'),
      ),
    ),
    firstName: v.pipe(v.string(), v.description('User first name')),
    gender: v.pipe(
      v.optional(v.string(), 'n'),
      v.description('&#128679; Deprecated since v4.12.0\n\nGender'),
      v.metadata({ deprecated: true }),
    ),
    hasManageableRooms: v.optional(
      v.pipe(
        v.boolean(),
        v.description('&#128679; Deprecated since v4.27.0\n\nUser has manageable rooms'),
        v.metadata({ deprecated: true }),
      ),
    ),
    homeRoomId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Homeroom ID'),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique identifier for the user'),
    ),
    isEncryptionEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'User has generated private key.\n\nPossible if client-side encryption is active for this customer',
        ),
      ),
    ),
    isLocked: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'User is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nUser is locked and can not login anymore.',
      ),
    ),
    lastLoginSuccessAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Last successful logon date'),
      ),
    ),
    lastName: v.pipe(v.string(), v.description('User last name')),
    lockStatus: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        '&#128679; Deprecated since v4.7.0\n\nUser lock status:\n\n* `0` - locked\n\n* `1` - Web access allowed\n\n* `2` - Web and mobile access allowed\n\n\n\nPlease use `isLocked` instead.',
      ),
      v.metadata({ deprecated: true }),
    ),
    login: v.pipe(
      v.string(),
      v.description('&#128679; Deprecated since v4.13.0\n\nUser login name'),
      v.metadata({ deprecated: true }),
    ),
    phone: v.optional(v.pipe(v.string(), v.description('Phone number'))),
    title: v.optional(
      v.pipe(
        v.string(),
        v.description('&#128679; Deprecated since v4.18.0\n\nJob title'),
        v.metadata({ deprecated: true }),
      ),
    ),
    userAttributes: v.optional(UserAttributesSchema),
    userName: v.pipe(v.string(), v.description('&#128640; Since v4.13.0\n\nUsername')),
    userRoles: v.optional(RoleListSchema),
  }),
  v.description('User information'),
)

export type UserItem = v.InferOutput<typeof UserItemSchema>

export const UserListSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(UserItemSchema), v.description('List of users')),
    range: RangeSchema,
  }),
  v.description('List of users'),
)

export type UserList = v.InferOutput<typeof UserListSchema>

export const UserMfaStatusResponseSchema = v.pipe(
  v.object({
    mfaEnforced: v.pipe(
      v.boolean(),
      v.description('Determines whether multi-factor authentication is enforced'),
    ),
    mfaSetups: v.pipe(
      v.array(MfaSetupStatusSchema),
      v.description('Information about the second factor authentication method setup by the user'),
    ),
  }),
  v.description("Contains information about the user's MFA status"),
)

export type UserMfaStatusResponse = v.InferOutput<typeof UserMfaStatusResponseSchema>

export const WebhookListSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(WebhookSchema), v.description('List of webhooks')),
    range: RangeSchema,
  }),
  v.description('List of webhooks'),
)

export type WebhookList = v.InferOutput<typeof WebhookListSchema>

export const ZipDownloadRequestSchema = v.pipe(
  v.object({
    nodeIds: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('List of node IDs'),
        ),
      ),
      v.description('List of node IDs'),
    ),
  }),
  v.description('Request model for ZIP download'),
)

export type ZipDownloadRequest = v.InferOutput<typeof ZipDownloadRequestSchema>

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
  json: LoginRequestSchema,
  response: LoginResponseSchema,
})

export const getV4AuthOpenidLoginHandler = defineHandler({
  query: v.object({
    issuer: v.string(),
    redirect_uri: v.string(),
    language: v.string(),
    test: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
  }),
})

export const postV4AuthOpenidLoginHandler = defineHandler({
  query: v.object({ code: v.string(), id_token: v.optional(v.string()), state: v.string() }),
  response: LoginResponseSchema,
})

export const getV4AuthPingHandler = defineHandler({})

export const postV4AuthRecoverUsernameHandler = defineHandler({
  json: RecoverUserNameRequestSchema,
})

export const postV4AuthResetPasswordHandler = defineHandler({ json: ResetPasswordRequestSchema })

export const getV4AuthResetPasswordTokenHandler = defineHandler({
  param: v.object({ token: v.string() }),
  response: ResetPasswordTokenValidateResponseSchema,
})

export const putV4AuthResetPasswordTokenHandler = defineHandler({
  param: v.object({ token: v.string() }),
  json: ResetPasswordWithTokenRequestSchema,
})

export const getV4ConfigInfoDefaultsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: SystemDefaultsSchema,
})

export const getV4ConfigInfoGeneralHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: GeneralSettingsInfoSchema,
})

export const getV4ConfigInfoInfrastructureHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: InfrastructurePropertiesSchema,
})

export const getV4ConfigInfoNotificationsChannelsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: NotificationChannelListSchema,
})

export const getV4ConfigInfoPoliciesAlgorithmsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: AlgorithmVersionInfoListSchema,
})

export const getV4ConfigInfoPoliciesClassificationsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: ClassificationPoliciesConfigSchema,
})

export const getV4ConfigInfoPoliciesGuestUsersHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: GuestUsersPoliciesConfigSchema,
})

export const getV4ConfigInfoPoliciesPasswordsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: PasswordPoliciesConfigSchema,
})

export const getV4ConfigInfoProductPackagesHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: ProductPackageResponseListSchema,
})

export const getV4ConfigInfoProductPackagesCurrentHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: ProductPackageResponseListSchema,
})

export const getV4ConfigInfoS3TagsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: S3TagListSchema,
})

export const getV4ConfigSettingsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: ConfigOptionListSchema,
})

export const putV4ConfigSettingsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: ConfigOptionListSchema,
})

export const getV4DownloadsAvatarUserIdUuidHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    uuid: v.string(),
  }),
})

export const getV4DownloadsZipTokenHandler = defineHandler({
  param: v.object({ token: v.string() }),
})

export const getV4DownloadsTokenHandler = defineHandler({
  param: v.object({ token: v.string() }),
  query: v.partial(
    v.object({
      generic_mimetype: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      inline: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ range: v.string() })),
})

export const headV4DownloadsTokenHandler = defineHandler({
  param: v.object({ token: v.string() }),
  query: v.partial(
    v.object({
      generic_mimetype: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      inline: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ range: v.string() })),
})

export const getV4EventlogAuditsNodeInfoHandler = defineHandler({
  query: v.partial(
    v.object({
      parent_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filter: v.string(),
      sort: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: AuditNodeInfoResponseSchema,
})

export const getV4EventlogAuditsNodesHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filter: v.string(),
      sort: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: v.array(AuditNodeResponseSchema),
})

export const getV4EventlogEventsHandler = defineHandler({
  query: v.partial(
    v.object({
      sort: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      date_start: v.string(),
      date_end: v.string(),
      type: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      status: v.picklist(['0', '2']),
      user_client: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: LogEventListSchema,
})

export const getV4EventlogOperationsHandler = defineHandler({
  query: v.partial(
    v.object({
      is_deprecated: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: LogOperationListSchema,
})

export const getV4GroupsHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filter: v.string(),
      sort: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: GroupListSchema,
})

export const postV4GroupsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: CreateGroupRequestSchema,
  response: GroupSchema,
})

export const getV4GroupsGroupIdHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: GroupSchema,
})

export const putV4GroupsGroupIdHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: UpdateGroupRequestSchema,
  response: GroupSchema,
})

export const deleteV4GroupsGroupIdHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const getV4GroupsGroupIdLastAdminRoomsHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: LastAdminGroupRoomListSchema,
})

export const getV4GroupsGroupIdRolesHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: RoleListSchema,
})

export const getV4GroupsGroupIdRoomsHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filter: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: RoomTreeDataListSchema,
})

export const getV4GroupsGroupIdUsersHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filter: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: GroupUserListSchema,
})

export const postV4GroupsGroupIdUsersHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: ChangeGroupMembersRequestSchema,
  response: GroupSchema,
})

export const deleteV4GroupsGroupIdUsersHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: ChangeGroupMembersRequestSchema,
  response: GroupSchema,
})

export const getV4InternalTenantSubscriptionPlanHandler = defineHandler({
  header: v.object({ 'x-sds-service-token': v.string() }),
  response: SubscriptionPlanResponseSchema,
})

export const putV4InternalTenantSubscriptionPlanHandler = defineHandler({
  header: v.object({ 'x-sds-service-token': v.string() }),
  json: SubscriptionPlanRequestSchema,
  response: SubscriptionPlanResponseSchema,
})

export const getV4NodesHandler = defineHandler({
  query: v.partial(
    v.object({
      depth_level: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      parent_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      room_manager: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      filter: v.string(),
      sort: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: NodeListSchema,
})

export const deleteV4NodesHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: DeleteNodesRequestSchema,
})

export const putV4NodesCommentsCommentIdHandler = defineHandler({
  param: v.object({
    comment_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: ChangeNodeCommentRequestSchema,
  response: CommentSchema,
})

export const deleteV4NodesCommentsCommentIdHandler = defineHandler({
  param: v.object({
    comment_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const deleteV4NodesDeletedNodesHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: DeleteDeletedNodesRequestSchema,
})

export const postV4NodesDeletedNodesActionsRestoreHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: RestoreDeletedNodesRequestSchema,
})

export const getV4NodesDeletedNodesDeletedNodeIdHandler = defineHandler({
  param: v.object({
    deleted_node_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: DeletedNodeSchema,
})

export const putV4NodesFavoritesHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: UpdateFavoritesBulkRequestSchema,
})

export const putV4NodesFilesHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: UpdateFilesBulkRequestSchema,
})

export const postV4NodesFilesKeysHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: UserFileKeySetBatchRequestSchema,
})

export const postV4NodesFilesUploadsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: CreateFileUploadRequestSchema,
  response: CreateFileUploadResponseSchema,
})

export const getV4NodesFilesUploadsUploadIdHandler = defineHandler({
  param: v.object({ upload_id: v.string() }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: S3FileUploadStatusSchema,
})

export const putV4NodesFilesUploadsUploadIdHandler = defineHandler({
  param: v.object({ upload_id: v.string() }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: CompleteUploadRequestSchema,
  response: NodeSchema,
})

export const postV4NodesFilesUploadsUploadIdHandler = defineHandler({
  param: v.object({ upload_id: v.string() }),
  header: v.partial(v.object({ 'content-range': v.string(), 'x-sds-auth-token': v.string() })),
  form: v.object({ file: v.pipe(v.file(), v.description('File')) }),
  response: ChunkUploadResponseSchema,
})

export const deleteV4NodesFilesUploadsUploadIdHandler = defineHandler({
  param: v.object({ upload_id: v.string() }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const putV4NodesFilesUploadsUploadIdS3Handler = defineHandler({
  param: v.object({ upload_id: v.string() }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: CompleteS3FileUploadRequestSchema,
})

export const postV4NodesFilesUploadsUploadIdS3UrlsHandler = defineHandler({
  param: v.object({ upload_id: v.string() }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: GeneratePresignedUrlsRequestSchema,
  response: PresignedUrlListSchema,
})

export const getV4NodesFilesVersionsReferenceIdHandler = defineHandler({
  param: v.object({
    reference_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: FileVersionListSchema,
})

export const putV4NodesFilesFileIdHandler = defineHandler({
  param: v.object({
    file_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: UpdateFileRequestSchema,
  response: NodeSchema,
})

export const getV4NodesFilesFileIdDataRoomFileKeyHandler = defineHandler({
  param: v.object({
    file_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ version: v.string() })),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: FileKeySchema,
})

export const getV4NodesFilesFileIdDataSpaceFileKeyHandler = defineHandler({
  param: v.object({
    file_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ version: v.string() })),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: FileKeySchema,
})

export const postV4NodesFilesFileIdDownloadsHandler = defineHandler({
  param: v.object({
    file_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: DownloadTokenGenerateResponseSchema,
})

export const getV4NodesFilesFileIdUserFileKeyHandler = defineHandler({
  param: v.object({
    file_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ version: v.string() })),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: FileKeySchema,
})

export const postV4NodesFoldersHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: CreateFolderRequestSchema,
  response: NodeSchema,
})

export const putV4NodesFoldersFolderIdHandler = defineHandler({
  param: v.object({
    folder_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: UpdateFolderRequestSchema,
  response: NodeSchema,
})

export const getV4NodesMissingFileKeysHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      room_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      file_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      use_key: v.picklist([
        'room_rescue_key',
        'system_rescue_key',
        'previous_user_key',
        'previous_room_rescue_key',
        'previous_system_rescue_key',
      ]),
    }),
  ),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: MissingKeysResponseSchema,
})

export const postV4NodesRoomsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: CreateRoomRequestSchema,
  response: NodeSchema,
})

export const getV4NodesRoomsPendingHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filter: v.string(),
      sort: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: PendingAssignmentListSchema,
})

export const putV4NodesRoomsPendingHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: PendingAssignmentsRequestSchema,
})

export const putV4NodesRoomsRoomIdHandler = defineHandler({
  param: v.object({
    room_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: UpdateRoomRequestSchema,
  response: NodeSchema,
})

export const putV4NodesRoomsRoomIdConfigHandler = defineHandler({
  param: v.object({
    room_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: ConfigRoomRequestSchema,
  response: NodeSchema,
})

export const putV4NodesRoomsRoomIdEncryptHandler = defineHandler({
  param: v.object({
    room_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: EncryptRoomRequestSchema,
  response: NodeSchema,
})

export const getV4NodesRoomsRoomIdEventsHandler = defineHandler({
  param: v.object({
    room_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      sort: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      date_start: v.string(),
      date_end: v.string(),
      type: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      status: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: LogEventListSchema,
})

export const getV4NodesRoomsRoomIdGroupsHandler = defineHandler({
  param: v.object({
    room_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filter: v.string(),
      sort: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: RoomGroupListSchema,
})

export const putV4NodesRoomsRoomIdGroupsHandler = defineHandler({
  param: v.object({
    room_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: RoomGroupsAddBatchRequestSchema,
})

export const deleteV4NodesRoomsRoomIdGroupsHandler = defineHandler({
  param: v.object({
    room_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: RoomGroupsDeleteBatchRequestSchema,
})

export const putV4NodesRoomsRoomIdGuestUsersHandler = defineHandler({
  param: v.object({
    room_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: RoomGuestUserAddRequestSchema,
})

export const getV4NodesRoomsRoomIdKeypairHandler = defineHandler({
  param: v.object({
    room_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ version: v.string() })),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: UserKeyPairContainerSchema,
})

export const postV4NodesRoomsRoomIdKeypairHandler = defineHandler({
  param: v.object({
    room_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: UserKeyPairContainerSchema,
})

export const deleteV4NodesRoomsRoomIdKeypairHandler = defineHandler({
  param: v.object({
    room_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ version: v.string() })),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const getV4NodesRoomsRoomIdKeypairsHandler = defineHandler({
  param: v.object({
    room_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: v.array(UserKeyPairContainerSchema),
})

export const postV4NodesRoomsRoomIdKeypairsHandler = defineHandler({
  param: v.object({
    room_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: CreateKeyPairRequestSchema,
})

export const getV4NodesRoomsRoomIdPoliciesHandler = defineHandler({
  param: v.object({
    room_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: RoomPoliciesSchema,
})

export const putV4NodesRoomsRoomIdPoliciesHandler = defineHandler({
  param: v.object({
    room_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: RoomPoliciesRequestSchema,
})

export const getV4NodesRoomsRoomIdS3TagsHandler = defineHandler({
  param: v.object({
    room_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: S3TagListSchema,
})

export const postV4NodesRoomsRoomIdS3TagsHandler = defineHandler({
  param: v.object({
    room_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: S3TagIdsSchema,
  response: S3TagListSchema,
})

export const getV4NodesRoomsRoomIdUsersHandler = defineHandler({
  param: v.object({
    room_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filter: v.string(),
      sort: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: RoomUserListSchema,
})

export const putV4NodesRoomsRoomIdUsersHandler = defineHandler({
  param: v.object({
    room_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: RoomUsersAddBatchRequestSchema,
})

export const deleteV4NodesRoomsRoomIdUsersHandler = defineHandler({
  param: v.object({
    room_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: RoomUsersDeleteBatchRequestSchema,
})

export const getV4NodesRoomsRoomIdWebhooksHandler = defineHandler({
  param: v.object({
    room_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filter: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: RoomWebhookListSchema,
})

export const putV4NodesRoomsRoomIdWebhooksHandler = defineHandler({
  param: v.object({
    room_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: UpdateRoomWebhookRequestSchema,
  response: RoomWebhookListSchema,
})

export const getV4NodesSearchHandler = defineHandler({
  query: v.object({
    search_string: v.string(),
    depth_level: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    parent_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    filter: v.optional(v.string()),
    sort: v.optional(v.string()),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: NodeListSchema,
})

export const postV4NodesZipHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: ZipDownloadRequestSchema,
  response: DownloadTokenGenerateResponseSchema,
})

export const postV4NodesZipDownloadHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: ZipDownloadRequestSchema,
})

export const getV4NodesNodeIdHandler = defineHandler({
  param: v.object({
    node_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: NodeSchema,
})

export const deleteV4NodesNodeIdHandler = defineHandler({
  param: v.object({
    node_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const getV4NodesNodeIdCommentsHandler = defineHandler({
  param: v.object({
    node_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      hide_deleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: CommentListSchema,
})

export const postV4NodesNodeIdCommentsHandler = defineHandler({
  param: v.object({
    node_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: CreateNodeCommentRequestSchema,
  response: CommentSchema,
})

export const postV4NodesNodeIdCopyToHandler = defineHandler({
  param: v.object({
    node_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: CopyNodesRequestSchema,
  response: v.union([NodeSchema, v.string()]),
})

export const getV4NodesNodeIdDeletedNodesHandler = defineHandler({
  param: v.object({
    node_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      filter: v.string(),
      sort: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: DeletedNodeSummaryListSchema,
})

export const deleteV4NodesNodeIdDeletedNodesHandler = defineHandler({
  param: v.object({
    node_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const getV4NodesNodeIdDeletedNodesVersionsHandler = defineHandler({
  param: v.object({
    node_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    type: v.string(),
    name: v.string(),
    sort: v.optional(v.string()),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: DeletedNodeVersionsListSchema,
})

export const postV4NodesNodeIdFavoriteHandler = defineHandler({
  param: v.object({
    node_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: NodeSchema,
})

export const deleteV4NodesNodeIdFavoriteHandler = defineHandler({
  param: v.object({
    node_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const postV4NodesNodeIdMoveToHandler = defineHandler({
  param: v.object({
    node_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: MoveNodesRequestSchema,
  response: v.union([NodeSchema, v.string()]),
})

export const getV4NodesNodeIdParentsHandler = defineHandler({
  param: v.object({
    node_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: NodeParentListSchema,
})

export const getV4ProvisioningCustomersHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filter: v.string(),
      sort: v.string(),
      include_attributes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-service-token': v.string(),
    }),
  ),
  response: CustomerListSchema,
})

export const postV4ProvisioningCustomersHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-service-token': v.string(),
    }),
  ),
  json: NewCustomerRequestSchema,
  response: NewCustomerResponseSchema,
})

export const getV4ProvisioningCustomersCustomerIdHandler = defineHandler({
  param: v.object({
    customer_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      include_attributes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-service-token': v.string(),
    }),
  ),
  response: CustomerSchema,
})

export const putV4ProvisioningCustomersCustomerIdHandler = defineHandler({
  param: v.object({
    customer_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-service-token': v.string(),
    }),
  ),
  json: UpdateCustomerRequestSchema,
  response: UpdateCustomerResponseSchema,
})

export const deleteV4ProvisioningCustomersCustomerIdHandler = defineHandler({
  param: v.object({
    customer_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-service-token': v.string() })),
})

export const getV4ProvisioningCustomersCustomerIdCustomerAttributesHandler = defineHandler({
  param: v.object({
    customer_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filter: v.string(),
      sort: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'x-sds-service-token': v.string() })),
  response: AttributesResponseSchema,
})

export const putV4ProvisioningCustomersCustomerIdCustomerAttributesHandler = defineHandler({
  param: v.object({
    customer_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-service-token': v.string(),
    }),
  ),
  json: CustomerAttributesSchema,
  response: CustomerSchema,
})

export const postV4ProvisioningCustomersCustomerIdCustomerAttributesHandler = defineHandler({
  param: v.object({
    customer_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-service-token': v.string(),
    }),
  ),
  json: CustomerAttributesSchema,
  response: CustomerSchema,
})

export const deleteV4ProvisioningCustomersCustomerIdCustomerAttributesKeyHandler = defineHandler({
  param: v.object({
    customer_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    key: v.string(),
  }),
  header: v.partial(v.object({ 'x-sds-service-token': v.string() })),
})

export const getV4ProvisioningCustomersCustomerIdUsersHandler = defineHandler({
  param: v.object({
    customer_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filter: v.string(),
      sort: v.string(),
      include_attributes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      include_roles: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      include_manageable_rooms: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-service-token': v.string(),
    }),
  ),
  response: UserListSchema,
})

export const getV4ProvisioningWebhooksHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filter: v.string(),
      sort: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-service-token': v.string(),
    }),
  ),
  response: WebhookListSchema,
})

export const postV4ProvisioningWebhooksHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-service-token': v.string(),
    }),
  ),
  json: CreateWebhookRequestSchema,
  response: WebhookSchema,
})

export const getV4ProvisioningWebhooksEventTypesHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-service-token': v.string() })),
  response: EventTypeListSchema,
})

export const getV4ProvisioningWebhooksWebhookIdHandler = defineHandler({
  param: v.object({
    webhook_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-service-token': v.string(),
    }),
  ),
  response: WebhookSchema,
})

export const putV4ProvisioningWebhooksWebhookIdHandler = defineHandler({
  param: v.object({
    webhook_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-service-token': v.string(),
    }),
  ),
  json: UpdateWebhookRequestSchema,
  response: WebhookSchema,
})

export const deleteV4ProvisioningWebhooksWebhookIdHandler = defineHandler({
  param: v.object({
    webhook_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-service-token': v.string() })),
})

export const postV4ProvisioningWebhooksWebhookIdResetLifetimeHandler = defineHandler({
  param: v.object({
    webhook_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-service-token': v.string(),
    }),
  ),
  response: WebhookSchema,
})

export const getV4PublicSharesDownloadsAccessKeyHandler = defineHandler({
  param: v.object({ access_key: v.string() }),
  header: v.partial(
    v.object({ 'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']) }),
  ),
  response: PublicDownloadShareSchema,
})

export const postV4PublicSharesDownloadsAccessKeyHandler = defineHandler({
  param: v.object({ access_key: v.string() }),
  json: PublicDownloadTokenGenerateRequestSchema,
  response: PublicDownloadTokenGenerateResponseSchema,
})

export const headV4PublicSharesDownloadsAccessKeyHandler = defineHandler({
  param: v.object({ access_key: v.string() }),
  query: v.partial(v.object({ password: v.string() })),
})

export const getV4PublicSharesDownloadsAccessKeyTokenHandler = defineHandler({
  param: v.object({ access_key: v.string(), token: v.string() }),
  query: v.partial(
    v.object({
      generic_mimetype: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      inline: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ range: v.string() })),
})

export const headV4PublicSharesDownloadsAccessKeyTokenHandler = defineHandler({
  param: v.object({ access_key: v.string(), token: v.string() }),
  query: v.partial(
    v.object({
      generic_mimetype: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      inline: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ range: v.string() })),
})

export const getV4PublicSharesUploadsAccessKeyHandler = defineHandler({
  param: v.object({ access_key: v.string() }),
  header: v.partial(
    v.object({
      'x-sds-share-password': v.string(),
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
    }),
  ),
  response: PublicUploadShareSchema,
})

export const postV4PublicSharesUploadsAccessKeyHandler = defineHandler({
  param: v.object({ access_key: v.string() }),
  json: CreateShareUploadChannelRequestSchema,
  response: CreateShareUploadChannelResponseSchema,
})

export const getV4PublicSharesUploadsAccessKeyUploadIdHandler = defineHandler({
  param: v.object({ access_key: v.string(), upload_id: v.string() }),
  response: S3ShareUploadStatusSchema,
})

export const putV4PublicSharesUploadsAccessKeyUploadIdHandler = defineHandler({
  param: v.object({ access_key: v.string(), upload_id: v.string() }),
  header: v.partial(
    v.object({ 'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']) }),
  ),
  json: UserFileKeyListSchema,
  response: PublicUploadedFileDataSchema,
})

export const postV4PublicSharesUploadsAccessKeyUploadIdHandler = defineHandler({
  param: v.object({ access_key: v.string(), upload_id: v.string() }),
  header: v.partial(
    v.object({
      'content-range': v.string(),
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
    }),
  ),
  form: v.object({ file: v.pipe(v.file(), v.description('File')) }),
  response: ChunkUploadResponseSchema,
})

export const deleteV4PublicSharesUploadsAccessKeyUploadIdHandler = defineHandler({
  param: v.object({ access_key: v.string(), upload_id: v.string() }),
})

export const putV4PublicSharesUploadsAccessKeyUploadIdS3Handler = defineHandler({
  param: v.object({ access_key: v.string(), upload_id: v.string() }),
  json: CompleteS3ShareUploadRequestSchema,
})

export const postV4PublicSharesUploadsAccessKeyUploadIdS3UrlsHandler = defineHandler({
  param: v.object({ access_key: v.string(), upload_id: v.string() }),
  header: v.partial(
    v.object({ 'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']) }),
  ),
  json: GeneratePresignedUrlsRequestSchema,
  response: PresignedUrlListSchema,
})

export const getV4PublicSoftwareThirdPartyDependenciesHandler = defineHandler({
  response: v.array(ThirdPartyDependenciesDataSchema),
})

export const getV4PublicSoftwareVersionHandler = defineHandler({
  header: v.partial(
    v.object({ 'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']) }),
  ),
  response: SoftwareVersionDataSchema,
})

export const getV4PublicSystemInfoHandler = defineHandler({
  query: v.partial(
    v.object({
      is_enabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: SystemInfoSchema,
})

export const getV4PublicSystemInfoAuthAdHandler = defineHandler({
  query: v.partial(
    v.object({
      is_global_available: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ActiveDirectoryAuthInfoSchema,
})

export const getV4PublicSystemInfoAuthOpenidHandler = defineHandler({
  query: v.partial(
    v.object({
      is_global_available: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: OpenIdAuthInfoSchema,
})

export const getV4PublicTimeHandler = defineHandler({
  header: v.partial(
    v.object({ 'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']) }),
  ),
  response: SdsServerTimeSchema,
})

export const getV4ResourcesUserNotificationsScopesHandler = defineHandler({
  response: NotificationScopeListSchema,
})

export const getV4ResourcesUsersUserIdAvatarUuidHandler = defineHandler({
  param: v.object({
    uuid: v.string(),
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: AvatarSchema,
})

export const getV4RolesHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: RoleListSchema,
})

export const getV4RolesRoleIdGroupsHandler = defineHandler({
  param: v.object({
    role_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filter: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: RoleGroupListSchema,
})

export const postV4RolesRoleIdGroupsHandler = defineHandler({
  param: v.object({
    role_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: GroupIdsSchema,
  response: RoleGroupListSchema,
})

export const deleteV4RolesRoleIdGroupsHandler = defineHandler({
  param: v.object({
    role_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: GroupIdsSchema,
  response: RoleGroupListSchema,
})

export const getV4RolesRoleIdUsersHandler = defineHandler({
  param: v.object({
    role_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filter: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: RoleUserListSchema,
})

export const postV4RolesRoleIdUsersHandler = defineHandler({
  param: v.object({
    role_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: UserIdsSchema,
  response: RoleUserListSchema,
})

export const deleteV4RolesRoleIdUsersHandler = defineHandler({
  param: v.object({
    role_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: UserIdsSchema,
  response: RoleUserListSchema,
})

export const getV4SettingsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: CustomerSettingsResponseSchema,
})

export const putV4SettingsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: CustomerSettingsRequestSchema,
  response: CustomerSettingsResponseSchema,
})

export const getV4SettingsKeypairHandler = defineHandler({
  query: v.partial(v.object({ version: v.string() })),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: UserKeyPairContainerSchema,
})

export const postV4SettingsKeypairHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: UserKeyPairContainerSchema,
})

export const deleteV4SettingsKeypairHandler = defineHandler({
  query: v.partial(v.object({ version: v.string() })),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const getV4SettingsKeypairsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: v.array(UserKeyPairContainerSchema),
})

export const postV4SettingsKeypairsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: CreateKeyPairRequestSchema,
})

export const getV4SettingsNotificationsChannelsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: NotificationChannelListSchema,
})

export const putV4SettingsNotificationsChannelsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: NotificationChannelActivationRequestSchema,
  response: NotificationChannelListSchema,
})

export const getV4SettingsWebhooksHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filter: v.string(),
      sort: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: WebhookListSchema,
})

export const postV4SettingsWebhooksHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: CreateWebhookRequestSchema,
  response: WebhookSchema,
})

export const getV4SettingsWebhooksEventTypesHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: EventTypeListSchema,
})

export const getV4SettingsWebhooksWebhookIdHandler = defineHandler({
  param: v.object({
    webhook_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: WebhookSchema,
})

export const putV4SettingsWebhooksWebhookIdHandler = defineHandler({
  param: v.object({
    webhook_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: UpdateWebhookRequestSchema,
  response: WebhookSchema,
})

export const deleteV4SettingsWebhooksWebhookIdHandler = defineHandler({
  param: v.object({
    webhook_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const postV4SettingsWebhooksWebhookIdResetLifetimeHandler = defineHandler({
  param: v.object({
    webhook_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: WebhookSchema,
})

export const getV4SharesDownloadsHandler = defineHandler({
  query: v.partial(
    v.object({
      filter: v.string(),
      sort: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: DownloadShareListSchema,
})

export const putV4SharesDownloadsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: UpdateDownloadSharesBulkRequestSchema,
})

export const postV4SharesDownloadsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: CreateDownloadShareRequestSchema,
  response: DownloadShareSchema,
})

export const deleteV4SharesDownloadsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: DeleteDownloadSharesRequestSchema,
})

export const getV4SharesDownloadsShareIdHandler = defineHandler({
  param: v.object({
    share_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: DownloadShareSchema,
})

export const putV4SharesDownloadsShareIdHandler = defineHandler({
  param: v.object({
    share_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: UpdateDownloadShareRequestSchema,
  response: DownloadShareSchema,
})

export const deleteV4SharesDownloadsShareIdHandler = defineHandler({
  param: v.object({
    share_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const postV4SharesDownloadsShareIdEmailHandler = defineHandler({
  param: v.object({
    share_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: DownloadShareLinkEmailSchema,
})

export const getV4SharesDownloadsShareIdQrHandler = defineHandler({
  param: v.object({
    share_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: DownloadShareSchema,
})

export const getV4SharesUploadsHandler = defineHandler({
  query: v.partial(
    v.object({
      filter: v.string(),
      sort: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: UploadShareListSchema,
})

export const putV4SharesUploadsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: UpdateUploadSharesBulkRequestSchema,
})

export const postV4SharesUploadsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: CreateUploadShareRequestSchema,
  response: UploadShareSchema,
})

export const deleteV4SharesUploadsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: DeleteUploadSharesRequestSchema,
})

export const getV4SharesUploadsShareIdHandler = defineHandler({
  param: v.object({
    share_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: UploadShareSchema,
})

export const putV4SharesUploadsShareIdHandler = defineHandler({
  param: v.object({
    share_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: UpdateUploadShareRequestSchema,
  response: UploadShareSchema,
})

export const deleteV4SharesUploadsShareIdHandler = defineHandler({
  param: v.object({
    share_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const postV4SharesUploadsShareIdEmailHandler = defineHandler({
  param: v.object({
    share_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: UploadShareLinkEmailSchema,
})

export const getV4SharesUploadsShareIdQrHandler = defineHandler({
  param: v.object({
    share_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: UploadShareSchema,
})

export const postV4SystemConfigActionsTestAdHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: TestActiveDirectoryConfigRequestSchema,
  response: TestActiveDirectoryConfigResponseSchema,
})

export const postV4SystemConfigActionsTestRadiusHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const getV4SystemConfigAuthAdsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: ActiveDirectoryConfigListSchema,
})

export const postV4SystemConfigAuthAdsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: CreateActiveDirectoryConfigRequestSchema,
  response: ActiveDirectoryConfigSchema,
})

export const getV4SystemConfigAuthAdsAdIdHandler = defineHandler({
  param: v.object({
    ad_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: ActiveDirectoryConfigSchema,
})

export const putV4SystemConfigAuthAdsAdIdHandler = defineHandler({
  param: v.object({
    ad_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: UpdateActiveDirectoryConfigRequestSchema,
  response: ActiveDirectoryConfigSchema,
})

export const deleteV4SystemConfigAuthAdsAdIdHandler = defineHandler({
  param: v.object({
    ad_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const getV4SystemConfigAuthOpenidIdpsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: v.array(OpenIdIdpConfigSchema),
})

export const postV4SystemConfigAuthOpenidIdpsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: CreateOpenIdIdpConfigRequestSchema,
  response: OpenIdIdpConfigSchema,
})

export const getV4SystemConfigAuthOpenidIdpsIdpIdHandler = defineHandler({
  param: v.object({
    idp_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: OpenIdIdpConfigSchema,
})

export const putV4SystemConfigAuthOpenidIdpsIdpIdHandler = defineHandler({
  param: v.object({
    idp_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: UpdateOpenIdIdpConfigRequestSchema,
  response: OpenIdIdpConfigSchema,
})

export const deleteV4SystemConfigAuthOpenidIdpsIdpIdHandler = defineHandler({
  param: v.object({
    idp_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const getV4SystemConfigAuthRadiusHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: RadiusConfigSchema,
})

export const putV4SystemConfigAuthRadiusHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: RadiusConfigUpdateRequestSchema,
  response: RadiusConfigSchema,
})

export const postV4SystemConfigAuthRadiusHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: RadiusConfigCreateRequestSchema,
  response: RadiusConfigSchema,
})

export const deleteV4SystemConfigAuthRadiusHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const getV4SystemConfigOauthClientsHandler = defineHandler({
  query: v.partial(v.object({ filter: v.string(), sort: v.string() })),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: v.array(OAuthClientSchema),
})

export const postV4SystemConfigOauthClientsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: CreateOAuthClientRequestSchema,
  response: OAuthClientSchema,
})

export const getV4SystemConfigOauthClientsClientIdHandler = defineHandler({
  param: v.object({ client_id: v.string() }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: OAuthClientSchema,
})

export const putV4SystemConfigOauthClientsClientIdHandler = defineHandler({
  param: v.object({ client_id: v.string() }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: UpdateOAuthClientRequestSchema,
  response: OAuthClientSchema,
})

export const deleteV4SystemConfigOauthClientsClientIdHandler = defineHandler({
  param: v.object({ client_id: v.string() }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const getV4SystemConfigPoliciesClassificationsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: ClassificationPoliciesConfigSchema,
})

export const putV4SystemConfigPoliciesClassificationsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: UpdateClassificationPoliciesConfigSchema,
  response: ClassificationPoliciesConfigSchema,
})

export const getV4SystemConfigPoliciesGuestUsersHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: GuestUsersPoliciesConfigSchema,
})

export const putV4SystemConfigPoliciesGuestUsersHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: UpdateGuestUsersPoliciesConfigSchema,
  response: GuestUsersPoliciesConfigSchema,
})

export const getV4SystemConfigPoliciesMfaHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: MfaPoliciesConfigSchema,
})

export const putV4SystemConfigPoliciesMfaHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: UpdateMfaPoliciesConfigSchema,
  response: MfaPoliciesConfigSchema,
})

export const getV4SystemConfigPoliciesPasswordsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: PasswordPoliciesConfigSchema,
})

export const putV4SystemConfigPoliciesPasswordsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: UpdatePasswordPoliciesConfigSchema,
  response: PasswordPoliciesConfigSchema,
})

export const postV4SystemConfigPoliciesPasswordsEnforceChangeHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const getV4SystemConfigPoliciesPasswordsPasswordTypeHandler = defineHandler({
  param: v.object({ password_type: v.picklist(['login', 'encryption', 'shares']) }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: PasswordPoliciesConfigSchema,
})

export const getV4SystemConfigSettingsAuthHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: AuthConfigSchema,
})

export const putV4SystemConfigSettingsAuthHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: AuthConfigSchema,
  response: AuthConfigSchema,
})

export const getV4SystemConfigSettingsDefaultsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: SystemDefaultsSchema,
})

export const putV4SystemConfigSettingsDefaultsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: UpdateSystemDefaultsSchema,
  response: SystemDefaultsSchema,
})

export const getV4SystemConfigSettingsEventlogHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: EventlogConfigSchema,
})

export const putV4SystemConfigSettingsEventlogHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: UpdateEventlogConfigSchema,
  response: EventlogConfigSchema,
})

export const getV4SystemConfigSettingsGeneralHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: GeneralSettingsSchema,
})

export const putV4SystemConfigSettingsGeneralHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: UpdateGeneralSettingsSchema,
  response: GeneralSettingsSchema,
})

export const getV4SystemConfigSettingsInfrastructureHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: InfrastructurePropertiesSchema,
})

export const getV4SystemConfigSettingsSyslogHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: SyslogConfigSchema,
})

export const putV4SystemConfigSettingsSyslogHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: UpdateSyslogConfigSchema,
  response: SyslogConfigSchema,
})

export const getV4SystemConfigStorageS3Handler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: S3ConfigSchema,
})

export const putV4SystemConfigStorageS3Handler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: S3ConfigUpdateRequestSchema,
  response: S3ConfigSchema,
})

export const postV4SystemConfigStorageS3Handler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: S3ConfigCreateRequestSchema,
  response: S3ConfigSchema,
})

export const getV4SystemConfigStorageS3TagsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: S3TagListSchema,
})

export const postV4SystemConfigStorageS3TagsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: S3TagCreateRequestSchema,
  response: S3TagSchema,
})

export const getV4SystemConfigStorageS3TagsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: S3TagSchema,
})

export const deleteV4SystemConfigStorageS3TagsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const putV4UploadsTokenHandler = defineHandler({
  param: v.object({ token: v.string() }),
  header: v.partial(
    v.object({ 'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']) }),
  ),
  json: CompleteUploadRequestSchema,
  response: NodeSchema,
})

export const postV4UploadsTokenHandler = defineHandler({
  param: v.object({ token: v.string() }),
  header: v.partial(v.object({ 'content-range': v.string() })),
  form: v.object({ file: v.pipe(v.file(), v.description('File')) }),
  response: ChunkUploadResponseSchema,
})

export const deleteV4UploadsTokenHandler = defineHandler({ param: v.object({ token: v.string() }) })

export const getV4UserAccountHandler = defineHandler({
  query: v.partial(
    v.object({
      more_info: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: UserAccountSchema,
})

export const putV4UserAccountHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: UpdateUserAccountRequestSchema,
  response: UserAccountSchema,
})

export const getV4UserAccountAvatarHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: AvatarSchema,
})

export const postV4UserAccountAvatarHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  form: v.object({ file: v.pipe(v.file(), v.description('File')) }),
  response: AvatarSchema,
})

export const deleteV4UserAccountAvatarHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: AvatarSchema,
})

export const getV4UserAccountCustomerHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: CustomerDataSchema,
})

export const putV4UserAccountCustomerHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: EnableCustomerEncryptionRequestSchema,
  response: CustomerDataSchema,
})

export const getV4UserAccountCustomerKeypairHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: UserKeyPairContainerSchema,
})

export const getV4UserAccountKeypairHandler = defineHandler({
  query: v.partial(v.object({ version: v.string() })),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: UserKeyPairContainerSchema,
})

export const postV4UserAccountKeypairHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: UserKeyPairContainerSchema,
})

export const deleteV4UserAccountKeypairHandler = defineHandler({
  query: v.partial(v.object({ version: v.string() })),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const getV4UserAccountKeypairsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: v.array(UserKeyPairContainerSchema),
})

export const postV4UserAccountKeypairsHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: CreateKeyPairRequestSchema,
})

export const getV4UserAccountMfaHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: UserMfaStatusResponseSchema,
})

export const deleteV4UserAccountMfaHandler = defineHandler({
  query: v.object({ emergency_code: v.string() }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const getV4UserAccountMfaTotpHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: TotpSetupResponseSchema,
})

export const postV4UserAccountMfaTotpHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: MfaTotpConfirmationRequestSchema,
})

export const deleteV4UserAccountMfaTotpIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({ valid_otp: v.string() }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const putV4UserAccountPasswordHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: ChangeUserPasswordRequestSchema,
})

export const postV4UserLogoutHandler = defineHandler({
  query: v.partial(
    v.object({
      everywhere: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const getV4UserNotificationsConfigHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: NotificationConfigListSchema,
})

export const putV4UserNotificationsConfigIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: NotificationConfigChangeRequestSchema,
  response: NotificationConfigSchema,
})

export const getV4UserOauthApprovalsHandler = defineHandler({
  query: v.partial(v.object({ sort: v.string() })),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: v.array(OAuthApprovalSchema),
})

export const deleteV4UserOauthApprovalsClientIdHandler = defineHandler({
  param: v.object({ client_id: v.string() }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const getV4UserOauthAuthorizationsHandler = defineHandler({
  query: v.partial(v.object({ filter: v.string(), sort: v.string() })),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: v.array(OAuthAuthorizationSchema),
})

export const deleteV4UserOauthAuthorizationsClientIdHandler = defineHandler({
  param: v.object({ client_id: v.string() }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const deleteV4UserOauthAuthorizationsClientIdAuthorizationIdHandler = defineHandler({
  param: v.object({
    client_id: v.string(),
    authorization_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const getV4UserPingHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const getV4UserProfileAttributesHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filter: v.string(),
      sort: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: AttributesResponseSchema,
})

export const putV4UserProfileAttributesHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: ProfileAttributesRequestSchema,
  response: ProfileAttributesSchema,
})

export const postV4UserProfileAttributesHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: ProfileAttributesRequestSchema,
  response: ProfileAttributesSchema,
})

export const deleteV4UserProfileAttributesKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const getV4UserSubscriptionsDownloadSharesHandler = defineHandler({
  query: v.partial(
    v.object({
      filter: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: SubscribedDownloadShareListSchema,
})

export const putV4UserSubscriptionsDownloadSharesHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: UpdateSubscriptionsBulkRequestSchema,
})

export const postV4UserSubscriptionsDownloadSharesShareIdHandler = defineHandler({
  param: v.object({
    share_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: SubscribedDownloadShareSchema,
})

export const deleteV4UserSubscriptionsDownloadSharesShareIdHandler = defineHandler({
  param: v.object({
    share_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const getV4UserSubscriptionsNodesHandler = defineHandler({
  query: v.partial(
    v.object({
      filter: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: SubscribedNodeListSchema,
})

export const putV4UserSubscriptionsNodesHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: UpdateSubscriptionsBulkRequestSchema,
})

export const postV4UserSubscriptionsNodesNodeIdHandler = defineHandler({
  param: v.object({
    node_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: SubscribedNodeSchema,
})

export const deleteV4UserSubscriptionsNodesNodeIdHandler = defineHandler({
  param: v.object({
    node_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const getV4UserSubscriptionsUploadSharesHandler = defineHandler({
  query: v.partial(
    v.object({
      filter: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: SubscribedUploadShareListSchema,
})

export const putV4UserSubscriptionsUploadSharesHandler = defineHandler({
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  json: UpdateSubscriptionsBulkRequestSchema,
})

export const postV4UserSubscriptionsUploadSharesShareIdHandler = defineHandler({
  param: v.object({
    share_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: SubscribedUploadShareSchema,
})

export const deleteV4UserSubscriptionsUploadSharesShareIdHandler = defineHandler({
  param: v.object({
    share_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const getV4UsersHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filter: v.string(),
      sort: v.string(),
      include_attributes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      include_roles: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      include_manageable_rooms: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: UserListSchema,
})

export const postV4UsersHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: CreateUserRequestSchema,
  response: UserDataSchema,
})

export const getV4UsersUserIdHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      effective_roles: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: UserDataSchema,
})

export const putV4UsersUserIdHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: UpdateUserRequestSchema,
  response: UserDataSchema,
})

export const deleteV4UsersUserIdHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})

export const getV4UsersUserIdGroupsHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filter: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: UserGroupListSchema,
})

export const getV4UsersUserIdLastAdminRoomsHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: LastAdminUserRoomListSchema,
})

export const postV4UsersUserIdMfaEmergencyCodeHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: EmergencyMfaCodeResponseSchema,
})

export const getV4UsersUserIdRolesHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: RoleListSchema,
})

export const getV4UsersUserIdRoomsHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filter: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  response: RoomTreeDataListSchema,
})

export const getV4UsersUserIdUserAttributesHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filter: v.string(),
      sort: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
  response: AttributesResponseSchema,
})

export const putV4UsersUserIdUserAttributesHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: UserAttributesSchema,
  response: UserDataSchema,
})

export const postV4UsersUserIdUserAttributesHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
      'x-sds-auth-token': v.string(),
    }),
  ),
  json: UserAttributesSchema,
  response: UserDataSchema,
})

export const deleteV4UsersUserIdUserAttributesKeyHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    key: v.string(),
  }),
  header: v.partial(v.object({ 'x-sds-auth-token': v.string() })),
})
