import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const UserInfoSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The displayed name of the user.' }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email address of the user.' }),
  ),
})
  .annotate({ description: "User's information." })
  .annotate({ identifier: 'UserInfo' })

export type UserInfo = Schema.Schema.Type<typeof UserInfoSchema>

export const AccountCountSchema = Schema.Struct({
  account: Schema.optionalKey(UserInfoSchema.annotate({ description: 'Account owner.' })),
  count: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of results (messages or files) found for this account.',
    }),
  ),
})
  .annotate({ description: 'The results count for each account.' })
  .annotate({ identifier: 'AccountCount' })

export type AccountCount = Schema.Schema.Type<typeof AccountCountSchema>

export const AccountCountErrorSchema = Schema.Struct({
  account: Schema.optionalKey(UserInfoSchema.annotate({ description: 'Account owner.' })),
  errorType: Schema.optionalKey(
    Schema.Literals([
      'ERROR_TYPE_UNSPECIFIED',
      'WILDCARD_TOO_BROAD',
      'TOO_MANY_TERMS',
      'LOCATION_UNAVAILABLE',
      'UNKNOWN',
      'DEADLINE_EXCEEDED',
    ]).annotate({ description: 'Account query error.' }),
  ),
})
  .annotate({ description: 'An error that occurred when querying a specific account' })
  .annotate({ identifier: 'AccountCountError' })

export type AccountCountError = Schema.Schema.Type<typeof AccountCountErrorSchema>

export const AccountInfoSchema = Schema.Struct({
  emails: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'A set of accounts to search.' }),
  ),
})
  .annotate({ description: 'The accounts to search' })
  .annotate({ identifier: 'AccountInfo' })

export type AccountInfo = Schema.Schema.Type<typeof AccountInfoSchema>

export const HeldAccountSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The account ID, as provided by the [Admin SDK](https://developers.google.com/admin-sdk/).',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The primary email address of the account. If used as an input, this takes precedence over **accountId**.',
    }),
  ),
  firstName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The first name of the account holder.' }),
  ),
  holdTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. When the account was put on hold.' }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The last name of the account holder.' }),
  ),
})
  .annotate({
    description:
      'An account covered by a hold. This structure is immutable. It can be an individual account or a Google Group, depending on the service. To work with Vault resources, the account must have the [required Vault privileges] (https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
  })
  .annotate({ identifier: 'HeldAccount' })

export type HeldAccount = Schema.Schema.Type<typeof HeldAccountSchema>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
})
  .annotate({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })
  .annotate({ identifier: 'Status' })

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const AddHeldAccountResultSchema = Schema.Struct({
  account: Schema.optionalKey(
    HeldAccountSchema.annotate({
      description: 'Returned when the account was successfully created.',
    }),
  ),
  status: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'Reports the request status. If it failed, returns an error message.',
    }),
  ),
})
  .annotate({
    description: 'The status of each account creation, and the **HeldAccount**, if successful.',
  })
  .annotate({ identifier: 'AddHeldAccountResult' })

export type AddHeldAccountResult = Schema.Schema.Type<typeof AddHeldAccountResultSchema>

export const AddHeldAccountsRequestSchema = Schema.Struct({
  accountIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A comma-separated list of the account IDs of the accounts to add to the hold. Specify either **emails** or **account_ids**, but not both.',
    }),
  ),
  emails: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A comma-separated list of the emails of the accounts to add to the hold. Specify either **emails** or **account_ids**, but not both.',
    }),
  ),
})
  .annotate({ description: 'Add a list of accounts to a hold.' })
  .annotate({ identifier: 'AddHeldAccountsRequest' })

export type AddHeldAccountsRequest = Schema.Schema.Type<typeof AddHeldAccountsRequestSchema>

export const AddHeldAccountsResponseSchema = Schema.Struct({
  responses: Schema.optionalKey(
    Schema.Array(AddHeldAccountResultSchema).annotate({
      description: 'The list of responses, in the same order as the batch request.',
    }),
  ),
})
  .annotate({ description: 'Response for batch create held accounts.' })
  .annotate({ identifier: 'AddHeldAccountsResponse' })

export type AddHeldAccountsResponse = Schema.Schema.Type<typeof AddHeldAccountsResponseSchema>

export const MatterPermissionSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The account ID, as provided by the [Admin SDK](https://developers.google.com/admin-sdk/).',
    }),
  ),
  role: Schema.optionalKey(
    Schema.Literals(['ROLE_UNSPECIFIED', 'COLLABORATOR', 'OWNER']).annotate({
      description: "The user's role for the matter.",
    }),
  ),
})
  .annotate({
    description:
      'Users can be matter owners or collaborators. Each matter has only one owner. All others users who can access the matter are collaborators. When an account is purged, its corresponding MatterPermission resources cease to exist.',
  })
  .annotate({ identifier: 'MatterPermission' })

export type MatterPermission = Schema.Schema.Type<typeof MatterPermissionSchema>

