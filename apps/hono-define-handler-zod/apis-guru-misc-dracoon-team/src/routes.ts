import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActiveDirectorySchema = z
  .object({
    alias: z.string().meta({ description: 'Unique name for an Active Directory configuration' }),
    id: z.int32().meta({ description: 'ID' }),
    isGlobalAvailable: z.boolean().meta({ description: 'Is available for all customers' }),
  })
  .meta({ description: 'Active Directory information' })

export type ActiveDirectory = z.infer<typeof ActiveDirectorySchema>

export const ActiveDirectoryAuthInfoSchema = z
  .object({
    items: z
      .array(ActiveDirectorySchema)
      .meta({ description: 'List of available Active Directories' }),
  })
  .meta({ description: 'List of Active Directories' })

export type ActiveDirectoryAuthInfo = z.infer<typeof ActiveDirectoryAuthInfoSchema>

export const ActiveDirectoryConfigSchema = z
  .object({
    adExportGroup: z
      .string()
      .meta({
        description:
          'If `userImport` is set to `true`,\n\nthe user must be member of this Active Directory group to receive a newly created DRACOON account.',
      }),
    alias: z.string().meta({ description: 'Unique name for an Active Directory configuration' }),
    createHomeFolder: z
      .boolean()
      .default(false)
      .meta({
        description:
          "&#128679; Deprecated since v4.10.0\n\nDEPRECATED, will be ignored\n\nDetermines whether a room is created for each user that is created by automatic import (like a home folder).\n\nRoom's name will equal the user's login name.",
        deprecated: true,
      })
      .exactOptional(),
    homeFolderParent: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          '&#128679; Deprecated since v4.10.0\n\nDEPRECATED, will be ignored\n\nID of the room in which the individual rooms for users will be created.',
        deprecated: true,
      })
      .exactOptional(),
    id: z.int32().meta({ description: 'ID' }),
    ldapUsersDomain: z
      .string()
      .meta({
        description: 'Search scope of Active Directory; only users below this node can log on.',
      }),
    sdsImportGroup: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
      })
      .exactOptional(),
    serverAdminName: z
      .string()
      .meta({ description: 'Distinguished Name (DN) of Active Directory administrative account' }),
    serverIp: z.string().meta({ description: 'IPv4 or IPv6 address or host name' }),
    serverPort: z.int32().min(0).max(65535).meta({ description: 'Port' }),
    sslFingerPrint: z
      .string()
      .meta({
        description:
          'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
      })
      .exactOptional(),
    useLdaps: z
      .boolean()
      .meta({ description: 'Determines whether LDAPS should be used instead of plain LDAP.' }),
    userFilter: z
      .string()
      .meta({ description: 'Name of Active Directory attribute that is used as login name.' }),
    userImport: z
      .boolean()
      .meta({
        description:
          'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
      }),
  })
  .meta({ description: 'Active Directory configuration' })

export type ActiveDirectoryConfig = z.infer<typeof ActiveDirectoryConfigSchema>

export const ActiveDirectoryConfigListSchema = z
  .object({
    items: z
      .array(ActiveDirectoryConfigSchema)
      .meta({ description: 'List of Active Directory configurations' }),
  })
  .meta({ description: 'List of Active Directory configurations' })

export type ActiveDirectoryConfigList = z.infer<typeof ActiveDirectoryConfigListSchema>

export const AlgorithmVersionInfoSchema = z
  .object({
    description: z.string().meta({ description: 'Algorithm description' }),
    status: z
      .enum(['REQUIRED', 'DISCOURAGED'])
      .meta({ description: 'Algorithm status\n\nDerived from preference value and threshold' }),
    version: z.string().meta({ description: 'Algorithm version' }),
  })
  .meta({ description: 'Algorithm information' })

export type AlgorithmVersionInfo = z.infer<typeof AlgorithmVersionInfoSchema>

export const AlgorithmVersionInfoListSchema = z
  .object({
    fileKeyAlgorithms: z
      .array(AlgorithmVersionInfoSchema)
      .meta({ description: 'List of file key algorithms' }),
    keyPairAlgorithms: z
      .array(AlgorithmVersionInfoSchema)
      .meta({ description: 'List of key pair algorithms' }),
  })
  .meta({ description: 'Information of all available algorithms' })

export type AlgorithmVersionInfoList = z.infer<typeof AlgorithmVersionInfoListSchema>

export const KeyValueEntrySchema = z
  .object({
    key: z.string().meta({ description: 'Entry key' }),
    value: z.string().meta({ description: 'Entry value' }),
  })
  .meta({ description: 'Key-value pair' })

export type KeyValueEntry = z.infer<typeof KeyValueEntrySchema>

export const RangeSchema = z
  .object({
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Range limit. Maximum 500.' }),
    offset: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Range offset' }),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total items available' }),
  })
  .meta({ description: 'Range information' })

export type Range = z.infer<typeof RangeSchema>

export const AttributesResponseSchema = z
  .object({
    items: z.array(KeyValueEntrySchema).meta({ description: 'List of key-value pairs' }),
    range: RangeSchema,
  })
  .meta({ description: 'Ranged list of attributes' })

export type AttributesResponse = z.infer<typeof AttributesResponseSchema>

export const AuditNodeInfoSchema = z
  .object({
    countChildren: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of direct children\n\n(no recursion; for rooms only)' })
      .exactOptional(),
    nodeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Node ID' }),
    nodeIsEncrypted: z.boolean().meta({ description: 'Encryption state' }).exactOptional(),
    nodeName: z.string().meta({ description: 'Node name' }),
    nodeParentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Parent room ID' })
      .exactOptional(),
    nodeParentPath: z
      .string()
      .meta({ description: 'Parent node path\n\n`/` if node is a root node (room)' }),
  })
  .meta({ description: 'Audit node info' })

export type AuditNodeInfo = z.infer<typeof AuditNodeInfoSchema>

export const AuditNodeInfoResponseSchema = z.object({
  items: z.array(AuditNodeInfoSchema).meta({ description: 'List of audit node info items' }),
  range: RangeSchema,
})

export type AuditNodeInfoResponse = z.infer<typeof AuditNodeInfoResponseSchema>

export const NodePermissionsSchema = z
  .object({
    change: z
      .boolean()
      .meta({
        description:
          'User / Group may update metadata of nodes: rename files and folders, change classification, etc.',
      }),
    create: z
      .boolean()
      .meta({
        description:
          'User / Group may upload files, create folders and copy / move files to this room, overwriting is not possible.',
      }),
    delete: z
      .boolean()
      .meta({
        description:
          'User / Group may overwrite and remove files / folders, move files from this room.',
      }),
    deleteRecycleBin: z
      .boolean()
      .meta({
        description: 'User / Group may permanently remove files / folders from the recycle bin.',
      }),
    manage: z
      .boolean()
      .meta({
        description:
          'User / Group may grant all of the above permissions to other users and groups independently,\n\nmay update room metadata and create / update / delete subordinary rooms, has all permissions.',
      }),
    manageDownloadShare: z
      .boolean()
      .meta({
        description:
          'User / Group may create Download Shares for files and containers view all previously created Download Shares in this room.',
      }),
    manageUploadShare: z
      .boolean()
      .meta({
        description:
          'User / Group may create Upload Shares for containers, view all previously created Upload Shares in this room.',
      }),
    read: z
      .boolean()
      .meta({
        description:
          'User / Group may see all rooms, files and folders in the room and download everything, copy files from this room.',
      }),
    readRecycleBin: z
      .boolean()
      .meta({ description: 'User / Group may look up files / folders in the recycle bin.' }),
    restoreRecycleBin: z
      .boolean()
      .meta({
        description:
          'User / Group may restore files / folders from recycle bin - room permissions required.',
      }),
  })
  .meta({ description: 'Node permissions' })

export type NodePermissions = z.infer<typeof NodePermissionsSchema>

export const AuditUserPermissionSchema = z
  .object({
    permissions: NodePermissionsSchema,
    userFirstName: z.string().meta({ description: 'User first name' }),
    userId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the user' }),
    userLastName: z.string().meta({ description: 'User last name' }),
    userLogin: z.string().meta({ description: 'User login name' }),
  })
  .meta({ description: 'Audit user permissions report' })

export type AuditUserPermission = z.infer<typeof AuditUserPermissionSchema>

export const UserInfoSchema = z
  .object({
    avatarUuid: z.string().meta({ description: '&#128640; Since v4.11.0\n\nAvatar UUID' }),
    displayName: z
      .string()
      .meta({
        description:
          '&#128679; Deprecated since v4.11.0\n\nDisplay name\n\nuse other fields from `UserInfo` instead to combine a display name',
        deprecated: true,
      })
      .exactOptional(),
    email: z.string().meta({ description: '&#128640; Since v4.11.0\n\nEmail ' }).exactOptional(),
    firstName: z
      .string()
      .meta({
        description:
          '&#128640; Since v4.11.0\n\nUser first name (mandatory if `userType` is `internal`)',
      }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the user' }),
    lastName: z
      .string()
      .meta({
        description:
          '&#128640; Since v4.11.0\n\nUser last name (mandatory if `userType` is `internal`)',
      }),
    title: z
      .string()
      .meta({ description: '&#128679; Deprecated since v4.18.0\n\nJob title', deprecated: true })
      .exactOptional(),
    userName: z
      .string()
      .meta({
        description: '&#128640; Since v4.13.0\n\nUsername (only returned for `internal` users)',
      }),
    userType: z
      .enum(['system', 'internal', 'external', 'deleted'])
      .meta({
        description:
          '&#128640; Since v4.11.0\n\nUser type:\n\n* `internal` - ordinary DRACOON user\n\n* `external` - external user without DRACOON account\n\n* `system` - system user (non human &#128125;)\n\n* `deleted` - deleted DRACOON user',
      }),
  })
  .meta({ description: 'User information' })

export type UserInfo = z.infer<typeof UserInfoSchema>

export const AuditNodeResponseSchema = z
  .object({
    auditUserPermissionList: z
      .array(AuditUserPermissionSchema)
      .meta({ description: 'List of assigned users with permissions' }),
    nodeCntChildren: z
      .int32()
      .meta({ description: 'Number of direct children\n\n(no recursion; for rooms only)' }),
    nodeCreatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation date' })
      .exactOptional(),
    nodeCreatedBy: UserInfoSchema.exactOptional(),
    nodeHasActivitiesLog: z
      .boolean()
      .default(true)
      .meta({ description: 'Is activities log active (for rooms only)' })
      .exactOptional(),
    nodeHasRecycleBin: z
      .boolean()
      .meta({
        description:
          '&#128679; Deprecated since v4.10.0\n\nIs recycle bin active (for rooms only)\n\nRecycle bin is always on (disabling is not possible).',
        deprecated: true,
      })
      .exactOptional(),
    nodeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Node ID' }),
    nodeIsEncrypted: z.boolean().meta({ description: 'Encryption state' }).exactOptional(),
    nodeName: z.string().meta({ description: 'Node name' }),
    nodeParentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Parent node ID (room or folder)' })
      .exactOptional(),
    nodeParentPath: z
      .string()
      .meta({ description: 'Parent node path\n\n`/` if node is a root node (room)' }),
    nodeQuota: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Quota in byte' })
      .exactOptional(),
    nodeRecycleBinRetentionPeriod: z
      .int32()
      .min(0)
      .max(9999)
      .meta({ description: 'Retention period for deleted nodes in days' })
      .exactOptional(),
    nodeSize: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Node size in byte' })
      .exactOptional(),
    nodeUpdatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Modification date' })
      .exactOptional(),
    nodeUpdatedBy: UserInfoSchema.exactOptional(),
  })
  .meta({ description: 'Audit node report' })

export type AuditNodeResponse = z.infer<typeof AuditNodeResponseSchema>

export const AuthMethodSchema = z
  .object({
    isEnabled: z.boolean().meta({ description: 'Is enabled' }),
    name: z
      .string()
      .meta({
        description:
          'Authentication methods:\n\n* `basic`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`',
      }),
    priority: z.int32().meta({ description: 'Priority (smaller values have higher priority)' }),
  })
  .meta({ description: 'Authentication method' })

export type AuthMethod = z.infer<typeof AuthMethodSchema>

export const AuthConfigSchema = z
  .object({
    authMethods: z.array(AuthMethodSchema).meta({ description: 'List of authentication methods' }),
  })
  .meta({ description: 'Authentication settings' })

export type AuthConfig = z.infer<typeof AuthConfigSchema>

export const AuthTokenRestrictionsSchema = z
  .object({
    accessTokenValidity: z
      .int32()
      .meta({
        description:
          '&#128640; Since v4.13.0\n\nRestricted OAuth access token validity (in seconds)',
      })
      .exactOptional(),
    refreshTokenValidity: z
      .int32()
      .meta({
        description:
          '&#128640; Since v4.13.0\n\nRestricted OAuth refresh token validity (in seconds)',
      })
      .exactOptional(),
    restrictionEnabled: z
      .boolean()
      .meta({
        description: '&#128640; Since v4.13.0\n\nDefines if OAuth token restrictions are enabled',
      })
      .exactOptional(),
  })
  .meta({ description: 'Auth token restrictions' })

export type AuthTokenRestrictions = z.infer<typeof AuthTokenRestrictionsSchema>

export const AvatarSchema = z
  .object({
    avatarUri: z.string().meta({ description: 'Avatar URI' }),
    avatarUuid: z.string().meta({ description: 'Avatar UUID' }),
    isCustomAvatar: z
      .boolean()
      .meta({ description: 'Determines whether user updated his / her avatar with own image' }),
  })
  .meta({ description: 'User avatar information' })

export type Avatar = z.infer<typeof AvatarSchema>

export const ChangeGroupMembersRequestSchema = z
  .object({
    ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'List of user IDs' }),
      )
      .meta({ description: 'List of user IDs' }),
  })
  .meta({ description: 'List of user IDs' })

export type ChangeGroupMembersRequest = z.infer<typeof ChangeGroupMembersRequestSchema>

export const ChangeNodeCommentRequestSchema = z
  .object({ text: z.string().meta({ description: 'Comment text' }) })
  .meta({ description: 'Request model for updating a node comment' })

export type ChangeNodeCommentRequest = z.infer<typeof ChangeNodeCommentRequestSchema>

export const ChangeUserPasswordRequestSchema = z
  .object({
    newPassword: z.string().meta({ description: 'New password' }),
    oldPassword: z.string().meta({ description: 'Old password' }),
  })
  .meta({ description: "Request model for updating user's password" })

export type ChangeUserPasswordRequest = z.infer<typeof ChangeUserPasswordRequestSchema>

export const CharacterRulesSchema = z
  .object({
    mustContainCharacters: z
      .union([
        z.literal('alpha'),
        z.literal('uppercase'),
        z.literal('lowercase'),
        z.literal('numeric'),
        z.literal('special'),
        z.literal('all'),
        z.literal('none'),
      ])
      .meta({
        description:
          'Characters which a password must contain:\n\n* `alpha` - at least one alphabetical character (`uppercase` OR `lowercase`)\n\n* `uppercase` - at least one uppercase character\n\n* `lowercase` - at least one lowercase character\n\n* `numeric` - at least one numeric character\n\n* `special` - at least one special character (letters and digits excluded)\n\n* `all` - combination of `uppercase`, `lowercase`, `numeric` and `special` (available only in request models)\n\n* `none` - none of the above',
      }),
    numberOfCharacteristicsToEnforce: z
      .int32()
      .min(0)
      .max(4)
      .meta({
        description:
          'Number of characteristics to enforce\n\ne.g. from `["uppercase", "lowercase", "numeric", "special"]`\n\nall 4 character sets can be enforced; but also only 2 of them',
      }),
  })
  .meta({ description: 'Password character rules' })

export type CharacterRules = z.infer<typeof CharacterRulesSchema>

export const ChunkUploadResponseSchema = z
  .object({
    hash: z.string().meta({ description: 'Hash value of transferred chunk' }).exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Chunk size' }),
  })
  .meta({ description: 'Chunk upload response' })

export type ChunkUploadResponse = z.infer<typeof ChunkUploadResponseSchema>

export const ShareClassificationPoliciesSchema = z
  .object({
    classificationRequiresSharePassword: z
      .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
      .meta({
        description:
          '&#128640; Since v4.30.0\n\nMinimum classification that causes download shares to require a password. `0` means no password will be enforced.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Shares classification policies' })

export type ShareClassificationPolicies = z.infer<typeof ShareClassificationPoliciesSchema>

export const ClassificationPoliciesConfigSchema = z
  .object({ shareClassificationPolicies: ShareClassificationPoliciesSchema.exactOptional() })
  .meta({ description: 'Set of classification policies' })

export type ClassificationPoliciesConfig = z.infer<typeof ClassificationPoliciesConfigSchema>

export const CommentSchema = z
  .object({
    createdAt: z.iso.datetime({ offset: true }).meta({ description: 'Creation date' }),
    createdBy: UserInfoSchema,
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Comment ID' }),
    isChanged: z.boolean().meta({ description: 'Determines whether comment was edited or not' }),
    isDeleted: z.boolean().meta({ description: 'Determines whether comment was deleted or not' }),
    text: z.string().meta({ description: 'Comment text' }),
    updatedAt: z.iso.datetime({ offset: true }).meta({ description: 'Modification date' }),
    updatedBy: UserInfoSchema,
  })
  .meta({ description: 'Node comment information' })

export type Comment = z.infer<typeof CommentSchema>

export const CommentListSchema = z
  .object({
    items: z.array(CommentSchema).meta({ description: 'List of node comments' }),
    range: RangeSchema,
  })
  .meta({ description: 'List of node comments' })

export type CommentList = z.infer<typeof CommentListSchema>

export const FileKeySchema = z
  .object({
    iv: z.string().meta({ description: 'Initial vector' }),
    key: z.string().meta({ description: 'Encryption key' }),
    tag: z
      .string()
      .meta({ description: 'Authentication tag\n\n(needed with authenticated encryption)' }),
    version: z.string().meta({ description: 'Version' }),
  })
  .meta({ description: 'File key information' })

export type FileKey = z.infer<typeof FileKeySchema>

export const S3FileUploadPartSchema = z
  .object({
    partEtag: z.string().meta({ description: 'Corresponding part ETag' }),
    partNumber: z.int32().meta({ description: 'Corresponding part number' }),
  })
  .meta({ description: 'S3 file upload part information' })

export type S3FileUploadPart = z.infer<typeof S3FileUploadPartSchema>

export const CompleteS3FileUploadRequestSchema = z
  .object({
    fileKey: FileKeySchema.exactOptional(),
    fileName: z.string().meta({ description: 'New file name to store with' }).exactOptional(),
    keepShareLinks: z
      .boolean()
      .default(false)
      .meta({ description: 'Preserve Download Share Links and point them to the new node.' })
      .exactOptional(),
    parts: z.array(S3FileUploadPartSchema).meta({ description: 'List of S3 file upload parts' }),
    resolutionStrategy: z
      .enum(['autorename', 'overwrite', 'fail'])
      .default('autorename')
      .meta({
        description:
          'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request model for completing a S3 file upload' })

export type CompleteS3FileUploadRequest = z.infer<typeof CompleteS3FileUploadRequestSchema>

export const UserFileKeySchema = z
  .object({
    fileKey: FileKeySchema,
    userId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the user' }),
  })
  .meta({ description: 'User file key' })

export type UserFileKey = z.infer<typeof UserFileKeySchema>

export const CompleteS3ShareUploadRequestSchema = z
  .object({
    parts: z.array(S3FileUploadPartSchema).meta({ description: 'List of S3 file upload parts' }),
    userFileKeyList: z
      .array(UserFileKeySchema)
      .meta({ description: 'List of user file keys' })
      .exactOptional(),
  })
  .meta({ description: 'Request model for completing a S3 file upload' })

export type CompleteS3ShareUploadRequest = z.infer<typeof CompleteS3ShareUploadRequestSchema>

export const UserFileKeyListSchema = z
  .object({
    items: z
      .array(UserFileKeySchema)
      .meta({ description: 'List of user file keys' })
      .exactOptional(),
  })
  .meta({ description: 'Mandatory for encrypted shares', deprecated: true })

export type UserFileKeyList = z.infer<typeof UserFileKeyListSchema>

export const CompleteUploadRequestSchema = z
  .object({
    fileKey: FileKeySchema.exactOptional(),
    fileName: z.string().meta({ description: 'New file name to store with' }).exactOptional(),
    keepShareLinks: z
      .boolean()
      .default(false)
      .meta({ description: 'Preserve Download Share Links and point them to the new node.' })
      .exactOptional(),
    resolutionStrategy: z
      .enum(['autorename', 'overwrite', 'fail'])
      .default('autorename')
      .meta({
        description:
          'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
      })
      .exactOptional(),
    userFileKeyList: UserFileKeyListSchema.exactOptional(),
  })
  .meta({
    description:
      'The body must be empty if public upload token is used.\n\nThe `resolutionStrategy` in that case will be always `autorename`',
  })

export type CompleteUploadRequest = z.infer<typeof CompleteUploadRequestSchema>

export const ConfigOptionListSchema = z
  .object({ items: z.array(KeyValueEntrySchema).meta({ description: 'List of key-value pairs' }) })
  .meta({ description: 'List of key-value pairs' })

export type ConfigOptionList = z.infer<typeof ConfigOptionListSchema>

export const ConfigRoomRequestSchema = z
  .object({
    adminGroupIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'List of group ids\n\nA room requires at least one admin (user or group)',
          }),
      )
      .meta({
        description: 'List of group ids\n\nA room requires at least one admin (user or group)',
      })
      .exactOptional(),
    adminIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'List of user ids\n\nA room requires at least one admin (user or group)',
          }),
      )
      .meta({
        description: 'List of user ids\n\nA room requires at least one admin (user or group)',
      })
      .exactOptional(),
    classification: z
      .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
      .default(2)
      .meta({
        description:
          'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
      })
      .exactOptional(),
    hasActivitiesLog: z
      .boolean()
      .default(true)
      .meta({ description: 'Is activities log active (for rooms only)' })
      .exactOptional(),
    inheritPermissions: z
      .boolean()
      .meta({
        description:
          'Inherit permissions from parent room\n\n(default: `false` if `parentId` is `0`; otherwise: `true`)',
      })
      .exactOptional(),
    newGroupMemberAcceptance: z
      .enum(['autoallow', 'pending'])
      .default('autoallow')
      .meta({
        description:
          'Behaviour when new users are added to the group:\n\n* `autoallow`\n\n* `pending`\n\n\n\nOnly relevant if `adminGroupIds` has items.',
      })
      .exactOptional(),
    recycleBinRetentionPeriod: z
      .int32()
      .min(0)
      .max(9999)
      .meta({ description: 'Retention period for deleted nodes in days' })
      .exactOptional(),
    takeOverPermissions: z
      .boolean()
      .meta({ description: 'Take over existing permissions' })
      .exactOptional(),
  })
  .meta({ description: 'Request model for configuring a room' })

export type ConfigRoomRequest = z.infer<typeof ConfigRoomRequestSchema>

export const CopyNodeSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Source node ID' }),
    name: z.string().meta({ description: 'New node name' }).exactOptional(),
    timestampCreation: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
      })
      .exactOptional(),
    timestampModification: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
      })
      .exactOptional(),
  })
  .meta({ description: 'Copied node information' })

export type CopyNode = z.infer<typeof CopyNodeSchema>

export const CopyNodesRequestSchema = z
  .object({
    items: z
      .array(CopyNodeSchema)
      .meta({ description: 'List of nodes to be copied' })
      .exactOptional(),
    keepShareLinks: z
      .boolean()
      .default(false)
      .meta({ description: 'Preserve Download Share Links and point them to the new node.' })
      .exactOptional(),
    nodeIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Node IDs\n\nPlease use `items` instead.', deprecated: true }),
      )
      .meta({
        description: '&#128679; Deprecated since v4.5.0\n\nNode IDs\n\nPlease use `items` instead.',
        deprecated: true,
      })
      .exactOptional(),
    resolutionStrategy: z
      .enum(['autorename', 'overwrite', 'fail'])
      .default('autorename')
      .meta({
        description:
          'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request model for copying nodes' })

export type CopyNodesRequest = z.infer<typeof CopyNodesRequestSchema>

export const CreateActiveDirectoryConfigRequestSchema = z
  .object({
    adExportGroup: z
      .string()
      .meta({
        description:
          'If `userImport` is set to `true`,\n\nthe user must be member of this Active Directory group to receive a newly created DRACOON account.',
      })
      .exactOptional(),
    alias: z.string().meta({ description: 'Unique name for an Active Directory configuration' }),
    createHomeFolder: z
      .boolean()
      .default(false)
      .meta({
        description:
          "DEPRECATED, will be ignored\n\nDetermines whether a room is created for each user that is created by automatic import (like a home folder).\n\nRoom's name will equal the user's login name.",
      })
      .exactOptional(),
    homeFolderParent: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'DEPRECATED, will be ignored\n\nID of the room in which the individual rooms for users will be created.',
      })
      .exactOptional(),
    ldapUsersDomain: z
      .string()
      .meta({
        description: 'Search scope of Active Directory; only users below this node can log on.',
      }),
    sdsImportGroup: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
      })
      .exactOptional(),
    serverAdminName: z
      .string()
      .meta({ description: 'Distinguished Name (DN) of Active Directory administrative account' }),
    serverAdminPassword: z
      .string()
      .meta({ description: 'Password of Active Directory administrative account' }),
    serverIp: z.string().meta({ description: 'IPv4 or IPv6 address or host name' }),
    serverPort: z.int32().meta({ description: 'Port' }),
    sslFingerPrint: z
      .string()
      .meta({
        description:
          'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
      })
      .exactOptional(),
    useLdaps: z
      .boolean()
      .default(false)
      .meta({ description: 'Determines whether LDAPS should be used instead of plain LDAP.' })
      .exactOptional(),
    userFilter: z
      .string()
      .meta({ description: 'Name of Active Directory attribute that is used as login name.' }),
    userImport: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request model for creating an Active Directory configuration' })

export type CreateActiveDirectoryConfigRequest = z.infer<
  typeof CreateActiveDirectoryConfigRequestSchema
>

export const ObjectExpirationSchema = z
  .object({
    enableExpiration: z.boolean().meta({ description: 'enabled / disabled' }),
    expireAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration date' })
      .exactOptional(),
  })
  .meta({ description: 'Expiration information' })

export type ObjectExpiration = z.infer<typeof ObjectExpirationSchema>

export const PrivateKeyContainerSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: '&#128640; Since v4.24.0\n\nCreation date' })
      .exactOptional(),
    createdBy: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '&#128640; Since v4.24.0\n\nCreated by user' })
      .exactOptional(),
    privateKey: z.string().meta({ description: 'Private key' }),
    version: z.string().meta({ description: 'Version' }),
  })
  .meta({ description: 'Private key container' })

export type PrivateKeyContainer = z.infer<typeof PrivateKeyContainerSchema>

export const PublicKeyContainerSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: '&#128640; Since v4.24.0\n\nCreation date' })
      .exactOptional(),
    createdBy: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '&#128640; Since v4.24.0\n\nCreated by user' })
      .exactOptional(),
    publicKey: z.string().meta({ description: 'Public key' }),
    version: z.string().meta({ description: 'Version' }),
  })
  .meta({ description: 'Public key container' })

export type PublicKeyContainer = z.infer<typeof PublicKeyContainerSchema>

export const UserKeyPairContainerSchema = z
  .object({
    privateKeyContainer: PrivateKeyContainerSchema,
    publicKeyContainer: PublicKeyContainerSchema,
  })
  .meta({ description: 'Key pair container' })

export type UserKeyPairContainer = z.infer<typeof UserKeyPairContainerSchema>

