import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const UserInfoSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'The displayed name of the user.' })
      .exactOptional(),
    email: z.string().meta({ description: 'The email address of the user.' }).exactOptional(),
  })
  .meta({ description: "User's information." })

export type UserInfo = z.infer<typeof UserInfoSchema>

export const AccountCountSchema = z
  .object({
    account: UserInfoSchema.meta({ description: 'Account owner.' }).exactOptional(),
    count: z
      .string()
      .meta({ description: 'The number of results (messages or files) found for this account.' })
      .exactOptional(),
  })
  .meta({ description: 'The results count for each account.' })

export type AccountCount = z.infer<typeof AccountCountSchema>

export const AccountCountErrorSchema = z
  .object({
    account: UserInfoSchema.meta({ description: 'Account owner.' }).exactOptional(),
    errorType: z
      .enum([
        'ERROR_TYPE_UNSPECIFIED',
        'WILDCARD_TOO_BROAD',
        'TOO_MANY_TERMS',
        'LOCATION_UNAVAILABLE',
        'UNKNOWN',
        'DEADLINE_EXCEEDED',
      ])
      .meta({ description: 'Account query error.' })
      .exactOptional(),
  })
  .meta({ description: 'An error that occurred when querying a specific account' })

export type AccountCountError = z.infer<typeof AccountCountErrorSchema>

export const AccountInfoSchema = z
  .object({
    emails: z
      .array(z.string())
      .meta({ description: 'A set of accounts to search.' })
      .exactOptional(),
  })
  .meta({ description: 'The accounts to search' })

export type AccountInfo = z.infer<typeof AccountInfoSchema>

export const HeldAccountSchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description:
          'The account ID, as provided by the [Admin SDK](https://developers.google.com/admin-sdk/).',
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description:
          'The primary email address of the account. If used as an input, this takes precedence over **accountId**.',
      })
      .exactOptional(),
    firstName: z
      .string()
      .meta({ description: 'Output only. The first name of the account holder.' })
      .exactOptional(),
    holdTime: z
      .string()
      .meta({ description: 'Output only. When the account was put on hold.' })
      .exactOptional(),
    lastName: z
      .string()
      .meta({ description: 'Output only. The last name of the account holder.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An account covered by a hold. This structure is immutable. It can be an individual account or a Google Group, depending on the service. To work with Vault resources, the account must have the [required Vault privileges] (https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
  })

export type HeldAccount = z.infer<typeof HeldAccountSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const AddHeldAccountResultSchema = z
  .object({
    account: HeldAccountSchema.meta({
      description: 'Returned when the account was successfully created.',
    }).exactOptional(),
    status: StatusSchema.meta({
      description: 'Reports the request status. If it failed, returns an error message.',
    }).exactOptional(),
  })
  .meta({
    description: 'The status of each account creation, and the **HeldAccount**, if successful.',
  })

export type AddHeldAccountResult = z.infer<typeof AddHeldAccountResultSchema>

export const AddHeldAccountsRequestSchema = z
  .object({
    accountIds: z
      .array(z.string())
      .meta({
        description:
          'A comma-separated list of the account IDs of the accounts to add to the hold. Specify either **emails** or **account_ids**, but not both.',
      })
      .exactOptional(),
    emails: z
      .array(z.string())
      .meta({
        description:
          'A comma-separated list of the emails of the accounts to add to the hold. Specify either **emails** or **account_ids**, but not both.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Add a list of accounts to a hold.' })

export type AddHeldAccountsRequest = z.infer<typeof AddHeldAccountsRequestSchema>

export const AddHeldAccountsResponseSchema = z
  .object({
    responses: z
      .array(AddHeldAccountResultSchema)
      .meta({ description: 'The list of responses, in the same order as the batch request.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for batch create held accounts.' })

export type AddHeldAccountsResponse = z.infer<typeof AddHeldAccountsResponseSchema>

export const MatterPermissionSchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description:
          'The account ID, as provided by the [Admin SDK](https://developers.google.com/admin-sdk/).',
      })
      .exactOptional(),
    role: z
      .enum(['ROLE_UNSPECIFIED', 'COLLABORATOR', 'OWNER'])
      .meta({ description: "The user's role for the matter." })
      .exactOptional(),
  })
  .meta({
    description:
      'Users can be matter owners or collaborators. Each matter has only one owner. All others users who can access the matter are collaborators. When an account is purged, its corresponding MatterPermission resources cease to exist.',
  })

export type MatterPermission = z.infer<typeof MatterPermissionSchema>