export const AddMatterPermissionsRequestSchema = Schema.Struct({
  ccMe: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Only relevant if **sendEmails** is **true**. To CC the requestor in the email message, set to **true**. To not CC requestor, set to **false**.',
    }),
  ),
  matterPermission: Schema.optionalKey(
    MatterPermissionSchema.annotate({ description: 'The account and its role to add.' }),
  ),
  sendEmails: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'To send a notification email to the added account, set to **true**. To not send a notification email, set to **false**.',
    }),
  ),
})
  .annotate({
    description:
      'Add an account with the permission specified. The role cannot be owner. If an account already has a role in the matter, the existing role is overwritten.',
  })
  .annotate({ identifier: 'AddMatterPermissionsRequest' })

export type AddMatterPermissionsRequest = Schema.Schema.Type<
  typeof AddMatterPermissionsRequestSchema
>

export const CancelOperationRequestSchema = Schema.Struct({})
  .annotate({ description: 'The request message for Operations.CancelOperation.' })
  .annotate({ identifier: 'CancelOperationRequest' })

export type CancelOperationRequest = Schema.Schema.Type<typeof CancelOperationRequestSchema>

export const CloseMatterRequestSchema = Schema.Struct({})
  .annotate({ description: 'Close a matter by ID.' })
  .annotate({ identifier: 'CloseMatterRequest' })

export type CloseMatterRequest = Schema.Schema.Type<typeof CloseMatterRequestSchema>

export const MatterSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'An optional description for the matter.' }),
  ),
  matterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The matter ID, which is generated by the server. Leave blank when creating a matter.',
    }),
  ),
  matterPermissions: Schema.optionalKey(
    Schema.Array(MatterPermissionSchema).annotate({
      description:
        'Lists the users and their permission for the matter. Currently there is no programmer defined limit on the number of permissions a matter can have.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the matter.' })),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'OPEN', 'CLOSED', 'DELETED']).annotate({
      description: 'The state of the matter.',
    }),
  ),
})
  .annotate({
    description:
      'Represents a matter. To work with Vault resources, the account must have the [required Vault privileges] (https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
  })
  .annotate({ identifier: 'Matter' })

export type Matter = Schema.Schema.Type<typeof MatterSchema>

export const CloseMatterResponseSchema = Schema.Struct({
  matter: Schema.optionalKey(
    MatterSchema.annotate({ description: 'The updated matter, with state **CLOSED**.' }),
  ),
})
  .annotate({ description: 'Response to a CloseMatterRequest.' })
  .annotate({ identifier: 'CloseMatterResponse' })

export type CloseMatterResponse = Schema.Schema.Type<typeof CloseMatterResponseSchema>

export const CloudStorageFileSchema = Schema.Struct({
  bucketName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the Cloud Storage bucket for the export file. You can use this value in the [Cloud Storage JSON or XML APIs](https://cloud.google.com/storage/docs/apis), but not to list the bucket contents. Instead, you can [get individual export files](https://cloud.google.com/storage/docs/json_api/v1/objects/get) by object name.',
    }),
  ),
  md5Hash: Schema.optionalKey(Schema.String.annotate({ description: 'The md5 hash of the file.' })),
  objectName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the Cloud Storage object for the export file. You can use this value in the [Cloud Storage JSON or XML APIs](https://cloud.google.com/storage/docs/apis).',
    }),
  ),
  size: Schema.optionalKey(Schema.String.annotate({ description: 'The export file size.' })),
})
  .annotate({ description: 'The export file in Cloud Storage' })
  .annotate({ identifier: 'CloudStorageFile' })

export type CloudStorageFile = Schema.Schema.Type<typeof CloudStorageFileSchema>

export const CloudStorageSinkSchema = Schema.Struct({
  files: Schema.optionalKey(
    Schema.Array(CloudStorageFileSchema).annotate({
      description: 'Output only. The exported files in Cloud Storage.',
    }),
  ),
})
  .annotate({ description: 'Export sink for Cloud Storage files.' })
  .annotate({ identifier: 'CloudStorageSink' })

export type CloudStorageSink = Schema.Schema.Type<typeof CloudStorageSinkSchema>

export const HeldDriveQuerySchema = Schema.Struct({
  includeSharedDriveFiles: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'To include files in shared drives in the hold, set to **true**.',
    }),
  ),
  includeTeamDriveFiles: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'To include files in Team Drives in the hold, set to **true**.',
    }),
  ),
})
  .annotate({ description: 'Options for Drive holds.' })
  .annotate({ identifier: 'HeldDriveQuery' })

export type HeldDriveQuery = Schema.Schema.Type<typeof HeldDriveQuerySchema>

export const HeldGroupsQuerySchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The end time for the query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The start time for the query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
    }),
  ),
  terms: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [search operators](https://support.google.com/vault/answer/2474474) used to refine the messages covered by the hold.',
    }),
  ),
})
  .annotate({ description: 'Query options for group holds.' })
  .annotate({ identifier: 'HeldGroupsQuery' })

export type HeldGroupsQuery = Schema.Schema.Type<typeof HeldGroupsQuerySchema>