export const CreateDownloadShareRequestSchema = z
  .object({
    creatorLanguage: z
      .string()
      .meta({
        description: '&#128679; Deprecated since v4.20.0\n\nLanguage tag for messages to creator',
        deprecated: true,
      })
      .exactOptional(),
    expiration: ObjectExpirationSchema.exactOptional(),
    fileKey: FileKeySchema.exactOptional(),
    internalNotes: z
      .string()
      .meta({ description: '&#128640; Since v4.11.0\n\nInternal notes' })
      .exactOptional(),
    keyPair: UserKeyPairContainerSchema.exactOptional(),
    mailBody: z
      .string()
      .meta({
        description: '&#128679; Deprecated since v4.11.0\n\nNotification email content',
        deprecated: true,
      })
      .exactOptional(),
    mailRecipients: z
      .string()
      .meta({
        description:
          '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient email addresses',
        deprecated: true,
      })
      .exactOptional(),
    mailSubject: z
      .string()
      .meta({
        description: '&#128679; Deprecated since v4.11.0\n\nNotification email subject',
        deprecated: true,
      })
      .exactOptional(),
    maxDownloads: z.int32().meta({ description: 'Max allowed downloads' }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Alias name\n\n(default: name of the shared node)' })
      .exactOptional(),
    nodeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Source node ID' }),
    notes: z.string().meta({ description: 'User notes' }).exactOptional(),
    notifyCreator: z
      .boolean()
      .default(false)
      .meta({
        description: '&#128679; Deprecated since v4.20.0\n\nNotify creator on every download.',
        deprecated: true,
      })
      .exactOptional(),
    password: z
      .string()
      .meta({ description: 'Access password, not allowed for encrypted shares' })
      .exactOptional(),
    receiverLanguage: z
      .string()
      .meta({ description: 'Language tag for messages to receiver' })
      .exactOptional(),
    sendMail: z
      .boolean()
      .default(false)
      .meta({
        description:
          '&#128679; Deprecated since v4.11.0\n\nNotify recipients via email\n\nPlease use `POST /shares/downloads/{share_id}/email` API instead.',
        deprecated: true,
      })
      .exactOptional(),
    sendSms: z
      .boolean()
      .default(false)
      .meta({
        description:
          '&#128679; Deprecated since v4.11.0\n\nSend share password via SMS\n\nPlease use `textMessageRecipients` attribute instead.',
        deprecated: true,
      })
      .exactOptional(),
    showCreatorName: z
      .boolean()
      .default(false)
      .meta({ description: 'Show creator first and last name.' })
      .exactOptional(),
    showCreatorUsername: z
      .boolean()
      .default(false)
      .meta({ description: 'Show creator email address.' })
      .exactOptional(),
    smsRecipients: z
      .string()
      .meta({
        description: '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient MSISDNs',
        deprecated: true,
      })
      .exactOptional(),
    textMessageRecipients: z
      .array(z.string().meta({ description: 'List of recipient FQTNs\n\nE.123 / E.164 Format' }))
      .meta({
        description: '&#128640; Since v4.11.0\n\nList of recipient FQTNs\n\nE.123 / E.164 Format',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request model for creating a Download Share' })

export type CreateDownloadShareRequest = z.infer<typeof CreateDownloadShareRequestSchema>

export const CreateFileUploadRequestSchema = z
  .object({
    classification: z
      .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
      .meta({
        description:
          'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\n(default: classification from parent room)',
      })
      .exactOptional(),
    directS3Upload: z
      .boolean()
      .default(false)
      .meta({ description: '&#128640; Since v4.15.0\n\nUpload direct to S3' })
      .exactOptional(),
    expiration: ObjectExpirationSchema.exactOptional(),
    name: z.string().meta({ description: 'File name' }),
    notes: z
      .string()
      .meta({ description: 'User notes\n\nUse empty string to remove.' })
      .exactOptional(),
    parentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Parent node ID (room or folder)' }),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'File size in byte' })
      .exactOptional(),
    timestampCreation: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
      })
      .exactOptional(),
    timestampModification: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request model for creating an upload channel' })

export type CreateFileUploadRequest = z.infer<typeof CreateFileUploadRequestSchema>

export const CreateFileUploadResponseSchema = z
  .object({
    token: z.string().meta({ description: 'Upload token' }),
    uploadId: z.string().meta({ description: 'Upload (channel) ID' }),
    uploadUrl: z.string().meta({ description: '(public) Upload URL' }),
  })
  .meta({ description: 'Upload channel information' })

export type CreateFileUploadResponse = z.infer<typeof CreateFileUploadResponseSchema>

export const CreateFolderRequestSchema = z
  .object({
    classification: z
      .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
      .meta({
        description:
          '&#128640; Since v4.30.0\n\nClassification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name' }),
    notes: z
      .string()
      .meta({ description: 'User notes\n\nUse empty string to remove.' })
      .exactOptional(),
    parentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Parent node ID (room or folder)' }),
    timestampCreation: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
      })
      .exactOptional(),
    timestampModification: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request model for creating a folder' })

export type CreateFolderRequest = z.infer<typeof CreateFolderRequestSchema>

export const CreateGroupRequestSchema = z
  .object({
    expiration: ObjectExpirationSchema.exactOptional(),
    name: z.string().meta({ description: 'Group name' }),
  })
  .meta({ description: 'Request model for creating a group' })

export type CreateGroupRequest = z.infer<typeof CreateGroupRequestSchema>

export const CreateKeyPairRequestSchema = z
  .object({
    previousPrivateKey: PrivateKeyContainerSchema,
    privateKeyContainer: PrivateKeyContainerSchema,
    publicKeyContainer: PublicKeyContainerSchema,
  })
  .meta({ description: 'Request model for creating a key pair' })

export type CreateKeyPairRequest = z.infer<typeof CreateKeyPairRequestSchema>

export const CreateNodeCommentRequestSchema = z
  .object({ text: z.string().meta({ description: 'Comment text' }) })
  .meta({ description: 'Request model for creating a node comment' })

export type CreateNodeCommentRequest = z.infer<typeof CreateNodeCommentRequestSchema>

export const CreateOAuthClientRequestSchema = z
  .object({
    accessTokenValidity: z
      .int32()
      .meta({ description: 'Validity of the access token in seconds.' })
      .exactOptional(),
    approvalValidity: z
      .int32()
      .meta({
        description: '&#128640; Since v4.22.0\n\nValidity of the approval interval in seconds.',
      })
      .exactOptional(),
    clientId: z.string().meta({ description: 'ID of the OAuth client' }).exactOptional(),
    clientName: z
      .string()
      .meta({ description: 'Name, which is shown at the client configuration and authorization.' }),
    clientSecret: z
      .string()
      .meta({ description: 'Secret, which client uses at authentication.' })
      .exactOptional(),
    clientType: z
      .enum(['confidential', 'public'])
      .meta({ description: 'Determines whether client is a confidential or public client.' })
      .exactOptional(),
    grantTypes: z
      .union([
        z.literal('authorization_code'),
        z.literal('client_credentials'),
        z.literal('implicit'),
        z.literal('password'),
        z.literal('refresh_token'),
      ])
      .meta({
        description:
          'Authorized grant types\n\n* `authorization_code`\n\n* `implicit`\n\n* `password`\n\n* `client_credentials`\n\n* `refresh_token`\n\n\n\ncf. [RFC 6749](https://tools.ietf.org/html/rfc6749)',
      }),
    redirectUris: z
      .array(
        z
          .string()
          .meta({ description: 'URIs, to which a user is redirected after authorization.' }),
      )
      .meta({ description: 'URIs, to which a user is redirected after authorization.' }),
    refreshTokenValidity: z
      .int32()
      .meta({ description: 'Validity of the refresh token in seconds.' })
      .exactOptional(),
  })
  .meta({ description: 'Request model for creating an OAuth client' })

export type CreateOAuthClientRequest = z.infer<typeof CreateOAuthClientRequestSchema>

export const CreateOpenIdIdpConfigRequestSchema = z
  .object({
    authorizationEndPointUrl: z.string().meta({ description: 'URL of the authorization endpoint' }),
    clientId: z.string().meta({ description: 'ID of the OpenID client' }),
    clientSecret: z.string().meta({ description: 'Secret, which client uses at authentication.' }),
    fallbackMappingClaim: z
      .string()
      .meta({ description: 'Name of the claim which is used for the user mapping fallback.' })
      .exactOptional(),
    flow: z
      .enum(['authorization_code', 'hybrid'])
      .meta({ description: '&#128640; Since v4.11.0\n\nFlow, which is used at authentication' })
      .exactOptional(),
    issuer: z
      .string()
      .meta({ description: 'Issuer identifier of the IDP\n\nThe value is a case sensitive URL.' }),
    jwksEndPointUrl: z.string().meta({ description: 'URL of the JWKS endpoint' }),
    mappingClaim: z
      .string()
      .meta({ description: 'Name of the claim which is used for the user mapping.' }),
    name: z.string().meta({ description: 'Name of the IDP' }),
    pkceChallengeMethod: z
      .string()
      .default('plain')
      .meta({
        description:
          'PKCE code challenge method.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
      })
      .exactOptional(),
    pkceEnabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Determines whether PKCE is enabled.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
      })
      .exactOptional(),
    redirectUris: z
      .array(
        z
          .string()
          .meta({ description: 'URIs, to which a user is redirected after authorization.' }),
      )
      .meta({ description: 'URIs, to which a user is redirected after authorization.' }),
    scopes: z
      .array(z.string().meta({ description: 'List of requested scopes' }))
      .meta({ description: 'List of requested scopes' }),
    tokenEndPointUrl: z.string().meta({ description: 'URL of the token endpoint' }),
    userImportEnabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
      })
      .exactOptional(),
    userImportGroup: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
      })
      .exactOptional(),
    userInfoEndPointUrl: z.string().meta({ description: 'URL of the user info endpoint' }),
    userInfoSource: z
      .enum(['user_info_endpoint', 'id_token'])
      .meta({
        description:
          '&#128640; Since v4.23.0\n\nSource, which is used to get user information at the import or update of a user.',
      })
      .exactOptional(),
    userManagementUrl: z
      .string()
      .meta({ description: 'URL of the user management UI.\n\nUse empty string to remove.' })
      .exactOptional(),
    userUpdateEnabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Determines if the DRACOON account is updated with data from AD / IDP.\n\nFor OpenID Connect, the scopes `email` and `profile` are needed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request model for creating an OpenID Connect IDP configuration' })

export type CreateOpenIdIdpConfigRequest = z.infer<typeof CreateOpenIdIdpConfigRequestSchema>

export const CreateRoomRequestSchema = z
  .object({
    adminGroupIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'List of group ids\n\nA room requires at least one admin (user or group)',
          }),
      )
      .meta({
        description: 'List of group ids\n\nA room requires at least one admin (user or group)',
      })
      .exactOptional(),
    adminIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'List of user ids\n\nA room requires at least one admin (user or group)',
          }),
      )
      .meta({
        description: 'List of user ids\n\nA room requires at least one admin (user or group)',
      })
      .exactOptional(),
    classification: z
      .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
      .default(2)
      .meta({
        description:
          'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
      })
      .exactOptional(),
    hasActivitiesLog: z
      .boolean()
      .default(true)
      .meta({ description: 'Is activities log active (for rooms only)' })
      .exactOptional(),
    hasRecycleBin: z
      .boolean()
      .meta({
        description:
          '&#128679; Deprecated since v4.10.0\n\nIs recycle bin active (for rooms only)\n\nRecycle bin is always on (disabling is not possible).',
        deprecated: true,
      })
      .exactOptional(),
    inheritPermissions: z
      .boolean()
      .meta({
        description:
          'Inherit permissions from parent room\n\n(default: `false` if `parentId` is `0`; otherwise: `true`)',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name' }),
    newGroupMemberAcceptance: z
      .enum(['autoallow', 'pending'])
      .default('autoallow')
      .meta({
        description:
          'Behaviour when new users are added to the group:\n\n* `autoallow`\n\n* `pending`\n\n\n\nOnly relevant if `adminGroupIds` has items.',
      })
      .exactOptional(),
    notes: z
      .string()
      .meta({ description: 'User notes\n\nUse empty string to remove.' })
      .exactOptional(),
    parentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Parent room ID or `null` (not 0) to create a top level room' })
      .exactOptional(),
    quota: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Quota in byte' })
      .exactOptional(),
    recycleBinRetentionPeriod: z
      .int32()
      .min(0)
      .max(9999)
      .meta({ description: 'Retention period for deleted nodes in days' })
      .exactOptional(),
    timestampCreation: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
      })
      .exactOptional(),
    timestampModification: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request model for creating a room' })

export type CreateRoomRequest = z.infer<typeof CreateRoomRequestSchema>

export const CreateShareUploadChannelRequestSchema = z
  .object({
    directS3Upload: z
      .boolean()
      .default(false)
      .meta({ description: '&#128640; Since v4.15.0\n\nUpload direct to S3' })
      .exactOptional(),
    name: z.string().meta({ description: 'File name' }),
    password: z.string().meta({ description: 'Password' }).exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'File size in byte' })
      .exactOptional(),
    timestampCreation: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
      })
      .exactOptional(),
    timestampModification: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request model for creating an upload channel' })

export type CreateShareUploadChannelRequest = z.infer<typeof CreateShareUploadChannelRequestSchema>

export const CreateShareUploadChannelResponseSchema = z
  .object({
    uploadId: z.string().meta({ description: 'Upload (channel) ID' }),
    uploadUrl: z.string().meta({ description: '(public) Upload URL' }),
  })
  .meta({ description: 'Upload channel information' })

export type CreateShareUploadChannelResponse = z.infer<
  typeof CreateShareUploadChannelResponseSchema
>

export const CreateUploadShareRequestSchema = z
  .object({
    creatorLanguage: z
      .string()
      .meta({
        description: '&#128679; Deprecated since v4.20.0\n\nLanguage tag for messages to creator',
        deprecated: true,
      })
      .exactOptional(),
    expiration: ObjectExpirationSchema.exactOptional(),
    filesExpiryPeriod: z
      .int32()
      .meta({ description: 'Number of days after which uploaded files expire' })
      .exactOptional(),
    internalNotes: z
      .string()
      .meta({ description: '&#128640; Since v4.11.0\n\nInternal notes' })
      .exactOptional(),
    mailBody: z
      .string()
      .meta({
        description: '&#128679; Deprecated since v4.11.0\n\nNotification email content',
        deprecated: true,
      })
      .exactOptional(),
    mailRecipients: z
      .string()
      .meta({
        description:
          '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient email addresses',
        deprecated: true,
      })
      .exactOptional(),
    mailSubject: z
      .string()
      .meta({
        description: '&#128679; Deprecated since v4.11.0\n\nNotification email subject',
        deprecated: true,
      })
      .exactOptional(),
    maxSize: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Maximal total size of uploaded files (in bytes)' })
      .exactOptional(),
    maxSlots: z.int32().meta({ description: 'Maximal amount of files to upload' }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Alias name\n\n(default: name of the shared node)' })
      .exactOptional(),
    notes: z.string().meta({ description: 'User notes' }).exactOptional(),
    notifyCreator: z
      .boolean()
      .default(false)
      .meta({
        description: '&#128679; Deprecated since v4.20.0\n\nNotify creator on every upload.',
        deprecated: true,
      })
      .exactOptional(),
    password: z.string().meta({ description: 'Password' }).exactOptional(),
    receiverLanguage: z
      .string()
      .meta({ description: 'Language tag for messages to receiver' })
      .exactOptional(),
    sendMail: z
      .boolean()
      .default(false)
      .meta({
        description:
          '&#128679; Deprecated since v4.11.0\n\nNotify recipients via email\n\nPlease use `POST /shares/uploads/{share_id}/email` API instead.',
        deprecated: true,
      })
      .exactOptional(),
    sendSms: z
      .boolean()
      .default(false)
      .meta({
        description:
          '&#128679; Deprecated since v4.11.0\n\nSend share password via SMS\n\nPlease use `textMessageRecipients` attribute instead.',
        deprecated: true,
      })
      .exactOptional(),
    showCreatorName: z
      .boolean()
      .default(false)
      .meta({ description: '&#128640; Since v4.11.0\n\nShow creator first and last name.' })
      .exactOptional(),
    showCreatorUsername: z
      .boolean()
      .default(false)
      .meta({ description: '&#128640; Since v4.11.0\n\nShow creator email address.' })
      .exactOptional(),
    showUploadedFiles: z
      .boolean()
      .default(false)
      .meta({ description: 'Allow display of already uploaded files' })
      .exactOptional(),
    smsRecipients: z
      .string()
      .meta({
        description: '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient MSISDNs',
        deprecated: true,
      })
      .exactOptional(),
    targetId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Target room or folder ID' }),
    textMessageRecipients: z
      .array(z.string().meta({ description: 'List of recipient FQTNs\n\nE.123 / E.164 Format' }))
      .meta({
        description: '&#128640; Since v4.11.0\n\nList of recipient FQTNs\n\nE.123 / E.164 Format',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request model for creating an Upload Share' })

export type CreateUploadShareRequest = z.infer<typeof CreateUploadShareRequestSchema>

export const UserAuthDataSchema = z
  .object({
    adConfigId: z
      .int32()
      .meta({ description: "ID of the user's Active Directory." })
      .exactOptional(),
    login: z.string().meta({ description: 'User login name' }).exactOptional(),
    method: z
      .string()
      .meta({
        description:
          'Authentication method\n\n\n\nAuthentication methods:\n\n* `basic`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`',
      }),
    mustChangePassword: z
      .boolean()
      .meta({
        description:
          'Determines whether user has to change his / her password\n\n* default: `true` for `basic` auth type\n\n* default: `false` for `active_directory`, `openid` and `radius` auth types',
      })
      .exactOptional(),
    oidConfigId: z.int32().meta({ description: "ID of the user's OIDC provider." }).exactOptional(),
    password: z
      .string()
      .meta({
        description:
          'Password (only relevant for `basic` authentication type)\n\n*NOT* your Active Directory, OpenID or RADIUS password!',
      })
      .exactOptional(),
  })
  .meta({ description: 'User Authentication Data' })

export type UserAuthData = z.infer<typeof UserAuthDataSchema>

export const UserAuthMethodSchema = z
  .object({
    authId: z
      .string()
      .meta({
        description:
          'Authentication method\n\n\n\nAuthentication methods:\n\n* `basic`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`',
      }),
    isEnabled: z.boolean().meta({ description: 'Is enabled' }),
    options: z
      .array(KeyValueEntrySchema)
      .meta({ description: 'Authentication method options' })
      .exactOptional(),
  })
  .meta({ description: 'Authentication method', deprecated: true })

export type UserAuthMethod = z.infer<typeof UserAuthMethodSchema>

export const MfaConfigSchema = z
  .object({ mfaEnforced: z.boolean().exactOptional() })
  .meta({ description: 'Multi-factor authentication configuration' })

export type MfaConfig = z.infer<typeof MfaConfigSchema>

export const CreateUserRequestSchema = z
  .object({
    authData: UserAuthDataSchema.exactOptional(),
    authMethods: z
      .array(UserAuthMethodSchema)
      .meta({
        description:
          '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
        deprecated: true,
      })
      .exactOptional(),
    email: z.string().meta({ description: 'Email ' }).exactOptional(),
    expiration: ObjectExpirationSchema.exactOptional(),
    firstName: z.string().meta({ description: 'User first name' }),
    gender: z
      .string()
      .default('n')
      .meta({
        description:
          '&#128679; Deprecated since v4.12.0\n\nGender\n\nDo NOT use `gender`! It will be ignored.',
        deprecated: true,
      })
      .exactOptional(),
    isNonmemberViewer: z
      .boolean()
      .meta({
        description:
          '&#128640; Since v4.12.0\n\nDetermines whether user has the role NONMEMBER_VIEWER',
      })
      .exactOptional(),
    lastName: z.string().meta({ description: 'User last name' }),
    login: z
      .string()
      .meta({
        description: '&#128679; Deprecated since v4.13.0\n\nUser login name',
        deprecated: true,
      })
      .exactOptional(),
    mfaConfig: MfaConfigSchema.exactOptional(),
    needsToChangePassword: z
      .boolean()
      .meta({
        description:
          '&#128679; Deprecated since v4.13.0\n\nDetermines whether user has to change his / her initial password.\n\nuse `authDate.mustChangePassword` instead',
        deprecated: true,
      })
      .exactOptional(),
    notifyUser: z
      .boolean()
      .meta({
        description:
          '&#128640; Since v4.9.0\n\nNotify user about his new account\n\n* default: `true` for `basic` auth type\n\n* default: `false` for `active_directory`, `openid` and `radius` auth types',
      })
      .exactOptional(),
    password: z
      .string()
      .meta({
        description:
          '&#128679; Deprecated since v4.13.0\n\nAn initial password may be preset\n\nuse `authData` instead',
        deprecated: true,
      })
      .exactOptional(),
    phone: z.string().meta({ description: 'Phone number' }).exactOptional(),
    receiverLanguage: z.string().meta({ description: 'IETF language tag' }).exactOptional(),
    title: z
      .string()
      .meta({ description: '&#128679; Deprecated since v4.18.0\n\nJob title', deprecated: true })
      .exactOptional(),
    userName: z
      .string()
      .meta({ description: '&#128640; Since v4.13.0\n\nUsername' })
      .exactOptional(),
  })
  .meta({ description: 'Request model for creating an user' })

export type CreateUserRequest = z.infer<typeof CreateUserRequestSchema>

export const CreateWebhookRequestSchema = z
  .object({
    eventTypeNames: z
      .array(z.string().meta({ description: 'List of names of event types' }))
      .meta({ description: 'List of names of event types' }),
    isEnabled: z.boolean().meta({ description: 'Is enabled' }).exactOptional(),
    name: z.string().meta({ description: 'Name' }),
    secret: z
      .string()
      .meta({ description: 'Secret; used for event message signatures' })
      .exactOptional(),
    triggerExampleEvent: z
      .boolean()
      .meta({ description: 'If set to true, an example event is being created' })
      .exactOptional(),
    url: z.string().meta({ description: 'URL (must begin with the `HTTPS` scheme)' }),
  })
  .meta({ description: 'Request model for creating a webhook' })

export type CreateWebhookRequest = z.infer<typeof CreateWebhookRequestSchema>

export const CustomerAttributesSchema = z
  .object({
    items: z.array(KeyValueEntrySchema).meta({ description: 'List of customer attributes' }),
  })
  .meta({ description: 'List of customer attributes' })

export type CustomerAttributes = z.infer<typeof CustomerAttributesSchema>

export const CustomerSchema = z
  .object({
    activationCode: z
      .string()
      .meta({
        description:
          '&#128679; Deprecated since v4.8.0\n\nCustomer activation code string:\n\n* valid only for types `free` and `demo`\n\n* for `pay` customers it is empty',
        deprecated: true,
      })
      .exactOptional(),
    cntGuestUser: z.int32().meta({ description: 'Number of guest user accounts' }),
    cntInternalUser: z.int32().meta({ description: 'Number of internal user accounts' }),
    companyName: z.string().meta({ description: 'Company name' }),
    createdAt: z.iso.datetime({ offset: true }).meta({ description: 'Creation date' }),
    customerAttributes: CustomerAttributesSchema.exactOptional(),
    customerContractType: z.enum(['demo', 'free', 'pay']).meta({ description: 'Customer type' }),
    customerUuid: z.string().meta({ description: '&#128640; Since v4.21.0\n\nCustomer UUID' }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the customer' }),
    isLocked: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
      })
      .exactOptional(),
    lastLoginAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date of last seen login for the customer' })
      .exactOptional(),
    lockStatus: z
      .boolean()
      .default(false)
      .meta({
        description:
          '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
        deprecated: true,
      }),
    providerCustomerId: z.string().meta({ description: 'Provider customer ID' }).exactOptional(),
    quotaMax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Maximal disc space which can be allocated by customer in bytes. -1 for unlimited',
      }),
    quotaUsed: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Used amount of disc space in bytes' }),
    trialDaysLeft: z
      .int32()
      .meta({
        description:
          'Number of days left for trial period (relevant only for type `demo`)\n\n(not used)',
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Modification date' })
      .exactOptional(),
    userMax: z.int32().meta({ description: 'Maximal number of users' }),
    userUsed: z.int32().meta({ description: 'Number of users which are already allocated.' }),
    webhooksMax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '&#128640; Since v4.19.0\n\nMaximal number of webhooks' })
      .exactOptional(),
  })
  .meta({ description: 'Customer information' })

export type Customer = z.infer<typeof CustomerSchema>

export const CustomerDataSchema = z
  .object({
    accountsLimit: z.int32().meta({ description: 'User accounts limit' }),
    accountsUsed: z.int32().meta({ description: 'User accounts used' }),
    cntGuestUser: z.int32().meta({ description: 'Number of guest user accounts' }),
    cntInternalUser: z.int32().meta({ description: 'Number of internal user accounts' }),
    customerEncryptionEnabled: z
      .boolean()
      .meta({ description: 'Clientside encryption for customer enabled' }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the customer' }),
    isProviderCustomer: z.boolean().meta({ description: 'Customer is Provider Customer' }),
    name: z.string().meta({ description: 'Customer name' }),
    spaceLimit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Space limit (in bytes). -1 for unlimited' }),
    spaceUsed: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Space used (in bytes)' }),
  })
  .meta({ description: 'Customer information' })

export type CustomerData = z.infer<typeof CustomerDataSchema>

export const CustomerListSchema = z
  .object({
    items: z.array(CustomerSchema).meta({ description: 'List of customers' }),
    range: RangeSchema,
  })
  .meta({ description: 'List of customers' })

export type CustomerList = z.infer<typeof CustomerListSchema>

export const CustomerSettingsRequestSchema = z
  .object({
    homeRoomParentName: z.string().meta({ description: 'Homeroom Parent Name' }).exactOptional(),
    homeRoomQuota: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Homeroom Quota in bytes' })
      .exactOptional(),
    homeRoomsActive: z.boolean().meta({ description: 'Homerooms active' }).exactOptional(),
  })
  .meta({ description: 'Request model for setting the customer settings' })

export type CustomerSettingsRequest = z.infer<typeof CustomerSettingsRequestSchema>

export const CustomerSettingsResponseSchema = z
  .object({
    homeRoomParentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Homeroom Parent ID' })
      .exactOptional(),
    homeRoomParentName: z.string().meta({ description: 'Homeroom Parent Name' }).exactOptional(),
    homeRoomQuota: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Homeroom Quota in bytes' })
      .exactOptional(),
    homeRoomsActive: z.boolean().meta({ description: 'Homerooms active' }),
  })
  .meta({ description: 'Customer settings' })

export type CustomerSettingsResponse = z.infer<typeof CustomerSettingsResponseSchema>

export const DeleteDeletedNodesRequestSchema = z
  .object({
    deletedNodeIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'List of deleted node IDs' }),
      )
      .meta({ description: 'List of deleted node IDs' }),
  })
  .meta({ description: 'Request model for deleting nodes from recycle bin' })

export type DeleteDeletedNodesRequest = z.infer<typeof DeleteDeletedNodesRequestSchema>

export const DeleteDownloadSharesRequestSchema = z
  .object({
    shareIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'List of share IDs' }),
      )
      .meta({ description: 'List of share IDs' }),
  })
  .meta({ description: 'Request model for deleting Download Shares' })

export type DeleteDownloadSharesRequest = z.infer<typeof DeleteDownloadSharesRequestSchema>

export const DeleteNodesRequestSchema = z
  .object({
    nodeIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'List of node IDs' }),
      )
      .meta({ description: 'List of node IDs' }),
  })
  .meta({ description: 'Request model for deleting nodes' })

export type DeleteNodesRequest = z.infer<typeof DeleteNodesRequestSchema>

export const DeleteUploadSharesRequestSchema = z
  .object({
    shareIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'List of share IDs' }),
      )
      .meta({ description: 'List of share IDs' }),
  })
  .meta({ description: 'Request model for deleting Upload Shares' })

export type DeleteUploadSharesRequest = z.infer<typeof DeleteUploadSharesRequestSchema>

export const DeletedNodeSchema = z
  .object({
    accessedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last access date' })
      .exactOptional(),
    classification: z
      .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
      .meta({
        description:
          'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\n(default: classification from parent room)',
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation date' })
      .exactOptional(),
    createdBy: UserInfoSchema.exactOptional(),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Deletion date' })
      .exactOptional(),
    deletedBy: UserInfoSchema.exactOptional(),
    expireAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration date' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Node ID' })
      .exactOptional(),
    isEncrypted: z.boolean().meta({ description: 'Encryption state' }).exactOptional(),
    name: z.string().meta({ description: 'Node name' }),
    notes: z.string().meta({ description: 'User notes' }).exactOptional(),
    parentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Parent node ID (room or folder)' }),
    parentPath: z
      .string()
      .meta({ description: 'Parent node path\n\n`/` if node is a root node (room)' }),
    referenceId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          '&#128640; Since v4.37.0\n\nReference ID. Identical across all versions of a file',
      })
      .exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Node size in byte' })
      .exactOptional(),
    type: z.enum(['folder', 'file']).meta({ description: 'Node type' }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Modification date' })
      .exactOptional(),
    updatedBy: UserInfoSchema.exactOptional(),
  })
  .meta({ description: 'Deleted node information (Deleted node can be a folder or file)' })

export type DeletedNode = z.infer<typeof DeletedNodeSchema>

export const DeletedNodeSummarySchema = z
  .object({
    cntVersions: z.int32().meta({ description: 'Number of deleted versions of this file' }),
    firstDeletedAt: z.iso.datetime({ offset: true }).meta({ description: 'First deleted version' }),
    lastDeletedAt: z.iso.datetime({ offset: true }).meta({ description: 'Last deleted version' }),
    lastDeletedNodeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Node ID of last deleted version' }),
    name: z.string().meta({ description: 'Node name' }),
    parentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Parent node ID (room or folder)' }),
    parentPath: z
      .string()
      .meta({ description: 'Parent node path\n\n`/` if node is a root node (room)' }),
    referenceId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          '&#128640; Since v4.37.0\n\nReference ID. Identical across all versions of a file',
      })
      .exactOptional(),
    timestampCreation: z.iso
      .datetime({ offset: true })
      .meta({
        description: '&#128640; Since v4.22.0\n\nTime the node was created on external file system',
      })
      .exactOptional(),
    timestampModification: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system',
      })
      .exactOptional(),
    type: z.enum(['folder', 'file']).meta({ description: 'Node type' }),
  })
  .meta({ description: 'Deleted node information (Deleted node can be a folder or file)' })

export type DeletedNodeSummary = z.infer<typeof DeletedNodeSummarySchema>

export const DeletedNodeSummaryListSchema = z
  .object({
    items: z
      .array(DeletedNodeSummarySchema)
      .meta({ description: 'List of deleted nodes (summary)' }),
    range: RangeSchema,
  })
  .meta({ description: 'List of deleted nodes' })

export type DeletedNodeSummaryList = z.infer<typeof DeletedNodeSummaryListSchema>

export const DeletedNodeVersionsListSchema = z
  .object({
    items: z.array(DeletedNodeSchema).meta({ description: 'List of deleted nodes' }),
    range: RangeSchema,
  })
  .meta({ description: 'List of deleted versions of nodes' })

export type DeletedNodeVersionsList = z.infer<typeof DeletedNodeVersionsListSchema>

export const DownloadShareSchema = z
  .object({
    accessKey: z.string().meta({ description: 'Share access key to generate secure link' }),
    classification: z
      .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
      .meta({
        description:
          '&#128679; Deprecated since v4.11.0\n\nClassification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\n(default: classification from parent room)',
      })
      .exactOptional(),
    cntDownloads: z
      .int32()
      .meta({ description: 'Downloads counter (incremented on each download)' }),
    createdAt: z.iso.datetime({ offset: true }).meta({ description: 'Creation date' }),
    createdBy: UserInfoSchema,
    dataUrl: z.string().meta({ description: 'Path to shared download node' }).exactOptional(),
    expireAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration date' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Share ID' }),
    internalNotes: z
      .string()
      .meta({ description: '&#128640; Since v4.11.0\n\nInternal notes' })
      .exactOptional(),
    isEncrypted: z
      .boolean()
      .meta({ description: 'Encrypted share\n\n(this only applies to shared files, not folders)' })
      .exactOptional(),
    isProtected: z
      .boolean()
      .meta({ description: 'Is share protected by password' })
      .exactOptional(),
    maxDownloads: z.int32().meta({ description: 'Max allowed downloads' }).exactOptional(),
    name: z.string().meta({ description: 'Alias name' }),
    nodeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Source node ID' }),
    nodePath: z.string().meta({ description: 'Path to shared download node' }).exactOptional(),
    nodeType: z.string().meta({ description: 'Node type' }).exactOptional(),
    notes: z.string().meta({ description: 'User notes' }).exactOptional(),
    notifyCreator: z
      .boolean()
      .meta({
        description: '&#128679; Deprecated since v4.20.0\n\nNotify creator on every download.',
        deprecated: true,
      }),
    recipients: z
      .string()
      .meta({
        description:
          '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient email addresses',
        deprecated: true,
      })
      .exactOptional(),
    showCreatorName: z
      .boolean()
      .meta({ description: 'Show creator first and last name.' })
      .exactOptional(),
    showCreatorUsername: z
      .boolean()
      .meta({ description: 'Show creator email address.' })
      .exactOptional(),
    smsRecipients: z
      .string()
      .meta({
        description: '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient MSISDNs',
        deprecated: true,
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Modification date' })
      .exactOptional(),
    updatedBy: UserInfoSchema.exactOptional(),
  })
  .meta({ description: 'Download Share information' })

export type DownloadShare = z.infer<typeof DownloadShareSchema>

export const DownloadShareLinkEmailSchema = z
  .object({
    body: z.string().meta({ description: 'Notification email content' }),
    receiverLanguage: z
      .string()
      .meta({ description: 'Language tag for messages to receiver' })
      .exactOptional(),
    recipients: z
      .array(z.string().meta({ description: 'List of recipient email addresses' }))
      .meta({ description: 'List of recipient email addresses' }),
  })
  .meta({ description: 'Request model for sending an email of a Download Share link' })

export type DownloadShareLinkEmail = z.infer<typeof DownloadShareLinkEmailSchema>

export const DownloadShareListSchema = z
  .object({
    items: z.array(DownloadShareSchema).meta({ description: 'List of Download Shares' }),
    range: RangeSchema,
  })
  .meta({ description: 'List of Download Shares' })

export type DownloadShareList = z.infer<typeof DownloadShareListSchema>

export const DownloadTokenGenerateResponseSchema = z
  .object({ downloadUrl: z.string().meta({ description: 'Download URL' }) })
  .meta({ description: 'Download URL' })

export type DownloadTokenGenerateResponse = z.infer<typeof DownloadTokenGenerateResponseSchema>

export const EmergencyMfaCodeResponseSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'Emergency TOTP code which can be used instead of standard TOTP code' }),
  })
  .meta({ description: 'Emergency TOTP code' })

export type EmergencyMfaCodeResponse = z.infer<typeof EmergencyMfaCodeResponseSchema>

export const EnableCustomerEncryptionRequestSchema = z
  .object({
    dataSpaceRescueKey: UserKeyPairContainerSchema,
    enableCustomerEncryption: z
      .boolean()
      .meta({ description: 'Set `true` to enable encryption for this customer' }),
  })
  .meta({ description: 'Request model for enabling customer encryption' })

export type EnableCustomerEncryptionRequest = z.infer<typeof EnableCustomerEncryptionRequestSchema>

export const EncryptRoomRequestSchema = z
  .object({
    dataRoomRescueKey: UserKeyPairContainerSchema.exactOptional(),
    isEncrypted: z.boolean().meta({ description: 'Encryption state' }),
    useDataSpaceRescueKey: z
      .boolean()
      .meta({ description: 'Use system emergency password (rescue key) for files in this room' })
      .exactOptional(),
  })
  .meta({ description: 'Request model for handling encryption settings for a room' })