export const AddMatterPermissionsRequestSchema = z
  .object({
    ccMe: z
      .boolean()
      .meta({
        description:
          'Only relevant if **sendEmails** is **true**. To CC the requestor in the email message, set to **true**. To not CC requestor, set to **false**.',
      })
      .exactOptional(),
    matterPermission: MatterPermissionSchema.meta({
      description: 'The account and its role to add.',
    }).exactOptional(),
    sendEmails: z
      .boolean()
      .meta({
        description:
          'To send a notification email to the added account, set to **true**. To not send a notification email, set to **false**.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Add an account with the permission specified. The role cannot be owner. If an account already has a role in the matter, the existing role is overwritten.',
  })

export type AddMatterPermissionsRequest = z.infer<typeof AddMatterPermissionsRequestSchema>

export const CancelOperationRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Operations.CancelOperation.' })

export type CancelOperationRequest = z.infer<typeof CancelOperationRequestSchema>

export const CloseMatterRequestSchema = z.object({}).meta({ description: 'Close a matter by ID.' })

export type CloseMatterRequest = z.infer<typeof CloseMatterRequestSchema>

export const MatterSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'An optional description for the matter.' })
      .exactOptional(),
    matterId: z
      .string()
      .meta({
        description:
          'The matter ID, which is generated by the server. Leave blank when creating a matter.',
      })
      .exactOptional(),
    matterPermissions: z
      .array(MatterPermissionSchema)
      .meta({
        description:
          'Lists the users and their permission for the matter. Currently there is no programmer defined limit on the number of permissions a matter can have.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the matter.' }).exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'OPEN', 'CLOSED', 'DELETED'])
      .meta({ description: 'The state of the matter.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a matter. To work with Vault resources, the account must have the [required Vault privileges] (https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
  })

export type Matter = z.infer<typeof MatterSchema>

export const CloseMatterResponseSchema = z
  .object({
    matter: MatterSchema.meta({
      description: 'The updated matter, with state **CLOSED**.',
    }).exactOptional(),
  })
  .meta({ description: 'Response to a CloseMatterRequest.' })

export type CloseMatterResponse = z.infer<typeof CloseMatterResponseSchema>

export const CloudStorageFileSchema = z
  .object({
    bucketName: z
      .string()
      .meta({
        description:
          'The name of the Cloud Storage bucket for the export file. You can use this value in the [Cloud Storage JSON or XML APIs](https://cloud.google.com/storage/docs/apis), but not to list the bucket contents. Instead, you can [get individual export files](https://cloud.google.com/storage/docs/json_api/v1/objects/get) by object name.',
      })
      .exactOptional(),
    md5Hash: z.string().meta({ description: 'The md5 hash of the file.' }).exactOptional(),
    objectName: z
      .string()
      .meta({
        description:
          'The name of the Cloud Storage object for the export file. You can use this value in the [Cloud Storage JSON or XML APIs](https://cloud.google.com/storage/docs/apis).',
      })
      .exactOptional(),
    size: z.string().meta({ description: 'The export file size.' }).exactOptional(),
  })
  .meta({ description: 'The export file in Cloud Storage' })

export type CloudStorageFile = z.infer<typeof CloudStorageFileSchema>

export const CloudStorageSinkSchema = z
  .object({
    files: z
      .array(CloudStorageFileSchema)
      .meta({ description: 'Output only. The exported files in Cloud Storage.' })
      .exactOptional(),
  })
  .meta({ description: 'Export sink for Cloud Storage files.' })

export type CloudStorageSink = z.infer<typeof CloudStorageSinkSchema>

export const HeldDriveQuerySchema = z
  .object({
    includeSharedDriveFiles: z
      .boolean()
      .meta({ description: 'To include files in shared drives in the hold, set to **true**.' })
      .exactOptional(),
    includeTeamDriveFiles: z
      .boolean()
      .meta({ description: 'To include files in Team Drives in the hold, set to **true**.' })
      .exactOptional(),
  })
  .meta({ description: 'Options for Drive holds.' })

export type HeldDriveQuery = z.infer<typeof HeldDriveQuerySchema>