export const HeldHangoutsChatQuerySchema = Schema.Struct({
  includeRooms: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'To include messages in Chat spaces the user was a member of, set to **true**.',
    }),
  ),
})
  .annotate({ description: 'Options for Chat holds.' })
  .annotate({ identifier: 'HeldHangoutsChatQuery' })

export type HeldHangoutsChatQuery = Schema.Schema.Type<typeof HeldHangoutsChatQuerySchema>

export const HeldMailQuerySchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The end time for the query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The start time for the query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
    }),
  ),
  terms: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [search operators](https://support.google.com/vault/answer/2474474) used to refine the messages covered by the hold.',
    }),
  ),
})
  .annotate({ description: 'Query options for Gmail holds.' })
  .annotate({ identifier: 'HeldMailQuery' })

export type HeldMailQuery = Schema.Schema.Type<typeof HeldMailQuerySchema>

export const HeldVoiceQuerySchema = Schema.Struct({
  coveredData: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['COVERED_DATA_UNSPECIFIED', 'TEXT_MESSAGES', 'VOICEMAILS', 'CALL_LOGS']),
    ).annotate({
      description:
        'A list of data types covered by the hold. Should be non-empty. Order does not matter and duplicates are ignored.',
    }),
  ),
})
  .annotate({ description: 'Options for Voice holds.' })
  .annotate({ identifier: 'HeldVoiceQuery' })

export type HeldVoiceQuery = Schema.Schema.Type<typeof HeldVoiceQuerySchema>

export const CorpusQuerySchema = Schema.Struct({
  driveQuery: Schema.optionalKey(
    HeldDriveQuerySchema.annotate({
      description:
        'Service-specific options for Drive holds. If set, **CorpusType** must be **DRIVE**.',
    }),
  ),
  groupsQuery: Schema.optionalKey(
    HeldGroupsQuerySchema.annotate({
      description:
        'Service-specific options for Groups holds. If set, **CorpusType** must be **GROUPS**.',
    }),
  ),
  hangoutsChatQuery: Schema.optionalKey(
    HeldHangoutsChatQuerySchema.annotate({
      description:
        'Service-specific options for Chat holds. If set, **CorpusType** must be **HANGOUTS_CHAT**.',
    }),
  ),
  mailQuery: Schema.optionalKey(
    HeldMailQuerySchema.annotate({
      description:
        'Service-specific options for Gmail holds. If set, **CorpusType** must be **MAIL**.',
    }),
  ),
  voiceQuery: Schema.optionalKey(
    HeldVoiceQuerySchema.annotate({
      description:
        'Service-specific options for Voice holds. If set, **CorpusType** must be **VOICE**.',
    }),
  ),
})
  .annotate({ description: 'Service-specific options for holds.' })
  .annotate({ identifier: 'CorpusQuery' })

export type CorpusQuery = Schema.Schema.Type<typeof CorpusQuerySchema>

export const DriveOptionsSchema = Schema.Struct({
  clientSideEncryptedOption: Schema.optionalKey(
    Schema.Literals([
      'CLIENT_SIDE_ENCRYPTED_OPTION_UNSPECIFIED',
      'CLIENT_SIDE_ENCRYPTED_OPTION_ANY',
      'CLIENT_SIDE_ENCRYPTED_OPTION_ENCRYPTED',
      'CLIENT_SIDE_ENCRYPTED_OPTION_UNENCRYPTED',
    ]).annotate({
      description:
        'Set whether the results include only content encrypted with [Google Workspace Client-side encryption](https://support.google.com/a?p=cse_ov) content, only unencrypted content, or both. Defaults to both. Currently supported for Drive.',
    }),
  ),
  includeSharedDrives: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Set to **true** to include shared drives.' }),
  ),
  includeTeamDrives: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Set to true to include Team Drive.' }),
  ),
  versionDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Search the current version of the Drive file, but export the contents of the last version saved before 12:00 AM UTC on the specified date. Enter the date in UTC.',
    }),
  ),
})
  .annotate({ description: 'Additional options for Drive search' })
  .annotate({ identifier: 'DriveOptions' })

export type DriveOptions = Schema.Schema.Type<typeof DriveOptionsSchema>

export const HangoutsChatInfoSchema = Schema.Struct({
  roomId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of Chat spaces IDs, as provided by the [Chat API](https://developers.google.com/chat). There is a limit of exporting from 500 Chat spaces per request.',
    }),
  ),
})
  .annotate({ description: 'The Chat spaces to search' })
  .annotate({ identifier: 'HangoutsChatInfo' })

export type HangoutsChatInfo = Schema.Schema.Type<typeof HangoutsChatInfoSchema>

export const HangoutsChatOptionsSchema = Schema.Struct({
  includeRooms: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'For searches by account or organizational unit, set to **true** to include rooms.',
    }),
  ),
})
  .annotate({ description: 'Additional options for Google Chat search' })
  .annotate({ identifier: 'HangoutsChatOptions' })