export type EncryptRoomRequest = z.infer<typeof EncryptRoomRequestSchema>

export const EncryptionInfoSchema = z
  .object({
    dataSpaceKeyState: z
      .enum(['none', 'available', 'pending'])
      .meta({ description: 'DRACOON key state' }),
    roomKeyState: z.enum(['none', 'available', 'pending']).meta({ description: 'Room key state' }),
    userKeyState: z.enum(['none', 'available', 'pending']).meta({ description: 'User key state' }),
  })
  .meta({ description: 'Encryption states' })

export type EncryptionInfo = z.infer<typeof EncryptionInfoSchema>

export const EncryptionPasswordPoliciesSchema = z
  .object({
    characterRules: CharacterRulesSchema.exactOptional(),
    minLength: z
      .int32()
      .min(1)
      .max(1024)
      .meta({ description: 'Minimum number of characters a password must contain' })
      .exactOptional(),
    rejectKeyboardPatterns: z
      .boolean()
      .meta({
        description:
          'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
      })
      .exactOptional(),
    rejectUserInfo: z
      .boolean()
      .meta({
        description:
          'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Modification date' })
      .exactOptional(),
    updatedBy: UserInfoSchema.exactOptional(),
  })
  .meta({ description: 'Encryption password policies' })

export type EncryptionPasswordPolicies = z.infer<typeof EncryptionPasswordPoliciesSchema>

export const ErrorResponseSchema = z
  .object({
    code: z.int32().meta({ description: 'HTTP status code' }),
    debugInfo: z.string().meta({ description: 'Debug information' }).exactOptional(),
    errorCode: z.int32().meta({ description: 'Internal error code' }).exactOptional(),
    message: z.string().meta({ description: 'HTTP status code description' }),
  })
  .meta({ description: 'Error information' })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const EventTypeSchema = z
  .object({
    id: z.int32().meta({ description: 'ID' }),
    name: z.string().meta({ description: 'Name' }),
    usableCustomerAdminWebhook: z
      .boolean()
      .meta({ description: 'Usable as customer admin webhook' }),
    usableNodeWebhook: z.boolean().meta({ description: 'Usable as node webhook' }),
    usablePushNotification: z.boolean().meta({ description: 'Usable as push notification' }),
    usableTenantWebhook: z.boolean().meta({ description: 'Usable as tenant webhook' }),
  })
  .meta({ description: 'Event type information' })

export type EventType = z.infer<typeof EventTypeSchema>

export const EventTypeListSchema = z
  .object({ items: z.array(EventTypeSchema).meta({ description: 'List of event types' }) })
  .meta({ description: 'List of event types' })

export type EventTypeList = z.infer<typeof EventTypeListSchema>

export const EventlogConfigSchema = z
  .object({
    enabled: z.boolean().meta({ description: 'Is eventlog enabled?' }).exactOptional(),
    logIpEnabled: z
      .boolean()
      .meta({ description: 'Determines whether user’s IP address is logged.' })
      .exactOptional(),
    retentionPeriod: z
      .int32()
      .meta({
        description:
          'Retention period (in days) of event log entries.\n\nAfter that period, all entries are deleted.\n\nRecommended value: 7',
      })
      .exactOptional(),
  })
  .meta({ description: 'Eventlog settings' })

export type EventlogConfig = z.infer<typeof EventlogConfigSchema>

export const FailoverServerSchema = z
  .object({
    failoverEnabled: z.boolean().meta({ description: 'RADIUS Failover Server is active' }),
    failoverIpAddress: z
      .string()
      .meta({
        description: 'RADIUS Failover Server IP Address\n\nRequired if failover server is enabled.',
      }),
    failoverPort: z
      .int32()
      .meta({
        description: 'RADIUS Failover Server Port\n\nRequired if failover server is enabled.',
      }),
  })
  .meta({ description: 'Failover server information' })

export type FailoverServer = z.infer<typeof FailoverServerSchema>

export const FeatureSchema = z
  .object({
    featureId: z.int32().meta({ description: 'ID' }),
    featureName: z.string().meta({ description: 'Name' }),
    isAvailable: z.boolean().meta({ description: 'Is Available' }),
  })
  .meta({ description: 'Feature' })

export type Feature = z.infer<typeof FeatureSchema>

export const FeaturedOAuthClientSchema = z
  .object({
    isAvailable: z.boolean().meta({ description: 'Is Available' }),
    oauthClientName: z.string().exactOptional(),
  })
  .meta({ description: 'OAuthClientInfo' })

export type FeaturedOAuthClient = z.infer<typeof FeaturedOAuthClientSchema>

export const FileKeyContainerSchema = z
  .object({
    iv: z.string().meta({ description: 'Initial vector' }),
    key: z.string().meta({ description: 'Encryption key' }),
    tag: z
      .string()
      .meta({ description: 'Authentication tag\n\n(needed with authenticated encryption)' })
      .exactOptional(),
    version: z.string().meta({ description: 'Version' }),
  })
  .meta({ description: 'File key container' })

export type FileKeyContainer = z.infer<typeof FileKeyContainerSchema>

export const FileFileKeysSchema = z
  .object({
    fileKeyContainer: FileKeyContainerSchema.exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'File ID' })
      .exactOptional(),
  })
  .meta({ description: 'File key information' })

export type FileFileKeys = z.infer<typeof FileFileKeysSchema>

export const FileVersionSchema = z
  .object({
    deleted: z.boolean().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Node ID' }),
    name: z.string().meta({ description: 'Name' }),
    parentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Parent node ID (room or folder)' })
      .exactOptional(),
    referenceId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Reference ID. Identical across all versions of a file' }),
  })
  .meta({ description: 'List of File Versions' })

export type FileVersion = z.infer<typeof FileVersionSchema>

export const FileVersionListSchema = z
  .object({
    items: z.array(FileVersionSchema).meta({ description: 'List of file versions' }),
    range: RangeSchema,
  })
  .meta({ description: 'List of File Versions' })

export type FileVersionList = z.infer<typeof FileVersionListSchema>

export const FirstAdminUserSchema = z
  .object({
    authData: UserAuthDataSchema.exactOptional(),
    authMethods: z
      .array(UserAuthMethodSchema)
      .meta({
        description:
          '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
        deprecated: true,
      })
      .exactOptional(),
    email: z.string().meta({ description: 'Email ' }).exactOptional(),
    firstName: z.string().meta({ description: 'User first name' }),
    gender: z
      .string()
      .default('n')
      .meta({ description: '&#128679; Deprecated since v4.12.0\n\nGender', deprecated: true })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description: '&#128679; Deprecated since v4.7.0\n\nLanguage ID or ISO 639-1 code',
        deprecated: true,
      })
      .exactOptional(),
    lastName: z.string().meta({ description: 'User last name' }),
    login: z
      .string()
      .meta({
        description: '&#128679; Deprecated since v4.13.0\n\nUser login name',
        deprecated: true,
      })
      .exactOptional(),
    needsToChangePassword: z
      .boolean()
      .meta({
        description:
          '&#128679; Deprecated since v4.13.0\n\nDetermines whether user has to change his / her initial password.\n\nuse `authDate.mustChangePassword` instead',
        deprecated: true,
      })
      .exactOptional(),
    needsToChangeUserName: z
      .boolean()
      .default(false)
      .meta({
        description:
          '&#128679; Deprecated since v4.13.0\n\nIf `true`, the user must change the `userName` at the first login.',
        deprecated: true,
      })
      .exactOptional(),
    notifyUser: z
      .boolean()
      .meta({
        description:
          'Notify user about his new account\n\n* default: `true` for `basic` auth type\n\n* default: `false` for `active_directory`, `openid` and `radius` auth types',
      })
      .exactOptional(),
    password: z
      .string()
      .meta({
        description:
          '&#128679; Deprecated since v4.13.0\n\nAn initial password may be preset\n\nuse `authData` instead',
        deprecated: true,
      })
      .exactOptional(),
    phone: z.string().meta({ description: 'Phone number' }).exactOptional(),
    receiverLanguage: z.string().meta({ description: 'IETF language tag' }).exactOptional(),
    title: z
      .string()
      .meta({ description: '&#128679; Deprecated since v4.18.0\n\nJob title', deprecated: true })
      .exactOptional(),
    userName: z
      .string()
      .meta({ description: '&#128640; Since v4.13.0\n\nUsername' })
      .exactOptional(),
  })
  .meta({ description: 'First administrator user' })

export type FirstAdminUser = z.infer<typeof FirstAdminUserSchema>

export const GeneralSettingsSchema = z
  .object({
    authTokenRestrictions: AuthTokenRestrictionsSchema.exactOptional(),
    cryptoEnabled: z
      .boolean()
      .meta({
        description:
          'Activation status of client-side encryption.\n\nCan only be enabled once; disabling is not possible.',
      })
      .exactOptional(),
    emailNotificationButtonEnabled: z
      .boolean()
      .meta({ description: 'Enable email notification button' })
      .exactOptional(),
    eulaEnabled: z
      .boolean()
      .meta({ description: 'Each user has to confirm the EULA at first login.' })
      .exactOptional(),
    hideLoginInputFields: z
      .boolean()
      .meta({
        description:
          '&#128679; Deprecated since v4.42.0\n\nDefines if login fields should be hidden',
        deprecated: true,
      })
      .exactOptional(),
    mediaServerEnabled: z
      .boolean()
      .meta({
        description:
          '&#128679; Deprecated since v4.12.0\n\nDetermines if the media server is enabled',
        deprecated: true,
      })
      .exactOptional(),
    s3TagsEnabled: z
      .boolean()
      .meta({ description: '&#128640; Since v4.9.0\n\nDefines if S3 tags are enabled' })
      .exactOptional(),
    sharePasswordSmsEnabled: z
      .boolean()
      .meta({ description: 'Allow sending of share passwords via SMS' })
      .exactOptional(),
    useS3Storage: z
      .boolean()
      .meta({ description: 'Defines if S3 is used as storage backend' })
      .exactOptional(),
    weakPasswordEnabled: z
      .boolean()
      .meta({
        description:
          '&#128679; Deprecated since v4.14.0\n\nAllow weak password\n\n* A weak password has to fulfill the following criteria:\n\n   * is at least 8 characters long\n\n   * contains letters and numbers\n\n* A strong password has to fulfill the following criteria in addition:\n\n   * contains at least one special character\n\n   * contains upper and lower case characters\n\nPlease use `GET /system/config/policies/passwords` API to get configured password policies.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'General settings' })

export type GeneralSettings = z.infer<typeof GeneralSettingsSchema>

export const GeneralSettingsInfoSchema = z
  .object({
    authTokenRestrictions: AuthTokenRestrictionsSchema.exactOptional(),
    cryptoEnabled: z
      .boolean()
      .meta({
        description:
          'Activation status of client-side encryption.\n\nCan only be enabled once; disabling is not possible.',
      })
      .exactOptional(),
    emailNotificationButtonEnabled: z
      .boolean()
      .meta({ description: 'Enable email notification button' })
      .exactOptional(),
    eulaEnabled: z
      .boolean()
      .meta({ description: 'Each user has to confirm the EULA at first login.' })
      .exactOptional(),
    hideLoginInputFields: z
      .boolean()
      .meta({
        description:
          '&#128679; Deprecated since v4.42.0\n\nDefines if login fields should be hidden',
        deprecated: true,
      })
      .exactOptional(),
    homeRoomParentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '&#128640; Since v4.10.0\n\nHomeroom Parent ID', readOnly: true })
      .exactOptional(),
    homeRoomsActive: z
      .boolean()
      .meta({ description: '&#128640; Since v4.10.0\n\nHomerooms active', readOnly: true }),
    mediaServerEnabled: z
      .boolean()
      .meta({
        description:
          '&#128679; Deprecated since v4.12.0\n\nDetermines if the media server is enabled',
        deprecated: true,
      })
      .exactOptional(),
    s3TagsEnabled: z
      .boolean()
      .meta({ description: '&#128640; Since v4.9.0\n\nDefines if S3 tags are enabled' })
      .exactOptional(),
    sharePasswordSmsEnabled: z
      .boolean()
      .meta({ description: 'Allow sending of share passwords via SMS' })
      .exactOptional(),
    subscriptionPlan: z
      .int32()
      .meta({ description: '&#128640; Since v4.30.0\n\nSubscription Plan', readOnly: true }),
    useS3Storage: z
      .boolean()
      .meta({ description: 'Defines if S3 is used as storage backend' })
      .exactOptional(),
    weakPasswordEnabled: z
      .boolean()
      .meta({
        description:
          '&#128679; Deprecated since v4.14.0\n\nAllow weak password\n\n* A weak password has to fulfill the following criteria:\n\n   * is at least 8 characters long\n\n   * contains letters and numbers\n\n* A strong password has to fulfill the following criteria in addition:\n\n   * contains at least one special character\n\n   * contains upper and lower case characters\n\nPlease use `GET /system/config/policies/passwords` API to get configured password policies.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'General settings' })

export type GeneralSettingsInfo = z.infer<typeof GeneralSettingsInfoSchema>

export const GeneratePresignedUrlsRequestSchema = z
  .object({
    firstPartNumber: z
      .int32()
      .meta({
        description: 'First part number of a range of requested presigned URLs (for S3 it is: `1`)',
      }),
    lastPartNumber: z
      .int32()
      .meta({ description: 'Last part number of a range of requested presigned URLs' }),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          '`Content-Length` header size for each presigned URL (in bytes)\n\n*MUST* be >= 5 MB except the last part.',
      }),
  })
  .meta({ description: 'Request model for generating presigned URLs' })

export type GeneratePresignedUrlsRequest = z.infer<typeof GeneratePresignedUrlsRequestSchema>

export const RightSchema = z
  .object({
    description: z.string().meta({ description: 'Right description' }),
    id: z.int32().meta({ description: 'Unique identifier for the right' }),
    name: z.string().meta({ description: 'Right (unique) name' }),
  })
  .meta({ description: 'Right information' })

export type Right = z.infer<typeof RightSchema>

export const RoleSchema = z
  .object({
    description: z.string().meta({ description: 'Role description' }),
    id: z.int32().meta({ description: 'Unique identifier for the role' }),
    items: z
      .array(RightSchema)
      .meta({ description: 'List of reachable right over role' })
      .exactOptional(),
    name: z.string().meta({ description: 'Role (unique) name' }),
  })
  .meta({ description: 'Role information' })

export type Role = z.infer<typeof RoleSchema>

export const RoleListSchema = z
  .object({ items: z.array(RoleSchema).meta({ description: 'List of roles' }) })
  .meta({ description: 'List of roles' })

export type RoleList = z.infer<typeof RoleListSchema>

export const GroupSchema = z
  .object({
    cntUsers: z.int32().meta({ description: 'Amount of users' }),
    createdAt: z.iso.datetime({ offset: true }).meta({ description: 'Creation date' }),
    createdBy: UserInfoSchema,
    expireAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration date' })
      .exactOptional(),
    groupRoles: RoleListSchema.exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the group' }),
    name: z.string().meta({ description: 'Group name' }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Modification date' })
      .exactOptional(),
    updatedBy: UserInfoSchema.exactOptional(),
  })
  .meta({ description: 'Group information' })

export type Group = z.infer<typeof GroupSchema>

export const GroupIdsSchema = z
  .object({
    ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'List of group IDs' }),
      )
      .meta({ description: 'List of group IDs' }),
  })
  .meta({ description: 'Group IDs' })

export type GroupIds = z.infer<typeof GroupIdsSchema>

export const GroupInfoSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the group' }),
    name: z.string().meta({ description: 'Group name' }),
  })
  .meta({ description: 'Group information' })

export type GroupInfo = z.infer<typeof GroupInfoSchema>

export const GroupListSchema = z
  .object({
    items: z.array(GroupSchema).meta({ description: 'List of groups' }),
    range: RangeSchema,
  })
  .meta({ description: 'List of groups' })

export type GroupList = z.infer<typeof GroupListSchema>

export const GroupUserSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          '&#128679; Deprecated since v4.11.0\n\nDisplay name\n\nuse information from `UserInfo` instead to combine a display name',
        deprecated: true,
      }),
    email: z
      .string()
      .meta({
        description:
          '&#128679; Deprecated since v4.11.0\n\nEmail \n\nuse `email` from `UserInfo` instead',
        deprecated: true,
      }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          '&#128679; Deprecated since v4.11.0\n\nUnique identifier for the user\n\nuse `id` from `UserInfo` instead',
        deprecated: true,
      }),
    isMember: z
      .boolean()
      .meta({ description: 'Determines whether user is a member of the group or not' }),
    login: z
      .string()
      .meta({
        description: '&#128679; Deprecated since v4.11.0\n\nUser login name',
        deprecated: true,
      }),
    userInfo: UserInfoSchema,
  })
  .meta({ description: 'User information' })

export type GroupUser = z.infer<typeof GroupUserSchema>

export const GroupUserListSchema = z
  .object({
    items: z.array(GroupUserSchema).meta({ description: 'List of group-user mappings' }),
    range: RangeSchema,
  })
  .meta({ description: 'List of users' })

export type GroupUserList = z.infer<typeof GroupUserListSchema>

export const GuestUsersPoliciesConfigSchema = z
  .object({
    isInviteUsersEnabled: z
      .boolean()
      .meta({ description: 'Determines whether the invite of users to rooms is enabled.' }),
  })
  .meta({ description: 'Set of guest user policies' })

export type GuestUsersPoliciesConfig = z.infer<typeof GuestUsersPoliciesConfigSchema>

export const InfrastructurePropertiesSchema = z
  .object({
    isDracoonCloud: z
      .boolean()
      .meta({
        description:
          '&#128640; Since v4.21.0\n\nDetermines if the DRACOON Core is deployed in the cloud environment',
      })
      .exactOptional(),
    mediaServerConfigEnabled: z
      .boolean()
      .meta({ description: 'Determines if the media server is enabled' })
      .exactOptional(),
    s3DefaultRegion: z.string().meta({ description: 'Suggested S3 Region' }).exactOptional(),
    s3EnforceDirectUpload: z
      .boolean()
      .meta({ description: '&#128640; Since v4.15.0\n\nEnforce direct upload to S3' })
      .exactOptional(),
    smsConfigEnabled: z
      .boolean()
      .meta({ description: 'Allow sending of share passwords via SMS' })
      .exactOptional(),
    tenantUuid: z
      .string()
      .meta({ description: '&#128640; Since v4.21.0\n\nCurrent tenant UUID' })
      .exactOptional(),
  })
  .meta({ description: 'Infrastructure properties' })

export type InfrastructureProperties = z.infer<typeof InfrastructurePropertiesSchema>

export const LastAdminGroupRoomSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Room ID' }),
    name: z.string().meta({ description: 'Room name' }),
    parentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Parent room ID' })
      .exactOptional(),
    parentPath: z
      .string()
      .meta({ description: 'Parent node path\n\n`/` if node is a root node (room)' }),
  })
  .meta({ description: 'Room information' })

export type LastAdminGroupRoom = z.infer<typeof LastAdminGroupRoomSchema>

export const LastAdminGroupRoomListSchema = z
  .object({
    items: z.array(LastAdminGroupRoomSchema).meta({ description: 'List of last admin rooms' }),
  })
  .meta({ description: 'List of (last admin group) rooms' })

export type LastAdminGroupRoomList = z.infer<typeof LastAdminGroupRoomListSchema>

export const LastAdminUserRoomSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Room ID' }),
    lastAdminInGroup: z
      .boolean()
      .meta({
        description:
          'Determines whether user is last admin of a room due to being the last member of last admin group',
      }),
    lastAdminInGroupId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'ID of the last admin group where the user is the only remaining member\n\n(returned only if `lastAdminInGroup` is `true`)',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Room name' }),
    parentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Parent room ID' })
      .exactOptional(),
    parentPath: z
      .string()
      .meta({ description: 'Parent node path\n\n`/` if node is a root node (room)' }),
  })
  .meta({ description: 'Room information' })

export type LastAdminUserRoom = z.infer<typeof LastAdminUserRoomSchema>

export const LastAdminUserRoomListSchema = z
  .object({
    items: z.array(LastAdminUserRoomSchema).meta({ description: 'List of last admin rooms' }),
  })
  .meta({ description: 'List of (last admin user) rooms' })

export type LastAdminUserRoomList = z.infer<typeof LastAdminUserRoomListSchema>

export const LogEventSchema = z
  .object({
    attribute1: z.string().meta({ description: 'Attribute 1' }).exactOptional(),
    attribute2: z.string().meta({ description: 'Attribute 2' }).exactOptional(),
    attribute3: z.string().meta({ description: 'Attribute 3' }).exactOptional(),
    authParentSource: z.string().meta({ description: 'Auth parent source ID' }).exactOptional(),
    authParentTarget: z.string().meta({ description: 'Auth parent target ID' }).exactOptional(),
    customerId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the customer' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Event ID' }),
    message: z.string().meta({ description: 'Event description' }),
    objectId1: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Object ID 1' })
      .exactOptional(),
    objectId2: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Object ID 2' })
      .exactOptional(),
    objectName1: z.string().meta({ description: 'Object name 1' }).exactOptional(),
    objectName2: z.string().meta({ description: 'Object name 2' }).exactOptional(),
    objectType1: z.int32().meta({ description: 'Object type 1' }).exactOptional(),
    objectType2: z.int32().meta({ description: 'Object type 2' }).exactOptional(),
    operationId: z.int32().meta({ description: 'Operation type ID' }).exactOptional(),
    operationName: z.string().meta({ description: 'Operation name' }).exactOptional(),
    status: z
      .union([z.literal(0), z.literal(2)])
      .meta({ description: 'Operation status:\n\n* `0` - Success\n\n* `2` - Error' })
      .exactOptional(),
    time: z.iso.datetime({ offset: true }).meta({ description: 'Event timestamp' }),
    userClient: z.string().meta({ description: 'Client' }).exactOptional(),
    userId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the user' }),
    userIp: z.string().meta({ description: 'User IP' }).exactOptional(),
    userName: z.string().meta({ description: 'Username' }).exactOptional(),
  })
  .meta({ description: 'Log event information' })

export type LogEvent = z.infer<typeof LogEventSchema>

export const LogEventListSchema = z
  .object({
    items: z.array(LogEventSchema).meta({ description: 'List of log events' }),
    range: RangeSchema,
  })
  .meta({ description: 'List of log events' })

export type LogEventList = z.infer<typeof LogEventListSchema>

export const LogOperationSchema = z
  .object({
    id: z.int32().meta({ description: 'Operation type ID' }),
    isDeprecated: z
      .boolean()
      .meta({ description: 'Determines whether log operation is deprecated or not' }),
    name: z.string().meta({ description: 'Operation name' }),
  })
  .meta({ description: 'Log operation' })

export type LogOperation = z.infer<typeof LogOperationSchema>

export const LogOperationListSchema = z
  .object({
    operationList: z.array(LogOperationSchema).meta({ description: 'List of all log operations' }),
  })
  .meta({ description: 'List of log operations' })

export type LogOperationList = z.infer<typeof LogOperationListSchema>

export const PasswordExpirationSchema = z
  .object({
    enabled: z.boolean().meta({ description: 'Determines whether password expiration is enabled' }),
    maxPasswordAge: z
      .int32()
      .meta({ description: 'Maximum allowed password age (in days)' })
      .exactOptional(),
  })
  .meta({ description: 'Password expiration information' })

export type PasswordExpiration = z.infer<typeof PasswordExpirationSchema>

export const UserLockoutSchema = z
  .object({
    enabled: z.boolean().meta({ description: 'Determines whether user lockout is enabled' }),
    lockoutPeriod: z
      .int32()
      .meta({
        description:
          'Amount of minutes a user has to wait to make another login attempt after `maxNumberOfLoginFailures` has been exceeded',
      })
      .exactOptional(),
    maxNumberOfLoginFailures: z
      .int32()
      .meta({ description: 'Maximum allowed number of failed login attempts' })
      .exactOptional(),
  })
  .meta({ description: 'User lockout information' })

export type UserLockout = z.infer<typeof UserLockoutSchema>

export const LoginPasswordPoliciesSchema = z
  .object({
    characterRules: CharacterRulesSchema,
    minLength: z
      .int32()
      .min(1)
      .max(1024)
      .meta({ description: 'Minimum number of characters a password must contain' }),
    numberOfArchivedPasswords: z
      .int32()
      .min(1)
      .max(10)
      .meta({
        description:
          'Number of passwords to archive\n\n(must be between `0` and `10`; `0` means that password history is disabled)',
      }),
    passwordExpiration: PasswordExpirationSchema,
    rejectDictionaryWords: z
      .boolean()
      .meta({
        description: 'Determines whether a password must NOT contain word(s) from a dictionary',
      }),
    rejectKeyboardPatterns: z
      .boolean()
      .meta({
        description:
          'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
      }),
    rejectUserInfo: z
      .boolean()
      .meta({
        description:
          'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
      }),
    updatedAt: z.iso.datetime({ offset: true }).meta({ description: 'Modification date' }),
    updatedBy: UserInfoSchema,
    userLockout: UserLockoutSchema,
  })
  .meta({ description: 'Login password policies' })

export type LoginPasswordPolicies = z.infer<typeof LoginPasswordPoliciesSchema>

export const LoginRequestSchema = z
  .object({
    authType: z
      .enum(['basic', 'active_directory', 'radius'])
      .meta({ description: 'Authentication methods' })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description: '&#128679; Deprecated since v4.7.0\n\nLanguage ID or ISO 639-1 code',
        deprecated: true,
      })
      .exactOptional(),
    login: z
      .string()
      .meta({
        description: '&#128679; Deprecated since v4.7.0\n\nUser login name',
        deprecated: true,
      })
      .exactOptional(),
    password: z.string().meta({ description: 'Password' }),
    state: z
      .string()
      .meta({
        description:
          'For RADIUS Access-Challenge\n\nIf a `replyState` is returned, it must be included as `state` in the following request.',
      })
      .exactOptional(),
    token: z.string().meta({ description: 'RADIUS Token' }).exactOptional(),
    userName: z
      .string()
      .meta({ description: '&#128640; Since v4.13.0\n\nUsername' })
      .exactOptional(),
  })
  .meta({ description: 'User credentials' })

export type LoginRequest = z.infer<typeof LoginRequestSchema>

export const LoginResponseSchema = z
  .object({ token: z.string().meta({ description: 'Authentication token' }) })
  .meta({ description: 'Authentication token' })

export type LoginResponse = z.infer<typeof LoginResponseSchema>

export const MfaPoliciesConfigSchema = z
  .object({
    isMfaEnforced: z
      .boolean()
      .meta({ description: 'Determines whether multi-factor authentication is enforced' }),
  })
  .meta({ description: 'Set of multi-factor authentication policies' })

export type MfaPoliciesConfig = z.infer<typeof MfaPoliciesConfigSchema>

export const MfaSetupStatusSchema = z
  .object({
    createdAt: z.iso.datetime({ offset: true }).meta({ description: 'Creation date' }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID' }),
    mfaType: z
      .enum(['TOTP', 'EMERGENCY', 'U2F'])
      .meta({ description: 'Type of second factor authentication' }),
    name: z
      .string()
      .meta({
        description:
          'A name to identify the MFA setup by the user. Default is MFA-type followed by a number',
      }),
  })
  .meta({ description: 'Contains the save-to-send-out information of a MFA-setup' })

export type MfaSetupStatus = z.infer<typeof MfaSetupStatusSchema>

export const MfaTotpConfirmationRequestSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'ID' }),
  otp: z.string().meta({ description: 'Generated valid OTP' }),
})

export type MfaTotpConfirmationRequest = z.infer<typeof MfaTotpConfirmationRequestSchema>

export const UserIdFileIdItemSchema = z
  .object({
    fileId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'File ID' })
      .exactOptional(),
    userId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the user' })
      .exactOptional(),
  })
  .meta({ description: 'User ID and file ID mapping' })

export type UserIdFileIdItem = z.infer<typeof UserIdFileIdItemSchema>

export const UserUserPublicKeySchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the user' })
      .exactOptional(),
    publicKeyContainer: PublicKeyContainerSchema.exactOptional(),
  })
  .meta({ description: 'Public key information' })

export type UserUserPublicKey = z.infer<typeof UserUserPublicKeySchema>

export const MissingKeysResponseSchema = z
  .object({
    files: z.array(FileFileKeysSchema).meta({ description: 'List of file keys' }).exactOptional(),
    items: z
      .array(UserIdFileIdItemSchema)
      .meta({ description: 'List of user ID and file ID mappings' })
      .exactOptional(),
    range: RangeSchema.exactOptional(),
    users: z
      .array(UserUserPublicKeySchema)
      .meta({ description: 'List of user public keys' })
      .exactOptional(),
  })
  .meta({ description: 'Missing keys information' })

export type MissingKeysResponse = z.infer<typeof MissingKeysResponseSchema>

export const MoveNodeSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Source node ID' }),
    name: z.string().meta({ description: 'New node name' }).exactOptional(),
    timestampCreation: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
      })
      .exactOptional(),
    timestampModification: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
      })
      .exactOptional(),
  })
  .meta({ description: 'Moved node information' })

export type MoveNode = z.infer<typeof MoveNodeSchema>

export const MoveNodesRequestSchema = z
  .object({
    items: z
      .array(MoveNodeSchema)
      .meta({ description: 'List of nodes to be moved' })
      .exactOptional(),
    keepShareLinks: z
      .boolean()
      .default(false)
      .meta({ description: 'Preserve Download Share Links and point them to the new node.' })
      .exactOptional(),
    nodeIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Node IDs\n\nPlease use `items` instead.', deprecated: true }),
      )
      .meta({
        description: '&#128679; Deprecated since v4.5.0\n\nNode IDs\n\nPlease use `items` instead.',
        deprecated: true,
      })
      .exactOptional(),
    resolutionStrategy: z
      .enum(['autorename', 'overwrite', 'fail'])
      .default('autorename')
      .meta({
        description:
          'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request model for moving nodes' })

export type MoveNodesRequest = z.infer<typeof MoveNodesRequestSchema>

export const NewCustomerRequestSchema = z
  .object({
    activationCode: z
      .string()
      .meta({
        description:
          '&#128679; Deprecated since v4.8.0\n\nCustomer activation code string:\n\n* valid only for types `free` and `demo`\n\n* for `pay` customers it is empty',
        deprecated: true,
      })
      .exactOptional(),
    companyName: z.string().meta({ description: 'Company name' }).exactOptional(),
    customerAttributes: CustomerAttributesSchema.exactOptional(),
    customerContractType: z.enum(['demo', 'free', 'pay']).meta({ description: 'Customer type' }),
    firstAdminUser: FirstAdminUserSchema,
    isLocked: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
      })
      .exactOptional(),
    lockStatus: z
      .boolean()
      .default(false)
      .meta({
        description:
          '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
        deprecated: true,
      })
      .exactOptional(),
    providerCustomerId: z.string().meta({ description: 'Provider customer ID' }).exactOptional(),
    quotaMax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Maximal disc space which can be allocated by customer in bytes. -1 for unlimited',
      }),
    trialDays: z
      .int32()
      .meta({
        description:
          'Number of days left for trial period (relevant only for type `demo`)\n\n(not used)',
      })
      .exactOptional(),
    userMax: z.int32().meta({ description: 'Maximal number of users' }),
    webhooksMax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '&#128640; Since v4.19.0\n\nMaximal number of webhooks' })
      .exactOptional(),
  })
  .meta({ description: 'Request model for creating a customer' })

export type NewCustomerRequest = z.infer<typeof NewCustomerRequestSchema>