export const HeldGroupsQuerySchema = z
  .object({
    endTime: z
      .string()
      .meta({
        description:
          'The end time for the query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'The start time for the query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
      })
      .exactOptional(),
    terms: z
      .string()
      .meta({
        description:
          'The [search operators](https://support.google.com/vault/answer/2474474) used to refine the messages covered by the hold.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Query options for group holds.' })

export type HeldGroupsQuery = z.infer<typeof HeldGroupsQuerySchema>

export const HeldHangoutsChatQuerySchema = z
  .object({
    includeRooms: z
      .boolean()
      .meta({
        description:
          'To include messages in Chat spaces the user was a member of, set to **true**.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Options for Chat holds.' })

export type HeldHangoutsChatQuery = z.infer<typeof HeldHangoutsChatQuerySchema>

export const HeldMailQuerySchema = z
  .object({
    endTime: z
      .string()
      .meta({
        description:
          'The end time for the query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'The start time for the query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
      })
      .exactOptional(),
    terms: z
      .string()
      .meta({
        description:
          'The [search operators](https://support.google.com/vault/answer/2474474) used to refine the messages covered by the hold.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Query options for Gmail holds.' })

export type HeldMailQuery = z.infer<typeof HeldMailQuerySchema>

export const HeldVoiceQuerySchema = z
  .object({
    coveredData: z
      .array(z.enum(['COVERED_DATA_UNSPECIFIED', 'TEXT_MESSAGES', 'VOICEMAILS', 'CALL_LOGS']))
      .meta({
        description:
          'A list of data types covered by the hold. Should be non-empty. Order does not matter and duplicates are ignored.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Options for Voice holds.' })

export type HeldVoiceQuery = z.infer<typeof HeldVoiceQuerySchema>

export const CorpusQuerySchema = z
  .object({
    driveQuery: HeldDriveQuerySchema.meta({
      description:
        'Service-specific options for Drive holds. If set, **CorpusType** must be **DRIVE**.',
    }).exactOptional(),
    groupsQuery: HeldGroupsQuerySchema.meta({
      description:
        'Service-specific options for Groups holds. If set, **CorpusType** must be **GROUPS**.',
    }).exactOptional(),
    hangoutsChatQuery: HeldHangoutsChatQuerySchema.meta({
      description:
        'Service-specific options for Chat holds. If set, **CorpusType** must be **HANGOUTS_CHAT**.',
    }).exactOptional(),
    mailQuery: HeldMailQuerySchema.meta({
      description:
        'Service-specific options for Gmail holds. If set, **CorpusType** must be **MAIL**.',
    }).exactOptional(),
    voiceQuery: HeldVoiceQuerySchema.meta({
      description:
        'Service-specific options for Voice holds. If set, **CorpusType** must be **VOICE**.',
    }).exactOptional(),
  })
  .meta({ description: 'Service-specific options for holds.' })

export type CorpusQuery = z.infer<typeof CorpusQuerySchema>

export const DriveOptionsSchema = z
  .object({
    clientSideEncryptedOption: z
      .enum([
        'CLIENT_SIDE_ENCRYPTED_OPTION_UNSPECIFIED',
        'CLIENT_SIDE_ENCRYPTED_OPTION_ANY',
        'CLIENT_SIDE_ENCRYPTED_OPTION_ENCRYPTED',
        'CLIENT_SIDE_ENCRYPTED_OPTION_UNENCRYPTED',
      ])
      .meta({
        description:
          'Set whether the results include only content encrypted with [Google Workspace Client-side encryption](https://support.google.com/a?p=cse_ov) content, only unencrypted content, or both. Defaults to both. Currently supported for Drive.',
      })
      .exactOptional(),
    includeSharedDrives: z
      .boolean()
      .meta({ description: 'Set to **true** to include shared drives.' })
      .exactOptional(),
    includeTeamDrives: z
      .boolean()
      .meta({ description: 'Set to true to include Team Drive.' })
      .exactOptional(),
    versionDate: z
      .string()
      .meta({
        description:
          'Search the current version of the Drive file, but export the contents of the last version saved before 12:00 AM UTC on the specified date. Enter the date in UTC.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Additional options for Drive search' })

export type DriveOptions = z.infer<typeof DriveOptionsSchema>

export const HangoutsChatInfoSchema = z
  .object({
    roomId: z
      .array(z.string())
      .meta({
        description:
          'A list of Chat spaces IDs, as provided by the [Chat API](https://developers.google.com/chat). There is a limit of exporting from 500 Chat spaces per request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The Chat spaces to search' })

export type HangoutsChatInfo = z.infer<typeof HangoutsChatInfoSchema>

export const HangoutsChatOptionsSchema = z
  .object({
    includeRooms: z
      .boolean()
      .meta({
        description:
          'For searches by account or organizational unit, set to **true** to include rooms.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Additional options for Google Chat search' })

export type HangoutsChatOptions = z.infer<typeof HangoutsChatOptionsSchema>

export const MailOptionsSchema = z
  .object({
    clientSideEncryptedOption: z
      .enum([
        'CLIENT_SIDE_ENCRYPTED_OPTION_UNSPECIFIED',
        'CLIENT_SIDE_ENCRYPTED_OPTION_ANY',
        'CLIENT_SIDE_ENCRYPTED_OPTION_ENCRYPTED',
        'CLIENT_SIDE_ENCRYPTED_OPTION_UNENCRYPTED',
      ])
      .meta({
        description:
          'Specifies whether the results should include encrypted content, unencrypted content, or both. Defaults to including both.',
      })
      .exactOptional(),
    excludeDrafts: z
      .boolean()
      .meta({ description: 'Set to **true** to exclude drafts.' })
      .exactOptional(),
  })
  .meta({ description: 'Additional options for Gmail search' })

export type MailOptions = z.infer<typeof MailOptionsSchema>

export const OrgUnitInfoSchema = z
  .object({
    orgUnitId: z
      .string()
      .meta({
        description:
          'The name of the organizational unit to search, as provided by the [Admin SDK Directory API](https://developers.google.com/admin-sdk/directory/).',
      })
      .exactOptional(),
  })
  .meta({ description: 'The organizational unit to search' })

export type OrgUnitInfo = z.infer<typeof OrgUnitInfoSchema>

export const SharedDriveInfoSchema = z
  .object({
    sharedDriveIds: z
      .array(z.string())
      .meta({
        description:
          'A list of shared drive IDs, as provided by the [Drive API](https://developers.google.com/drive).',
      })
      .exactOptional(),
  })
  .meta({ description: 'The shared drives to search' })

export type SharedDriveInfo = z.infer<typeof SharedDriveInfoSchema>

export const SitesUrlInfoSchema = z
  .object({
    urls: z
      .array(z.string())
      .meta({ description: 'A list of published site URLs.' })
      .exactOptional(),
  })
  .meta({ description: 'The published site URLs of new Google Sites to search' })

export type SitesUrlInfo = z.infer<typeof SitesUrlInfoSchema>

export const TeamDriveInfoSchema = z
  .object({
    teamDriveIds: z
      .array(z.string())
      .meta({
        description:
          'List of Team Drive IDs, as provided by the [Drive API](https://developers.google.com/drive).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Team Drives to search' })

export type TeamDriveInfo = z.infer<typeof TeamDriveInfoSchema>

export const VoiceOptionsSchema = z
  .object({
    coveredData: z
      .array(z.enum(['COVERED_DATA_UNSPECIFIED', 'TEXT_MESSAGES', 'VOICEMAILS', 'CALL_LOGS']))
      .meta({ description: 'Datatypes to search' })
      .exactOptional(),
  })
  .meta({ description: 'Additional options for Voice search' })

export type VoiceOptions = z.infer<typeof VoiceOptionsSchema>

export const QuerySchema = z
  .object({
    accountInfo: AccountInfoSchema.meta({
      description: 'Required when **SearchMethod** is **ACCOUNT**.',
    }).exactOptional(),
    corpus: z
      .enum(['CORPUS_TYPE_UNSPECIFIED', 'DRIVE', 'MAIL', 'GROUPS', 'HANGOUTS_CHAT', 'VOICE'])
      .meta({ description: 'The Google Workspace service to search.' })
      .exactOptional(),
    dataScope: z
      .enum(['DATA_SCOPE_UNSPECIFIED', 'ALL_DATA', 'HELD_DATA', 'UNPROCESSED_DATA'])
      .meta({ description: 'The data source to search.' })
      .exactOptional(),
    driveOptions: DriveOptionsSchema.meta({
      description: 'Set Drive search-specific options.',
    }).exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'The end time for the search query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
      })
      .exactOptional(),
    hangoutsChatInfo: HangoutsChatInfoSchema.meta({
      description: 'Required when **SearchMethod** is **ROOM**. (read-only)',
    }).exactOptional(),
    hangoutsChatOptions: HangoutsChatOptionsSchema.meta({
      description: 'Set Chat search-specific options. (read-only)',
    }).exactOptional(),
    mailOptions: MailOptionsSchema.meta({
      description: 'Set Gmail search-specific options.',
    }).exactOptional(),
    method: z
      .enum([
        'SEARCH_METHOD_UNSPECIFIED',
        'ACCOUNT',
        'ORG_UNIT',
        'TEAM_DRIVE',
        'ENTIRE_ORG',
        'ROOM',
        'SITES_URL',
        'SHARED_DRIVE',
      ])
      .meta({
        description:
          'The entity to search. This field replaces **searchMethod** to support shared drives. When **searchMethod** is **TEAM_DRIVE**, the response of this field is **SHARED_DRIVE**.',
      })
      .exactOptional(),
    orgUnitInfo: OrgUnitInfoSchema.meta({
      description: 'Required when **SearchMethod** is **ORG_UNIT**.',
    }).exactOptional(),
    searchMethod: z
      .enum([
        'SEARCH_METHOD_UNSPECIFIED',
        'ACCOUNT',
        'ORG_UNIT',
        'TEAM_DRIVE',
        'ENTIRE_ORG',
        'ROOM',
        'SITES_URL',
        'SHARED_DRIVE',
      ])
      .meta({ description: 'The search method to use.' })
      .exactOptional(),
    sharedDriveInfo: SharedDriveInfoSchema.meta({
      description: 'Required when **SearchMethod** is **SHARED_DRIVE**.',
    }).exactOptional(),
    sitesUrlInfo: SitesUrlInfoSchema.meta({
      description: 'Required when **SearchMethod** is **SITES_URL**.',
    }).exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'The start time for the search query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
      })
      .exactOptional(),
    teamDriveInfo: TeamDriveInfoSchema.meta({
      description: 'Required when **SearchMethod** is **TEAM_DRIVE**.',
    }).exactOptional(),
    terms: z
      .string()
      .meta({
        description:
          'Service-specific [search operators](https://support.google.com/vault/answer/2474474) to filter search results.',
      })
      .exactOptional(),
    timeZone: z
      .string()
      .meta({
        description:
          'The time zone name. It should be an IANA TZ name, such as "America/Los_Angeles". For a list of time zone names, see [Time Zone](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). For more information about how Vault uses time zones, see [the Vault help center](https://support.google.com/vault/answer/6092995#time).',
      })
      .exactOptional(),
    voiceOptions: VoiceOptionsSchema.meta({
      description: 'Set Voice search-specific options.',
    }).exactOptional(),
  })
  .meta({ description: 'The query definition used for search and export.' })

export type Query = z.infer<typeof QuerySchema>

export const CountArtifactsMetadataSchema = z
  .object({
    endTime: z
      .string()
      .meta({ description: 'End time of count operation. Available when operation is done.' })
      .exactOptional(),
    matterId: z
      .string()
      .meta({ description: 'The matter ID of the associated matter.' })
      .exactOptional(),
    query: QuerySchema.meta({ description: 'The search query from the request.' }).exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Creation time of count operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Long running operation metadata for CountArtifacts.' })

export type CountArtifactsMetadata = z.infer<typeof CountArtifactsMetadataSchema>

export const CountArtifactsRequestSchema = z
  .object({
    query: QuerySchema.meta({ description: 'The search query.' }).exactOptional(),
    view: z
      .enum(['COUNT_RESULT_VIEW_UNSPECIFIED', 'TOTAL_COUNT', 'ALL'])
      .meta({ description: 'Sets the granularity of the count results.' })
      .exactOptional(),
  })
  .meta({ description: 'Count artifacts request.' })

export type CountArtifactsRequest = z.infer<typeof CountArtifactsRequestSchema>

export const GroupsCountResultSchema = z
  .object({
    accountCountErrors: z
      .array(AccountCountErrorSchema)
      .meta({ description: 'Error occurred when querying these accounts.' })
      .exactOptional(),
    accountCounts: z
      .array(AccountCountSchema)
      .meta({
        description: 'Subtotal count per matching account that have more than zero messages.',
      })
      .exactOptional(),
    matchingAccountsCount: z
      .string()
      .meta({
        description:
          'Total number of accounts that can be queried and have more than zero messages.',
      })
      .exactOptional(),
    nonQueryableAccounts: z
      .array(z.string())
      .meta({
        description:
          'When **DataScope** is **HELD_DATA**, these accounts in the request are not queried because they are not on hold. For other data scope, this field is not set.',
      })
      .exactOptional(),
    queriedAccountsCount: z
      .string()
      .meta({ description: 'Total number of accounts involved in this count operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Groups specific count metrics.' })

export type GroupsCountResult = z.infer<typeof GroupsCountResultSchema>

export const MailCountResultSchema = z
  .object({
    accountCountErrors: z
      .array(AccountCountErrorSchema)
      .meta({ description: 'Errors occurred when querying these accounts.' })
      .exactOptional(),
    accountCounts: z
      .array(AccountCountSchema)
      .meta({
        description: 'Subtotal count per matching account that have more than zero messages.',
      })
      .exactOptional(),
    matchingAccountsCount: z
      .string()
      .meta({
        description:
          'Total number of accounts that can be queried and have more than zero messages.',
      })
      .exactOptional(),
    nonQueryableAccounts: z
      .array(z.string())
      .meta({
        description:
          'When **DataScope** is **HELD_DATA** and when account emails are passed in explicitly, the list of accounts in the request that are not queried because they are not on hold in the matter. For other data scopes, this field is not set.',
      })
      .exactOptional(),
    queriedAccountsCount: z
      .string()
      .meta({ description: 'Total number of accounts involved in this count operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Gmail and classic Hangouts-specific count metrics.' })

export type MailCountResult = z.infer<typeof MailCountResultSchema>

export const CountArtifactsResponseSchema = z
  .object({
    groupsCountResult: GroupsCountResultSchema.meta({
      description: 'Count metrics for Groups.',
    }).exactOptional(),
    mailCountResult: MailCountResultSchema.meta({
      description: 'Count metrics for Gmail and classic Hangouts.',
    }).exactOptional(),
    totalCount: z.string().meta({ description: 'Total count of messages.' }).exactOptional(),
  })
  .meta({ description: 'Definition of the response for method CountArtifacts.' })

export type CountArtifactsResponse = z.infer<typeof CountArtifactsResponseSchema>

export const DriveExportOptionsSchema = z
  .object({
    includeAccessInfo: z
      .boolean()
      .meta({
        description:
          'To include access level information for users with [indirect access](https://support.google.com/vault/answer/6099459#metadata) to files, set to **true**.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Options for Drive exports.' })

export type DriveExportOptions = z.infer<typeof DriveExportOptionsSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const GroupsExportOptionsSchema = z
  .object({
    exportFormat: z
      .enum(['EXPORT_FORMAT_UNSPECIFIED', 'MBOX', 'PST'])
      .meta({ description: 'The file format for exported messages.' })
      .exactOptional(),
  })
  .meta({ description: 'Options for Groups exports.' })

export type GroupsExportOptions = z.infer<typeof GroupsExportOptionsSchema>

export const HangoutsChatExportOptionsSchema = z
  .object({
    exportFormat: z
      .enum(['EXPORT_FORMAT_UNSPECIFIED', 'MBOX', 'PST'])
      .meta({ description: 'The file format for exported messages.' })
      .exactOptional(),
  })
  .meta({ description: 'Options for Chat exports.' })

export type HangoutsChatExportOptions = z.infer<typeof HangoutsChatExportOptionsSchema>

export const MailExportOptionsSchema = z
  .object({
    exportFormat: z
      .enum(['EXPORT_FORMAT_UNSPECIFIED', 'MBOX', 'PST'])
      .meta({ description: 'The file format for exported messages.' })
      .exactOptional(),
    showConfidentialModeContent: z
      .boolean()
      .meta({ description: 'To export confidential mode content, set to **true**.' })
      .exactOptional(),
    useNewExport: z
      .boolean()
      .meta({ description: 'To use the new export system, set to **true**.' })
      .exactOptional(),
  })
  .meta({ description: 'Options for Gmail exports.' })

export type MailExportOptions = z.infer<typeof MailExportOptionsSchema>

export const VoiceExportOptionsSchema = z
  .object({
    exportFormat: z
      .enum(['EXPORT_FORMAT_UNSPECIFIED', 'MBOX', 'PST'])
      .meta({ description: 'The file format for exported text messages.' })
      .exactOptional(),
  })
  .meta({ description: 'The options for Voice exports.' })

export type VoiceExportOptions = z.infer<typeof VoiceExportOptionsSchema>

export const ExportOptionsSchema = z
  .object({
    driveOptions: DriveExportOptionsSchema.meta({
      description: 'Options for Drive exports.',
    }).exactOptional(),
    groupsOptions: GroupsExportOptionsSchema.meta({
      description: 'Options for Groups exports.',
    }).exactOptional(),
    hangoutsChatOptions: HangoutsChatExportOptionsSchema.meta({
      description: 'Options for Chat exports.',
    }).exactOptional(),
    mailOptions: MailExportOptionsSchema.meta({
      description: 'Options for Gmail exports.',
    }).exactOptional(),
    region: z
      .enum(['EXPORT_REGION_UNSPECIFIED', 'ANY', 'US', 'EUROPE'])
      .meta({ description: 'The requested data region for the export.' })
      .exactOptional(),
    voiceOptions: VoiceExportOptionsSchema.meta({
      description: 'Options for Voice exports.',
    }).exactOptional(),
  })
  .meta({ description: 'Additional options for exports' })

export type ExportOptions = z.infer<typeof ExportOptionsSchema>

export const ExportStatsSchema = z
  .object({
    exportedArtifactCount: z
      .string()
      .meta({ description: 'The number of messages or files already processed for export.' })
      .exactOptional(),
    sizeInBytes: z.string().meta({ description: 'The size of export in bytes.' }).exactOptional(),
    totalArtifactCount: z
      .string()
      .meta({ description: 'The number of messages or files to be exported.' })
      .exactOptional(),
  })
  .meta({ description: 'Progress information for an export.' })

export type ExportStats = z.infer<typeof ExportStatsSchema>

export const ExportSchema = z
  .object({
    cloudStorageSink: CloudStorageSinkSchema.meta({
      description: 'Output only. The sink for export files in Cloud Storage.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time when the export was created.' })
      .exactOptional(),
    exportOptions: ExportOptionsSchema.meta({
      description: 'Additional export options.',
    }).exactOptional(),
    id: z.string().meta({ description: 'Output only. The generated export ID.' }).exactOptional(),
    matterId: z.string().meta({ description: 'Output only. The matter ID.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The export name. Don't use special characters (~!$'(),;@:/?) in the name, they can prevent you from downloading exports.",
      })
      .exactOptional(),
    query: QuerySchema.meta({
      description: 'The query parameters used to create the export.',
    }).exactOptional(),
    requester: UserInfoSchema.meta({
      description: 'Output only. The requester of the export.',
    }).exactOptional(),
    stats: ExportStatsSchema.meta({
      description: 'Output only. Details about the export progress and size.',
    }).exactOptional(),
    status: z
      .enum(['EXPORT_STATUS_UNSPECIFIED', 'COMPLETED', 'FAILED', 'IN_PROGRESS'])
      .meta({ description: 'Output only. The status of the export.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An export. To work with Vault resources, the account must have the [required Vault privileges](https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
  })

export type Export = z.infer<typeof ExportSchema>

export const HeldOrgUnitSchema = z
  .object({
    holdTime: z
      .string()
      .meta({
        description: 'When the organizational unit was put on hold. This property is immutable.',
      })
      .exactOptional(),
    orgUnitId: z
      .string()
      .meta({
        description:
          "The organizational unit's immutable ID as provided by the [Admin SDK](https://developers.google.com/admin-sdk/).",
      })
      .exactOptional(),
  })
  .meta({ description: 'The organizational unit covered by a hold. This structure is immutable.' })

export type HeldOrgUnit = z.infer<typeof HeldOrgUnitSchema>

export const HoldSchema = z
  .object({
    accounts: z
      .array(HeldAccountSchema)
      .meta({
        description:
          'If set, the hold applies to the specified accounts and **orgUnit** must be empty.',
      })
      .exactOptional(),
    corpus: z
      .enum(['CORPUS_TYPE_UNSPECIFIED', 'DRIVE', 'MAIL', 'GROUPS', 'HANGOUTS_CHAT', 'VOICE'])
      .meta({ description: 'The service to be searched.' })
      .exactOptional(),
    holdId: z
      .string()
      .meta({ description: 'The unique immutable ID of the hold. Assigned during creation.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the hold.' }).exactOptional(),
    orgUnit: HeldOrgUnitSchema.meta({
      description:
        'If set, the hold applies to all members of the organizational unit and **accounts** must be empty. This property is mutable. For Groups holds, set **accounts**.',
    }).exactOptional(),
    query: CorpusQuerySchema.meta({
      description: 'Service-specific options. If set, **CorpusQuery** must match **CorpusType**.',
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'The last time this hold was modified.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A hold. A hold prevents the specified Google Workspace service from purging data for specific accounts or all members of an organizational unit. To work with Vault resources, the account must have the [required Vault privileges] (https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
  })

export type Hold = z.infer<typeof HoldSchema>

export const ListExportsResponseSchema = z
  .object({
    exports: z.array(ExportSchema).meta({ description: 'The list of exports.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Page token to retrieve the next page of results in the list.' })
      .exactOptional(),
  })
  .meta({ description: 'The exports for a matter.' })

export type ListExportsResponse = z.infer<typeof ListExportsResponseSchema>

export const ListHeldAccountsResponseSchema = z
  .object({
    accounts: z
      .array(HeldAccountSchema)
      .meta({ description: 'The held accounts on a hold.' })
      .exactOptional(),
  })
  .meta({ description: 'Returns a list of the accounts covered by a hold.' })

export type ListHeldAccountsResponse = z.infer<typeof ListHeldAccountsResponseSchema>

export const ListHoldsResponseSchema = z
  .object({
    holds: z.array(HoldSchema).meta({ description: 'The list of holds.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Page token to retrieve the next page of results in the list. If this is empty, then there are no more holds to list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The holds for a matter.' })

export type ListHoldsResponse = z.infer<typeof ListHoldsResponseSchema>

export const ListMattersResponseSchema = z
  .object({
    matters: z.array(MatterSchema).meta({ description: 'List of matters.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Page token to retrieve the next page of results in the list.' })
      .exactOptional(),
  })
  .meta({ description: 'Provides the list of matters.' })

export type ListMattersResponse = z.infer<typeof ListMattersResponseSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const ListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(OperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = z.infer<typeof ListOperationsResponseSchema>

export const SavedQuerySchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description:
          'Output only. The server-generated timestamp when the saved query was created.',
      })
      .exactOptional(),
    displayName: z.string().meta({ description: 'The name of the saved query.' }).exactOptional(),
    matterId: z
      .string()
      .meta({
        description:
          'Output only. The matter ID of the matter the saved query is saved in. The server does not use this field during create and always uses matter ID in the URL.',
      })
      .exactOptional(),
    query: QuerySchema.meta({
      description: 'The search parameters of the saved query.',
    }).exactOptional(),
    savedQueryId: z
      .string()
      .meta({ description: 'A unique identifier for the saved query.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The definition of a saved query. To work with Vault resources, the account must have the [required Vault privileges](https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
  })

export type SavedQuery = z.infer<typeof SavedQuerySchema>

export const ListSavedQueriesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Page token to retrieve the next page of results in the list. If this is empty, then there are no more saved queries to list.',
      })
      .exactOptional(),
    savedQueries: z
      .array(SavedQuerySchema)
      .meta({ description: 'List of saved queries.' })
      .exactOptional(),
  })
  .meta({ description: 'Definition of the response for method ListSaveQuery.' })

export type ListSavedQueriesResponse = z.infer<typeof ListSavedQueriesResponseSchema>

export const RemoveHeldAccountsRequestSchema = z
  .object({
    accountIds: z
      .array(z.string())
      .meta({ description: 'The account IDs of the accounts to remove from the hold.' })
      .exactOptional(),
  })
  .meta({ description: 'Remove a list of accounts from a hold.' })

export type RemoveHeldAccountsRequest = z.infer<typeof RemoveHeldAccountsRequestSchema>

export const RemoveHeldAccountsResponseSchema = z
  .object({
    statuses: z
      .array(StatusSchema)
      .meta({
        description:
          'A list of statuses for the deleted accounts. Results have the same order as the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for batch delete held accounts.' })

export type RemoveHeldAccountsResponse = z.infer<typeof RemoveHeldAccountsResponseSchema>

export const RemoveMatterPermissionsRequestSchema = z
  .object({ accountId: z.string().meta({ description: 'The account ID.' }).exactOptional() })
  .meta({ description: 'Remove an account as a matter collaborator.' })

export type RemoveMatterPermissionsRequest = z.infer<typeof RemoveMatterPermissionsRequestSchema>

export const ReopenMatterRequestSchema = z
  .object({})
  .meta({ description: 'Reopen a matter by ID.' })

export type ReopenMatterRequest = z.infer<typeof ReopenMatterRequestSchema>

export const ReopenMatterResponseSchema = z
  .object({
    matter: MatterSchema.meta({
      description: 'The updated matter, with state **OPEN**.',
    }).exactOptional(),
  })
  .meta({ description: 'Response to a ReopenMatterRequest.' })

export type ReopenMatterResponse = z.infer<typeof ReopenMatterResponseSchema>

export const UndeleteMatterRequestSchema = z
  .object({})
  .meta({ description: 'Undelete a matter by ID.' })

export type UndeleteMatterRequest = z.infer<typeof UndeleteMatterRequestSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/ediscovery': 'Manage your eDiscovery data',
        'https://www.googleapis.com/auth/ediscovery.readonly': 'View your eDiscovery data',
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
        'https://www.googleapis.com/auth/ediscovery': 'Manage your eDiscovery data',
        'https://www.googleapis.com/auth/ediscovery.readonly': 'View your eDiscovery data',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1MattersHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    state: z.enum(['STATE_UNSPECIFIED', 'OPEN', 'CLOSED', 'DELETED']).exactOptional(),
    view: z.enum(['VIEW_UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
  }),
  response: ListMattersResponseSchema,
})

export const postV1MattersHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: MatterSchema,
  response: MatterSchema,
})

export const getV1MattersMatterIdHandler = defineHandler({
  param: z.object({ matterId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    view: z.enum(['VIEW_UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
  }),
  response: MatterSchema,
})

export const putV1MattersMatterIdHandler = defineHandler({
  param: z.object({ matterId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: MatterSchema,
  response: MatterSchema,
})

export const deleteV1MattersMatterIdHandler = defineHandler({
  param: z.object({ matterId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: MatterSchema,
})

export const getV1MattersMatterIdExportsHandler = defineHandler({
  param: z.object({ matterId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListExportsResponseSchema,
})

export const postV1MattersMatterIdExportsHandler = defineHandler({
  param: z.object({ matterId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ExportSchema,
  response: ExportSchema,
})

export const getV1MattersMatterIdExportsExportIdHandler = defineHandler({
  param: z.object({ matterId: z.string(), exportId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ExportSchema,
})

export const deleteV1MattersMatterIdExportsExportIdHandler = defineHandler({
  param: z.object({ matterId: z.string(), exportId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const getV1MattersMatterIdHoldsHandler = defineHandler({
  param: z.object({ matterId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    view: z.enum(['HOLD_VIEW_UNSPECIFIED', 'BASIC_HOLD', 'FULL_HOLD']).exactOptional(),
  }),
  response: ListHoldsResponseSchema,
})

export const postV1MattersMatterIdHoldsHandler = defineHandler({
  param: z.object({ matterId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: HoldSchema,
  response: HoldSchema,
})

export const getV1MattersMatterIdHoldsHoldIdHandler = defineHandler({
  param: z.object({ matterId: z.string(), holdId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    view: z.enum(['HOLD_VIEW_UNSPECIFIED', 'BASIC_HOLD', 'FULL_HOLD']).exactOptional(),
  }),
  response: HoldSchema,
})

export const putV1MattersMatterIdHoldsHoldIdHandler = defineHandler({
  param: z.object({ matterId: z.string(), holdId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: HoldSchema,
  response: HoldSchema,
})

export const deleteV1MattersMatterIdHoldsHoldIdHandler = defineHandler({
  param: z.object({ matterId: z.string(), holdId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const getV1MattersMatterIdHoldsHoldIdAccountsHandler = defineHandler({
  param: z.object({ matterId: z.string(), holdId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ListHeldAccountsResponseSchema,
})

export const postV1MattersMatterIdHoldsHoldIdAccountsHandler = defineHandler({
  param: z.object({ matterId: z.string(), holdId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: HeldAccountSchema,
  response: HeldAccountSchema,
})

export const deleteV1MattersMatterIdHoldsHoldIdAccountsAccountIdHandler = defineHandler({
  param: z.object({ matterId: z.string(), holdId: z.string(), accountId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const postV1MattersMatterIdHoldsHoldIdAddHeldAccountsHandler = defineHandler({
  param: z.object({ matterId: z.string(), holdId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AddHeldAccountsRequestSchema,
  response: AddHeldAccountsResponseSchema,
})

export const postV1MattersMatterIdHoldsHoldIdRemoveHeldAccountsHandler = defineHandler({
  param: z.object({ matterId: z.string(), holdId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RemoveHeldAccountsRequestSchema,
  response: RemoveHeldAccountsResponseSchema,
})

export const getV1MattersMatterIdSavedQueriesHandler = defineHandler({
  param: z.object({ matterId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListSavedQueriesResponseSchema,
})

export const postV1MattersMatterIdSavedQueriesHandler = defineHandler({
  param: z.object({ matterId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SavedQuerySchema,
  response: SavedQuerySchema,
})

export const getV1MattersMatterIdSavedQueriesSavedQueryIdHandler = defineHandler({
  param: z.object({ matterId: z.string(), savedQueryId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: SavedQuerySchema,
})

export const deleteV1MattersMatterIdSavedQueriesSavedQueryIdHandler = defineHandler({
  param: z.object({ matterId: z.string(), savedQueryId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const postV1MattersMatterIdAddPermissionsHandler = defineHandler({
  param: z.object({ matterId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AddMatterPermissionsRequestSchema,
  response: MatterPermissionSchema,
})

export const postV1MattersMatterIdCloseHandler = defineHandler({
  param: z.object({ matterId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CloseMatterRequestSchema,
  response: CloseMatterResponseSchema,
})

export const postV1MattersMatterIdCountHandler = defineHandler({
  param: z.object({ matterId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CountArtifactsRequestSchema,
  response: OperationSchema,
})

export const postV1MattersMatterIdRemovePermissionsHandler = defineHandler({
  param: z.object({ matterId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RemoveMatterPermissionsRequestSchema,
  response: EmptySchema,
})

export const postV1MattersMatterIdReopenHandler = defineHandler({
  param: z.object({ matterId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ReopenMatterRequestSchema,
  response: ReopenMatterResponseSchema,
})

export const postV1MattersMatterIdUndeleteHandler = defineHandler({
  param: z.object({ matterId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: UndeleteMatterRequestSchema,
  response: MatterSchema,
})

export const getV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListOperationsResponseSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const postV1NameCancelHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})