export type HangoutsChatOptions = Schema.Schema.Type<typeof HangoutsChatOptionsSchema>

export const MailOptionsSchema = Schema.Struct({
  clientSideEncryptedOption: Schema.optionalKey(
    Schema.Literals([
      'CLIENT_SIDE_ENCRYPTED_OPTION_UNSPECIFIED',
      'CLIENT_SIDE_ENCRYPTED_OPTION_ANY',
      'CLIENT_SIDE_ENCRYPTED_OPTION_ENCRYPTED',
      'CLIENT_SIDE_ENCRYPTED_OPTION_UNENCRYPTED',
    ]).annotate({
      description:
        'Specifies whether the results should include encrypted content, unencrypted content, or both. Defaults to including both.',
    }),
  ),
  excludeDrafts: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Set to **true** to exclude drafts.' }),
  ),
})
  .annotate({ description: 'Additional options for Gmail search' })
  .annotate({ identifier: 'MailOptions' })

export type MailOptions = Schema.Schema.Type<typeof MailOptionsSchema>

export const OrgUnitInfoSchema = Schema.Struct({
  orgUnitId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the organizational unit to search, as provided by the [Admin SDK Directory API](https://developers.google.com/admin-sdk/directory/).',
    }),
  ),
})
  .annotate({ description: 'The organizational unit to search' })
  .annotate({ identifier: 'OrgUnitInfo' })

export type OrgUnitInfo = Schema.Schema.Type<typeof OrgUnitInfoSchema>

export const SharedDriveInfoSchema = Schema.Struct({
  sharedDriveIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of shared drive IDs, as provided by the [Drive API](https://developers.google.com/drive).',
    }),
  ),
})
  .annotate({ description: 'The shared drives to search' })
  .annotate({ identifier: 'SharedDriveInfo' })

export type SharedDriveInfo = Schema.Schema.Type<typeof SharedDriveInfoSchema>

export const SitesUrlInfoSchema = Schema.Struct({
  urls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'A list of published site URLs.' }),
  ),
})
  .annotate({ description: 'The published site URLs of new Google Sites to search' })
  .annotate({ identifier: 'SitesUrlInfo' })

export type SitesUrlInfo = Schema.Schema.Type<typeof SitesUrlInfoSchema>

export const TeamDriveInfoSchema = Schema.Struct({
  teamDriveIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of Team Drive IDs, as provided by the [Drive API](https://developers.google.com/drive).',
    }),
  ),
})
  .annotate({ description: 'Team Drives to search' })
  .annotate({ identifier: 'TeamDriveInfo' })

export type TeamDriveInfo = Schema.Schema.Type<typeof TeamDriveInfoSchema>

export const VoiceOptionsSchema = Schema.Struct({
  coveredData: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['COVERED_DATA_UNSPECIFIED', 'TEXT_MESSAGES', 'VOICEMAILS', 'CALL_LOGS']),
    ).annotate({ description: 'Datatypes to search' }),
  ),
})
  .annotate({ description: 'Additional options for Voice search' })
  .annotate({ identifier: 'VoiceOptions' })

export type VoiceOptions = Schema.Schema.Type<typeof VoiceOptionsSchema>