export const NewCustomerResponseSchema = z
  .object({
    activationCode: z
      .string()
      .meta({
        description:
          '&#128679; Deprecated since v4.8.0\n\nCustomer activation code string:\n\n* valid only for types `free` and `demo`\n\n* for `pay` customers it is empty',
        deprecated: true,
      })
      .exactOptional(),
    companyName: z.string().meta({ description: 'Company name' }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation date' })
      .exactOptional(),
    customerAttributes: CustomerAttributesSchema.exactOptional(),
    customerContractType: z.enum(['demo', 'free', 'pay']).meta({ description: 'Customer type' }),
    customerUuid: z.string().meta({ description: '&#128640; Since v4.21.0\n\nCustomer UUID' }),
    firstAdminUser: FirstAdminUserSchema,
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the customer' })
      .exactOptional(),
    isLocked: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
      })
      .exactOptional(),
    lockStatus: z
      .boolean()
      .default(false)
      .meta({
        description:
          '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
        deprecated: true,
      }),
    providerCustomerId: z.string().meta({ description: 'Provider customer ID' }).exactOptional(),
    quotaMax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Maximal disc space which can be allocated by customer in bytes. -1 for unlimited',
      }),
    trialDays: z
      .int32()
      .meta({
        description:
          'Number of days left for trial period (relevant only for type `demo`)\n\n(not used)',
      })
      .exactOptional(),
    userMax: z.int32().meta({ description: 'Maximal number of users' }),
    webhooksMax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '&#128640; Since v4.19.0\n\nMaximal number of webhooks' })
      .exactOptional(),
  })
  .meta({ description: 'Customer information' })

export type NewCustomerResponse = z.infer<typeof NewCustomerResponseSchema>

type NodeType = {
  authParentId?: number
  branchVersion?: number
  children?: NodeType[]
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
  createdBy?: z.infer<typeof UserInfoSchema>
  encryptionInfo?: z.infer<typeof EncryptionInfoSchema>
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
  permissions?: z.infer<typeof NodePermissionsSchema>
  quota?: number
  recycleBinRetentionPeriod?: number
  referenceId?: number
  size?: number
  timestampCreation?: string
  timestampModification?: string
  type: 'room' | 'folder' | 'file'
  updatedAt?: string
  updatedBy?: z.infer<typeof UserInfoSchema>
}

export const NodeSchema: z.ZodType<NodeType> = z
  .object({
    authParentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '&#128640; Since v4.15.0\n\nAuth parent room ID' })
      .exactOptional(),
    branchVersion: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Version of last change in this node or a node further down the tree.' })
      .exactOptional(),
    children: z
      .array(z.lazy(() => NodeSchema))
      .meta({
        description:
          '&#128679; Deprecated since v4.10.0\n\nChild nodes list (if requested)\n\n(for rooms / folders only)',
        deprecated: true,
      })
      .exactOptional(),
    classification: z
      .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
      .meta({
        description:
          'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential',
      })
      .exactOptional(),
    cntChildren: z
      .int32()
      .meta({
        description:
          '&#128679; Deprecated since v4.11.0\n\nNumber of direct children\n\n(no recursion; for rooms / folders only)',
        deprecated: true,
      })
      .exactOptional(),
    cntComments: z
      .int32()
      .meta({ description: 'Returns the number of comments of this node.' })
      .exactOptional(),
    cntDeletedVersions: z
      .int32()
      .meta({
        description:
          'Number of deleted versions of this file / folder\n\n(for rooms / folders only)',
      })
      .exactOptional(),
    cntDownloadShares: z
      .int32()
      .meta({ description: 'Returns the number of Download Shares of this node.' })
      .exactOptional(),
    cntFiles: z
      .int32()
      .meta({
        description:
          '&#128640; Since v4.11.0\n\nAmount of direct child files where this node is the parent node\n\n(no recursion; for rooms / folders only)',
      })
      .exactOptional(),
    cntFolders: z
      .int32()
      .meta({
        description:
          '&#128640; Since v4.11.0\n\nAmount of direct child folders where this node is the parent node\n\n(no recursion; for rooms / folders only)',
      })
      .exactOptional(),
    cntRooms: z
      .int32()
      .meta({
        description:
          '&#128640; Since v4.11.0\n\nAmount of direct child rooms where this node is the parent node\n\n(no recursion; for rooms only)',
      })
      .exactOptional(),
    cntUploadShares: z
      .int32()
      .meta({ description: 'Returns the number of Upload Shares of this node.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation date' })
      .exactOptional(),
    createdBy: UserInfoSchema.exactOptional(),
    encryptionInfo: EncryptionInfoSchema.exactOptional(),
    expireAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration date' })
      .exactOptional(),
    fileType: z
      .string()
      .meta({ description: 'File type / extension (for files only)' })
      .exactOptional(),
    hasActivitiesLog: z
      .boolean()
      .default(true)
      .meta({ description: 'Is activities log active (for rooms only)' })
      .exactOptional(),
    hash: z.string().meta({ description: 'MD5 hash of file' }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Node ID' }),
    inheritPermissions: z
      .boolean()
      .meta({
        description:
          'Inherit permissions from parent room\n\n(default: `false` if `parentId` is `0`; otherwise: `true`)',
      })
      .exactOptional(),
    isBrowsable: z
      .boolean()
      .meta({
        description:
          '&#128640; Since v4.11.0\n\nDetermines whether node is browsable by client (for rooms only)',
      })
      .exactOptional(),
    isEncrypted: z.boolean().meta({ description: 'Encryption state' }).exactOptional(),
    isFavorite: z
      .boolean()
      .meta({ description: 'Node is marked as favorite (for rooms / folders only)' })
      .exactOptional(),
    mediaToken: z.string().meta({ description: 'Media server media token' }).exactOptional(),
    mediaType: z.string().meta({ description: 'File media type (for files only)' }).exactOptional(),
    name: z.string().meta({ description: 'Name' }),
    notes: z.string().meta({ description: 'User notes' }).exactOptional(),
    parentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Parent node ID (room or folder)' })
      .exactOptional(),
    parentPath: z
      .string()
      .meta({ description: 'Parent node path\n\n`/` if node is a root node (room)' })
      .exactOptional(),
    permissions: NodePermissionsSchema.exactOptional(),
    quota: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Quota in byte' })
      .exactOptional(),
    recycleBinRetentionPeriod: z
      .int32()
      .min(0)
      .max(9999)
      .meta({ description: 'Retention period for deleted nodes in days' })
      .exactOptional(),
    referenceId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          '&#128640; Since v4.37.0\n\nReference ID. Identical across all versions of a file',
      })
      .exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Node size in byte' })
      .exactOptional(),
    timestampCreation: z.iso
      .datetime({ offset: true })
      .meta({
        description: '&#128640; Since v4.22.0\n\nTime the node was created on external file system',
      })
      .exactOptional(),
    timestampModification: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system',
      })
      .exactOptional(),
    type: z.enum(['room', 'folder', 'file']).meta({ description: 'Node type' }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Modification date' })
      .exactOptional(),
    updatedBy: UserInfoSchema.exactOptional(),
  })
  .meta({ description: 'Node information (Node can be a room, folder or file)' })

export type Node = z.infer<typeof NodeSchema>

export const NodeListSchema = z
  .object({ items: z.array(NodeSchema).meta({ description: 'List of nodes' }), range: RangeSchema })
  .meta({ description: 'List of nodes' })

export type NodeList = z.infer<typeof NodeListSchema>

export const NodeParentSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Node ID' }),
    name: z.string().meta({ description: 'Node name' }),
    parentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Parent node ID (room or folder)' })
      .exactOptional(),
    type: z.string().meta({ description: 'Node type' }),
  })
  .meta({ description: 'Parent node' })

export type NodeParent = z.infer<typeof NodeParentSchema>

export const NodeParentListSchema = z
  .object({
    items: z.array(NodeParentSchema).meta({ description: 'List of node parents' }).exactOptional(),
  })
  .meta({ description: 'List of parent nodes' })

export type NodeParentList = z.infer<typeof NodeParentListSchema>

export const NotificationChannelSchema = z
  .object({
    frequency: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Channel frequency (aggregation window size in minutes)' }),
    id: z.int32().meta({ description: 'Channel ID' }),
    isEnabled: z.boolean().meta({ description: 'Determines whether channel is enabled' }),
    name: z.string().meta({ description: 'Name' }),
    type: z.string().meta({ description: 'Channel type (only `EMAIL` available at the moment)' }),
  })
  .meta({ description: 'Notification channel information' })

export type NotificationChannel = z.infer<typeof NotificationChannelSchema>

export const NotificationChannelActivationRequestSchema = z
  .object({
    channelId: z.int32().meta({ description: 'Channel ID' }),
    isEnabled: z.boolean().meta({ description: 'Determines whether channel is enabled' }),
  })
  .meta({ description: 'Request model for switching notification channel status' })

export type NotificationChannelActivationRequest = z.infer<
  typeof NotificationChannelActivationRequestSchema
>

export const NotificationChannelListSchema = z
  .object({
    items: z
      .array(NotificationChannelSchema)
      .meta({ description: 'List of notification channels' }),
  })
  .meta({ description: 'List of notification channels' })

export type NotificationChannelList = z.infer<typeof NotificationChannelListSchema>

export const NotificationConfigSchema = z
  .object({
    channelIds: z
      .array(z.int32().meta({ description: 'List of notification channel IDs' }))
      .meta({ description: 'List of notification channel IDs' }),
    eventTypeName: z.string().meta({ description: 'Event type name' }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Notification configuration ID' }),
    scopeId: z.int32().meta({ description: 'Scope ID' }),
  })
  .meta({ description: 'Notification configuration information' })

export type NotificationConfig = z.infer<typeof NotificationConfigSchema>

export const NotificationConfigChangeRequestSchema = z
  .object({
    channelIds: z
      .array(
        z
          .int32()
          .meta({
            description:
              'List of notification channel IDs.\n\nLeave empty to disable notifications.',
          }),
      )
      .meta({
        description: 'List of notification channel IDs.\n\nLeave empty to disable notifications.',
      }),
  })
  .meta({ description: 'Request model for updating notification configuration' })

export type NotificationConfigChangeRequest = z.infer<typeof NotificationConfigChangeRequestSchema>

export const NotificationConfigListSchema = z
  .object({
    items: z
      .array(NotificationConfigSchema)
      .meta({ description: 'List of notification configurations' }),
  })
  .meta({ description: 'List of notification configurations' })

export type NotificationConfigList = z.infer<typeof NotificationConfigListSchema>

export const NotificationScopeSchema = z
  .object({
    id: z.int32().meta({ description: 'Scope ID' }),
    name: z.string().meta({ description: 'Name' }),
  })
  .meta({ description: 'Notification scope information' })

export type NotificationScope = z.infer<typeof NotificationScopeSchema>

export const NotificationScopeListSchema = z
  .object({
    items: z.array(NotificationScopeSchema).meta({ description: 'List of notification scopes' }),
  })
  .meta({ description: 'List of notification scopes' })

export type NotificationScopeList = z.infer<typeof NotificationScopeListSchema>

export const OAuthApprovalSchema = z
  .object({
    clientId: z.string().meta({ description: 'ID of the OAuth client' }),
    clientName: z
      .string()
      .meta({ description: 'Name, which is shown at the client configuration and authorization.' }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration date of the approval' })
      .exactOptional(),
  })
  .meta({ description: 'OAuth client approval information' })

export type OAuthApproval = z.infer<typeof OAuthApprovalSchema>

export const OAuthAuthorizationSchema = z
  .object({
    clientId: z.string().meta({ description: 'ID of the OAuth client' }),
    clientName: z
      .string()
      .meta({ description: 'Name, which is shown at the client configuration and authorization.' }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: '&#128640; Since v4.13.0\n\nCreation date of the authorization' })
      .exactOptional(),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration date of the authorization' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '&#128640; Since v4.12.0\n\nID of the OAuth authorization' })
      .exactOptional(),
    isCurrentAuthorization: z
      .boolean()
      .meta({
        description:
          '&#128640; Since v4.25.0\n\nDetermines whether authorization matches the one from Authorization Header',
      })
      .exactOptional(),
    isStandard: z
      .boolean()
      .meta({
        description: '&#128640; Since v4.12.0\n\nDetermines whether client is a standard client.',
      })
      .exactOptional(),
    usedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '&#128640; Since v4.13.0\n\nUsage date of the authorization\n\n(Time of last usage.)',
      })
      .exactOptional(),
    userAgentCategory: z
      .enum(['browser', 'native', 'unknown'])
      .meta({ description: '&#128640; Since v4.12.0\n\nUser agent category.' }),
    userAgentInfo: z
      .string()
      .meta({ description: '&#128640; Since v4.12.0\n\nUser agent info.' })
      .exactOptional(),
    userAgentOs: z
      .string()
      .meta({ description: '&#128640; Since v4.12.0\n\nUser agent OS.' })
      .exactOptional(),
    userAgentType: z
      .string()
      .meta({ description: '&#128640; Since v4.12.0\n\nUser agent type.' })
      .exactOptional(),
  })
  .meta({ description: 'OAuth authorization' })

export type OAuthAuthorization = z.infer<typeof OAuthAuthorizationSchema>

export const OAuthClientSchema = z
  .object({
    accessTokenValidity: z
      .int32()
      .meta({ description: 'Validity of the access token in seconds.' })
      .exactOptional(),
    approvalValidity: z
      .int32()
      .meta({
        description: '&#128640; Since v4.22.0\n\nValidity of the approval interval in seconds.',
      })
      .exactOptional(),
    clientId: z.string().meta({ description: 'ID of the OAuth client' }),
    clientName: z
      .string()
      .meta({ description: 'Name, which is shown at the client configuration and authorization.' })
      .exactOptional(),
    clientSecret: z
      .string()
      .meta({ description: 'Secret, which client uses at authentication.' })
      .exactOptional(),
    clientType: z
      .enum(['confidential', 'public'])
      .meta({ description: 'Determines whether client is a confidential or public client.' })
      .exactOptional(),
    grantTypes: z
      .union([
        z.literal('authorization_code'),
        z.literal('client_credentials'),
        z.literal('implicit'),
        z.literal('password'),
        z.literal('refresh_token'),
      ])
      .meta({
        description:
          'Authorized grant types\n\n* `authorization_code`\n\n* `implicit`\n\n* `password`\n\n* `client_credentials`\n\n* `refresh_token`\n\n\n\ncf. [RFC 6749](https://tools.ietf.org/html/rfc6749)',
      }),
    isEnabled: z
      .boolean()
      .meta({ description: 'Determines whether client is enabled.' })
      .exactOptional(),
    isExternal: z
      .boolean()
      .meta({ description: 'Determines whether client is an external client.' })
      .exactOptional(),
    isStandard: z
      .boolean()
      .meta({ description: 'Determines whether client is a standard client.' })
      .exactOptional(),
    redirectUris: z
      .array(
        z
          .string()
          .meta({ description: 'URIs, to which a user is redirected after authorization.' }),
      )
      .meta({ description: 'URIs, to which a user is redirected after authorization.' })
      .exactOptional(),
    refreshTokenValidity: z
      .int32()
      .meta({ description: 'Validity of the refresh token in seconds.' })
      .exactOptional(),
  })
  .meta({ description: 'OAuth client information' })

export type OAuthClient = z.infer<typeof OAuthClientSchema>

export const OpenIdProviderSchema = z
  .object({
    id: z.int32().meta({ description: 'ID' }),
    isGlobalAvailable: z.boolean().meta({ description: 'Is available for all customers' }),
    issuer: z
      .string()
      .meta({ description: 'Issuer identifier of the IDP\n\nThe value is a case sensitive URL.' }),
    mappingClaim: z
      .string()
      .meta({ description: 'Name of the claim which is used for the user mapping.' }),
    name: z.string().meta({ description: 'Name of the IDP' }),
    userManagementUrl: z
      .string()
      .meta({ description: 'URL of the user management UI.\n\nUse empty string to remove.' })
      .exactOptional(),
  })
  .meta({ description: 'OpenID Connect provider information' })

export type OpenIdProvider = z.infer<typeof OpenIdProviderSchema>

export const OpenIdAuthInfoSchema = z
  .object({
    items: z
      .array(OpenIdProviderSchema)
      .meta({ description: 'List of available OpenID Connect identity providers' }),
  })
  .meta({ description: 'List of OpenID Connect providers' })

export type OpenIdAuthInfo = z.infer<typeof OpenIdAuthInfoSchema>

export const OpenIdIdpConfigSchema = z
  .object({
    authorizationEndPointUrl: z
      .string()
      .meta({ description: 'URL of the authorization endpoint' })
      .exactOptional(),
    clientId: z.string().meta({ description: 'ID of the OpenID client' }).exactOptional(),
    clientSecret: z
      .string()
      .meta({ description: 'Secret, which client uses at authentication.' })
      .exactOptional(),
    fallbackMappingClaim: z
      .string()
      .meta({ description: 'Name of the claim which is used for the user mapping fallback.' })
      .exactOptional(),
    flow: z
      .enum(['authorization_code', 'hybrid'])
      .meta({ description: '&#128640; Since v4.11.0\n\nFlow, which is used at authentication' })
      .exactOptional(),
    id: z.int32().meta({ description: 'ID' }),
    issuer: z
      .string()
      .meta({ description: 'Issuer identifier of the IDP\n\nThe value is a case sensitive URL.' })
      .exactOptional(),
    jwksEndPointUrl: z.string().meta({ description: 'URL of the JWKS endpoint' }).exactOptional(),
    mappingClaim: z
      .string()
      .meta({ description: 'Name of the claim which is used for the user mapping.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the IDP' }).exactOptional(),
    pkceChallengeMethod: z
      .string()
      .meta({
        description:
          'PKCE code challenge method.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
      })
      .exactOptional(),
    pkceEnabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Determines whether PKCE is enabled.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
      })
      .exactOptional(),
    redirectUris: z
      .array(
        z
          .string()
          .meta({ description: 'URIs, to which a user is redirected after authorization.' }),
      )
      .meta({ description: 'URIs, to which a user is redirected after authorization.' })
      .exactOptional(),
    scopes: z
      .array(
        z
          .string()
          .meta({
            description:
              'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
          }),
      )
      .meta({
        description:
          'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
      })
      .exactOptional(),
    tokenEndPointUrl: z.string().meta({ description: 'URL of the token endpoint' }).exactOptional(),
    userImportEnabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
      })
      .exactOptional(),
    userImportGroup: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
      })
      .exactOptional(),
    userInfoEndPointUrl: z
      .string()
      .meta({ description: 'URL of the user info endpoint' })
      .exactOptional(),
    userInfoSource: z
      .enum(['user_info_endpoint', 'id_token'])
      .meta({
        description:
          '&#128640; Since v4.23.0\n\nSource, which is used to get user information at the import or update of a user.',
      })
      .exactOptional(),
    userManagementUrl: z
      .string()
      .meta({ description: 'URL of the user management UI.\n\nUse empty string to remove.' })
      .exactOptional(),
    userUpdateEnabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Determines if the DRACOON account is updated with data from AD / IDP.\n\nFor OpenID Connect, the scopes `email` and `profile` are needed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'OpenID Connect IDP configuration' })

export type OpenIdIdpConfig = z.infer<typeof OpenIdIdpConfigSchema>

export const SharesPasswordPoliciesSchema = z
  .object({
    characterRules: CharacterRulesSchema.exactOptional(),
    minLength: z
      .int32()
      .min(1)
      .max(1024)
      .meta({ description: 'Minimum number of characters a password must contain' })
      .exactOptional(),
    rejectDictionaryWords: z
      .boolean()
      .meta({
        description: 'Determines whether a password must NOT contain word(s) from a dictionary',
      })
      .exactOptional(),
    rejectKeyboardPatterns: z
      .boolean()
      .meta({
        description:
          'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
      })
      .exactOptional(),
    rejectUserInfo: z
      .boolean()
      .meta({
        description:
          'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Modification date' })
      .exactOptional(),
    updatedBy: UserInfoSchema.exactOptional(),
  })
  .meta({ description: 'Shares password policies' })

export type SharesPasswordPolicies = z.infer<typeof SharesPasswordPoliciesSchema>

export const PasswordPoliciesConfigSchema = z
  .object({
    encryptionPasswordPolicies: EncryptionPasswordPoliciesSchema.exactOptional(),
    loginPasswordPolicies: LoginPasswordPoliciesSchema.exactOptional(),
    sharesPasswordPolicies: SharesPasswordPoliciesSchema.exactOptional(),
  })
  .meta({ description: 'Set of password policies' })

export type PasswordPoliciesConfig = z.infer<typeof PasswordPoliciesConfigSchema>

export const ViolatedPasswordPolicySchema = z
  .object({
    message: z.string().meta({ description: 'Message from password validator' }).exactOptional(),
    name: z.string().meta({ description: 'Name of the violated password policy' }).exactOptional(),
  })
  .meta({ description: 'Violated password policy information' })

export type ViolatedPasswordPolicy = z.infer<typeof ViolatedPasswordPolicySchema>

export const PasswordPolicyViolationResponseSchema = z
  .object({
    code: z.int32().meta({ description: 'HTTP status code' }),
    debugInfo: z.string().meta({ description: 'Debug information' }).exactOptional(),
    errorCode: z.int32().meta({ description: 'Internal error code' }).exactOptional(),
    message: z.string().meta({ description: 'HTTP status code description' }),
    violatedPasswordPolicies: z
      .array(ViolatedPasswordPolicySchema)
      .meta({ description: 'List of violated password policies' })
      .exactOptional(),
  })
  .meta({ description: 'List of violated password policies' })

export type PasswordPolicyViolationResponse = z.infer<typeof PasswordPolicyViolationResponseSchema>

export const PendingAssignmentSchema = z
  .object({
    groupId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the group' }),
    roomId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Room ID' }),
    roomName: z.string().meta({ description: 'Room name' }),
    state: z
      .enum(['ACCEPTED', 'DENIED', 'WAITING'])
      .meta({ description: 'Acceptance state:\n\n* `ACCEPTED`\n\n* `WAITING`\n\n* `DENIED`' }),
    userId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the user' }),
  })
  .meta({ description: 'Pending assignment information' })

export type PendingAssignment = z.infer<typeof PendingAssignmentSchema>

export const PendingGroupDataSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Unique identifier for the group\n\nuse `id` from `GroupInfo` instead',
      }),
    name: z.string().meta({ description: 'Group name\n\nuse `name` from `GroupInfo` instead' }),
  })
  .meta({ description: 'Pending group information', deprecated: true })

export type PendingGroupData = z.infer<typeof PendingGroupDataSchema>

export const PendingUserDataSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'Display name\n\nuse information from `UserInfo` instead to combine a display name',
      }),
    email: z.string().meta({ description: 'Email \n\nuse `email` from `UserInfo` instead' }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the user' }),
    login: z.string().meta({ description: 'User login name' }),
  })
  .meta({ description: 'Pending user information', deprecated: true })

export type PendingUserData = z.infer<typeof PendingUserDataSchema>

export const PendingAssignmentDataSchema = z
  .object({
    groupInfo: GroupInfoSchema,
    pendingGroupData: PendingGroupDataSchema,
    pendingUserData: PendingUserDataSchema,
    roomId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Room ID' }),
    roomName: z.string().meta({ description: 'Room name' }),
    state: z
      .enum(['ACCEPTED', 'DENIED', 'WAITING'])
      .meta({ description: 'Acceptance state:\n\n* `ACCEPTED`\n\n* `WAITING`\n\n* `DENIED`' }),
    userInfo: UserInfoSchema,
  })
  .meta({ description: 'Pending assignment information' })

export type PendingAssignmentData = z.infer<typeof PendingAssignmentDataSchema>

export const PendingAssignmentListSchema = z
  .object({
    items: z
      .array(PendingAssignmentDataSchema)
      .meta({ description: 'List of pending assignment information' }),
    range: RangeSchema.exactOptional(),
  })
  .meta({ description: 'List of pending assignments' })

export type PendingAssignmentList = z.infer<typeof PendingAssignmentListSchema>

export const PendingAssignmentsRequestSchema = z
  .object({
    items: z.array(PendingAssignmentSchema).meta({ description: 'List of pending assignments' }),
  })
  .meta({ description: 'Request model for handling pending assignments' })

export type PendingAssignmentsRequest = z.infer<typeof PendingAssignmentsRequestSchema>

export const PresignedUrlSchema = z
  .object({
    partNumber: z.int32().meta({ description: 'Corresponding part number' }),
    url: z.string().meta({ description: 'S3 presigned URL' }),
  })
  .meta({ description: 'Presigned URL information' })

export type PresignedUrl = z.infer<typeof PresignedUrlSchema>

export const PresignedUrlListSchema = z
  .object({ urls: z.array(PresignedUrlSchema).meta({ description: 'List of S3 presigned URLs' }) })
  .meta({ description: 'List of generated presigned URLs' })

export type PresignedUrlList = z.infer<typeof PresignedUrlListSchema>

export const ProductPackageResponseSchema = z
  .object({
    clients: z.array(FeaturedOAuthClientSchema).meta({ description: 'OAuth Client Information' }),
    features: z.array(FeatureSchema).meta({ description: 'Features' }),
    productPackageId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID' }),
    productPackageName: z.string().meta({ description: 'Name' }),
  })
  .meta({ description: 'ProductPackageResponse' })

export type ProductPackageResponse = z.infer<typeof ProductPackageResponseSchema>

export const ProductPackageResponseListSchema = z
  .object({ packages: z.array(ProductPackageResponseSchema).meta({ description: 'Packages' }) })
  .meta({ description: 'ProductPackageResponseList' })

export type ProductPackageResponseList = z.infer<typeof ProductPackageResponseListSchema>

export const ProfileAttributesSchema = z
  .object({
    items: z.array(KeyValueEntrySchema).meta({ description: 'List of key-value pairs' }),
    range: RangeSchema,
  })
  .meta({ description: 'User profile attributes' })

export type ProfileAttributes = z.infer<typeof ProfileAttributesSchema>

export const ProfileAttributesRequestSchema = z
  .object({ items: z.array(KeyValueEntrySchema).meta({ description: 'List of key-value pairs' }) })
  .meta({ description: 'Request model for setting user profile attributes' })

export type ProfileAttributesRequest = z.infer<typeof ProfileAttributesRequestSchema>

export const PublicDownloadShareSchema = z
  .object({
    createdAt: z.iso.datetime({ offset: true }).meta({ description: 'Creation date' }),
    creatorName: z.string().meta({ description: 'Creator name' }),
    creatorUsername: z.string().meta({ description: 'Creator username' }).exactOptional(),
    expireAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration date' })
      .exactOptional(),
    fileKey: FileKeySchema.exactOptional(),
    fileName: z.string().meta({ description: 'File name' }),
    hasDownloadLimit: z
      .boolean()
      .meta({
        description:
          '&#128640; Since v4.11.0\n\nDetermines whether Download Share has a limit for amount of downloads',
      }),
    isEncrypted: z.boolean().meta({ description: 'Encryption state' }).exactOptional(),
    isProtected: z.boolean().meta({ description: 'Is share protected by password' }),
    limitReached: z.boolean().meta({ description: 'Downloads limit reached' }),
    mediaType: z
      .string()
      .meta({
        description:
          '&#128640; Since v4.11.0\n\n* `application/zip` (for folders and rooms)\n\n* actual file media type (for files only)',
      }),
    name: z.string().meta({ description: 'Share display name (alias name)' }).exactOptional(),
    notes: z.string().meta({ description: 'User notes' }).exactOptional(),
    privateKeyContainer: PrivateKeyContainerSchema.exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'File size or container size not compressed (in bytes)' }),
  })
  .meta({ description: 'Download Share information' })

export type PublicDownloadShare = z.infer<typeof PublicDownloadShareSchema>

export const PublicDownloadTokenGenerateRequestSchema = z
  .object({
    password: z
      .string()
      .meta({ description: 'Password (only for password-protected shares)' })
      .exactOptional(),
  })
  .meta({ description: 'Request model for generating download URL' })

export type PublicDownloadTokenGenerateRequest = z.infer<
  typeof PublicDownloadTokenGenerateRequestSchema
>

export const PublicDownloadTokenGenerateResponseSchema = z
  .object({ downloadUrl: z.string().meta({ description: 'Download URL' }).exactOptional() })
  .meta({ description: 'Download URL' })

export type PublicDownloadTokenGenerateResponse = z.infer<
  typeof PublicDownloadTokenGenerateResponseSchema
>

export const PublicUploadedFileDataSchema = z
  .object({
    createdAt: z.iso.datetime({ offset: true }).meta({ description: 'Creation date' }),
    hash: z.string().meta({ description: 'Hash value of transferred file' }).exactOptional(),
    name: z.string().meta({ description: 'Name' }),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'File size in byte' }),
  })
  .meta({ description: 'File information' })

export type PublicUploadedFileData = z.infer<typeof PublicUploadedFileDataSchema>

export const UserUserPublicKeyListSchema = z
  .object({
    items: z.array(UserUserPublicKeySchema).meta({ description: 'List of user public keys' }),
  })
  .meta({ description: 'List of user public keys' })

export type UserUserPublicKeyList = z.infer<typeof UserUserPublicKeyListSchema>

export const PublicUploadShareSchema = z
  .object({
    createdAt: z.iso.datetime({ offset: true }).meta({ description: 'Creation date' }),
    creatorName: z.string().meta({ description: '&#128640; Since v4.11.0\n\nCreator name' }),
    creatorUsername: z
      .string()
      .meta({ description: '&#128640; Since v4.11.0\n\nCreator username' })
      .exactOptional(),
    expireAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration date' })
      .exactOptional(),
    isEncrypted: z.boolean().meta({ description: 'Encryption state' }).exactOptional(),
    isProtected: z.boolean().meta({ description: 'Is share protected by password' }),
    name: z.string().meta({ description: 'Share display name (alias name)' }).exactOptional(),
    notes: z.string().meta({ description: 'User notes' }).exactOptional(),
    remainingSize: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Remaining size' })
      .exactOptional(),
    remainingSlots: z.int32().meta({ description: 'Remaining slots' }).exactOptional(),
    showUploadedFiles: z
      .boolean()
      .meta({ description: 'Allow display of already uploaded files' })
      .exactOptional(),
    uploadedFiles: z
      .array(PublicUploadedFileDataSchema)
      .meta({ description: 'List of (public) uploaded files' })
      .exactOptional(),
    userUserPublicKeyList: UserUserPublicKeyListSchema.exactOptional(),
  })
  .meta({ description: 'Upload Share information' })

export type PublicUploadShare = z.infer<typeof PublicUploadShareSchema>

export const RadiusChallengeResponseSchema = z
  .object({
    code: z.int32().meta({ description: 'HTTP status code' }),
    debugInfo: z.string().meta({ description: 'Debug information' }).exactOptional(),
    errorCode: z.int32().meta({ description: 'Internal error code' }).exactOptional(),
    message: z.string().meta({ description: 'HTTP status code description' }),
    replyMessage: z
      .string()
      .meta({ description: 'RADIUS Reply-Message\n\nInstruction how to handle the situation.' }),
    replyState: z
      .string()
      .meta({
        description:
          'For RADIUS Access-Challenge\n\nIf a `replyState` is returned, it must be included as `state` in the following request.',
      }),
  })
  .meta({ description: 'RADIUS challenge reply' })

export type RadiusChallengeResponse = z.infer<typeof RadiusChallengeResponseSchema>

export const RadiusConfigSchema = z
  .object({
    failoverServer: FailoverServerSchema.exactOptional(),
    ipAddress: z.string().meta({ description: 'RADIUS Server IP Address' }),
    otpPinFirst: z
      .boolean()
      .default(true)
      .meta({ description: 'Sequence order of concatenated PIN and one-time token' }),
    port: z.int32().meta({ description: 'RADIUS Server Port' }),
    sharedSecret: z.string().meta({ description: 'Shared Secret to access the RADIUS server' }),
  })
  .meta({ description: 'RADIUS configuration' })

export type RadiusConfig = z.infer<typeof RadiusConfigSchema>