export const QuerySchema = Schema.Struct({
  accountInfo: Schema.optionalKey(
    AccountInfoSchema.annotate({ description: 'Required when **SearchMethod** is **ACCOUNT**.' }),
  ),
  corpus: Schema.optionalKey(
    Schema.Literals([
      'CORPUS_TYPE_UNSPECIFIED',
      'DRIVE',
      'MAIL',
      'GROUPS',
      'HANGOUTS_CHAT',
      'VOICE',
    ]).annotate({ description: 'The Google Workspace service to search.' }),
  ),
  dataScope: Schema.optionalKey(
    Schema.Literals([
      'DATA_SCOPE_UNSPECIFIED',
      'ALL_DATA',
      'HELD_DATA',
      'UNPROCESSED_DATA',
    ]).annotate({ description: 'The data source to search.' }),
  ),
  driveOptions: Schema.optionalKey(
    DriveOptionsSchema.annotate({ description: 'Set Drive search-specific options.' }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The end time for the search query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
    }),
  ),
  hangoutsChatInfo: Schema.optionalKey(
    HangoutsChatInfoSchema.annotate({
      description: 'Required when **SearchMethod** is **ROOM**. (read-only)',
    }),
  ),
  hangoutsChatOptions: Schema.optionalKey(
    HangoutsChatOptionsSchema.annotate({
      description: 'Set Chat search-specific options. (read-only)',
    }),
  ),
  mailOptions: Schema.optionalKey(
    MailOptionsSchema.annotate({ description: 'Set Gmail search-specific options.' }),
  ),
  method: Schema.optionalKey(
    Schema.Literals([
      'SEARCH_METHOD_UNSPECIFIED',
      'ACCOUNT',
      'ORG_UNIT',
      'TEAM_DRIVE',
      'ENTIRE_ORG',
      'ROOM',
      'SITES_URL',
      'SHARED_DRIVE',
    ]).annotate({
      description:
        'The entity to search. This field replaces **searchMethod** to support shared drives. When **searchMethod** is **TEAM_DRIVE**, the response of this field is **SHARED_DRIVE**.',
    }),
  ),
  orgUnitInfo: Schema.optionalKey(
    OrgUnitInfoSchema.annotate({ description: 'Required when **SearchMethod** is **ORG_UNIT**.' }),
  ),
  searchMethod: Schema.optionalKey(
    Schema.Literals([
      'SEARCH_METHOD_UNSPECIFIED',
      'ACCOUNT',
      'ORG_UNIT',
      'TEAM_DRIVE',
      'ENTIRE_ORG',
      'ROOM',
      'SITES_URL',
      'SHARED_DRIVE',
    ]).annotate({ description: 'The search method to use.' }),
  ),
  sharedDriveInfo: Schema.optionalKey(
    SharedDriveInfoSchema.annotate({
      description: 'Required when **SearchMethod** is **SHARED_DRIVE**.',
    }),
  ),
  sitesUrlInfo: Schema.optionalKey(
    SitesUrlInfoSchema.annotate({
      description: 'Required when **SearchMethod** is **SITES_URL**.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The start time for the search query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
    }),
  ),
  teamDriveInfo: Schema.optionalKey(
    TeamDriveInfoSchema.annotate({
      description: 'Required when **SearchMethod** is **TEAM_DRIVE**.',
    }),
  ),
  terms: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Service-specific [search operators](https://support.google.com/vault/answer/2474474) to filter search results.',
    }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time zone name. It should be an IANA TZ name, such as "America/Los_Angeles". For a list of time zone names, see [Time Zone](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). For more information about how Vault uses time zones, see [the Vault help center](https://support.google.com/vault/answer/6092995#time).',
    }),
  ),
  voiceOptions: Schema.optionalKey(
    VoiceOptionsSchema.annotate({ description: 'Set Voice search-specific options.' }),
  ),
})
  .annotate({ description: 'The query definition used for search and export.' })
  .annotate({ identifier: 'Query' })

export type Query = Schema.Schema.Type<typeof QuerySchema>

export const CountArtifactsMetadataSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'End time of count operation. Available when operation is done.',
    }),
  ),
  matterId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The matter ID of the associated matter.' }),
  ),
  query: Schema.optionalKey(
    QuerySchema.annotate({ description: 'The search query from the request.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Creation time of count operation.' }),
  ),
})
  .annotate({ description: 'Long running operation metadata for CountArtifacts.' })
  .annotate({ identifier: 'CountArtifactsMetadata' })

export type CountArtifactsMetadata = Schema.Schema.Type<typeof CountArtifactsMetadataSchema>

export const CountArtifactsRequestSchema = Schema.Struct({
  query: Schema.optionalKey(QuerySchema.annotate({ description: 'The search query.' })),
  view: Schema.optionalKey(
    Schema.Literals(['COUNT_RESULT_VIEW_UNSPECIFIED', 'TOTAL_COUNT', 'ALL']).annotate({
      description: 'Sets the granularity of the count results.',
    }),
  ),
})
  .annotate({ description: 'Count artifacts request.' })
  .annotate({ identifier: 'CountArtifactsRequest' })

export type CountArtifactsRequest = Schema.Schema.Type<typeof CountArtifactsRequestSchema>

export const GroupsCountResultSchema = Schema.Struct({
  accountCountErrors: Schema.optionalKey(
    Schema.Array(AccountCountErrorSchema).annotate({
      description: 'Error occurred when querying these accounts.',
    }),
  ),
  accountCounts: Schema.optionalKey(
    Schema.Array(AccountCountSchema).annotate({
      description: 'Subtotal count per matching account that have more than zero messages.',
    }),
  ),
  matchingAccountsCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Total number of accounts that can be queried and have more than zero messages.',
    }),
  ),
  nonQueryableAccounts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'When **DataScope** is **HELD_DATA**, these accounts in the request are not queried because they are not on hold. For other data scope, this field is not set.',
    }),
  ),
  queriedAccountsCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Total number of accounts involved in this count operation.',
    }),
  ),
})
  .annotate({ description: 'Groups specific count metrics.' })
  .annotate({ identifier: 'GroupsCountResult' })

export type GroupsCountResult = Schema.Schema.Type<typeof GroupsCountResultSchema>

export const MailCountResultSchema = Schema.Struct({
  accountCountErrors: Schema.optionalKey(
    Schema.Array(AccountCountErrorSchema).annotate({
      description: 'Errors occurred when querying these accounts.',
    }),
  ),
  accountCounts: Schema.optionalKey(
    Schema.Array(AccountCountSchema).annotate({
      description: 'Subtotal count per matching account that have more than zero messages.',
    }),
  ),
  matchingAccountsCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Total number of accounts that can be queried and have more than zero messages.',
    }),
  ),
  nonQueryableAccounts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'When **DataScope** is **HELD_DATA** and when account emails are passed in explicitly, the list of accounts in the request that are not queried because they are not on hold in the matter. For other data scopes, this field is not set.',
    }),
  ),
  queriedAccountsCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Total number of accounts involved in this count operation.',
    }),
  ),
})
  .annotate({ description: 'Gmail and classic Hangouts-specific count metrics.' })
  .annotate({ identifier: 'MailCountResult' })

export type MailCountResult = Schema.Schema.Type<typeof MailCountResultSchema>

export const CountArtifactsResponseSchema = Schema.Struct({
  groupsCountResult: Schema.optionalKey(
    GroupsCountResultSchema.annotate({ description: 'Count metrics for Groups.' }),
  ),
  mailCountResult: Schema.optionalKey(
    MailCountResultSchema.annotate({
      description: 'Count metrics for Gmail and classic Hangouts.',
    }),
  ),
  totalCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total count of messages.' }),
  ),
})
  .annotate({ description: 'Definition of the response for method CountArtifacts.' })
  .annotate({ identifier: 'CountArtifactsResponse' })

export type CountArtifactsResponse = Schema.Schema.Type<typeof CountArtifactsResponseSchema>

export const DriveExportOptionsSchema = Schema.Struct({
  includeAccessInfo: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'To include access level information for users with [indirect access](https://support.google.com/vault/answer/6099459#metadata) to files, set to **true**.',
    }),
  ),
})
  .annotate({ description: 'Options for Drive exports.' })
  .annotate({ identifier: 'DriveExportOptions' })

export type DriveExportOptions = Schema.Schema.Type<typeof DriveExportOptionsSchema>

export const EmptySchema = Schema.Struct({})
  .annotate({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })
  .annotate({ identifier: 'Empty' })

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const GroupsExportOptionsSchema = Schema.Struct({
  exportFormat: Schema.optionalKey(
    Schema.Literals(['EXPORT_FORMAT_UNSPECIFIED', 'MBOX', 'PST']).annotate({
      description: 'The file format for exported messages.',
    }),
  ),
})
  .annotate({ description: 'Options for Groups exports.' })
  .annotate({ identifier: 'GroupsExportOptions' })

export type GroupsExportOptions = Schema.Schema.Type<typeof GroupsExportOptionsSchema>

export const HangoutsChatExportOptionsSchema = Schema.Struct({
  exportFormat: Schema.optionalKey(
    Schema.Literals(['EXPORT_FORMAT_UNSPECIFIED', 'MBOX', 'PST']).annotate({
      description: 'The file format for exported messages.',
    }),
  ),
})
  .annotate({ description: 'Options for Chat exports.' })
  .annotate({ identifier: 'HangoutsChatExportOptions' })

export type HangoutsChatExportOptions = Schema.Schema.Type<typeof HangoutsChatExportOptionsSchema>

export const MailExportOptionsSchema = Schema.Struct({
  exportFormat: Schema.optionalKey(
    Schema.Literals(['EXPORT_FORMAT_UNSPECIFIED', 'MBOX', 'PST']).annotate({
      description: 'The file format for exported messages.',
    }),
  ),
  showConfidentialModeContent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'To export confidential mode content, set to **true**.',
    }),
  ),
  useNewExport: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'To use the new export system, set to **true**.' }),
  ),
})
  .annotate({ description: 'Options for Gmail exports.' })
  .annotate({ identifier: 'MailExportOptions' })

export type MailExportOptions = Schema.Schema.Type<typeof MailExportOptionsSchema>

export const VoiceExportOptionsSchema = Schema.Struct({
  exportFormat: Schema.optionalKey(
    Schema.Literals(['EXPORT_FORMAT_UNSPECIFIED', 'MBOX', 'PST']).annotate({
      description: 'The file format for exported text messages.',
    }),
  ),
})
  .annotate({ description: 'The options for Voice exports.' })
  .annotate({ identifier: 'VoiceExportOptions' })

export type VoiceExportOptions = Schema.Schema.Type<typeof VoiceExportOptionsSchema>

export const ExportOptionsSchema = Schema.Struct({
  driveOptions: Schema.optionalKey(
    DriveExportOptionsSchema.annotate({ description: 'Options for Drive exports.' }),
  ),
  groupsOptions: Schema.optionalKey(
    GroupsExportOptionsSchema.annotate({ description: 'Options for Groups exports.' }),
  ),
  hangoutsChatOptions: Schema.optionalKey(
    HangoutsChatExportOptionsSchema.annotate({ description: 'Options for Chat exports.' }),
  ),
  mailOptions: Schema.optionalKey(
    MailExportOptionsSchema.annotate({ description: 'Options for Gmail exports.' }),
  ),
  region: Schema.optionalKey(
    Schema.Literals(['EXPORT_REGION_UNSPECIFIED', 'ANY', 'US', 'EUROPE']).annotate({
      description: 'The requested data region for the export.',
    }),
  ),
  voiceOptions: Schema.optionalKey(
    VoiceExportOptionsSchema.annotate({ description: 'Options for Voice exports.' }),
  ),
})
  .annotate({ description: 'Additional options for exports' })
  .annotate({ identifier: 'ExportOptions' })