export const RadiusConfigCreateRequestSchema = z
  .object({
    failoverServer: FailoverServerSchema.exactOptional(),
    ipAddress: z.string().meta({ description: 'RADIUS Server IP Address' }),
    otpPinFirst: z
      .boolean()
      .default(true)
      .meta({ description: 'Sequence order of concatenated PIN and one-time token' })
      .exactOptional(),
    port: z.int32().meta({ description: 'RADIUS Server Port' }),
    sharedSecret: z.string().meta({ description: 'Shared Secret to access the RADIUS server' }),
  })
  .meta({ description: 'Request model for creating a RADIUS configuration' })

export type RadiusConfigCreateRequest = z.infer<typeof RadiusConfigCreateRequestSchema>

export const RadiusConfigUpdateRequestSchema = z
  .object({
    failoverServer: FailoverServerSchema.exactOptional(),
    ipAddress: z.string().meta({ description: 'RADIUS Server IP Address' }).exactOptional(),
    otpPinFirst: z
      .boolean()
      .default(true)
      .meta({ description: 'Sequence order of concatenated PIN and one-time token' })
      .exactOptional(),
    port: z.int32().meta({ description: 'RADIUS Server Port' }).exactOptional(),
    sharedSecret: z
      .string()
      .meta({ description: 'Shared Secret to access the RADIUS server' })
      .exactOptional(),
  })
  .meta({ description: 'Request model for updating a RADIUS configuration' })

export type RadiusConfigUpdateRequest = z.infer<typeof RadiusConfigUpdateRequestSchema>

export const RecoverUserNameRequestSchema = z
  .object({
    creatorLanguage: z.string().meta({ description: 'IETF language tag' }).exactOptional(),
    email: z.string().meta({ description: 'Email ' }),
  })
  .meta({ description: 'Recover usernames for email' })

export type RecoverUserNameRequest = z.infer<typeof RecoverUserNameRequestSchema>

export const ResetPasswordRequestSchema = z
  .object({
    creatorLanguage: z.string().meta({ description: 'IETF language tag' }).exactOptional(),
    language: z
      .string()
      .meta({
        description: '&#128679; Deprecated since v4.7.0\n\nLanguage ID or ISO 639-1 code',
        deprecated: true,
      })
      .exactOptional(),
    login: z
      .string()
      .meta({
        description: '&#128679; Deprecated since v4.13.0\n\nUser login name',
        deprecated: true,
      })
      .exactOptional(),
    userName: z
      .string()
      .meta({ description: '&#128640; Since v4.13.0\n\nUsername' })
      .exactOptional(),
  })
  .meta({ description: "Request model for reseting user's login password" })

export type ResetPasswordRequest = z.infer<typeof ResetPasswordRequestSchema>

export const ResetPasswordTokenValidateResponseSchema = z
  .object({
    allowSystemGlobalWeakPassword: z
      .boolean()
      .meta({
        description:
          '&#128679; Deprecated since v4.14.0\n\nAllow weak password\n\nPlease use `loginPasswordPolicies` instead',
        deprecated: true,
      })
      .exactOptional(),
    firstName: z.string().meta({ description: 'User first name' }),
    gender: z
      .string()
      .default('n')
      .meta({ description: '&#128679; Deprecated since v4.12.0\n\nGender', deprecated: true })
      .exactOptional(),
    lastName: z.string().meta({ description: 'User last name' }),
    loginPasswordPolicies: LoginPasswordPoliciesSchema.exactOptional(),
    title: z
      .string()
      .meta({ description: '&#128679; Deprecated since v4.18.0\n\nJob title', deprecated: true })
      .exactOptional(),
  })
  .meta({ description: 'Password reset information' })

export type ResetPasswordTokenValidateResponse = z.infer<
  typeof ResetPasswordTokenValidateResponseSchema
>

export const ResetPasswordWithTokenRequestSchema = z
  .object({ password: z.string().meta({ description: 'New password' }) })
  .meta({ description: 'New password' })

export type ResetPasswordWithTokenRequest = z.infer<typeof ResetPasswordWithTokenRequestSchema>

export const RestoreDeletedNodesRequestSchema = z
  .object({
    deletedNodeIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'List of deleted node IDs' }),
      )
      .meta({ description: 'List of deleted node IDs' }),
    keepShareLinks: z
      .boolean()
      .default(false)
      .meta({ description: 'Preserve Download Share Links and point them to the new node.' })
      .exactOptional(),
    parentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Node parent ID\n\n(default: previous parent ID)' })
      .exactOptional(),
    resolutionStrategy: z
      .enum(['autorename', 'overwrite', 'fail'])
      .default('autorename')
      .meta({
        description:
          'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request model for restoring deleted nodes' })

export type RestoreDeletedNodesRequest = z.infer<typeof RestoreDeletedNodesRequestSchema>

export const RoleGroupSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the group' }),
    isMember: z.boolean().meta({ description: 'Is group member of the role' }),
    name: z.string().meta({ description: 'Group name' }),
  })
  .meta({ description: 'Group information' })

export type RoleGroup = z.infer<typeof RoleGroupSchema>

export const RoleGroupListSchema = z
  .object({
    items: z.array(RoleGroupSchema).meta({ description: 'List of role-group mappings' }),
    range: RangeSchema,
  })
  .meta({ description: 'List of groups with assigned role' })

export type RoleGroupList = z.infer<typeof RoleGroupListSchema>

export const RoleUserSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          '&#128679; Deprecated since v4.11.0\n\nDisplay name\n\nuse information from `UserInfo` instead to combine a display name',
        deprecated: true,
      }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          '&#128679; Deprecated since v4.11.0\n\nUnique identifier for the user\n\nuse `id` from `UserInfo` instead',
        deprecated: true,
      }),
    isMember: z.boolean().meta({ description: 'Is user member of the role' }),
    userInfo: UserInfoSchema,
  })
  .meta({ description: 'User information' })

export type RoleUser = z.infer<typeof RoleUserSchema>

export const RoleUserListSchema = z
  .object({
    items: z.array(RoleUserSchema).meta({ description: 'List of role-user mappings' }),
    range: RangeSchema,
  })
  .meta({ description: 'List of users with assigned role' })

export type RoleUserList = z.infer<typeof RoleUserListSchema>

type RoomDataType = {
  children?: RoomDataType[]
  cntDownloadShares?: number
  cntUploadShares?: number
  createdAt?: string
  createdBy?: z.infer<typeof UserInfoSchema>
  hasRecycleBin: boolean
  id: number
  isEncrypted: boolean
  isFavorite?: boolean
  isGranted: boolean
  name: string
  parentId?: number
  permissions?: z.infer<typeof NodePermissionsSchema>
  quota?: number
  recycleBinRetentionPeriod: number
  size?: number
  type?: 'room'
  updatedAt?: string
  updatedBy?: z.infer<typeof UserInfoSchema>
}

export const RoomDataSchema: z.ZodType<RoomDataType> = z
  .object({
    children: z
      .array(z.lazy(() => RoomDataSchema))
      .meta({
        description:
          '&#128679; Deprecated since v4.10.0\n\nList of rooms, where this room is a parent (if exist)',
        deprecated: true,
      })
      .exactOptional(),
    cntDownloadShares: z
      .int32()
      .meta({ description: 'Returns the number of Download Shares of this node.' })
      .exactOptional(),
    cntUploadShares: z
      .int32()
      .meta({ description: 'Returns the number of Upload Shares of this node.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration date' })
      .exactOptional(),
    createdBy: UserInfoSchema.exactOptional(),
    hasRecycleBin: z
      .boolean()
      .meta({
        description:
          '&#128679; Deprecated since v4.10.0\n\nIs recycle bin active (for rooms only)\n\nRecycle bin is always on (disabling is not possible).',
        deprecated: true,
      }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Room ID' }),
    isEncrypted: z.boolean().meta({ description: 'Encryption state' }),
    isFavorite: z
      .boolean()
      .meta({ description: 'Node is marked as favorite (for rooms / folders only)' })
      .exactOptional(),
    isGranted: z.boolean().meta({ description: 'Is user granted room permissions' }),
    name: z.string().meta({ description: 'Name' }),
    parentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Parent node ID (room or folder)' })
      .exactOptional(),
    permissions: NodePermissionsSchema.exactOptional(),
    quota: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Quota in byte' })
      .exactOptional(),
    recycleBinRetentionPeriod: z
      .int32()
      .min(0)
      .max(9999)
      .meta({ description: 'Retention period for deleted nodes in days' }),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Room size' })
      .exactOptional(),
    type: z.literal('room').meta({ description: 'Node type' }).exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Modification date' })
      .exactOptional(),
    updatedBy: UserInfoSchema.exactOptional(),
  })
  .meta({ description: 'Room information' })

export type RoomData = z.infer<typeof RoomDataSchema>

export const RoomGroupSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the group' }),
    isGranted: z.boolean().meta({ description: 'Is user granted room permissions' }),
    name: z.string().meta({ description: 'Group name' }),
    newGroupMemberAcceptance: z
      .enum(['autoallow', 'pending'])
      .default('autoallow')
      .meta({
        description:
          'Behaviour when new users are added to the group:\n\n* `autoallow`\n\n* `pending`\n\n\n\nOnly relevant if `adminGroupIds` has items.',
      })
      .exactOptional(),
    permissions: NodePermissionsSchema.exactOptional(),
  })
  .meta({ description: 'Group information' })

export type RoomGroup = z.infer<typeof RoomGroupSchema>

export const RoomGroupListSchema = z
  .object({
    items: z.array(RoomGroupSchema).meta({ description: 'List of room-group mappings' }),
    range: RangeSchema,
  })
  .meta({ description: 'List of groups' })

export type RoomGroupList = z.infer<typeof RoomGroupListSchema>

export const RoomGroupsAddBatchRequestItemSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the group' }),
    newGroupMemberAcceptance: z
      .enum(['autoallow', 'pending'])
      .default('autoallow')
      .meta({
        description:
          'Behaviour when new users are added to the group:\n\n* `autoallow`\n\n* `pending`\n\n\n\nOnly relevant if `adminGroupIds` has items.',
      })
      .exactOptional(),
    permissions: NodePermissionsSchema,
  })
  .meta({ description: 'Request item model for granting group to the room' })

export type RoomGroupsAddBatchRequestItem = z.infer<typeof RoomGroupsAddBatchRequestItemSchema>

export const RoomGroupsAddBatchRequestSchema = z
  .object({
    items: z
      .array(RoomGroupsAddBatchRequestItemSchema)
      .meta({ description: 'List of room-group mappings' }),
  })
  .meta({ description: 'Request model for granting group(s) to the room' })

export type RoomGroupsAddBatchRequest = z.infer<typeof RoomGroupsAddBatchRequestSchema>

export const RoomGroupsDeleteBatchRequestSchema = z
  .object({
    ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'List of group IDs' }),
      )
      .meta({ description: 'List of group IDs' }),
  })
  .meta({ description: 'Request model for revoking group(s) from the room' })

export type RoomGroupsDeleteBatchRequest = z.infer<typeof RoomGroupsDeleteBatchRequestSchema>

export const RoomGuestUserInvitationSchema = z
  .object({
    email: z.string().meta({ description: 'Email ' }),
    firstName: z.string().meta({ description: 'User first name' }),
    lastName: z.string().meta({ description: 'User last name' }),
  })
  .meta({ description: 'Request item model for inviting a guest user to a room' })

export type RoomGuestUserInvitation = z.infer<typeof RoomGuestUserInvitationSchema>

export const RoomGuestUserAddRequestSchema = z
  .object({
    roomGuestInvitations: z
      .array(RoomGuestUserInvitationSchema)
      .meta({ description: 'List of room-user mappings' }),
  })
  .meta({ description: 'Request model for adding a guest user to the room' })

export type RoomGuestUserAddRequest = z.infer<typeof RoomGuestUserAddRequestSchema>

export const RoomPoliciesSchema = z
  .object({
    defaultExpirationPeriod: z
      .int32()
      .meta({
        description:
          'Default policy room expiration period in seconds.\n\nAll files in a room will have their expiration date set to this period after their respective upload. \n\n0 means no default expiration policy is set.',
      }),
  })
  .meta({ description: 'Room Polices' })

export type RoomPolicies = z.infer<typeof RoomPoliciesSchema>

export const RoomPoliciesRequestSchema = z
  .object({
    defaultExpirationPeriod: z
      .int32()
      .meta({
        description:
          'Default policy room expiration period in seconds.\n\nAll files in a room will have their expiration date set to this period after their respective upload. \n\n0 means no default expiration policy is set.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Room Policies' })

export type RoomPoliciesRequest = z.infer<typeof RoomPoliciesRequestSchema>

export const RoomTreeDataListSchema = z
  .object({
    items: z.array(RoomDataSchema).meta({ description: 'List of room data information' }),
    range: RangeSchema,
  })
  .meta({ description: 'List of rooms' })

export type RoomTreeDataList = z.infer<typeof RoomTreeDataListSchema>

export const RoomUserSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          '&#128679; Deprecated since v4.11.0\n\nDisplay name\n\nuse information from `UserInfo` instead to combine a display name',
        deprecated: true,
      }),
    email: z
      .string()
      .meta({
        description:
          '&#128679; Deprecated since v4.11.0\n\nEmail \n\nuse `email` from `UserInfo` instead',
        deprecated: true,
      }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          '&#128679; Deprecated since v4.11.0\n\nUnique identifier for the user\n\nuse `id` from `UserInfo` instead',
        deprecated: true,
      }),
    isGranted: z.boolean().meta({ description: 'Is user granted room permissions' }),
    login: z
      .string()
      .meta({
        description: '&#128679; Deprecated since v4.11.0\n\nUser login name',
        deprecated: true,
      }),
    permissions: NodePermissionsSchema.exactOptional(),
    publicKeyContainer: PublicKeyContainerSchema.exactOptional(),
    userInfo: UserInfoSchema,
  })
  .meta({ description: 'User information' })

export type RoomUser = z.infer<typeof RoomUserSchema>

export const RoomUserListSchema = z
  .object({
    items: z.array(RoomUserSchema).meta({ description: 'List of room-user mappings' }),
    range: RangeSchema,
  })
  .meta({ description: 'List of users' })

export type RoomUserList = z.infer<typeof RoomUserListSchema>

export const RoomUsersAddBatchRequestItemSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the user' }),
    permissions: NodePermissionsSchema,
  })
  .meta({ description: 'Request item model for granting user to the room' })

export type RoomUsersAddBatchRequestItem = z.infer<typeof RoomUsersAddBatchRequestItemSchema>

export const RoomUsersAddBatchRequestSchema = z
  .object({
    items: z
      .array(RoomUsersAddBatchRequestItemSchema)
      .meta({ description: 'List of room-user mappings' }),
  })
  .meta({ description: 'Request model for granting user(s) to the room' })

export type RoomUsersAddBatchRequest = z.infer<typeof RoomUsersAddBatchRequestSchema>

export const RoomUsersDeleteBatchRequestSchema = z
  .object({
    ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'List of user IDs' }),
      )
      .meta({ description: 'List of user IDs' }),
  })
  .meta({ description: 'Request model for revoking user(s) from the room' })

export type RoomUsersDeleteBatchRequest = z.infer<typeof RoomUsersDeleteBatchRequestSchema>

export const WebhookSchema = z
  .object({
    createdAt: z.iso.datetime({ offset: true }).meta({ description: 'Creation date' }),
    createdBy: UserInfoSchema.exactOptional(),
    eventTypeNames: z
      .array(z.string().meta({ description: 'List of names of event types' }))
      .meta({ description: 'List of names of event types' }),
    expireAt: z.iso.datetime({ offset: true }).meta({ description: 'Expiration date / time' }),
    failStatus: z
      .int32()
      .meta({
        description: 'Last HTTP status code when a webhook is disabled due to delivery failures',
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID' }),
    isEnabled: z.boolean().meta({ description: 'Is enabled' }),
    name: z.string().meta({ description: 'Name' }),
    secret: z
      .string()
      .meta({ description: 'Secret; used for event message signatures' })
      .exactOptional(),
    updatedAt: z.iso.datetime({ offset: true }).meta({ description: 'Modification date' }),
    updatedBy: UserInfoSchema.exactOptional(),
    url: z.string().meta({ description: 'URL' }),
  })
  .meta({ description: 'Webhook information' })

export type Webhook = z.infer<typeof WebhookSchema>

export const RoomWebhookSchema = z
  .object({
    isAssigned: z
      .boolean()
      .meta({ description: 'Determines whether webhook is assigned to the room.' }),
    webhook: WebhookSchema,
  })
  .meta({ description: 'Webhook information' })

export type RoomWebhook = z.infer<typeof RoomWebhookSchema>

export const RoomWebhookAssignmentSchema = z
  .object({
    isAssigned: z
      .boolean()
      .meta({ description: 'Determines whether webhook is assigned to the room.' }),
    webhookId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Webhook ID' }),
  })
  .meta({ description: 'Request model for handling webhook assignments' })

export type RoomWebhookAssignment = z.infer<typeof RoomWebhookAssignmentSchema>

export const RoomWebhookListSchema = z
  .object({
    items: z.array(RoomWebhookSchema).meta({ description: 'List of webhooks' }),
    range: RangeSchema,
  })
  .meta({ description: 'List of webhooks' })

export type RoomWebhookList = z.infer<typeof RoomWebhookListSchema>

export const S3ConfigSchema = z
  .object({
    accessKeyDefined: z
      .boolean()
      .meta({ description: 'Determines whether Access Key ID is defined' }),
    bucketName: z
      .string()
      .meta({
        description:
          '&#128679; Deprecated since v4.24.0\n\nS3 bucket name\n\nuse `bucketUrl` instead',
        deprecated: true,
      })
      .exactOptional(),
    bucketUrl: z.string().meta({ description: 'S3 object storage bucket URL' }),
    endpointUrl: z
      .string()
      .meta({
        description:
          '&#128679; Deprecated since v4.24.0\n\nS3 object storage endpoint URL\n\nuse `bucketUrl` instead',
        deprecated: true,
      })
      .exactOptional(),
    region: z.string().meta({ description: 'S3 region' }).exactOptional(),
    secretKeyDefined: z
      .boolean()
      .meta({ description: 'Determines whether Access Secret Key is defined' }),
  })
  .meta({ description: 'S3 configuration' })

export type S3Config = z.infer<typeof S3ConfigSchema>

export const S3ConfigCreateRequestSchema = z
  .object({
    accessKey: z.string().meta({ description: 'Access Key ID' }),
    bucketName: z
      .string()
      .meta({
        description:
          '&#128679; Deprecated since v4.24.0\n\nS3 bucket name\n\nuse `bucketUrl` instead',
        deprecated: true,
      })
      .exactOptional(),
    bucketUrl: z.string().meta({ description: 'S3 object storage bucket URL' }).exactOptional(),
    endpointUrl: z
      .string()
      .meta({
        description:
          '&#128679; Deprecated since v4.24.0\n\nS3 object storage endpoint URL\n\nuse `bucketUrl` instead',
        deprecated: true,
      })
      .exactOptional(),
    region: z.string().meta({ description: 'S3 region' }).exactOptional(),
    secretKey: z.string().meta({ description: 'Secret Access Key' }),
  })
  .meta({ description: 'Request model for creating a S3 configuration' })

export type S3ConfigCreateRequest = z.infer<typeof S3ConfigCreateRequestSchema>

export const S3ConfigUpdateRequestSchema = z
  .object({
    accessKey: z.string().meta({ description: 'Access Key ID' }).exactOptional(),
    bucketName: z
      .string()
      .meta({
        description:
          '&#128679; Deprecated since v4.24.0\n\nS3 bucket name\n\nuse `bucketUrl` instead',
        deprecated: true,
      })
      .exactOptional(),
    bucketUrl: z.string().meta({ description: 'S3 object storage bucket URL' }).exactOptional(),
    endpointUrl: z
      .string()
      .meta({
        description:
          '&#128679; Deprecated since v4.24.0\n\nS3 object storage endpoint URL\n\nuse `bucketUrl` instead',
        deprecated: true,
      })
      .exactOptional(),
    region: z.string().meta({ description: 'S3 region' }).exactOptional(),
    secretKey: z.string().meta({ description: 'Secret Access Key' }).exactOptional(),
  })
  .meta({ description: 'Request model for updating a S3 configuration' })

export type S3ConfigUpdateRequest = z.infer<typeof S3ConfigUpdateRequestSchema>

export const S3FileUploadStatusSchema = z
  .object({
    errorDetails: ErrorResponseSchema.exactOptional(),
    node: NodeSchema.exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'S3 file upload status:\n\n* `transfer` - upload in progress\n\n* `finishing` - completing file upload\n\n* `done` - file upload successully done\n\n* `error` - an error occurred while file upload',
      }),
  })
  .meta({ description: 'S3 file upload status information' })

export type S3FileUploadStatus = z.infer<typeof S3FileUploadStatusSchema>

export const S3ShareUploadStatusSchema = z
  .object({
    errorDetails: ErrorResponseSchema.exactOptional(),
    fileName: z.string().meta({ description: 'File name' }),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'File size in byte' })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'S3 file upload status:\n\n* `transfer` - upload in progress\n\n* `finishing` - completing file upload\n\n* `done` - file upload successully done\n\n* `error` - an error occurred while file upload',
      }),
  })
  .meta({ description: 'S3 file upload status information' })

export type S3ShareUploadStatus = z.infer<typeof S3ShareUploadStatusSchema>

export const S3TagSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'S3 tag ID' })
      .exactOptional(),
    isMandatory: z
      .boolean()
      .default(false)
      .meta({ description: 'Determines whether S3 is mandatory or not' })
      .exactOptional(),
    key: z.string().meta({ description: 'S3 tag key' }).exactOptional(),
    value: z.string().meta({ description: 'S3 tag value' }).exactOptional(),
  })
  .meta({ description: 'S3 tag information' })

export type S3Tag = z.infer<typeof S3TagSchema>

export const S3TagCreateRequestSchema = z
  .object({
    isMandatory: z
      .boolean()
      .default(false)
      .meta({ description: 'Determines whether S3 is mandatory or not' })
      .exactOptional(),
    key: z.string().meta({ description: 'S3 tag key' }),
    value: z.string().meta({ description: 'S3 tag value' }),
  })
  .meta({ description: 'Request model for creating a S3 tag' })

export type S3TagCreateRequest = z.infer<typeof S3TagCreateRequestSchema>

export const S3TagIdsSchema = z
  .object({
    ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'List of S3 tag IDs' }),
      )
      .meta({ description: 'List of S3 tag IDs' }),
  })
  .meta({ description: 'List of S3 tag IDs' })

export type S3TagIds = z.infer<typeof S3TagIdsSchema>

export const S3TagListSchema = z
  .object({
    items: z.array(S3TagSchema).meta({ description: 'List of configured S3 tags' }).exactOptional(),
  })
  .meta({ description: 'List of S3 tags' })

export type S3TagList = z.infer<typeof S3TagListSchema>

export const SdsServerTimeSchema = z
  .object({
    time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'DRACOON server time' })
      .exactOptional(),
  })
  .meta({ description: 'DRACOON server time' })

export type SdsServerTime = z.infer<typeof SdsServerTimeSchema>

export const SoftwareVersionDataSchema = z
  .object({
    buildDate: z.iso.datetime({ offset: true }).meta({ description: 'Build date' }),
    isDracoonCloud: z
      .boolean()
      .meta({
        description:
          '&#128640; Since v4.24.0\n\nDetermines if the DRACOON Core is deployed in the cloud environment',
      })
      .exactOptional(),
    restApiVersion: z.string().meta({ description: 'REST API version' }),
    scmRevisionNumber: z.string().meta({ description: 'Revision number' }),
    sdsServerVersion: z.string().meta({ description: 'DRACOON server version' }),
  })
  .meta({ description: 'Software version information' })

export type SoftwareVersionData = z.infer<typeof SoftwareVersionDataSchema>

export const SubscribedDownloadShareSchema = z
  .object({
    authParentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Auth parent room ID' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Share ID' }),
  })
  .meta({ description: 'Subscribed download share information' })

export type SubscribedDownloadShare = z.infer<typeof SubscribedDownloadShareSchema>

export const SubscribedDownloadShareListSchema = z
  .object({
    items: z
      .array(SubscribedDownloadShareSchema)
      .meta({ description: 'List of subscribed download shares' }),
    range: RangeSchema,
  })
  .meta({ description: 'List of subscribed download shares' })

export type SubscribedDownloadShareList = z.infer<typeof SubscribedDownloadShareListSchema>

export const SubscribedNodeSchema = z
  .object({
    authParentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Auth parent room ID' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Node ID' }),
    type: z.enum(['room', 'folder', 'file']).meta({ description: 'Node type' }).exactOptional(),
  })
  .meta({ description: 'Subscribed node information' })

export type SubscribedNode = z.infer<typeof SubscribedNodeSchema>

export const SubscribedNodeListSchema = z
  .object({
    items: z.array(SubscribedNodeSchema).meta({ description: 'List of subscribed nodes' }),
    range: RangeSchema,
  })
  .meta({ description: 'List of subscribed nodes' })

export type SubscribedNodeList = z.infer<typeof SubscribedNodeListSchema>

export const SubscribedUploadShareSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Share ID' }),
    targetNodeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Target room or folder ID' })
      .exactOptional(),
  })
  .meta({ description: 'Subscribed upload share information' })

export type SubscribedUploadShare = z.infer<typeof SubscribedUploadShareSchema>

export const SubscribedUploadShareListSchema = z
  .object({
    items: z
      .array(SubscribedUploadShareSchema)
      .meta({ description: 'List of subscribed upload shares' }),
    range: RangeSchema,
  })
  .meta({ description: 'List of subscribed upload shares' })

export type SubscribedUploadShareList = z.infer<typeof SubscribedUploadShareListSchema>

export const SubscriptionPlanRequestSchema = z.object({
  subscriptionPlanId: z.int32().meta({ description: 'subscription plan id' }),
})

export type SubscriptionPlanRequest = z.infer<typeof SubscriptionPlanRequestSchema>

export const SubscriptionPlanResponseSchema = z.object({
  subscriptionPlanId: z.int32().meta({ description: 'subscription plan id' }),
})

export type SubscriptionPlanResponse = z.infer<typeof SubscriptionPlanResponseSchema>

export const SyslogConfigSchema = z
  .object({
    enabled: z.boolean().meta({ description: 'Is syslog enabled?' }).exactOptional(),
    host: z.string().meta({ description: 'Syslog server (IP or FQDN)' }).exactOptional(),
    logIpEnabled: z
      .boolean()
      .meta({ description: 'Determines whether user’s IP address is logged.' })
      .exactOptional(),
    port: z.int32().meta({ description: 'Syslog server port' }).exactOptional(),
    protocol: z
      .enum(['TCP', 'UDP'])
      .meta({ description: 'Protocol to connect to syslog server' })
      .exactOptional(),
  })
  .meta({ description: 'Syslog settings' })

export type SyslogConfig = z.infer<typeof SyslogConfigSchema>

export const SystemDefaultsSchema = z
  .object({
    downloadShareDefaultExpirationPeriod: z
      .int32()
      .meta({ description: 'Default expiration period for Download Shares in days.' })
      .exactOptional(),
    fileDefaultExpirationPeriod: z
      .int32()
      .meta({ description: 'Default expiration period for all uploaded files in days.' })
      .exactOptional(),
    hideLoginInputFields: z
      .boolean()
      .meta({
        description:
          '&#128679; Deprecated since v4.42.0\n\nDefines if login fields should be hidden',
        deprecated: true,
      })
      .exactOptional(),
    languageDefault: z
      .string()
      .meta({ description: 'Define which language should be default.' })
      .exactOptional(),
    nonmemberViewerDefault: z
      .boolean()
      .meta({
        description:
          '&#128640; Since v4.12.0\n\nDefines if new users get the role Non Member Viewer by default',
      })
      .exactOptional(),
    uploadShareDefaultExpirationPeriod: z
      .int32()
      .meta({ description: 'Default expiration period for Upload Shares in days.' })
      .exactOptional(),
  })
  .meta({ description: 'System defaults' })

export type SystemDefaults = z.infer<typeof SystemDefaultsSchema>

export const SystemInfoSchema = z
  .object({
    authMethods: z
      .array(AuthMethodSchema)
      .meta({
        description:
          '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
        deprecated: true,
      }),
    hideLoginInputFields: z
      .boolean()
      .meta({
        description:
          '&#128679; Deprecated since v4.42.0\n\nDefines if login fields should be hidden',
        deprecated: true,
      }),
    languageDefault: z
      .string()
      .meta({
        description:
          'System default language\n\ncf. [RFC 5646](https://tools.ietf.org/html/rfc5646)',
      }),
    s3EnforceDirectUpload: z
      .boolean()
      .meta({
        description:
          '&#128640; Since v4.15.0\n\nDetermines whether S3 direct upload is enforced or not',
      }),
    s3Hosts: z
      .array(z.string().meta({ description: 'List of S3 Hosts for CSP header' }))
      .meta({ description: '&#128640; Since v4.14.0\n\nList of S3 Hosts for CSP header' }),
    useS3Storage: z
      .boolean()
      .meta({ description: '&#128640; Since v4.21.0\n\nDefines if S3 is used as storage backend' }),
  })
  .meta({ description: 'System information (default language and authentication methods)' })

export type SystemInfo = z.infer<typeof SystemInfoSchema>

export const TestActiveDirectoryConfigRequestSchema = z
  .object({
    ldapUsersDomain: z
      .string()
      .meta({
        description: 'Search scope of Active Directory; only users below this node can log on.',
      }),
    serverAdminName: z
      .string()
      .meta({ description: 'Distinguished Name (DN) of Active Directory administrative account' }),
    serverAdminPassword: z
      .string()
      .meta({ description: 'Password of Active Directory administrative account' }),
    serverIp: z.string().meta({ description: 'IPv4 or IPv6 address or host name' }),
    serverPort: z.int32().meta({ description: 'Port' }),
    sslFingerPrint: z
      .string()
      .meta({
        description:
          'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
      })
      .exactOptional(),
    useLdaps: z
      .boolean()
      .default(false)
      .meta({ description: 'Determines whether LDAPS should be used instead of plain LDAP.' })
      .exactOptional(),
  })
  .meta({ description: 'Request model for testing connection for Active Directory configuration' })

export type TestActiveDirectoryConfigRequest = z.infer<
  typeof TestActiveDirectoryConfigRequestSchema
>

export const TestActiveDirectoryConfigResponseSchema = z
  .object({
    ldapUsersDomain: z
      .string()
      .meta({
        description: 'Search scope of Active Directory; only users below this node can log on.',
      }),
    serverAdminName: z
      .string()
      .meta({ description: 'Distinguished Name (DN) of Active Directory administrative account' }),
    serverAdminPassword: z
      .string()
      .meta({ description: 'Password of Active Directory administrative account' }),
    serverIp: z.string().meta({ description: 'IPv4 or IPv6 address or host name' }),
    serverPort: z.int32().meta({ description: 'Port' }),
    sslFingerPrint: z
      .string()
      .meta({
        description:
          'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
      })
      .exactOptional(),
    useLdaps: z
      .boolean()
      .meta({ description: 'Determines whether LDAPS should be used instead of plain LDAP.' }),
  })
  .meta({ description: 'Response model for testing connection for Active Directory configuration' })

export type TestActiveDirectoryConfigResponse = z.infer<
  typeof TestActiveDirectoryConfigResponseSchema
>

export const ThirdPartyDependenciesDataSchema = z
  .object({
    artifactId: z.string().meta({ description: 'Third party dependencies artifactId' }),
    description: z.string().meta({ description: 'Third party dependencies description' }),
    groupId: z.string().meta({ description: 'Third party dependencies groupId' }),
    id: z.string().meta({ description: 'Third party dependencies id' }),
    licenses: z
      .array(z.string().meta({ description: 'Third party dependencies licenses type' }))
      .meta({ description: 'Third party dependencies licenses type' }),
    name: z.string().meta({ description: 'Third party dependencies name' }),
    type: z.string().meta({ description: 'Third party dependencies type' }),
    url: z.string().meta({ description: 'Third party dependencies url' }),
    version: z.string().meta({ description: 'Third party dependencies version' }),
  })
  .meta({ description: 'Third-party dependency information' })

export type ThirdPartyDependenciesData = z.infer<typeof ThirdPartyDependenciesDataSchema>

export const TotpSetupResponseSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID' }),
    otpUri: z
      .string()
      .meta({ description: 'URI containing secret key, issuer and account information' }),
    qrCode: z.string().meta({ description: 'TOTP data URL (QR Code)' }),
    secret: z.string().meta({ description: 'Secret key used for setup of TOTP authentication' }),
  })
  .meta({ description: 'Contains QR code URL and OTP URI for TOTP setup' })

export type TotpSetupResponse = z.infer<typeof TotpSetupResponseSchema>

export const UpdateActiveDirectoryConfigRequestSchema = z
  .object({
    adExportGroup: z
      .string()
      .meta({
        description:
          'If `userImport` is set to `true`,\n\nthe user must be member of this Active Directory group to receive a newly created DRACOON account.',
      })
      .exactOptional(),
    alias: z
      .string()
      .meta({ description: 'Unique name for an Active Directory configuration' })
      .exactOptional(),
    createHomeFolder: z
      .boolean()
      .default(false)
      .meta({
        description:
          "DEPRECATED, will be ignored\n\nDetermines whether a room is created for each user that is created by automatic import (like a home folder).\n\nRoom's name will equal the user's login name.",
      })
      .exactOptional(),
    homeFolderParent: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'DEPRECATED, will be ignored\n\nID of the room in which the individual rooms for users will be created.',
      })
      .exactOptional(),
    ldapUsersDomain: z
      .string()
      .meta({
        description: 'Search scope of Active Directory; only users below this node can log on.',
      })
      .exactOptional(),
    sdsImportGroup: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
      })
      .exactOptional(),
    serverAdminName: z
      .string()
      .meta({ description: 'Distinguished Name (DN) of Active Directory administrative account' })
      .exactOptional(),
    serverAdminPassword: z
      .string()
      .meta({ description: 'Password of Active Directory administrative account' })
      .exactOptional(),
    serverIp: z.string().meta({ description: 'IPv4 or IPv6 address or host name' }).exactOptional(),
    serverPort: z.int32().meta({ description: 'Port' }).exactOptional(),
    sslFingerPrint: z
      .string()
      .meta({
        description:
          'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
      })
      .exactOptional(),
    useLdaps: z
      .boolean()
      .meta({ description: 'Determines whether LDAPS should be used instead of plain LDAP.' })
      .exactOptional(),
    userFilter: z
      .string()
      .meta({ description: 'Name of Active Directory attribute that is used as login name.' })
      .exactOptional(),
    userImport: z
      .boolean()
      .meta({
        description:
          'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request model for updating an Active Directory configuration' })

export type UpdateActiveDirectoryConfigRequest = z.infer<
  typeof UpdateActiveDirectoryConfigRequestSchema
>

export const UpdateAuthTokenRestrictionsSchema = z
  .object({
    accessTokenValidity: z
      .int32()
      .meta({
        description:
          '&#128640; Since v4.13.0\n\nRestricted OAuth access token validity (in seconds)',
      })
      .exactOptional(),
    overwriteEnabled: z
      .boolean()
      .meta({
        description: '&#128640; Since v4.13.0\n\nDefines if OAuth token restrictions are enabled',
      }),
    refreshTokenValidity: z
      .int32()
      .meta({
        description:
          '&#128640; Since v4.13.0\n\nRestricted OAuth refresh token validity (in seconds)',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request model for updating auth token settings' })

export type UpdateAuthTokenRestrictions = z.infer<typeof UpdateAuthTokenRestrictionsSchema>

export const UpdateClassificationPoliciesConfigSchema = z
  .object({ shareClassificationPolicies: ShareClassificationPoliciesSchema.exactOptional() })
  .meta({ description: 'Set of classification policies' })

export type UpdateClassificationPoliciesConfig = z.infer<
  typeof UpdateClassificationPoliciesConfigSchema
>

export const UpdateCustomerRequestSchema = z
  .object({
    companyName: z.string().meta({ description: 'Company name' }).exactOptional(),
    customerContractType: z.enum(['demo', 'free', 'pay']).meta({ description: 'Customer type' }),
    isLocked: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
      })
      .exactOptional(),
    lockStatus: z
      .boolean()
      .default(false)
      .meta({
        description:
          '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
        deprecated: true,
      })
      .exactOptional(),
    providerCustomerId: z.string().meta({ description: 'Provider customer ID' }).exactOptional(),
    quotaMax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Maximal disc space which can be allocated by customer in bytes. -1 for unlimited',
      })
      .exactOptional(),
    userMax: z.int32().meta({ description: 'Maximal number of users' }).exactOptional(),
    webhooksMax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '&#128640; Since v4.19.0\n\nMaximal number of webhooks' })
      .exactOptional(),
  })
  .meta({ description: 'Request model for updating a customer' })

export type UpdateCustomerRequest = z.infer<typeof UpdateCustomerRequestSchema>

export const UpdateCustomerResponseSchema = z
  .object({
    activationCode: z
      .string()
      .meta({
        description:
          '&#128679; Deprecated since v4.8.0\n\nCustomer activation code string:\n\n* valid only for types `free` and `demo`\n\n* for `pay` customers it is empty',
        deprecated: true,
      })
      .exactOptional(),
    companyName: z.string().meta({ description: 'Company name' }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation date' })
      .exactOptional(),
    customerAttributes: CustomerAttributesSchema.exactOptional(),
    customerContractType: z.enum(['demo', 'free', 'pay']).meta({ description: 'Customer type' }),
    customerUuid: z.string().meta({ description: '&#128640; Since v4.21.0\n\nCustomer UUID' }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the customer' }),
    isLocked: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
      })
      .exactOptional(),
    lockStatus: z
      .boolean()
      .default(false)
      .meta({
        description:
          '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
        deprecated: true,
      }),
    providerCustomerId: z.string().meta({ description: 'Provider customer ID' }).exactOptional(),
    quotaMax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Maximal disc space which can be allocated by customer in bytes. -1 for unlimited',
      }),
    trialDays: z
      .int32()
      .meta({
        description:
          'Number of days left for trial period (relevant only for type `demo`)\n\n(not used)',
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Modification date' })
      .exactOptional(),
    userMax: z.int32().meta({ description: 'Maximal number of users' }),
    webhooksMax: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '&#128640; Since v4.19.0\n\nMaximal number of webhooks' })
      .exactOptional(),
  })
  .meta({ description: 'Customer information' })

export type UpdateCustomerResponse = z.infer<typeof UpdateCustomerResponseSchema>

export const UpdateDownloadShareRequestSchema = z
  .object({
    defaultCountry: z
      .string()
      .meta({ description: 'Country shorthand symbol (cf. ISO 3166-2)' })
      .exactOptional(),
    expiration: ObjectExpirationSchema.exactOptional(),
    internalNotes: z
      .string()
      .meta({ description: '&#128640; Since v4.11.0\n\nInternal notes' })
      .exactOptional(),
    maxDownloads: z.int32().meta({ description: 'Max allowed downloads' }).exactOptional(),
    name: z.string().meta({ description: 'Alias name' }).exactOptional(),
    notes: z.string().meta({ description: 'User notes' }).exactOptional(),
    notifyCreator: z
      .boolean()
      .meta({
        description: '&#128679; Deprecated since v4.20.0\n\nNotify creator on every download.',
        deprecated: true,
      })
      .exactOptional(),
    password: z
      .string()
      .meta({ description: 'Access password, not allowed for encrypted shares' })
      .exactOptional(),
    receiverLanguage: z
      .string()
      .meta({ description: 'Language tag for messages to receiver' })
      .exactOptional(),
    resetMaxDownloads: z
      .boolean()
      .meta({ description: "Set 'true' to reset 'maxDownloads' for Download Share." })
      .exactOptional(),
    resetPassword: z
      .boolean()
      .meta({ description: "Set 'true' to reset 'password' for Download Share." })
      .exactOptional(),
    showCreatorName: z
      .boolean()
      .meta({ description: 'Show creator first and last name.' })
      .exactOptional(),
    showCreatorUsername: z
      .boolean()
      .meta({ description: 'Show creator email address.' })
      .exactOptional(),
    textMessageRecipients: z
      .array(z.string().meta({ description: 'List of recipient FQTNs\n\nE.123 / E.164 Format' }))
      .meta({ description: 'List of recipient FQTNs\n\nE.123 / E.164 Format' })
      .exactOptional(),
  })
  .meta({ description: 'Request model for updating a Download Share' })

export type UpdateDownloadShareRequest = z.infer<typeof UpdateDownloadShareRequestSchema>

export const UpdateDownloadSharesBulkRequestSchema = z
  .object({
    expiration: ObjectExpirationSchema.exactOptional(),
    maxDownloads: z.int32().meta({ description: 'Max allowed downloads' }).exactOptional(),
    objectIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'List of ids' }),
      )
      .meta({ description: 'List of ids' }),
    resetMaxDownloads: z
      .boolean()
      .meta({ description: "Set 'true' to reset 'maxDownloads' for Download Share." })
      .exactOptional(),
    showCreatorName: z
      .boolean()
      .meta({ description: 'Show creator first and last name.' })
      .exactOptional(),
    showCreatorUsername: z
      .boolean()
      .meta({ description: 'Show creator email address.' })
      .exactOptional(),
  })
  .meta({ description: 'Request model for updating a list of Download Shares' })

export type UpdateDownloadSharesBulkRequest = z.infer<typeof UpdateDownloadSharesBulkRequestSchema>

export const UpdateEncryptionPasswordPoliciesSchema = z
  .object({
    characterRules: CharacterRulesSchema.exactOptional(),
    minLength: z
      .int32()
      .min(1)
      .max(1024)
      .meta({ description: 'Minimum number of characters a password must contain' })
      .exactOptional(),
    rejectKeyboardPatterns: z
      .boolean()
      .meta({
        description:
          'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
      })
      .exactOptional(),
    rejectUserInfo: z
      .boolean()
      .meta({
        description:
          'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request model for updating encryption password policies' })

export type UpdateEncryptionPasswordPolicies = z.infer<
  typeof UpdateEncryptionPasswordPoliciesSchema
>

export const UpdateEventlogConfigSchema = z
  .object({
    enabled: z.boolean().meta({ description: 'Is eventlog enabled?' }).exactOptional(),
    logIpEnabled: z
      .boolean()
      .meta({ description: 'Determines whether user’s IP address is logged.' })
      .exactOptional(),
    retentionPeriod: z
      .int32()
      .meta({
        description:
          'Retention period (in days) of event log entries.\n\nAfter that period, all entries are deleted.\n\nRecommended value: 7',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request model for updating eventlog settings' })

export type UpdateEventlogConfig = z.infer<typeof UpdateEventlogConfigSchema>

export const UpdateFavoritesBulkRequestSchema = z
  .object({
    isFavorite: z
      .boolean()
      .meta({
        description:
          'Sets the favorite attribute to true or false on each file in an array of nodes.',
      }),
    objectIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'List of ids' }),
      )
      .meta({ description: 'List of ids' }),
  })
  .meta({ description: 'Request model for updating favorites' })

export type UpdateFavoritesBulkRequest = z.infer<typeof UpdateFavoritesBulkRequestSchema>

export const UpdateFileRequestSchema = z
  .object({
    classification: z
      .int32()
      .meta({
        description:
          'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential',
      })
      .exactOptional(),
    expiration: ObjectExpirationSchema.exactOptional(),
    name: z.string().meta({ description: 'File name' }).exactOptional(),
    notes: z
      .string()
      .meta({ description: 'User notes\n\nUse empty string to remove.' })
      .exactOptional(),
    timestampCreation: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
      })
      .exactOptional(),
    timestampModification: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
      })
      .exactOptional(),
  })
  .meta({ description: "Request model for updating file's metadata" })

export type UpdateFileRequest = z.infer<typeof UpdateFileRequestSchema>

export const UpdateFilesBulkRequestSchema = z
  .object({
    classification: z
      .int32()
      .meta({
        description:
          'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential',
      })
      .exactOptional(),
    expiration: ObjectExpirationSchema.exactOptional(),
    objectIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'List of ids' }),
      )
      .meta({ description: 'List of ids' }),
  })
  .meta({ description: 'Request model for updating files' })

export type UpdateFilesBulkRequest = z.infer<typeof UpdateFilesBulkRequestSchema>

export const UpdateFolderRequestSchema = z
  .object({
    classification: z
      .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
      .meta({
        description:
          '&#128640; Since v4.30.0\n\nClassification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Folder name' }).exactOptional(),
    notes: z
      .string()
      .meta({ description: 'User notes\n\nUse empty string to remove.' })
      .exactOptional(),
    timestampCreation: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
      })
      .exactOptional(),
    timestampModification: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
      })
      .exactOptional(),
  })
  .meta({ description: "Request model for updating folder's metadata" })

export type UpdateFolderRequest = z.infer<typeof UpdateFolderRequestSchema>

export const UpdateGeneralSettingsSchema = z
  .object({
    authTokenRestrictions: UpdateAuthTokenRestrictionsSchema.exactOptional(),
    cryptoEnabled: z
      .boolean()
      .meta({
        description:
          'Activation status of client-side encryption.\n\nCan only be enabled once; disabling is not possible.',
      })
      .exactOptional(),
    emailNotificationButtonEnabled: z
      .boolean()
      .meta({ description: 'Enable email notification button' })
      .exactOptional(),
    eulaEnabled: z
      .boolean()
      .meta({ description: 'Each user has to confirm the EULA at first login.' })
      .exactOptional(),
    hideLoginInputFields: z
      .boolean()
      .meta({
        description:
          '&#128679; Deprecated since v4.13.0\n\nDefines if login fields should be hidden',
        deprecated: true,
      })
      .exactOptional(),
    mediaServerEnabled: z
      .boolean()
      .meta({
        description:
          '&#128679; Deprecated since v4.12.0\n\nDetermines if the media server is enabled',
        deprecated: true,
      })
      .exactOptional(),
    s3TagsEnabled: z
      .boolean()
      .meta({ description: '&#128640; Since v4.9.0\n\nDefines if S3 tags are enabled' })
      .exactOptional(),
    sharePasswordSmsEnabled: z
      .boolean()
      .meta({ description: 'Allow sending of share passwords via SMS' })
      .exactOptional(),
    weakPasswordEnabled: z
      .boolean()
      .meta({
        description:
          '&#128679; Deprecated since v4.14.0\n\nAllow weak password\n\n* A weak password has to fulfill the following criteria:\n\n   * is at least 8 characters long\n\n   * contains letters and numbers\n\n* A strong password has to fulfill the following criteria in addition:\n\n   * contains at least one special character\n\n   * contains upper and lower case characters\n\nPlease use `PUT /system/config/policies/passwords` API to change configured password policies.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Request model for updating general settings' })

export type UpdateGeneralSettings = z.infer<typeof UpdateGeneralSettingsSchema>

export const UpdateGroupRequestSchema = z
  .object({
    expiration: ObjectExpirationSchema.exactOptional(),
    name: z.string().meta({ description: 'Group name' }).exactOptional(),
  })
  .meta({ description: "Request model for updating group's metadata" })

export type UpdateGroupRequest = z.infer<typeof UpdateGroupRequestSchema>

export const UpdateGuestUsersPoliciesConfigSchema = z
  .object({
    isInviteUsersEnabled: z
      .boolean()
      .meta({ description: 'Determines whether the invite of users to rooms is enabled.' }),
  })
  .meta({ description: 'Set of guest user policies' })

export type UpdateGuestUsersPoliciesConfig = z.infer<typeof UpdateGuestUsersPoliciesConfigSchema>

export const UpdateLoginPasswordPoliciesSchema = z
  .object({
    characterRules: CharacterRulesSchema.exactOptional(),
    enforceLoginPasswordChange: z
      .boolean()
      .default(false)
      .meta({
        description:
          '&#128679; Deprecated since v4.24.0\n\nDetermines whether a login password change should be enforced for all users\n\nOnly takes effect, if login password policies get stricter',
        deprecated: true,
      })
      .exactOptional(),
    minLength: z
      .int32()
      .min(1)
      .max(1024)
      .meta({ description: 'Minimum number of characters a password must contain' })
      .exactOptional(),
    numberOfArchivedPasswords: z
      .int32()
      .min(1)
      .max(10)
      .meta({
        description:
          'Number of passwords to archive\n\n(must be between `0` and `10`; `0` means that password history is disabled)',
      })
      .exactOptional(),
    passwordExpiration: PasswordExpirationSchema.exactOptional(),
    rejectDictionaryWords: z
      .boolean()
      .meta({
        description: 'Determines whether a password must NOT contain word(s) from a dictionary',
      })
      .exactOptional(),
    rejectKeyboardPatterns: z
      .boolean()
      .meta({
        description:
          'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
      })
      .exactOptional(),
    rejectUserInfo: z
      .boolean()
      .meta({
        description:
          'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
      })
      .exactOptional(),
    userLockout: UserLockoutSchema.exactOptional(),
  })
  .meta({ description: 'Request model for updating login password policies' })

export type UpdateLoginPasswordPolicies = z.infer<typeof UpdateLoginPasswordPoliciesSchema>

export const UpdateMfaPoliciesConfigSchema = z
  .object({
    isMfaEnforced: z
      .boolean()
      .meta({ description: 'Determines whether multi-factor authentication is enforced' }),
  })
  .meta({ description: 'Set of multi-factor authentication policies' })

export type UpdateMfaPoliciesConfig = z.infer<typeof UpdateMfaPoliciesConfigSchema>

export const UpdateOAuthClientRequestSchema = z
  .object({
    accessTokenValidity: z
      .int32()
      .meta({ description: 'Validity of the access token in seconds.' })
      .exactOptional(),
    approvalValidity: z
      .int32()
      .meta({
        description: '&#128640; Since v4.22.0\n\nValidity of the approval interval in seconds.',
      })
      .exactOptional(),
    clientName: z
      .string()
      .meta({ description: 'Name, which is shown at the client configuration and authorization.' })
      .exactOptional(),
    clientSecret: z
      .string()
      .meta({ description: 'Secret, which client uses at authentication.' })
      .exactOptional(),
    clientType: z
      .enum(['confidential', 'public'])
      .meta({ description: 'Determines whether client is a confidential or public client.' })
      .exactOptional(),
    grantTypes: z
      .union([
        z.literal('authorization_code'),
        z.literal('client_credentials'),
        z.literal('implicit'),
        z.literal('password'),
        z.literal('refresh_token'),
      ])
      .meta({
        description:
          'Authorized grant types\n\n* `authorization_code`\n\n* `implicit`\n\n* `password`\n\n* `client_credentials`\n\n* `refresh_token`\n\n\n\ncf. [RFC 6749](https://tools.ietf.org/html/rfc6749)',
      }),
    isEnabled: z
      .boolean()
      .meta({ description: 'Determines whether client is enabled.' })
      .exactOptional(),
    redirectUris: z
      .array(
        z
          .string()
          .meta({ description: 'URIs, to which a user is redirected after authorization.' }),
      )
      .meta({ description: 'URIs, to which a user is redirected after authorization.' })
      .exactOptional(),
    refreshTokenValidity: z
      .int32()
      .meta({ description: 'Validity of the refresh token in seconds.' })
      .exactOptional(),
  })
  .meta({ description: 'Request model for updating an OAuth client' })

export type UpdateOAuthClientRequest = z.infer<typeof UpdateOAuthClientRequestSchema>

export const UpdateOpenIdIdpConfigRequestSchema = z
  .object({
    authorizationEndPointUrl: z
      .string()
      .meta({ description: 'URL of the authorization endpoint' })
      .exactOptional(),
    clientId: z.string().meta({ description: 'ID of the OpenID client' }).exactOptional(),
    clientSecret: z
      .string()
      .meta({ description: 'Secret, which client uses at authentication.' })
      .exactOptional(),
    fallbackMappingClaim: z
      .string()
      .meta({ description: 'Name of the claim which is used for the user mapping fallback.' })
      .exactOptional(),
    flow: z
      .enum(['authorization_code', 'hybrid'])
      .meta({ description: '&#128640; Since v4.11.0\n\nFlow, which is used at authentication' })
      .exactOptional(),
    issuer: z
      .string()
      .meta({ description: 'Issuer identifier of the IDP\n\nThe value is a case sensitive URL.' })
      .exactOptional(),
    jwksEndPointUrl: z.string().meta({ description: 'URL of the JWKS endpoint' }).exactOptional(),
    mappingClaim: z
      .string()
      .meta({ description: 'Name of the claim which is used for the user mapping.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the IDP' }).exactOptional(),
    pkceChallengeMethod: z
      .string()
      .meta({
        description:
          'PKCE code challenge method.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
      })
      .exactOptional(),
    pkceEnabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Determines whether PKCE is enabled.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
      })
      .exactOptional(),
    redirectUris: z
      .array(
        z
          .string()
          .meta({ description: 'URIs, to which a user is redirected after authorization.' }),
      )
      .meta({ description: 'URIs, to which a user is redirected after authorization.' })
      .exactOptional(),
    resetFallbackMappingClaim: z
      .boolean()
      .meta({ description: 'Set `true` to reset `fallbackMappingClaim`.' })
      .exactOptional(),
    scopes: z
      .array(
        z
          .string()
          .meta({
            description:
              'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
          }),
      )
      .meta({
        description:
          'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
      })
      .exactOptional(),
    tokenEndPointUrl: z.string().meta({ description: 'URL of the token endpoint' }).exactOptional(),
    userImportEnabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
      })
      .exactOptional(),
    userImportGroup: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
      })
      .exactOptional(),
    userInfoEndPointUrl: z
      .string()
      .meta({ description: 'URL of the user info endpoint' })
      .exactOptional(),
    userInfoSource: z
      .enum(['user_info_endpoint', 'id_token'])
      .meta({
        description:
          '&#128640; Since v4.23.0\n\nSource, which is used to get user information at the import or update of a user.',
      })
      .exactOptional(),
    userManagementUrl: z
      .string()
      .meta({ description: 'URL of the user management UI.\n\nUse empty string to remove.' })
      .exactOptional(),
    userUpdateEnabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Determines if the DRACOON account is updated with data from AD / IDP.\n\nFor OpenID Connect, the scopes `email` and `profile` are needed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request model for updating an OpenID Connect IDP configuration' })

export type UpdateOpenIdIdpConfigRequest = z.infer<typeof UpdateOpenIdIdpConfigRequestSchema>

export const UpdateSharesPasswordPoliciesSchema = z
  .object({
    characterRules: CharacterRulesSchema.exactOptional(),
    minLength: z
      .int32()
      .min(1)
      .max(1024)
      .meta({ description: 'Minimum number of characters a password must contain' })
      .exactOptional(),
    rejectDictionaryWords: z
      .boolean()
      .meta({
        description: 'Determines whether a password must NOT contain word(s) from a dictionary',
      })
      .exactOptional(),
    rejectKeyboardPatterns: z
      .boolean()
      .meta({
        description:
          'Determines whether a password must NOT contain keyboard patterns (e.g. `qwertz`, `asdf`)\n\n(min. 4 character pattern)',
      })
      .exactOptional(),
    rejectUserInfo: z
      .boolean()
      .meta({
        description:
          'Determines whether a password must NOT contain user info (first name, last name, email, user name)',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request model for updating shares password policies' })

export type UpdateSharesPasswordPolicies = z.infer<typeof UpdateSharesPasswordPoliciesSchema>

export const UpdatePasswordPoliciesConfigSchema = z
  .object({
    encryptionPasswordPolicies: UpdateEncryptionPasswordPoliciesSchema.exactOptional(),
    loginPasswordPolicies: UpdateLoginPasswordPoliciesSchema.exactOptional(),
    sharesPasswordPolicies: UpdateSharesPasswordPoliciesSchema.exactOptional(),
  })
  .meta({ description: 'Request model for updating a set of password policies' })

export type UpdatePasswordPoliciesConfig = z.infer<typeof UpdatePasswordPoliciesConfigSchema>

export const UpdateRoomRequestSchema = z
  .object({
    name: z.string().meta({ description: 'Name' }).exactOptional(),
    notes: z
      .string()
      .meta({ description: 'User notes\n\nUse empty string to remove.' })
      .exactOptional(),
    quota: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Quota in byte' })
      .exactOptional(),
    timestampCreation: z.iso
      .datetime({ offset: true })
      .meta({
        description: '&#128640; Since v4.22.0\n\nTime the node was created on external file system',
      })
      .exactOptional(),
    timestampModification: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system',
      })
      .exactOptional(),
  })
  .meta({ description: "Request model for updating room's metadata" })

export type UpdateRoomRequest = z.infer<typeof UpdateRoomRequestSchema>

export const UpdateRoomWebhookRequestSchema = z
  .object({
    items: z
      .array(RoomWebhookAssignmentSchema)
      .meta({
        description: 'Assign a webhook to a room to use it for node actions within the room ',
      }),
  })
  .meta({ description: 'Request model for handling webhook assignments' })

export type UpdateRoomWebhookRequest = z.infer<typeof UpdateRoomWebhookRequestSchema>

export const UpdateSubscriptionsBulkRequestSchema = z
  .object({
    isSubscribed: z
      .boolean()
      .meta({
        description: 'Creates or deletes a subscription on each item in an array of objects.',
      }),
    objectIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'List of ids' }),
      )
      .meta({ description: 'List of ids' }),
  })
  .meta({ description: 'Request model for updating subscriptions' })

export type UpdateSubscriptionsBulkRequest = z.infer<typeof UpdateSubscriptionsBulkRequestSchema>

export const UpdateSyslogConfigSchema = z
  .object({
    enabled: z.boolean().meta({ description: 'Is syslog enabled?' }).exactOptional(),
    host: z.string().meta({ description: 'Syslog server (IP or FQDN)' }).exactOptional(),
    logIpEnabled: z
      .boolean()
      .meta({ description: 'Determines whether user’s IP address is logged.' })
      .exactOptional(),
    port: z.int32().meta({ description: 'Syslog server port' }).exactOptional(),
    protocol: z
      .enum(['TCP', 'UDP'])
      .meta({ description: 'Protocol to connect to syslog server' })
      .exactOptional(),
  })
  .meta({ description: 'Request model for updating syslog settings' })

export type UpdateSyslogConfig = z.infer<typeof UpdateSyslogConfigSchema>

export const UpdateSystemDefaultsSchema = z
  .object({
    downloadShareDefaultExpirationPeriod: z
      .int32()
      .meta({ description: 'Default expiration period for Download Shares in days.' })
      .exactOptional(),
    fileDefaultExpirationPeriod: z
      .int32()
      .meta({ description: 'Default expiration period for all uploaded files in days.' })
      .exactOptional(),
    languageDefault: z
      .string()
      .meta({ description: 'Define which language should be default.' })
      .exactOptional(),
    nonmemberViewerDefault: z
      .boolean()
      .meta({
        description:
          '&#128640; Since v4.12.0\n\nDefines if new users get the role Non Member Viewer by default',
      })
      .exactOptional(),
    uploadShareDefaultExpirationPeriod: z
      .int32()
      .meta({ description: 'Default expiration period for Upload Shares in days.' })
      .exactOptional(),
  })
  .meta({ description: 'Request model for updating system defaults' })

export type UpdateSystemDefaults = z.infer<typeof UpdateSystemDefaultsSchema>

export const UpdateUploadShareRequestSchema = z
  .object({
    defaultCountry: z
      .string()
      .meta({ description: 'Country shorthand symbol (cf. ISO 3166-2)' })
      .exactOptional(),
    expiration: ObjectExpirationSchema.exactOptional(),
    filesExpiryPeriod: z
      .int32()
      .meta({ description: 'Number of days after which uploaded files expire' })
      .exactOptional(),
    internalNotes: z
      .string()
      .meta({ description: '&#128640; Since v4.11.0\n\nInternal notes' })
      .exactOptional(),
    maxSize: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Maximal total size of uploaded files (in bytes)' })
      .exactOptional(),
    maxSlots: z.int32().meta({ description: 'Maximal amount of files to upload' }).exactOptional(),
    name: z.string().meta({ description: 'Alias name' }).exactOptional(),
    notes: z.string().meta({ description: 'User notes' }).exactOptional(),
    notifyCreator: z
      .boolean()
      .meta({
        description: '&#128679; Deprecated since v4.20.0\n\nNotify creator on every upload.',
        deprecated: true,
      })
      .exactOptional(),
    password: z.string().meta({ description: 'Password' }).exactOptional(),
    receiverLanguage: z
      .string()
      .meta({ description: 'Language tag for messages to receiver' })
      .exactOptional(),
    resetFilesExpiryPeriod: z
      .boolean()
      .meta({ description: "Set 'true' to reset 'filesExpiryPeriod' for Upload Share" })
      .exactOptional(),
    resetMaxSize: z
      .boolean()
      .meta({ description: "Set 'true' to reset 'maxSize' for Upload Share" })
      .exactOptional(),
    resetMaxSlots: z
      .boolean()
      .meta({ description: "Set 'true' to reset 'maxSlots' for Upload Share" })
      .exactOptional(),
    resetPassword: z
      .boolean()
      .meta({ description: "Set 'true' to reset 'password' for Upload Share." })
      .exactOptional(),
    showCreatorName: z
      .boolean()
      .meta({ description: 'Show creator first and last name.' })
      .exactOptional(),
    showCreatorUsername: z
      .boolean()
      .meta({ description: 'Show creator email address.' })
      .exactOptional(),
    showUploadedFiles: z
      .boolean()
      .meta({ description: 'Allow display of already uploaded files' })
      .exactOptional(),
    textMessageRecipients: z
      .array(z.string().meta({ description: 'List of recipient FQTNs\n\nE.123 / E.164 Format' }))
      .meta({ description: 'List of recipient FQTNs\n\nE.123 / E.164 Format' })
      .exactOptional(),
  })
  .meta({ description: 'Request model for updating an Upload Share' })

export type UpdateUploadShareRequest = z.infer<typeof UpdateUploadShareRequestSchema>

export const UpdateUploadSharesBulkRequestSchema = z
  .object({
    expiration: ObjectExpirationSchema.exactOptional(),
    filesExpiryPeriod: z
      .int32()
      .meta({ description: 'Number of days after which uploaded files expire' })
      .exactOptional(),
    maxSize: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Maximal total size of uploaded files (in bytes)' })
      .exactOptional(),
    maxSlots: z.int32().meta({ description: 'Maximal amount of files to upload' }).exactOptional(),
    objectIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'List of ids' }),
      )
      .meta({ description: 'List of ids' }),
    resetFilesExpiryPeriod: z
      .boolean()
      .meta({ description: "Set 'true' to reset 'filesExpiryPeriod' for Upload Share" })
      .exactOptional(),
    resetMaxSize: z
      .boolean()
      .meta({ description: "Set 'true' to reset 'maxSize' for Upload Share" })
      .exactOptional(),
    resetMaxSlots: z
      .boolean()
      .meta({ description: "Set 'true' to reset 'maxSlots' for Upload Share" })
      .exactOptional(),
    showCreatorName: z
      .boolean()
      .meta({ description: 'Show creator first and last name.' })
      .exactOptional(),
    showCreatorUsername: z
      .boolean()
      .meta({ description: 'Show creator email address.' })
      .exactOptional(),
    showUploadedFiles: z
      .boolean()
      .meta({ description: 'Allow display of already uploaded files' })
      .exactOptional(),
  })
  .meta({ description: 'Request model for updating a list of Download Shares' })