export type ExportOptions = Schema.Schema.Type<typeof ExportOptionsSchema>

export const ExportStatsSchema = Schema.Struct({
  exportedArtifactCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of messages or files already processed for export.',
    }),
  ),
  sizeInBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'The size of export in bytes.' }),
  ),
  totalArtifactCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of messages or files to be exported.' }),
  ),
})
  .annotate({ description: 'Progress information for an export.' })
  .annotate({ identifier: 'ExportStats' })

export type ExportStats = Schema.Schema.Type<typeof ExportStatsSchema>

export const ExportSchema = Schema.Struct({
  cloudStorageSink: Schema.optionalKey(
    CloudStorageSinkSchema.annotate({
      description: 'Output only. The sink for export files in Cloud Storage.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The time when the export was created.' }),
  ),
  exportOptions: Schema.optionalKey(
    ExportOptionsSchema.annotate({ description: 'Additional export options.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The generated export ID.' }),
  ),
  matterId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The matter ID.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The export name. Don't use special characters (~!$'(),;@:/?) in the name, they can prevent you from downloading exports.",
    }),
  ),
  query: Schema.optionalKey(
    QuerySchema.annotate({ description: 'The query parameters used to create the export.' }),
  ),
  requester: Schema.optionalKey(
    UserInfoSchema.annotate({ description: 'Output only. The requester of the export.' }),
  ),
  stats: Schema.optionalKey(
    ExportStatsSchema.annotate({
      description: 'Output only. Details about the export progress and size.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['EXPORT_STATUS_UNSPECIFIED', 'COMPLETED', 'FAILED', 'IN_PROGRESS']).annotate({
      description: 'Output only. The status of the export.',
    }),
  ),
})
  .annotate({
    description:
      'An export. To work with Vault resources, the account must have the [required Vault privileges](https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
  })
  .annotate({ identifier: 'Export' })

export type Export = Schema.Schema.Type<typeof ExportSchema>

export const HeldOrgUnitSchema = Schema.Struct({
  holdTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the organizational unit was put on hold. This property is immutable.',
    }),
  ),
  orgUnitId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The organizational unit's immutable ID as provided by the [Admin SDK](https://developers.google.com/admin-sdk/).",
    }),
  ),
})
  .annotate({
    description: 'The organizational unit covered by a hold. This structure is immutable.',
  })
  .annotate({ identifier: 'HeldOrgUnit' })

export type HeldOrgUnit = Schema.Schema.Type<typeof HeldOrgUnitSchema>

export const HoldSchema = Schema.Struct({
  accounts: Schema.optionalKey(
    Schema.Array(HeldAccountSchema).annotate({
      description:
        'If set, the hold applies to the specified accounts and **orgUnit** must be empty.',
    }),
  ),
  corpus: Schema.optionalKey(
    Schema.Literals([
      'CORPUS_TYPE_UNSPECIFIED',
      'DRIVE',
      'MAIL',
      'GROUPS',
      'HANGOUTS_CHAT',
      'VOICE',
    ]).annotate({ description: 'The service to be searched.' }),
  ),
  holdId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique immutable ID of the hold. Assigned during creation.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the hold.' })),
  orgUnit: Schema.optionalKey(
    HeldOrgUnitSchema.annotate({
      description:
        'If set, the hold applies to all members of the organizational unit and **accounts** must be empty. This property is mutable. For Groups holds, set **accounts**.',
    }),
  ),
  query: Schema.optionalKey(
    CorpusQuerySchema.annotate({
      description: 'Service-specific options. If set, **CorpusQuery** must match **CorpusType**.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last time this hold was modified.' }),
  ),
})
  .annotate({
    description:
      'A hold. A hold prevents the specified Google Workspace service from purging data for specific accounts or all members of an organizational unit. To work with Vault resources, the account must have the [required Vault privileges] (https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
  })
  .annotate({ identifier: 'Hold' })

export type Hold = Schema.Schema.Type<typeof HoldSchema>

export const ListExportsResponseSchema = Schema.Struct({
  exports: Schema.optionalKey(
    Schema.Array(ExportSchema).annotate({ description: 'The list of exports.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Page token to retrieve the next page of results in the list.',
    }),
  ),
})
  .annotate({ description: 'The exports for a matter.' })
  .annotate({ identifier: 'ListExportsResponse' })

export type ListExportsResponse = Schema.Schema.Type<typeof ListExportsResponseSchema>

export const ListHeldAccountsResponseSchema = Schema.Struct({
  accounts: Schema.optionalKey(
    Schema.Array(HeldAccountSchema).annotate({ description: 'The held accounts on a hold.' }),
  ),
})
  .annotate({ description: 'Returns a list of the accounts covered by a hold.' })
  .annotate({ identifier: 'ListHeldAccountsResponse' })

export type ListHeldAccountsResponse = Schema.Schema.Type<typeof ListHeldAccountsResponseSchema>