export type UpdateUploadSharesBulkRequest = z.infer<typeof UpdateUploadSharesBulkRequestSchema>

export const UpdateUserAccountRequestSchema = z
  .object({
    acceptEULA: z
      .boolean()
      .meta({
        description:
          'Accept EULA\n\nPresent, if EULA is system global active.\n\ncf. `GET system/config/settings/general` - `eulaEnabled`\n\nIf accepted can not be undone.',
      })
      .exactOptional(),
    email: z.string().meta({ description: 'Email ' }).exactOptional(),
    firstName: z.string().meta({ description: 'User first name' }).exactOptional(),
    gender: z
      .string()
      .default('n')
      .meta({
        description:
          '&#128679; Deprecated since v4.12.0\n\nGender\n\nDo NOT use `gender`! It will be ignored.',
        deprecated: true,
      })
      .exactOptional(),
    language: z
      .string()
      .meta({ description: '&#128640; Since v4.20.0\n\nIETF language tag' })
      .exactOptional(),
    lastName: z.string().meta({ description: 'User last name' }).exactOptional(),
    login: z
      .string()
      .meta({
        description: '&#128679; Deprecated since v4.13.0\n\nUser login name',
        deprecated: true,
      })
      .exactOptional(),
    phone: z.string().meta({ description: 'Phone number' }).exactOptional(),
    title: z
      .string()
      .meta({ description: '&#128679; Deprecated since v4.18.0\n\nJob title', deprecated: true })
      .exactOptional(),
    userName: z
      .string()
      .meta({ description: '&#128640; Since v4.13.0\n\nUsername' })
      .exactOptional(),
  })
  .meta({ description: 'Request model for updating user account information' })

export type UpdateUserAccountRequest = z.infer<typeof UpdateUserAccountRequestSchema>

export const UserAuthDataUpdateRequestSchema = z
  .object({
    adConfigId: z
      .int32()
      .meta({ description: "ID of the user's Active Directory." })
      .exactOptional(),
    login: z.string().meta({ description: 'User login name' }).exactOptional(),
    method: z
      .string()
      .meta({
        description:
          'Authentication method\n\n\n\nAuthentication methods:\n\n* `basic`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`',
      })
      .exactOptional(),
    oidConfigId: z.int32().meta({ description: "ID of the user's OIDC provider." }).exactOptional(),
  })
  .meta({ description: 'User Authentication Data Update Request' })

export type UserAuthDataUpdateRequest = z.infer<typeof UserAuthDataUpdateRequestSchema>

export const UpdateUserRequestSchema = z
  .object({
    authData: UserAuthDataUpdateRequestSchema.exactOptional(),
    authMethods: z
      .array(UserAuthMethodSchema)
      .meta({
        description:
          '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
        deprecated: true,
      })
      .exactOptional(),
    email: z.string().meta({ description: 'Email ' }).exactOptional(),
    expiration: ObjectExpirationSchema.exactOptional(),
    firstName: z.string().meta({ description: 'User first name' }).exactOptional(),
    gender: z
      .string()
      .default('n')
      .meta({
        description:
          '&#128679; Deprecated since v4.12.0\n\nGender\n\nDo NOT use `gender`! It will be ignored.',
        deprecated: true,
      })
      .exactOptional(),
    isLocked: z
      .boolean()
      .default(false)
      .meta({
        description:
          'User is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nUser is locked and can not login anymore.',
      })
      .exactOptional(),
    lastName: z.string().meta({ description: 'User last name' }).exactOptional(),
    lockStatus: z
      .int32()
      .meta({
        description:
          '&#128679; Deprecated since v4.7.0\n\nUser lock status:\n\n* `0` - locked\n\n* `1` - Web access allowed\n\n* `2` - Web and mobile access allowed\n\n\n\nPlease use `isLocked` instead.',
        deprecated: true,
      })
      .exactOptional(),
    mfaConfig: MfaConfigSchema.exactOptional(),
    phone: z.string().meta({ description: 'Phone number' }).exactOptional(),
    receiverLanguage: z.string().meta({ description: 'IETF language tag' }).exactOptional(),
    title: z
      .string()
      .meta({ description: '&#128679; Deprecated since v4.18.0\n\nJob title', deprecated: true })
      .exactOptional(),
    userName: z
      .string()
      .meta({ description: '&#128640; Since v4.13.0\n\nUsername' })
      .exactOptional(),
  })
  .meta({ description: "Request model for updating user's metadata" })

export type UpdateUserRequest = z.infer<typeof UpdateUserRequestSchema>

export const UpdateWebhookRequestSchema = z
  .object({
    eventTypeNames: z
      .array(z.string().meta({ description: 'List of names of event types' }))
      .meta({ description: 'List of names of event types' })
      .exactOptional(),
    isEnabled: z.boolean().meta({ description: 'Is enabled' }).exactOptional(),
    name: z.string().meta({ description: 'Name' }).exactOptional(),
    secret: z
      .string()
      .meta({ description: 'Secret; used for event message signatures' })
      .exactOptional(),
    triggerExampleEvent: z
      .boolean()
      .meta({ description: 'If set to true, an example event is being created' })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'URL (must begin with the `HTTPS` scheme)' })
      .exactOptional(),
  })
  .meta({ description: 'Request model for updating a webhook' })

export type UpdateWebhookRequest = z.infer<typeof UpdateWebhookRequestSchema>

export const UploadShareSchema = z
  .object({
    accessKey: z.string().meta({ description: 'Share access key to generate secure link' }),
    cntFiles: z
      .int32()
      .meta({ description: 'Total amount of existing files uploaded with this share.' })
      .exactOptional(),
    cntUploads: z
      .int32()
      .meta({ description: 'Total amount of uploads conducted with this share.' })
      .exactOptional(),
    createdAt: z.iso.datetime({ offset: true }).meta({ description: 'Creation date' }),
    createdBy: UserInfoSchema,
    dataUrl: z.string().meta({ description: 'Upload Share URL' }).exactOptional(),
    expireAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration date' })
      .exactOptional(),
    filesExpiryPeriod: z
      .int32()
      .meta({ description: 'Number of days after which uploaded files expire' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Share ID' }),
    internalNotes: z
      .string()
      .meta({ description: '&#128640; Since v4.11.0\n\nInternal notes' })
      .exactOptional(),
    isEncrypted: z.boolean().meta({ description: 'Encryption state' }).exactOptional(),
    isProtected: z.boolean().meta({ description: 'Is share protected by password' }),
    maxSize: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Maximal total size of uploaded files (in bytes)' })
      .exactOptional(),
    maxSlots: z.int32().meta({ description: 'Maximal amount of files to upload' }).exactOptional(),
    name: z.string().meta({ description: 'Alias name' }),
    notes: z.string().meta({ description: 'User notes' }).exactOptional(),
    notifyCreator: z
      .boolean()
      .meta({
        description: '&#128679; Deprecated since v4.20.0\n\nNotify creator on every upload.',
        deprecated: true,
      }),
    recipients: z
      .string()
      .meta({
        description:
          '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient email addresses',
        deprecated: true,
      })
      .exactOptional(),
    showCreatorName: z
      .boolean()
      .meta({ description: '&#128640; Since v4.11.0\n\nShow creator first and last name.' })
      .exactOptional(),
    showCreatorUsername: z
      .boolean()
      .meta({ description: '&#128640; Since v4.11.0\n\nShow creator email address.' })
      .exactOptional(),
    showUploadedFiles: z
      .boolean()
      .meta({ description: 'Allow display of already uploaded files' })
      .exactOptional(),
    smsRecipients: z
      .string()
      .meta({
        description: '&#128679; Deprecated since v4.11.0\n\nCSV string of recipient MSISDNs',
        deprecated: true,
      })
      .exactOptional(),
    targetId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Target room or folder ID' }),
    targetPath: z.string().meta({ description: 'Path to shared upload node' }).exactOptional(),
    targetType: z.string().meta({ description: 'Node type' }).exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Modification date' })
      .exactOptional(),
    updatedBy: UserInfoSchema.exactOptional(),
  })
  .meta({ description: 'Upload Share information' })

export type UploadShare = z.infer<typeof UploadShareSchema>

export const UploadShareLinkEmailSchema = z
  .object({
    body: z.string().meta({ description: 'Notification email content' }),
    receiverLanguage: z
      .string()
      .meta({ description: 'Language tag for messages to receiver' })
      .exactOptional(),
    recipients: z
      .array(z.string().meta({ description: 'List of recipient email addresses' }))
      .meta({ description: 'List of recipient email addresses' }),
  })
  .meta({ description: 'Request model for sending an email of an Upload Share link' })

export type UploadShareLinkEmail = z.infer<typeof UploadShareLinkEmailSchema>

export const UploadShareListSchema = z
  .object({
    items: z.array(UploadShareSchema).meta({ description: 'List of Upload Shares' }),
    range: RangeSchema,
  })
  .meta({ description: 'List of Upload Shares' })

export type UploadShareList = z.infer<typeof UploadShareListSchema>

export const UserAttributesSchema = z
  .object({ items: z.array(KeyValueEntrySchema).meta({ description: 'List of key-value pairs' }) })
  .meta({ description: 'User custom attributes (list of key-value pairs)', deprecated: true })

export type UserAttributes = z.infer<typeof UserAttributesSchema>

export const UserGroupSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the group' }),
    isMember: z
      .boolean()
      .meta({ description: 'Determines whether user is a member of the group or not' }),
    name: z.string().meta({ description: 'Group name' }),
  })
  .meta({ description: 'Group information' })

export type UserGroup = z.infer<typeof UserGroupSchema>

export const UserAccountSchema = z
  .object({
    authData: UserAuthDataSchema,
    authMethods: z
      .array(UserAuthMethodSchema)
      .meta({
        description:
          '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
        deprecated: true,
      })
      .exactOptional(),
    email: z.string().meta({ description: 'Email ' }).exactOptional(),
    expireAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration date' })
      .exactOptional(),
    firstName: z.string().meta({ description: 'User first name' }),
    gender: z
      .string()
      .default('n')
      .meta({ description: '&#128679; Deprecated since v4.12.0\n\nGender', deprecated: true })
      .exactOptional(),
    hasManageableRooms: z.boolean().meta({ description: 'User has manageable rooms' }),
    homeRoomId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Homeroom ID' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the user' }),
    isEncryptionEnabled: z
      .boolean()
      .meta({
        description:
          'User has generated private key.\n\nPossible if client-side encryption is active for this customer',
      })
      .exactOptional(),
    isLocked: z
      .boolean()
      .default(false)
      .meta({
        description:
          'User is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nUser is locked and can not login anymore.',
      }),
    language: z.string().meta({ description: '&#128640; Since v4.20.0\n\nIETF language tag' }),
    lastLoginFailAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last failed logon date' })
      .exactOptional(),
    lastLoginFailIp: z
      .string()
      .meta({
        description: '&#128679; Deprecated since v4.6.0\n\nLast failed logon IP address',
        deprecated: true,
      })
      .exactOptional(),
    lastLoginSuccessAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last successful logon date' })
      .exactOptional(),
    lastLoginSuccessIp: z
      .string()
      .meta({
        description: '&#128679; Deprecated since v4.6.0\n\nLast successful logon IP address',
        deprecated: true,
      })
      .exactOptional(),
    lastName: z.string().meta({ description: 'User last name' }),
    lockStatus: z
      .int32()
      .meta({
        description:
          '&#128679; Deprecated since v4.7.0\n\nUser lock status:\n\n* `0` - locked\n\n* `1` - Web access allowed\n\n* `2` - Web and mobile access allowed\n\n\n\nPlease use `isLocked` instead.',
        deprecated: true,
      }),
    login: z
      .string()
      .meta({
        description: '&#128679; Deprecated since v4.13.0\n\nUser login name',
        deprecated: true,
      })
      .exactOptional(),
    mustSetEmail: z
      .boolean()
      .default(false)
      .meta({
        description:
          '&#128640; Since v4.13.0\n\nIf `true`, the user must set the `email` at the first login.',
      })
      .exactOptional(),
    needsToAcceptEULA: z
      .boolean()
      .meta({
        description:
          'User has accepted EULA.\n\nPresent, if EULA is system global active.\n\ncf. `GET system/config/settings/general` - `eulaEnabled`',
      })
      .exactOptional(),
    needsToChangePassword: z
      .boolean()
      .meta({
        description:
          '&#128679; Deprecated since v4.13.0\n\nDetermines whether user has to change his / her password',
        deprecated: true,
      }),
    needsToChangeUserName: z
      .boolean()
      .default(false)
      .meta({
        description:
          '&#128679; Deprecated since v4.13.0\n\nIf `true`, the user must change the `userName` at the first login.',
        deprecated: true,
      })
      .exactOptional(),
    phone: z.string().meta({ description: 'Phone number' }).exactOptional(),
    title: z
      .string()
      .meta({ description: '&#128679; Deprecated since v4.18.0\n\nJob title', deprecated: true })
      .exactOptional(),
    userAttributes: UserAttributesSchema.exactOptional(),
    userGroups: z
      .array(UserGroupSchema)
      .meta({ description: 'All groups the user is member of' })
      .exactOptional(),
    userName: z.string().meta({ description: '&#128640; Since v4.13.0\n\nUsername' }),
    userRoles: RoleListSchema,
  })
  .meta({ description: 'User information' })

export type UserAccount = z.infer<typeof UserAccountSchema>

export const UserDataSchema = z
  .object({
    authData: UserAuthDataSchema,
    authMethods: z
      .array(UserAuthMethodSchema)
      .meta({
        description:
          '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
        deprecated: true,
      })
      .exactOptional(),
    avatarUuid: z.string().meta({ description: '&#128640; Since v4.11.0\n\nAvatar UUID' }),
    email: z.string().meta({ description: 'Email ' }).exactOptional(),
    expireAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration date' })
      .exactOptional(),
    firstName: z.string().meta({ description: 'User first name' }),
    gender: z
      .string()
      .default('n')
      .meta({ description: '&#128679; Deprecated since v4.12.0\n\nGender', deprecated: true })
      .exactOptional(),
    hasManageableRooms: z
      .boolean()
      .meta({ description: 'User has manageable rooms' })
      .exactOptional(),
    homeRoomId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Homeroom ID' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the user' }),
    isEncryptionEnabled: z
      .boolean()
      .meta({
        description:
          'User has generated private key.\n\nPossible if client-side encryption is active for this customer',
      })
      .exactOptional(),
    isLocked: z
      .boolean()
      .default(false)
      .meta({
        description:
          'User is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nUser is locked and can not login anymore.',
      }),
    isMfaEnabled: z
      .boolean()
      .meta({ description: 'Determines whether multi-factor authentication is enabled' })
      .exactOptional(),
    isMfaEnforced: z
      .boolean()
      .meta({ description: 'Determines whether multi-factor authentication is enforced' })
      .exactOptional(),
    lastLoginSuccessAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last successful logon date' })
      .exactOptional(),
    lastName: z.string().meta({ description: 'User last name' }),
    lockStatus: z
      .int32()
      .meta({
        description:
          '&#128679; Deprecated since v4.7.0\n\nUser lock status:\n\n* `0` - locked\n\n* `1` - Web access allowed\n\n* `2` - Web and mobile access allowed\n\n\n\nPlease use `isLocked` instead.',
        deprecated: true,
      }),
    login: z
      .string()
      .meta({
        description: '&#128679; Deprecated since v4.13.0\n\nUser login name',
        deprecated: true,
      })
      .exactOptional(),
    phone: z.string().meta({ description: 'Phone number' }).exactOptional(),
    publicKeyContainer: PublicKeyContainerSchema.exactOptional(),
    title: z
      .string()
      .meta({ description: '&#128679; Deprecated since v4.18.0\n\nJob title', deprecated: true })
      .exactOptional(),
    userAttributes: UserAttributesSchema.exactOptional(),
    userName: z.string().meta({ description: '&#128640; Since v4.13.0\n\nUsername' }),
    userRoles: RoleListSchema.exactOptional(),
  })
  .meta({ description: 'User information' })

export type UserData = z.infer<typeof UserDataSchema>

export const UserFileKeySetRequestSchema = z
  .object({
    fileId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'File ID' }),
    fileKey: FileKeySchema,
    userId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the user' }),
  })
  .meta({ description: 'Request model for setting a user file key' })

export type UserFileKeySetRequest = z.infer<typeof UserFileKeySetRequestSchema>

export const UserFileKeySetBatchRequestSchema = z
  .object({
    items: z.array(UserFileKeySetRequestSchema).meta({ description: 'List of user file keys' }),
  })
  .meta({ description: 'List of request models for setting a user file key(s)' })

export type UserFileKeySetBatchRequest = z.infer<typeof UserFileKeySetBatchRequestSchema>

export const UserGroupListSchema = z
  .object({
    items: z.array(UserGroupSchema).meta({ description: 'List of user-group mappings' }),
    range: RangeSchema,
  })
  .meta({ description: 'List of groups' })

export type UserGroupList = z.infer<typeof UserGroupListSchema>

export const UserIdsSchema = z
  .object({
    ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'List of user IDs' }),
      )
      .meta({ description: 'List of user IDs' }),
  })
  .meta({ description: 'User IDs' })

export type UserIds = z.infer<typeof UserIdsSchema>

export const UserItemSchema = z
  .object({
    avatarUuid: z.string().meta({ description: '&#128640; Since v4.11.0\n\nAvatar UUID' }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation date' })
      .exactOptional(),
    email: z.string().meta({ description: 'Email ' }).exactOptional(),
    expireAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration date' })
      .exactOptional(),
    firstName: z.string().meta({ description: 'User first name' }),
    gender: z
      .string()
      .default('n')
      .meta({ description: '&#128679; Deprecated since v4.12.0\n\nGender', deprecated: true })
      .exactOptional(),
    hasManageableRooms: z
      .boolean()
      .meta({
        description: '&#128679; Deprecated since v4.27.0\n\nUser has manageable rooms',
        deprecated: true,
      })
      .exactOptional(),
    homeRoomId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Homeroom ID' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the user' }),
    isEncryptionEnabled: z
      .boolean()
      .meta({
        description:
          'User has generated private key.\n\nPossible if client-side encryption is active for this customer',
      })
      .exactOptional(),
    isLocked: z
      .boolean()
      .default(false)
      .meta({
        description:
          'User is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nUser is locked and can not login anymore.',
      }),
    lastLoginSuccessAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last successful logon date' })
      .exactOptional(),
    lastName: z.string().meta({ description: 'User last name' }),
    lockStatus: z
      .int32()
      .meta({
        description:
          '&#128679; Deprecated since v4.7.0\n\nUser lock status:\n\n* `0` - locked\n\n* `1` - Web access allowed\n\n* `2` - Web and mobile access allowed\n\n\n\nPlease use `isLocked` instead.',
        deprecated: true,
      }),
    login: z
      .string()
      .meta({
        description: '&#128679; Deprecated since v4.13.0\n\nUser login name',
        deprecated: true,
      }),
    phone: z.string().meta({ description: 'Phone number' }).exactOptional(),
    title: z
      .string()
      .meta({ description: '&#128679; Deprecated since v4.18.0\n\nJob title', deprecated: true })
      .exactOptional(),
    userAttributes: UserAttributesSchema.exactOptional(),
    userName: z.string().meta({ description: '&#128640; Since v4.13.0\n\nUsername' }),
    userRoles: RoleListSchema.exactOptional(),
  })
  .meta({ description: 'User information' })

export type UserItem = z.infer<typeof UserItemSchema>

export const UserListSchema = z
  .object({
    items: z.array(UserItemSchema).meta({ description: 'List of users' }),
    range: RangeSchema,
  })
  .meta({ description: 'List of users' })

export type UserList = z.infer<typeof UserListSchema>

export const UserMfaStatusResponseSchema = z
  .object({
    mfaEnforced: z
      .boolean()
      .meta({ description: 'Determines whether multi-factor authentication is enforced' }),
    mfaSetups: z
      .array(MfaSetupStatusSchema)
      .meta({
        description: 'Information about the second factor authentication method setup by the user',
      }),
  })
  .meta({ description: "Contains information about the user's MFA status" })

export type UserMfaStatusResponse = z.infer<typeof UserMfaStatusResponseSchema>

export const WebhookListSchema = z
  .object({
    items: z.array(WebhookSchema).meta({ description: 'List of webhooks' }),
    range: RangeSchema,
  })
  .meta({ description: 'List of webhooks' })

export type WebhookList = z.infer<typeof WebhookListSchema>

export const ZipDownloadRequestSchema = z
  .object({
    nodeIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'List of node IDs' }),
      )
      .meta({ description: 'List of node IDs' }),
  })
  .meta({ description: 'Request model for ZIP download' })

export type ZipDownloadRequest = z.infer<typeof ZipDownloadRequestSchema>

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
  query: z.object({
    issuer: z.string(),
    redirect_uri: z.string(),
    language: z.string(),
    test: z.stringbool(),
  }),
})

export const postV4AuthOpenidLoginHandler = defineHandler({
  query: z.object({ code: z.string(), id_token: z.string().exactOptional(), state: z.string() }),
  response: LoginResponseSchema,
})

export const getV4AuthPingHandler = defineHandler({})

export const postV4AuthRecoverUsernameHandler = defineHandler({
  json: RecoverUserNameRequestSchema,
})

export const postV4AuthResetPasswordHandler = defineHandler({ json: ResetPasswordRequestSchema })

export const getV4AuthResetPasswordTokenHandler = defineHandler({
  param: z.object({ token: z.string() }),
  response: ResetPasswordTokenValidateResponseSchema,
})

export const putV4AuthResetPasswordTokenHandler = defineHandler({
  param: z.object({ token: z.string() }),
  json: ResetPasswordWithTokenRequestSchema,
})

export const getV4ConfigInfoDefaultsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: SystemDefaultsSchema,
})

export const getV4ConfigInfoGeneralHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: GeneralSettingsInfoSchema,
})

export const getV4ConfigInfoInfrastructureHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: InfrastructurePropertiesSchema,
})

export const getV4ConfigInfoNotificationsChannelsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: NotificationChannelListSchema,
})

export const getV4ConfigInfoPoliciesAlgorithmsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: AlgorithmVersionInfoListSchema,
})

export const getV4ConfigInfoPoliciesClassificationsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: ClassificationPoliciesConfigSchema,
})

export const getV4ConfigInfoPoliciesGuestUsersHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: GuestUsersPoliciesConfigSchema,
})

export const getV4ConfigInfoPoliciesPasswordsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: PasswordPoliciesConfigSchema,
})

export const getV4ConfigInfoProductPackagesHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: ProductPackageResponseListSchema,
})

export const getV4ConfigInfoProductPackagesCurrentHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: ProductPackageResponseListSchema,
})

export const getV4ConfigInfoS3TagsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: S3TagListSchema,
})

export const getV4ConfigSettingsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: ConfigOptionListSchema,
})

export const putV4ConfigSettingsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: ConfigOptionListSchema,
})

export const getV4DownloadsAvatarUserIdUuidHandler = defineHandler({
  param: z.object({ user_id: z.coerce.bigint().pipe(z.int64()), uuid: z.string() }),
})

export const getV4DownloadsZipTokenHandler = defineHandler({
  param: z.object({ token: z.string() }),
})

export const getV4DownloadsTokenHandler = defineHandler({
  param: z.object({ token: z.string() }),
  query: z.object({
    generic_mimetype: z.stringbool().exactOptional(),
    inline: z.stringbool().exactOptional(),
  }),
  header: z.object({ range: z.string().exactOptional() }),
})

export const headV4DownloadsTokenHandler = defineHandler({
  param: z.object({ token: z.string() }),
  query: z.object({
    generic_mimetype: z.stringbool().exactOptional(),
    inline: z.stringbool().exactOptional(),
  }),
  header: z.object({ range: z.string().exactOptional() }),
})

export const getV4EventlogAuditsNodeInfoHandler = defineHandler({
  query: z.object({
    parent_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: AuditNodeInfoResponseSchema,
})

export const getV4EventlogAuditsNodesHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: z.array(AuditNodeResponseSchema),
})

export const getV4EventlogEventsHandler = defineHandler({
  query: z.object({
    sort: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    date_start: z.string().exactOptional(),
    date_end: z.string().exactOptional(),
    type: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    user_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    status: z.enum(['0', '2']).exactOptional(),
    user_client: z.string().exactOptional(),
  }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: LogEventListSchema,
})

export const getV4EventlogOperationsHandler = defineHandler({
  query: z.object({ is_deprecated: z.stringbool().exactOptional() }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: LogOperationListSchema,
})

export const getV4GroupsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: GroupListSchema,
})

export const postV4GroupsHandler = defineHandler({
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: CreateGroupRequestSchema,
  response: GroupSchema,
})