export const ListHoldsResponseSchema = Schema.Struct({
  holds: Schema.optionalKey(
    Schema.Array(HoldSchema).annotate({ description: 'The list of holds.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Page token to retrieve the next page of results in the list. If this is empty, then there are no more holds to list.',
    }),
  ),
})
  .annotate({ description: 'The holds for a matter.' })
  .annotate({ identifier: 'ListHoldsResponse' })

export type ListHoldsResponse = Schema.Schema.Type<typeof ListHoldsResponseSchema>

export const ListMattersResponseSchema = Schema.Struct({
  matters: Schema.optionalKey(
    Schema.Array(MatterSchema).annotate({ description: 'List of matters.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Page token to retrieve the next page of results in the list.',
    }),
  ),
})
  .annotate({ description: 'Provides the list of matters.' })
  .annotate({ identifier: 'ListMattersResponse' })

export type ListMattersResponse = Schema.Schema.Type<typeof ListMattersResponseSchema>

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
})
  .annotate({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })
  .annotate({ identifier: 'Operation' })

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
})
  .annotate({ description: 'The response message for Operations.ListOperations.' })
  .annotate({ identifier: 'ListOperationsResponse' })

export type ListOperationsResponse = Schema.Schema.Type<typeof ListOperationsResponseSchema>

export const SavedQuerySchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The server-generated timestamp when the saved query was created.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the saved query.' }),
  ),
  matterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The matter ID of the matter the saved query is saved in. The server does not use this field during create and always uses matter ID in the URL.',
    }),
  ),
  query: Schema.optionalKey(
    QuerySchema.annotate({ description: 'The search parameters of the saved query.' }),
  ),
  savedQueryId: Schema.optionalKey(
    Schema.String.annotate({ description: 'A unique identifier for the saved query.' }),
  ),
})
  .annotate({
    description:
      'The definition of a saved query. To work with Vault resources, the account must have the [required Vault privileges](https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
  })
  .annotate({ identifier: 'SavedQuery' })

export type SavedQuery = Schema.Schema.Type<typeof SavedQuerySchema>

export const ListSavedQueriesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Page token to retrieve the next page of results in the list. If this is empty, then there are no more saved queries to list.',
    }),
  ),
  savedQueries: Schema.optionalKey(
    Schema.Array(SavedQuerySchema).annotate({ description: 'List of saved queries.' }),
  ),
})
  .annotate({ description: 'Definition of the response for method ListSaveQuery.' })
  .annotate({ identifier: 'ListSavedQueriesResponse' })

export type ListSavedQueriesResponse = Schema.Schema.Type<typeof ListSavedQueriesResponseSchema>

export const RemoveHeldAccountsRequestSchema = Schema.Struct({
  accountIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The account IDs of the accounts to remove from the hold.',
    }),
  ),
})
  .annotate({ description: 'Remove a list of accounts from a hold.' })
  .annotate({ identifier: 'RemoveHeldAccountsRequest' })

export type RemoveHeldAccountsRequest = Schema.Schema.Type<typeof RemoveHeldAccountsRequestSchema>

export const RemoveHeldAccountsResponseSchema = Schema.Struct({
  statuses: Schema.optionalKey(
    Schema.Array(StatusSchema).annotate({
      description:
        'A list of statuses for the deleted accounts. Results have the same order as the request.',
    }),
  ),
})
  .annotate({ description: 'Response for batch delete held accounts.' })
  .annotate({ identifier: 'RemoveHeldAccountsResponse' })

export type RemoveHeldAccountsResponse = Schema.Schema.Type<typeof RemoveHeldAccountsResponseSchema>

export const RemoveMatterPermissionsRequestSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String.annotate({ description: 'The account ID.' })),
})
  .annotate({ description: 'Remove an account as a matter collaborator.' })
  .annotate({ identifier: 'RemoveMatterPermissionsRequest' })

export type RemoveMatterPermissionsRequest = Schema.Schema.Type<
  typeof RemoveMatterPermissionsRequestSchema
>

export const ReopenMatterRequestSchema = Schema.Struct({})
  .annotate({ description: 'Reopen a matter by ID.' })
  .annotate({ identifier: 'ReopenMatterRequest' })

export type ReopenMatterRequest = Schema.Schema.Type<typeof ReopenMatterRequestSchema>

export const ReopenMatterResponseSchema = Schema.Struct({
  matter: Schema.optionalKey(
    MatterSchema.annotate({ description: 'The updated matter, with state **OPEN**.' }),
  ),
})
  .annotate({ description: 'Response to a ReopenMatterRequest.' })
  .annotate({ identifier: 'ReopenMatterResponse' })

export type ReopenMatterResponse = Schema.Schema.Type<typeof ReopenMatterResponseSchema>

export const UndeleteMatterRequestSchema = Schema.Struct({})
  .annotate({ description: 'Undelete a matter by ID.' })
  .annotate({ identifier: 'UndeleteMatterRequest' })

export type UndeleteMatterRequest = Schema.Schema.Type<typeof UndeleteMatterRequestSchema>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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