export const getV4GroupsGroupIdHandler = defineHandler({
  param: z.object({ group_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: GroupSchema,
})

export const putV4GroupsGroupIdHandler = defineHandler({
  param: z.object({ group_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: UpdateGroupRequestSchema,
  response: GroupSchema,
})

export const deleteV4GroupsGroupIdHandler = defineHandler({
  param: z.object({ group_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const getV4GroupsGroupIdLastAdminRoomsHandler = defineHandler({
  param: z.object({ group_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: LastAdminGroupRoomListSchema,
})

export const getV4GroupsGroupIdRolesHandler = defineHandler({
  param: z.object({ group_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: RoleListSchema,
})

export const getV4GroupsGroupIdRoomsHandler = defineHandler({
  param: z.object({ group_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
  }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: RoomTreeDataListSchema,
})

export const getV4GroupsGroupIdUsersHandler = defineHandler({
  param: z.object({ group_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
  }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: GroupUserListSchema,
})

export const postV4GroupsGroupIdUsersHandler = defineHandler({
  param: z.object({ group_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: ChangeGroupMembersRequestSchema,
  response: GroupSchema,
})

export const deleteV4GroupsGroupIdUsersHandler = defineHandler({
  param: z.object({ group_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: ChangeGroupMembersRequestSchema,
  response: GroupSchema,
})

export const getV4InternalTenantSubscriptionPlanHandler = defineHandler({
  header: z.object({ 'x-sds-service-token': z.string() }),
  response: SubscriptionPlanResponseSchema,
})

export const putV4InternalTenantSubscriptionPlanHandler = defineHandler({
  header: z.object({ 'x-sds-service-token': z.string() }),
  json: SubscriptionPlanRequestSchema,
  response: SubscriptionPlanResponseSchema,
})

export const getV4NodesHandler = defineHandler({
  query: z.object({
    depth_level: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    parent_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    room_manager: z.stringbool().exactOptional(),
    filter: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: NodeListSchema,
})

export const deleteV4NodesHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: DeleteNodesRequestSchema,
})

export const putV4NodesCommentsCommentIdHandler = defineHandler({
  param: z.object({ comment_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: ChangeNodeCommentRequestSchema,
  response: CommentSchema,
})

export const deleteV4NodesCommentsCommentIdHandler = defineHandler({
  param: z.object({ comment_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const deleteV4NodesDeletedNodesHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: DeleteDeletedNodesRequestSchema,
})

export const postV4NodesDeletedNodesActionsRestoreHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: RestoreDeletedNodesRequestSchema,
})

export const getV4NodesDeletedNodesDeletedNodeIdHandler = defineHandler({
  param: z.object({ deleted_node_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: DeletedNodeSchema,
})

export const putV4NodesFavoritesHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: UpdateFavoritesBulkRequestSchema,
})

export const putV4NodesFilesHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: UpdateFilesBulkRequestSchema,
})

export const postV4NodesFilesKeysHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: UserFileKeySetBatchRequestSchema,
})

export const postV4NodesFilesUploadsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: CreateFileUploadRequestSchema,
  response: CreateFileUploadResponseSchema,
})

export const getV4NodesFilesUploadsUploadIdHandler = defineHandler({
  param: z.object({ upload_id: z.string() }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: S3FileUploadStatusSchema,
})

export const putV4NodesFilesUploadsUploadIdHandler = defineHandler({
  param: z.object({ upload_id: z.string() }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: CompleteUploadRequestSchema,
  response: NodeSchema,
})

export const postV4NodesFilesUploadsUploadIdHandler = defineHandler({
  param: z.object({ upload_id: z.string() }),
  header: z.object({
    'content-range': z.string().exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  form: z.object({ file: z.file().meta({ description: 'File' }) }),
  response: ChunkUploadResponseSchema,
})

export const deleteV4NodesFilesUploadsUploadIdHandler = defineHandler({
  param: z.object({ upload_id: z.string() }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const putV4NodesFilesUploadsUploadIdS3Handler = defineHandler({
  param: z.object({ upload_id: z.string() }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: CompleteS3FileUploadRequestSchema,
})

export const postV4NodesFilesUploadsUploadIdS3UrlsHandler = defineHandler({
  param: z.object({ upload_id: z.string() }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: GeneratePresignedUrlsRequestSchema,
  response: PresignedUrlListSchema,
})

export const getV4NodesFilesVersionsReferenceIdHandler = defineHandler({
  param: z.object({ reference_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: FileVersionListSchema,
})

export const putV4NodesFilesFileIdHandler = defineHandler({
  param: z.object({ file_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: UpdateFileRequestSchema,
  response: NodeSchema,
})

export const getV4NodesFilesFileIdDataRoomFileKeyHandler = defineHandler({
  param: z.object({ file_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ version: z.string().exactOptional() }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: FileKeySchema,
})

export const getV4NodesFilesFileIdDataSpaceFileKeyHandler = defineHandler({
  param: z.object({ file_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ version: z.string().exactOptional() }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: FileKeySchema,
})

export const postV4NodesFilesFileIdDownloadsHandler = defineHandler({
  param: z.object({ file_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: DownloadTokenGenerateResponseSchema,
})

export const getV4NodesFilesFileIdUserFileKeyHandler = defineHandler({
  param: z.object({ file_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ version: z.string().exactOptional() }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: FileKeySchema,
})

export const postV4NodesFoldersHandler = defineHandler({
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: CreateFolderRequestSchema,
  response: NodeSchema,
})

export const putV4NodesFoldersFolderIdHandler = defineHandler({
  param: z.object({ folder_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: UpdateFolderRequestSchema,
  response: NodeSchema,
})

export const getV4NodesMissingFileKeysHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    room_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    file_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    user_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    use_key: z
      .enum([
        'room_rescue_key',
        'system_rescue_key',
        'previous_user_key',
        'previous_room_rescue_key',
        'previous_system_rescue_key',
      ])
      .exactOptional(),
  }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: MissingKeysResponseSchema,
})

export const postV4NodesRoomsHandler = defineHandler({
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: CreateRoomRequestSchema,
  response: NodeSchema,
})

export const getV4NodesRoomsPendingHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: PendingAssignmentListSchema,
})

export const putV4NodesRoomsPendingHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: PendingAssignmentsRequestSchema,
})

export const putV4NodesRoomsRoomIdHandler = defineHandler({
  param: z.object({ room_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: UpdateRoomRequestSchema,
  response: NodeSchema,
})

export const putV4NodesRoomsRoomIdConfigHandler = defineHandler({
  param: z.object({ room_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: ConfigRoomRequestSchema,
  response: NodeSchema,
})

export const putV4NodesRoomsRoomIdEncryptHandler = defineHandler({
  param: z.object({ room_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: EncryptRoomRequestSchema,
  response: NodeSchema,
})

export const getV4NodesRoomsRoomIdEventsHandler = defineHandler({
  param: z.object({ room_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    sort: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    date_start: z.string().exactOptional(),
    date_end: z.string().exactOptional(),
    type: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    user_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    status: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: LogEventListSchema,
})

export const getV4NodesRoomsRoomIdGroupsHandler = defineHandler({
  param: z.object({ room_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: RoomGroupListSchema,
})

export const putV4NodesRoomsRoomIdGroupsHandler = defineHandler({
  param: z.object({ room_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: RoomGroupsAddBatchRequestSchema,
})

export const deleteV4NodesRoomsRoomIdGroupsHandler = defineHandler({
  param: z.object({ room_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: RoomGroupsDeleteBatchRequestSchema,
})

export const putV4NodesRoomsRoomIdGuestUsersHandler = defineHandler({
  param: z.object({ room_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: RoomGuestUserAddRequestSchema,
})

export const getV4NodesRoomsRoomIdKeypairHandler = defineHandler({
  param: z.object({ room_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ version: z.string().exactOptional() }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: UserKeyPairContainerSchema,
})

export const postV4NodesRoomsRoomIdKeypairHandler = defineHandler({
  param: z.object({ room_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: UserKeyPairContainerSchema,
})

export const deleteV4NodesRoomsRoomIdKeypairHandler = defineHandler({
  param: z.object({ room_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ version: z.string().exactOptional() }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const getV4NodesRoomsRoomIdKeypairsHandler = defineHandler({
  param: z.object({ room_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: z.array(UserKeyPairContainerSchema),
})

export const postV4NodesRoomsRoomIdKeypairsHandler = defineHandler({
  param: z.object({ room_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: CreateKeyPairRequestSchema,
})

export const getV4NodesRoomsRoomIdPoliciesHandler = defineHandler({
  param: z.object({ room_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: RoomPoliciesSchema,
})

export const putV4NodesRoomsRoomIdPoliciesHandler = defineHandler({
  param: z.object({ room_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: RoomPoliciesRequestSchema,
})

export const getV4NodesRoomsRoomIdS3TagsHandler = defineHandler({
  param: z.object({ room_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: S3TagListSchema,
})

export const postV4NodesRoomsRoomIdS3TagsHandler = defineHandler({
  param: z.object({ room_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: S3TagIdsSchema,
  response: S3TagListSchema,
})

export const getV4NodesRoomsRoomIdUsersHandler = defineHandler({
  param: z.object({ room_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: RoomUserListSchema,
})

export const putV4NodesRoomsRoomIdUsersHandler = defineHandler({
  param: z.object({ room_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: RoomUsersAddBatchRequestSchema,
})

export const deleteV4NodesRoomsRoomIdUsersHandler = defineHandler({
  param: z.object({ room_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: RoomUsersDeleteBatchRequestSchema,
})

export const getV4NodesRoomsRoomIdWebhooksHandler = defineHandler({
  param: z.object({ room_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
  }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: RoomWebhookListSchema,
})

export const putV4NodesRoomsRoomIdWebhooksHandler = defineHandler({
  param: z.object({ room_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: UpdateRoomWebhookRequestSchema,
  response: RoomWebhookListSchema,
})

export const getV4NodesSearchHandler = defineHandler({
  query: z.object({
    search_string: z.string(),
    depth_level: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    parent_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    filter: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: NodeListSchema,
})

export const postV4NodesZipHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: ZipDownloadRequestSchema,
  response: DownloadTokenGenerateResponseSchema,
})

export const postV4NodesZipDownloadHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: ZipDownloadRequestSchema,
})

export const getV4NodesNodeIdHandler = defineHandler({
  param: z.object({ node_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: NodeSchema,
})

export const deleteV4NodesNodeIdHandler = defineHandler({
  param: z.object({ node_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const getV4NodesNodeIdCommentsHandler = defineHandler({
  param: z.object({ node_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    hide_deleted: z.stringbool().exactOptional(),
  }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: CommentListSchema,
})

export const postV4NodesNodeIdCommentsHandler = defineHandler({
  param: z.object({ node_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: CreateNodeCommentRequestSchema,
  response: CommentSchema,
})

export const postV4NodesNodeIdCopyToHandler = defineHandler({
  param: z.object({ node_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: CopyNodesRequestSchema,
  response: z.union([NodeSchema, z.string()]),
})

export const getV4NodesNodeIdDeletedNodesHandler = defineHandler({
  param: z.object({ node_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    filter: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: DeletedNodeSummaryListSchema,
})

export const deleteV4NodesNodeIdDeletedNodesHandler = defineHandler({
  param: z.object({ node_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const getV4NodesNodeIdDeletedNodesVersionsHandler = defineHandler({
  param: z.object({ node_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    type: z.string(),
    name: z.string(),
    sort: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: DeletedNodeVersionsListSchema,
})

export const postV4NodesNodeIdFavoriteHandler = defineHandler({
  param: z.object({ node_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: NodeSchema,
})

export const deleteV4NodesNodeIdFavoriteHandler = defineHandler({
  param: z.object({ node_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const postV4NodesNodeIdMoveToHandler = defineHandler({
  param: z.object({ node_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: MoveNodesRequestSchema,
  response: z.union([NodeSchema, z.string()]),
})

export const getV4NodesNodeIdParentsHandler = defineHandler({
  param: z.object({ node_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: NodeParentListSchema,
})

export const getV4ProvisioningCustomersHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    include_attributes: z.stringbool().exactOptional(),
  }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-service-token': z.string().exactOptional(),
  }),
  response: CustomerListSchema,
})

export const postV4ProvisioningCustomersHandler = defineHandler({
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-service-token': z.string().exactOptional(),
  }),
  json: NewCustomerRequestSchema,
  response: NewCustomerResponseSchema,
})

export const getV4ProvisioningCustomersCustomerIdHandler = defineHandler({
  param: z.object({ customer_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ include_attributes: z.stringbool().exactOptional() }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-service-token': z.string().exactOptional(),
  }),
  response: CustomerSchema,
})

export const putV4ProvisioningCustomersCustomerIdHandler = defineHandler({
  param: z.object({ customer_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-service-token': z.string().exactOptional(),
  }),
  json: UpdateCustomerRequestSchema,
  response: UpdateCustomerResponseSchema,
})

export const deleteV4ProvisioningCustomersCustomerIdHandler = defineHandler({
  param: z.object({ customer_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-service-token': z.string().exactOptional() }),
})

export const getV4ProvisioningCustomersCustomerIdCustomerAttributesHandler = defineHandler({
  param: z.object({ customer_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  header: z.object({ 'x-sds-service-token': z.string().exactOptional() }),
  response: AttributesResponseSchema,
})

export const putV4ProvisioningCustomersCustomerIdCustomerAttributesHandler = defineHandler({
  param: z.object({ customer_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-service-token': z.string().exactOptional(),
  }),
  json: CustomerAttributesSchema,
  response: CustomerSchema,
})

export const postV4ProvisioningCustomersCustomerIdCustomerAttributesHandler = defineHandler({
  param: z.object({ customer_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-service-token': z.string().exactOptional(),
  }),
  json: CustomerAttributesSchema,
  response: CustomerSchema,
})

export const deleteV4ProvisioningCustomersCustomerIdCustomerAttributesKeyHandler = defineHandler({
  param: z.object({ customer_id: z.coerce.bigint().pipe(z.int64()), key: z.string() }),
  header: z.object({ 'x-sds-service-token': z.string().exactOptional() }),
})

export const getV4ProvisioningCustomersCustomerIdUsersHandler = defineHandler({
  param: z.object({ customer_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    include_attributes: z.stringbool().exactOptional(),
    include_roles: z.stringbool().exactOptional(),
    include_manageable_rooms: z.stringbool().exactOptional(),
  }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-service-token': z.string().exactOptional(),
  }),
  response: UserListSchema,
})

export const getV4ProvisioningWebhooksHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-service-token': z.string().exactOptional(),
  }),
  response: WebhookListSchema,
})

export const postV4ProvisioningWebhooksHandler = defineHandler({
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-service-token': z.string().exactOptional(),
  }),
  json: CreateWebhookRequestSchema,
  response: WebhookSchema,
})

export const getV4ProvisioningWebhooksEventTypesHandler = defineHandler({
  header: z.object({ 'x-sds-service-token': z.string().exactOptional() }),
  response: EventTypeListSchema,
})

export const getV4ProvisioningWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-service-token': z.string().exactOptional(),
  }),
  response: WebhookSchema,
})

export const putV4ProvisioningWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-service-token': z.string().exactOptional(),
  }),
  json: UpdateWebhookRequestSchema,
  response: WebhookSchema,
})

export const deleteV4ProvisioningWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-service-token': z.string().exactOptional() }),
})

export const postV4ProvisioningWebhooksWebhookIdResetLifetimeHandler = defineHandler({
  param: z.object({ webhook_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-service-token': z.string().exactOptional(),
  }),
  response: WebhookSchema,
})

export const getV4PublicSharesDownloadsAccessKeyHandler = defineHandler({
  param: z.object({ access_key: z.string() }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
  }),
  response: PublicDownloadShareSchema,
})

export const postV4PublicSharesDownloadsAccessKeyHandler = defineHandler({
  param: z.object({ access_key: z.string() }),
  json: PublicDownloadTokenGenerateRequestSchema,
  response: PublicDownloadTokenGenerateResponseSchema,
})

export const headV4PublicSharesDownloadsAccessKeyHandler = defineHandler({
  param: z.object({ access_key: z.string() }),
  query: z.object({ password: z.string().exactOptional() }),
})

export const getV4PublicSharesDownloadsAccessKeyTokenHandler = defineHandler({
  param: z.object({ access_key: z.string(), token: z.string() }),
  query: z.object({
    generic_mimetype: z.stringbool().exactOptional(),
    inline: z.stringbool().exactOptional(),
  }),
  header: z.object({ range: z.string().exactOptional() }),
})

export const headV4PublicSharesDownloadsAccessKeyTokenHandler = defineHandler({
  param: z.object({ access_key: z.string(), token: z.string() }),
  query: z.object({
    generic_mimetype: z.stringbool().exactOptional(),
    inline: z.stringbool().exactOptional(),
  }),
  header: z.object({ range: z.string().exactOptional() }),
})

export const getV4PublicSharesUploadsAccessKeyHandler = defineHandler({
  param: z.object({ access_key: z.string() }),
  header: z.object({
    'x-sds-share-password': z.string().exactOptional(),
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
  }),
  response: PublicUploadShareSchema,
})

export const postV4PublicSharesUploadsAccessKeyHandler = defineHandler({
  param: z.object({ access_key: z.string() }),
  json: CreateShareUploadChannelRequestSchema,
  response: CreateShareUploadChannelResponseSchema,
})

export const getV4PublicSharesUploadsAccessKeyUploadIdHandler = defineHandler({
  param: z.object({ access_key: z.string(), upload_id: z.string() }),
  response: S3ShareUploadStatusSchema,
})

export const putV4PublicSharesUploadsAccessKeyUploadIdHandler = defineHandler({
  param: z.object({ access_key: z.string(), upload_id: z.string() }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
  }),
  json: UserFileKeyListSchema,
  response: PublicUploadedFileDataSchema,
})

export const postV4PublicSharesUploadsAccessKeyUploadIdHandler = defineHandler({
  param: z.object({ access_key: z.string(), upload_id: z.string() }),
  header: z.object({
    'content-range': z.string().exactOptional(),
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
  }),
  form: z.object({ file: z.file().meta({ description: 'File' }) }),
  response: ChunkUploadResponseSchema,
})

export const deleteV4PublicSharesUploadsAccessKeyUploadIdHandler = defineHandler({
  param: z.object({ access_key: z.string(), upload_id: z.string() }),
})

export const putV4PublicSharesUploadsAccessKeyUploadIdS3Handler = defineHandler({
  param: z.object({ access_key: z.string(), upload_id: z.string() }),
  json: CompleteS3ShareUploadRequestSchema,
})

export const postV4PublicSharesUploadsAccessKeyUploadIdS3UrlsHandler = defineHandler({
  param: z.object({ access_key: z.string(), upload_id: z.string() }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
  }),
  json: GeneratePresignedUrlsRequestSchema,
  response: PresignedUrlListSchema,
})

export const getV4PublicSoftwareThirdPartyDependenciesHandler = defineHandler({
  response: z.array(ThirdPartyDependenciesDataSchema),
})

export const getV4PublicSoftwareVersionHandler = defineHandler({
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
  }),
  response: SoftwareVersionDataSchema,
})

export const getV4PublicSystemInfoHandler = defineHandler({
  query: z.object({ is_enabled: z.stringbool().exactOptional() }),
  response: SystemInfoSchema,
})

export const getV4PublicSystemInfoAuthAdHandler = defineHandler({
  query: z.object({ is_global_available: z.stringbool().exactOptional() }),
  response: ActiveDirectoryAuthInfoSchema,
})

export const getV4PublicSystemInfoAuthOpenidHandler = defineHandler({
  query: z.object({ is_global_available: z.stringbool().exactOptional() }),
  response: OpenIdAuthInfoSchema,
})

export const getV4PublicTimeHandler = defineHandler({
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
  }),
  response: SdsServerTimeSchema,
})

export const getV4ResourcesUserNotificationsScopesHandler = defineHandler({
  response: NotificationScopeListSchema,
})

export const getV4ResourcesUsersUserIdAvatarUuidHandler = defineHandler({
  param: z.object({ uuid: z.string(), user_id: z.coerce.bigint().pipe(z.int64()) }),
  response: AvatarSchema,
})

export const getV4RolesHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: RoleListSchema,
})

export const getV4RolesRoleIdGroupsHandler = defineHandler({
  param: z.object({
    role_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
  }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: RoleGroupListSchema,
})

export const postV4RolesRoleIdGroupsHandler = defineHandler({
  param: z.object({
    role_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: GroupIdsSchema,
  response: RoleGroupListSchema,
})

export const deleteV4RolesRoleIdGroupsHandler = defineHandler({
  param: z.object({
    role_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: GroupIdsSchema,
  response: RoleGroupListSchema,
})

export const getV4RolesRoleIdUsersHandler = defineHandler({
  param: z.object({
    role_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
  }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: RoleUserListSchema,
})

export const postV4RolesRoleIdUsersHandler = defineHandler({
  param: z.object({
    role_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: UserIdsSchema,
  response: RoleUserListSchema,
})

export const deleteV4RolesRoleIdUsersHandler = defineHandler({
  param: z.object({
    role_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: UserIdsSchema,
  response: RoleUserListSchema,
})

export const getV4SettingsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: CustomerSettingsResponseSchema,
})

export const putV4SettingsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: CustomerSettingsRequestSchema,
  response: CustomerSettingsResponseSchema,
})

export const getV4SettingsKeypairHandler = defineHandler({
  query: z.object({ version: z.string().exactOptional() }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: UserKeyPairContainerSchema,
})

export const postV4SettingsKeypairHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: UserKeyPairContainerSchema,
})

export const deleteV4SettingsKeypairHandler = defineHandler({
  query: z.object({ version: z.string().exactOptional() }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const getV4SettingsKeypairsHandler = defineHandler({
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: z.array(UserKeyPairContainerSchema),
})

export const postV4SettingsKeypairsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: CreateKeyPairRequestSchema,
})

export const getV4SettingsNotificationsChannelsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: NotificationChannelListSchema,
})

export const putV4SettingsNotificationsChannelsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: NotificationChannelActivationRequestSchema,
  response: NotificationChannelListSchema,
})

export const getV4SettingsWebhooksHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: WebhookListSchema,
})

export const postV4SettingsWebhooksHandler = defineHandler({
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: CreateWebhookRequestSchema,
  response: WebhookSchema,
})

export const getV4SettingsWebhooksEventTypesHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: EventTypeListSchema,
})

export const getV4SettingsWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: WebhookSchema,
})

export const putV4SettingsWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: UpdateWebhookRequestSchema,
  response: WebhookSchema,
})

export const deleteV4SettingsWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const postV4SettingsWebhooksWebhookIdResetLifetimeHandler = defineHandler({
  param: z.object({ webhook_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: WebhookSchema,
})

export const getV4SharesDownloadsHandler = defineHandler({
  query: z.object({
    filter: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: DownloadShareListSchema,
})

export const putV4SharesDownloadsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: UpdateDownloadSharesBulkRequestSchema,
})

export const postV4SharesDownloadsHandler = defineHandler({
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: CreateDownloadShareRequestSchema,
  response: DownloadShareSchema,
})

export const deleteV4SharesDownloadsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: DeleteDownloadSharesRequestSchema,
})

export const getV4SharesDownloadsShareIdHandler = defineHandler({
  param: z.object({ share_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: DownloadShareSchema,
})

export const putV4SharesDownloadsShareIdHandler = defineHandler({
  param: z.object({ share_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: UpdateDownloadShareRequestSchema,
  response: DownloadShareSchema,
})

export const deleteV4SharesDownloadsShareIdHandler = defineHandler({
  param: z.object({ share_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const postV4SharesDownloadsShareIdEmailHandler = defineHandler({
  param: z.object({ share_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: DownloadShareLinkEmailSchema,
})

export const getV4SharesDownloadsShareIdQrHandler = defineHandler({
  param: z.object({ share_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: DownloadShareSchema,
})

export const getV4SharesUploadsHandler = defineHandler({
  query: z.object({
    filter: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: UploadShareListSchema,
})

export const putV4SharesUploadsHandler = defineHandler({
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: UpdateUploadSharesBulkRequestSchema,
})

export const postV4SharesUploadsHandler = defineHandler({
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: CreateUploadShareRequestSchema,
  response: UploadShareSchema,
})

export const deleteV4SharesUploadsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: DeleteUploadSharesRequestSchema,
})

export const getV4SharesUploadsShareIdHandler = defineHandler({
  param: z.object({ share_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: UploadShareSchema,
})

export const putV4SharesUploadsShareIdHandler = defineHandler({
  param: z.object({ share_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: UpdateUploadShareRequestSchema,
  response: UploadShareSchema,
})

export const deleteV4SharesUploadsShareIdHandler = defineHandler({
  param: z.object({ share_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const postV4SharesUploadsShareIdEmailHandler = defineHandler({
  param: z.object({ share_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: UploadShareLinkEmailSchema,
})

export const getV4SharesUploadsShareIdQrHandler = defineHandler({
  param: z.object({ share_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: UploadShareSchema,
})

export const postV4SystemConfigActionsTestAdHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: TestActiveDirectoryConfigRequestSchema,
  response: TestActiveDirectoryConfigResponseSchema,
})

export const postV4SystemConfigActionsTestRadiusHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const getV4SystemConfigAuthAdsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: ActiveDirectoryConfigListSchema,
})

export const postV4SystemConfigAuthAdsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: CreateActiveDirectoryConfigRequestSchema,
  response: ActiveDirectoryConfigSchema,
})

export const getV4SystemConfigAuthAdsAdIdHandler = defineHandler({
  param: z.object({
    ad_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: ActiveDirectoryConfigSchema,
})

export const putV4SystemConfigAuthAdsAdIdHandler = defineHandler({
  param: z.object({
    ad_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: UpdateActiveDirectoryConfigRequestSchema,
  response: ActiveDirectoryConfigSchema,
})

export const deleteV4SystemConfigAuthAdsAdIdHandler = defineHandler({
  param: z.object({
    ad_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const getV4SystemConfigAuthOpenidIdpsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: z.array(OpenIdIdpConfigSchema),
})

export const postV4SystemConfigAuthOpenidIdpsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: CreateOpenIdIdpConfigRequestSchema,
  response: OpenIdIdpConfigSchema,
})

export const getV4SystemConfigAuthOpenidIdpsIdpIdHandler = defineHandler({
  param: z.object({
    idp_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: OpenIdIdpConfigSchema,
})

export const putV4SystemConfigAuthOpenidIdpsIdpIdHandler = defineHandler({
  param: z.object({
    idp_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: UpdateOpenIdIdpConfigRequestSchema,
  response: OpenIdIdpConfigSchema,
})

export const deleteV4SystemConfigAuthOpenidIdpsIdpIdHandler = defineHandler({
  param: z.object({
    idp_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const getV4SystemConfigAuthRadiusHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: RadiusConfigSchema,
})

export const putV4SystemConfigAuthRadiusHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: RadiusConfigUpdateRequestSchema,
  response: RadiusConfigSchema,
})

export const postV4SystemConfigAuthRadiusHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: RadiusConfigCreateRequestSchema,
  response: RadiusConfigSchema,
})

export const deleteV4SystemConfigAuthRadiusHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const getV4SystemConfigOauthClientsHandler = defineHandler({
  query: z.object({ filter: z.string().exactOptional(), sort: z.string().exactOptional() }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: z.array(OAuthClientSchema),
})

export const postV4SystemConfigOauthClientsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: CreateOAuthClientRequestSchema,
  response: OAuthClientSchema,
})

export const getV4SystemConfigOauthClientsClientIdHandler = defineHandler({
  param: z.object({ client_id: z.string() }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: OAuthClientSchema,
})

export const putV4SystemConfigOauthClientsClientIdHandler = defineHandler({
  param: z.object({ client_id: z.string() }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: UpdateOAuthClientRequestSchema,
  response: OAuthClientSchema,
})

export const deleteV4SystemConfigOauthClientsClientIdHandler = defineHandler({
  param: z.object({ client_id: z.string() }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const getV4SystemConfigPoliciesClassificationsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: ClassificationPoliciesConfigSchema,
})

export const putV4SystemConfigPoliciesClassificationsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: UpdateClassificationPoliciesConfigSchema,
  response: ClassificationPoliciesConfigSchema,
})

export const getV4SystemConfigPoliciesGuestUsersHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: GuestUsersPoliciesConfigSchema,
})

export const putV4SystemConfigPoliciesGuestUsersHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: UpdateGuestUsersPoliciesConfigSchema,
  response: GuestUsersPoliciesConfigSchema,
})

export const getV4SystemConfigPoliciesMfaHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: MfaPoliciesConfigSchema,
})

export const putV4SystemConfigPoliciesMfaHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: UpdateMfaPoliciesConfigSchema,
  response: MfaPoliciesConfigSchema,
})

export const getV4SystemConfigPoliciesPasswordsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: PasswordPoliciesConfigSchema,
})

export const putV4SystemConfigPoliciesPasswordsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: UpdatePasswordPoliciesConfigSchema,
  response: PasswordPoliciesConfigSchema,
})

export const postV4SystemConfigPoliciesPasswordsEnforceChangeHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const getV4SystemConfigPoliciesPasswordsPasswordTypeHandler = defineHandler({
  param: z.object({ password_type: z.enum(['login', 'encryption', 'shares']) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: PasswordPoliciesConfigSchema,
})

export const getV4SystemConfigSettingsAuthHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: AuthConfigSchema,
})

export const putV4SystemConfigSettingsAuthHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: AuthConfigSchema,
  response: AuthConfigSchema,
})

export const getV4SystemConfigSettingsDefaultsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: SystemDefaultsSchema,
})

export const putV4SystemConfigSettingsDefaultsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: UpdateSystemDefaultsSchema,
  response: SystemDefaultsSchema,
})

export const getV4SystemConfigSettingsEventlogHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: EventlogConfigSchema,
})

export const putV4SystemConfigSettingsEventlogHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: UpdateEventlogConfigSchema,
  response: EventlogConfigSchema,
})

export const getV4SystemConfigSettingsGeneralHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: GeneralSettingsSchema,
})

export const putV4SystemConfigSettingsGeneralHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: UpdateGeneralSettingsSchema,
  response: GeneralSettingsSchema,
})

export const getV4SystemConfigSettingsInfrastructureHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: InfrastructurePropertiesSchema,
})

export const getV4SystemConfigSettingsSyslogHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: SyslogConfigSchema,
})

export const putV4SystemConfigSettingsSyslogHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: UpdateSyslogConfigSchema,
  response: SyslogConfigSchema,
})

export const getV4SystemConfigStorageS3Handler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: S3ConfigSchema,
})

export const putV4SystemConfigStorageS3Handler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: S3ConfigUpdateRequestSchema,
  response: S3ConfigSchema,
})

export const postV4SystemConfigStorageS3Handler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: S3ConfigCreateRequestSchema,
  response: S3ConfigSchema,
})

export const getV4SystemConfigStorageS3TagsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: S3TagListSchema,
})

export const postV4SystemConfigStorageS3TagsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: S3TagCreateRequestSchema,
  response: S3TagSchema,
})

export const getV4SystemConfigStorageS3TagsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: S3TagSchema,
})

export const deleteV4SystemConfigStorageS3TagsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const putV4UploadsTokenHandler = defineHandler({
  param: z.object({ token: z.string() }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
  }),
  json: CompleteUploadRequestSchema,
  response: NodeSchema,
})

export const postV4UploadsTokenHandler = defineHandler({
  param: z.object({ token: z.string() }),
  header: z.object({ 'content-range': z.string().exactOptional() }),
  form: z.object({ file: z.file().meta({ description: 'File' }) }),
  response: ChunkUploadResponseSchema,
})

export const deleteV4UploadsTokenHandler = defineHandler({ param: z.object({ token: z.string() }) })

export const getV4UserAccountHandler = defineHandler({
  query: z.object({ more_info: z.stringbool().exactOptional() }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: UserAccountSchema,
})

export const putV4UserAccountHandler = defineHandler({
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: UpdateUserAccountRequestSchema,
  response: UserAccountSchema,
})

export const getV4UserAccountAvatarHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: AvatarSchema,
})

export const postV4UserAccountAvatarHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  form: z.object({ file: z.file().meta({ description: 'File' }) }),
  response: AvatarSchema,
})

export const deleteV4UserAccountAvatarHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: AvatarSchema,
})

export const getV4UserAccountCustomerHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: CustomerDataSchema,
})

export const putV4UserAccountCustomerHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: EnableCustomerEncryptionRequestSchema,
  response: CustomerDataSchema,
})

export const getV4UserAccountCustomerKeypairHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: UserKeyPairContainerSchema,
})

export const getV4UserAccountKeypairHandler = defineHandler({
  query: z.object({ version: z.string().exactOptional() }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: UserKeyPairContainerSchema,
})

export const postV4UserAccountKeypairHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: UserKeyPairContainerSchema,
})

export const deleteV4UserAccountKeypairHandler = defineHandler({
  query: z.object({ version: z.string().exactOptional() }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const getV4UserAccountKeypairsHandler = defineHandler({
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: z.array(UserKeyPairContainerSchema),
})

export const postV4UserAccountKeypairsHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: CreateKeyPairRequestSchema,
})

export const getV4UserAccountMfaHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: UserMfaStatusResponseSchema,
})

export const deleteV4UserAccountMfaHandler = defineHandler({
  query: z.object({ emergency_code: z.string() }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const getV4UserAccountMfaTotpHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: TotpSetupResponseSchema,
})

export const postV4UserAccountMfaTotpHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: MfaTotpConfirmationRequestSchema,
})

export const deleteV4UserAccountMfaTotpIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ valid_otp: z.string() }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const putV4UserAccountPasswordHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: ChangeUserPasswordRequestSchema,
})

export const postV4UserLogoutHandler = defineHandler({
  query: z.object({ everywhere: z.stringbool().exactOptional() }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const getV4UserNotificationsConfigHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: NotificationConfigListSchema,
})

export const putV4UserNotificationsConfigIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: NotificationConfigChangeRequestSchema,
  response: NotificationConfigSchema,
})

export const getV4UserOauthApprovalsHandler = defineHandler({
  query: z.object({ sort: z.string().exactOptional() }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: z.array(OAuthApprovalSchema),
})

export const deleteV4UserOauthApprovalsClientIdHandler = defineHandler({
  param: z.object({ client_id: z.string() }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const getV4UserOauthAuthorizationsHandler = defineHandler({
  query: z.object({ filter: z.string().exactOptional(), sort: z.string().exactOptional() }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: z.array(OAuthAuthorizationSchema),
})

export const deleteV4UserOauthAuthorizationsClientIdHandler = defineHandler({
  param: z.object({ client_id: z.string() }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const deleteV4UserOauthAuthorizationsClientIdAuthorizationIdHandler = defineHandler({
  param: z.object({ client_id: z.string(), authorization_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const getV4UserPingHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const getV4UserProfileAttributesHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: AttributesResponseSchema,
})

export const putV4UserProfileAttributesHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: ProfileAttributesRequestSchema,
  response: ProfileAttributesSchema,
})

export const postV4UserProfileAttributesHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: ProfileAttributesRequestSchema,
  response: ProfileAttributesSchema,
})

export const deleteV4UserProfileAttributesKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const getV4UserSubscriptionsDownloadSharesHandler = defineHandler({
  query: z.object({
    filter: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: SubscribedDownloadShareListSchema,
})

export const putV4UserSubscriptionsDownloadSharesHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: UpdateSubscriptionsBulkRequestSchema,
})

export const postV4UserSubscriptionsDownloadSharesShareIdHandler = defineHandler({
  param: z.object({ share_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: SubscribedDownloadShareSchema,
})

export const deleteV4UserSubscriptionsDownloadSharesShareIdHandler = defineHandler({
  param: z.object({ share_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const getV4UserSubscriptionsNodesHandler = defineHandler({
  query: z.object({
    filter: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: SubscribedNodeListSchema,
})

export const putV4UserSubscriptionsNodesHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: UpdateSubscriptionsBulkRequestSchema,
})

export const postV4UserSubscriptionsNodesNodeIdHandler = defineHandler({
  param: z.object({ node_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: SubscribedNodeSchema,
})

export const deleteV4UserSubscriptionsNodesNodeIdHandler = defineHandler({
  param: z.object({ node_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const getV4UserSubscriptionsUploadSharesHandler = defineHandler({
  query: z.object({
    filter: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: SubscribedUploadShareListSchema,
})

export const putV4UserSubscriptionsUploadSharesHandler = defineHandler({
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  json: UpdateSubscriptionsBulkRequestSchema,
})

export const postV4UserSubscriptionsUploadSharesShareIdHandler = defineHandler({
  param: z.object({ share_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: SubscribedUploadShareSchema,
})

export const deleteV4UserSubscriptionsUploadSharesShareIdHandler = defineHandler({
  param: z.object({ share_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const getV4UsersHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    include_attributes: z.stringbool().exactOptional(),
    include_roles: z.stringbool().exactOptional(),
    include_manageable_rooms: z.stringbool().exactOptional(),
  }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: UserListSchema,
})

export const postV4UsersHandler = defineHandler({
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: CreateUserRequestSchema,
  response: UserDataSchema,
})

export const getV4UsersUserIdHandler = defineHandler({
  param: z.object({ user_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ effective_roles: z.stringbool().exactOptional() }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: UserDataSchema,
})

export const putV4UsersUserIdHandler = defineHandler({
  param: z.object({ user_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: UpdateUserRequestSchema,
  response: UserDataSchema,
})

export const deleteV4UsersUserIdHandler = defineHandler({
  param: z.object({ user_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})

export const getV4UsersUserIdGroupsHandler = defineHandler({
  param: z.object({ user_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
  }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: UserGroupListSchema,
})

export const getV4UsersUserIdLastAdminRoomsHandler = defineHandler({
  param: z.object({ user_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: LastAdminUserRoomListSchema,
})

export const postV4UsersUserIdMfaEmergencyCodeHandler = defineHandler({
  param: z.object({ user_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: EmergencyMfaCodeResponseSchema,
})

export const getV4UsersUserIdRolesHandler = defineHandler({
  param: z.object({ user_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: RoleListSchema,
})

export const getV4UsersUserIdRoomsHandler = defineHandler({
  param: z.object({ user_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
  }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  response: RoomTreeDataListSchema,
})

export const getV4UsersUserIdUserAttributesHandler = defineHandler({
  param: z.object({ user_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
  response: AttributesResponseSchema,
})

export const putV4UsersUserIdUserAttributesHandler = defineHandler({
  param: z.object({ user_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: UserAttributesSchema,
  response: UserDataSchema,
})

export const postV4UsersUserIdUserAttributesHandler = defineHandler({
  param: z.object({ user_id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
    'x-sds-auth-token': z.string().exactOptional(),
  }),
  json: UserAttributesSchema,
  response: UserDataSchema,
})

export const deleteV4UsersUserIdUserAttributesKeyHandler = defineHandler({
  param: z.object({ user_id: z.coerce.bigint().pipe(z.int64()), key: z.string() }),
  header: z.object({ 'x-sds-auth-token': z.string().exactOptional() }),
})
