import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const UserInfoSchema = type({
  'displayName?': type('string').describe('The displayed name of the user.'),
  'email?': type('string').describe('The email address of the user.'),
}).describe("User's information.")

export type UserInfo = typeof UserInfoSchema.infer

export const AccountCountSchema = type({
  'account?': UserInfoSchema.describe('Account owner.'),
  'count?': type('string').describe(
    'The number of results (messages or files) found for this account.',
  ),
}).describe('The results count for each account.')

export type AccountCount = typeof AccountCountSchema.infer

export const AccountCountErrorSchema = type({
  'account?': UserInfoSchema.describe('Account owner.'),
  'errorType?': type(
    "'ERROR_TYPE_UNSPECIFIED' | 'WILDCARD_TOO_BROAD' | 'TOO_MANY_TERMS' | 'LOCATION_UNAVAILABLE' | 'UNKNOWN' | 'DEADLINE_EXCEEDED'",
  ).describe('Account query error.'),
}).describe('An error that occurred when querying a specific account')

export type AccountCountError = typeof AccountCountErrorSchema.infer

export const AccountInfoSchema = type({
  'emails?': type('string[]').describe('A set of accounts to search.'),
}).describe('The accounts to search')

export type AccountInfo = typeof AccountInfoSchema.infer

export const HeldAccountSchema = type({
  'accountId?': type('string').describe(
    'The account ID, as provided by the [Admin SDK](https://developers.google.com/admin-sdk/).',
  ),
  'email?': type('string').describe(
    'The primary email address of the account. If used as an input, this takes precedence over **accountId**.',
  ),
  'firstName?': type('string').describe('Output only. The first name of the account holder.'),
  'holdTime?': type('string').describe('Output only. When the account was put on hold.'),
  'lastName?': type('string').describe('Output only. The last name of the account holder.'),
}).describe(
  'An account covered by a hold. This structure is immutable. It can be an individual account or a Google Group, depending on the service. To work with Vault resources, the account must have the [required Vault privileges] (https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
)

export type HeldAccount = typeof HeldAccountSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const AddHeldAccountResultSchema = type({
  'account?': HeldAccountSchema.describe('Returned when the account was successfully created.'),
  'status?': StatusSchema.describe(
    'Reports the request status. If it failed, returns an error message.',
  ),
}).describe('The status of each account creation, and the **HeldAccount**, if successful.')

export type AddHeldAccountResult = typeof AddHeldAccountResultSchema.infer

export const AddHeldAccountsRequestSchema = type({
  'accountIds?': type('string[]').describe(
    'A comma-separated list of the account IDs of the accounts to add to the hold. Specify either **emails** or **account_ids**, but not both.',
  ),
  'emails?': type('string[]').describe(
    'A comma-separated list of the emails of the accounts to add to the hold. Specify either **emails** or **account_ids**, but not both.',
  ),
}).describe('Add a list of accounts to a hold.')

export type AddHeldAccountsRequest = typeof AddHeldAccountsRequestSchema.infer

export const AddHeldAccountsResponseSchema = type({
  'responses?': type(AddHeldAccountResultSchema)
    .array()
    .describe('The list of responses, in the same order as the batch request.'),
}).describe('Response for batch create held accounts.')

export type AddHeldAccountsResponse = typeof AddHeldAccountsResponseSchema.infer

export const MatterPermissionSchema = type({
  'accountId?': type('string').describe(
    'The account ID, as provided by the [Admin SDK](https://developers.google.com/admin-sdk/).',
  ),
  'role?': type("'ROLE_UNSPECIFIED' | 'COLLABORATOR' | 'OWNER'").describe(
    "The user's role for the matter.",
  ),
}).describe(
  'Users can be matter owners or collaborators. Each matter has only one owner. All others users who can access the matter are collaborators. When an account is purged, its corresponding MatterPermission resources cease to exist.',
)

export type MatterPermission = typeof MatterPermissionSchema.infer

export const AddMatterPermissionsRequestSchema = type({
  'ccMe?': type('boolean').describe(
    'Only relevant if **sendEmails** is **true**. To CC the requestor in the email message, set to **true**. To not CC requestor, set to **false**.',
  ),
  'matterPermission?': MatterPermissionSchema.describe('The account and its role to add.'),
  'sendEmails?': type('boolean').describe(
    'To send a notification email to the added account, set to **true**. To not send a notification email, set to **false**.',
  ),
}).describe(
  'Add an account with the permission specified. The role cannot be owner. If an account already has a role in the matter, the existing role is overwritten.',
)

export type AddMatterPermissionsRequest = typeof AddMatterPermissionsRequestSchema.infer

export const CancelOperationRequestSchema = type({}).describe(
  'The request message for Operations.CancelOperation.',
)

export type CancelOperationRequest = typeof CancelOperationRequestSchema.infer

export const CloseMatterRequestSchema = type({}).describe('Close a matter by ID.')

export type CloseMatterRequest = typeof CloseMatterRequestSchema.infer

export const MatterSchema = type({
  'description?': type('string').describe('An optional description for the matter.'),
  'matterId?': type('string').describe(
    'The matter ID, which is generated by the server. Leave blank when creating a matter.',
  ),
  'matterPermissions?': type(MatterPermissionSchema)
    .array()
    .describe(
      'Lists the users and their permission for the matter. Currently there is no programmer defined limit on the number of permissions a matter can have.',
    ),
  'name?': type('string').describe('The name of the matter.'),
  'state?': type("'STATE_UNSPECIFIED' | 'OPEN' | 'CLOSED' | 'DELETED'").describe(
    'The state of the matter.',
  ),
}).describe(
  'Represents a matter. To work with Vault resources, the account must have the [required Vault privileges] (https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
)

export type Matter = typeof MatterSchema.infer

export const CloseMatterResponseSchema = type({
  'matter?': MatterSchema.describe('The updated matter, with state **CLOSED**.'),
}).describe('Response to a CloseMatterRequest.')

export type CloseMatterResponse = typeof CloseMatterResponseSchema.infer

export const CloudStorageFileSchema = type({
  'bucketName?': type('string').describe(
    'The name of the Cloud Storage bucket for the export file. You can use this value in the [Cloud Storage JSON or XML APIs](https://cloud.google.com/storage/docs/apis), but not to list the bucket contents. Instead, you can [get individual export files](https://cloud.google.com/storage/docs/json_api/v1/objects/get) by object name.',
  ),
  'md5Hash?': type('string').describe('The md5 hash of the file.'),
  'objectName?': type('string').describe(
    'The name of the Cloud Storage object for the export file. You can use this value in the [Cloud Storage JSON or XML APIs](https://cloud.google.com/storage/docs/apis).',
  ),
  'size?': type('string').describe('The export file size.'),
}).describe('The export file in Cloud Storage')

export type CloudStorageFile = typeof CloudStorageFileSchema.infer

export const CloudStorageSinkSchema = type({
  'files?': type(CloudStorageFileSchema)
    .array()
    .describe('Output only. The exported files in Cloud Storage.'),
}).describe('Export sink for Cloud Storage files.')

export type CloudStorageSink = typeof CloudStorageSinkSchema.infer

export const HeldDriveQuerySchema = type({
  'includeSharedDriveFiles?': type('boolean').describe(
    'To include files in shared drives in the hold, set to **true**.',
  ),
  'includeTeamDriveFiles?': type('boolean').describe(
    'To include files in Team Drives in the hold, set to **true**.',
  ),
}).describe('Options for Drive holds.')

export type HeldDriveQuery = typeof HeldDriveQuerySchema.infer

export const HeldGroupsQuerySchema = type({
  'endTime?': type('string').describe(
    'The end time for the query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
  ),
  'startTime?': type('string').describe(
    'The start time for the query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
  ),
  'terms?': type('string').describe(
    'The [search operators](https://support.google.com/vault/answer/2474474) used to refine the messages covered by the hold.',
  ),
}).describe('Query options for group holds.')

export type HeldGroupsQuery = typeof HeldGroupsQuerySchema.infer

export const HeldHangoutsChatQuerySchema = type({
  'includeRooms?': type('boolean').describe(
    'To include messages in Chat spaces the user was a member of, set to **true**.',
  ),
}).describe('Options for Chat holds.')

export type HeldHangoutsChatQuery = typeof HeldHangoutsChatQuerySchema.infer

export const HeldMailQuerySchema = type({
  'endTime?': type('string').describe(
    'The end time for the query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
  ),
  'startTime?': type('string').describe(
    'The start time for the query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
  ),
  'terms?': type('string').describe(
    'The [search operators](https://support.google.com/vault/answer/2474474) used to refine the messages covered by the hold.',
  ),
}).describe('Query options for Gmail holds.')

export type HeldMailQuery = typeof HeldMailQuerySchema.infer

export const HeldVoiceQuerySchema = type({
  'coveredData?': type("'COVERED_DATA_UNSPECIFIED' | 'TEXT_MESSAGES' | 'VOICEMAILS' | 'CALL_LOGS'")
    .array()
    .describe(
      'A list of data types covered by the hold. Should be non-empty. Order does not matter and duplicates are ignored.',
    ),
}).describe('Options for Voice holds.')

export type HeldVoiceQuery = typeof HeldVoiceQuerySchema.infer

export const CorpusQuerySchema = type({
  'driveQuery?': HeldDriveQuerySchema.describe(
    'Service-specific options for Drive holds. If set, **CorpusType** must be **DRIVE**.',
  ),
  'groupsQuery?': HeldGroupsQuerySchema.describe(
    'Service-specific options for Groups holds. If set, **CorpusType** must be **GROUPS**.',
  ),
  'hangoutsChatQuery?': HeldHangoutsChatQuerySchema.describe(
    'Service-specific options for Chat holds. If set, **CorpusType** must be **HANGOUTS_CHAT**.',
  ),
  'mailQuery?': HeldMailQuerySchema.describe(
    'Service-specific options for Gmail holds. If set, **CorpusType** must be **MAIL**.',
  ),
  'voiceQuery?': HeldVoiceQuerySchema.describe(
    'Service-specific options for Voice holds. If set, **CorpusType** must be **VOICE**.',
  ),
}).describe('Service-specific options for holds.')

export type CorpusQuery = typeof CorpusQuerySchema.infer

export const DriveOptionsSchema = type({
  'clientSideEncryptedOption?': type(
    "'CLIENT_SIDE_ENCRYPTED_OPTION_UNSPECIFIED' | 'CLIENT_SIDE_ENCRYPTED_OPTION_ANY' | 'CLIENT_SIDE_ENCRYPTED_OPTION_ENCRYPTED' | 'CLIENT_SIDE_ENCRYPTED_OPTION_UNENCRYPTED'",
  ).describe(
    'Set whether the results include only content encrypted with [Google Workspace Client-side encryption](https://support.google.com/a?p=cse_ov) content, only unencrypted content, or both. Defaults to both. Currently supported for Drive.',
  ),
  'includeSharedDrives?': type('boolean').describe('Set to **true** to include shared drives.'),
  'includeTeamDrives?': type('boolean').describe('Set to true to include Team Drive.'),
  'versionDate?': type('string').describe(
    'Search the current version of the Drive file, but export the contents of the last version saved before 12:00 AM UTC on the specified date. Enter the date in UTC.',
  ),
}).describe('Additional options for Drive search')

export type DriveOptions = typeof DriveOptionsSchema.infer

export const HangoutsChatInfoSchema = type({
  'roomId?': type('string[]').describe(
    'A list of Chat spaces IDs, as provided by the [Chat API](https://developers.google.com/chat). There is a limit of exporting from 500 Chat spaces per request.',
  ),
}).describe('The Chat spaces to search')

export type HangoutsChatInfo = typeof HangoutsChatInfoSchema.infer

export const HangoutsChatOptionsSchema = type({
  'includeRooms?': type('boolean').describe(
    'For searches by account or organizational unit, set to **true** to include rooms.',
  ),
}).describe('Additional options for Google Chat search')

export type HangoutsChatOptions = typeof HangoutsChatOptionsSchema.infer

export const MailOptionsSchema = type({
  'clientSideEncryptedOption?': type(
    "'CLIENT_SIDE_ENCRYPTED_OPTION_UNSPECIFIED' | 'CLIENT_SIDE_ENCRYPTED_OPTION_ANY' | 'CLIENT_SIDE_ENCRYPTED_OPTION_ENCRYPTED' | 'CLIENT_SIDE_ENCRYPTED_OPTION_UNENCRYPTED'",
  ).describe(
    'Specifies whether the results should include encrypted content, unencrypted content, or both. Defaults to including both.',
  ),
  'excludeDrafts?': type('boolean').describe('Set to **true** to exclude drafts.'),
}).describe('Additional options for Gmail search')

export type MailOptions = typeof MailOptionsSchema.infer

export const OrgUnitInfoSchema = type({
  'orgUnitId?': type('string').describe(
    'The name of the organizational unit to search, as provided by the [Admin SDK Directory API](https://developers.google.com/admin-sdk/directory/).',
  ),
}).describe('The organizational unit to search')

export type OrgUnitInfo = typeof OrgUnitInfoSchema.infer

export const SharedDriveInfoSchema = type({
  'sharedDriveIds?': type('string[]').describe(
    'A list of shared drive IDs, as provided by the [Drive API](https://developers.google.com/drive).',
  ),
}).describe('The shared drives to search')

export type SharedDriveInfo = typeof SharedDriveInfoSchema.infer

export const SitesUrlInfoSchema = type({
  'urls?': type('string[]').describe('A list of published site URLs.'),
}).describe('The published site URLs of new Google Sites to search')

export type SitesUrlInfo = typeof SitesUrlInfoSchema.infer

export const TeamDriveInfoSchema = type({
  'teamDriveIds?': type('string[]').describe(
    'List of Team Drive IDs, as provided by the [Drive API](https://developers.google.com/drive).',
  ),
}).describe('Team Drives to search')

export type TeamDriveInfo = typeof TeamDriveInfoSchema.infer

export const VoiceOptionsSchema = type({
  'coveredData?': type("'COVERED_DATA_UNSPECIFIED' | 'TEXT_MESSAGES' | 'VOICEMAILS' | 'CALL_LOGS'")
    .array()
    .describe('Datatypes to search'),
}).describe('Additional options for Voice search')

export type VoiceOptions = typeof VoiceOptionsSchema.infer

export const QuerySchema = type({
  'accountInfo?': AccountInfoSchema.describe('Required when **SearchMethod** is **ACCOUNT**.'),
  'corpus?': type(
    "'CORPUS_TYPE_UNSPECIFIED' | 'DRIVE' | 'MAIL' | 'GROUPS' | 'HANGOUTS_CHAT' | 'VOICE'",
  ).describe('The Google Workspace service to search.'),
  'dataScope?': type(
    "'DATA_SCOPE_UNSPECIFIED' | 'ALL_DATA' | 'HELD_DATA' | 'UNPROCESSED_DATA'",
  ).describe('The data source to search.'),
  'driveOptions?': DriveOptionsSchema.describe('Set Drive search-specific options.'),
  'endTime?': type('string').describe(
    'The end time for the search query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
  ),
  'hangoutsChatInfo?': HangoutsChatInfoSchema.describe(
    'Required when **SearchMethod** is **ROOM**. (read-only)',
  ),
  'hangoutsChatOptions?': HangoutsChatOptionsSchema.describe(
    'Set Chat search-specific options. (read-only)',
  ),
  'mailOptions?': MailOptionsSchema.describe('Set Gmail search-specific options.'),
  'method?': type(
    "'SEARCH_METHOD_UNSPECIFIED' | 'ACCOUNT' | 'ORG_UNIT' | 'TEAM_DRIVE' | 'ENTIRE_ORG' | 'ROOM' | 'SITES_URL' | 'SHARED_DRIVE'",
  ).describe(
    'The entity to search. This field replaces **searchMethod** to support shared drives. When **searchMethod** is **TEAM_DRIVE**, the response of this field is **SHARED_DRIVE**.',
  ),
  'orgUnitInfo?': OrgUnitInfoSchema.describe('Required when **SearchMethod** is **ORG_UNIT**.'),
  'searchMethod?': type(
    "'SEARCH_METHOD_UNSPECIFIED' | 'ACCOUNT' | 'ORG_UNIT' | 'TEAM_DRIVE' | 'ENTIRE_ORG' | 'ROOM' | 'SITES_URL' | 'SHARED_DRIVE'",
  ).describe('The search method to use.'),
  'sharedDriveInfo?': SharedDriveInfoSchema.describe(
    'Required when **SearchMethod** is **SHARED_DRIVE**.',
  ),
  'sitesUrlInfo?': SitesUrlInfoSchema.describe('Required when **SearchMethod** is **SITES_URL**.'),
  'startTime?': type('string').describe(
    'The start time for the search query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
  ),
  'teamDriveInfo?': TeamDriveInfoSchema.describe(
    'Required when **SearchMethod** is **TEAM_DRIVE**.',
  ),
  'terms?': type('string').describe(
    'Service-specific [search operators](https://support.google.com/vault/answer/2474474) to filter search results.',
  ),
  'timeZone?': type('string').describe(
    'The time zone name. It should be an IANA TZ name, such as "America/Los_Angeles". For a list of time zone names, see [Time Zone](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). For more information about how Vault uses time zones, see [the Vault help center](https://support.google.com/vault/answer/6092995#time).',
  ),
  'voiceOptions?': VoiceOptionsSchema.describe('Set Voice search-specific options.'),
}).describe('The query definition used for search and export.')

export type Query = typeof QuerySchema.infer

export const CountArtifactsMetadataSchema = type({
  'endTime?': type('string').describe(
    'End time of count operation. Available when operation is done.',
  ),
  'matterId?': type('string').describe('The matter ID of the associated matter.'),
  'query?': QuerySchema.describe('The search query from the request.'),
  'startTime?': type('string').describe('Creation time of count operation.'),
}).describe('Long running operation metadata for CountArtifacts.')

export type CountArtifactsMetadata = typeof CountArtifactsMetadataSchema.infer

export const CountArtifactsRequestSchema = type({
  'query?': QuerySchema.describe('The search query.'),
  'view?': type("'COUNT_RESULT_VIEW_UNSPECIFIED' | 'TOTAL_COUNT' | 'ALL'").describe(
    'Sets the granularity of the count results.',
  ),
}).describe('Count artifacts request.')

export type CountArtifactsRequest = typeof CountArtifactsRequestSchema.infer

export const GroupsCountResultSchema = type({
  'accountCountErrors?': type(AccountCountErrorSchema)
    .array()
    .describe('Error occurred when querying these accounts.'),
  'accountCounts?': type(AccountCountSchema)
    .array()
    .describe('Subtotal count per matching account that have more than zero messages.'),
  'matchingAccountsCount?': type('string').describe(
    'Total number of accounts that can be queried and have more than zero messages.',
  ),
  'nonQueryableAccounts?': type('string[]').describe(
    'When **DataScope** is **HELD_DATA**, these accounts in the request are not queried because they are not on hold. For other data scope, this field is not set.',
  ),
  'queriedAccountsCount?': type('string').describe(
    'Total number of accounts involved in this count operation.',
  ),
}).describe('Groups specific count metrics.')

export type GroupsCountResult = typeof GroupsCountResultSchema.infer

export const MailCountResultSchema = type({
  'accountCountErrors?': type(AccountCountErrorSchema)
    .array()
    .describe('Errors occurred when querying these accounts.'),
  'accountCounts?': type(AccountCountSchema)
    .array()
    .describe('Subtotal count per matching account that have more than zero messages.'),
  'matchingAccountsCount?': type('string').describe(
    'Total number of accounts that can be queried and have more than zero messages.',
  ),
  'nonQueryableAccounts?': type('string[]').describe(
    'When **DataScope** is **HELD_DATA** and when account emails are passed in explicitly, the list of accounts in the request that are not queried because they are not on hold in the matter. For other data scopes, this field is not set.',
  ),
  'queriedAccountsCount?': type('string').describe(
    'Total number of accounts involved in this count operation.',
  ),
}).describe('Gmail and classic Hangouts-specific count metrics.')

export type MailCountResult = typeof MailCountResultSchema.infer

export const CountArtifactsResponseSchema = type({
  'groupsCountResult?': GroupsCountResultSchema.describe('Count metrics for Groups.'),
  'mailCountResult?': MailCountResultSchema.describe(
    'Count metrics for Gmail and classic Hangouts.',
  ),
  'totalCount?': type('string').describe('Total count of messages.'),
}).describe('Definition of the response for method CountArtifacts.')

export type CountArtifactsResponse = typeof CountArtifactsResponseSchema.infer

export const DriveExportOptionsSchema = type({
  'includeAccessInfo?': type('boolean').describe(
    'To include access level information for users with [indirect access](https://support.google.com/vault/answer/6099459#metadata) to files, set to **true**.',
  ),
}).describe('Options for Drive exports.')

export type DriveExportOptions = typeof DriveExportOptionsSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const GroupsExportOptionsSchema = type({
  'exportFormat?': type("'EXPORT_FORMAT_UNSPECIFIED' | 'MBOX' | 'PST'").describe(
    'The file format for exported messages.',
  ),
}).describe('Options for Groups exports.')

export type GroupsExportOptions = typeof GroupsExportOptionsSchema.infer

export const HangoutsChatExportOptionsSchema = type({
  'exportFormat?': type("'EXPORT_FORMAT_UNSPECIFIED' | 'MBOX' | 'PST'").describe(
    'The file format for exported messages.',
  ),
}).describe('Options for Chat exports.')

export type HangoutsChatExportOptions = typeof HangoutsChatExportOptionsSchema.infer

export const MailExportOptionsSchema = type({
  'exportFormat?': type("'EXPORT_FORMAT_UNSPECIFIED' | 'MBOX' | 'PST'").describe(
    'The file format for exported messages.',
  ),
  'showConfidentialModeContent?': type('boolean').describe(
    'To export confidential mode content, set to **true**.',
  ),
  'useNewExport?': type('boolean').describe('To use the new export system, set to **true**.'),
}).describe('Options for Gmail exports.')

export type MailExportOptions = typeof MailExportOptionsSchema.infer

export const VoiceExportOptionsSchema = type({
  'exportFormat?': type("'EXPORT_FORMAT_UNSPECIFIED' | 'MBOX' | 'PST'").describe(
    'The file format for exported text messages.',
  ),
}).describe('The options for Voice exports.')

export type VoiceExportOptions = typeof VoiceExportOptionsSchema.infer

export const ExportOptionsSchema = type({
  'driveOptions?': DriveExportOptionsSchema.describe('Options for Drive exports.'),
  'groupsOptions?': GroupsExportOptionsSchema.describe('Options for Groups exports.'),
  'hangoutsChatOptions?': HangoutsChatExportOptionsSchema.describe('Options for Chat exports.'),
  'mailOptions?': MailExportOptionsSchema.describe('Options for Gmail exports.'),
  'region?': type("'EXPORT_REGION_UNSPECIFIED' | 'ANY' | 'US' | 'EUROPE'").describe(
    'The requested data region for the export.',
  ),
  'voiceOptions?': VoiceExportOptionsSchema.describe('Options for Voice exports.'),
}).describe('Additional options for exports')

export type ExportOptions = typeof ExportOptionsSchema.infer

export const ExportStatsSchema = type({
  'exportedArtifactCount?': type('string').describe(
    'The number of messages or files already processed for export.',
  ),
  'sizeInBytes?': type('string').describe('The size of export in bytes.'),
  'totalArtifactCount?': type('string').describe('The number of messages or files to be exported.'),
}).describe('Progress information for an export.')

export type ExportStats = typeof ExportStatsSchema.infer

export const ExportSchema = type({
  'cloudStorageSink?': CloudStorageSinkSchema.describe(
    'Output only. The sink for export files in Cloud Storage.',
  ),
  'createTime?': type('string').describe('Output only. The time when the export was created.'),
  'exportOptions?': ExportOptionsSchema.describe('Additional export options.'),
  'id?': type('string').describe('Output only. The generated export ID.'),
  'matterId?': type('string').describe('Output only. The matter ID.'),
  'name?': type('string').describe(
    "The export name. Don't use special characters (~!$'(),;@:/?) in the name, they can prevent you from downloading exports.",
  ),
  'query?': QuerySchema.describe('The query parameters used to create the export.'),
  'requester?': UserInfoSchema.describe('Output only. The requester of the export.'),
  'stats?': ExportStatsSchema.describe('Output only. Details about the export progress and size.'),
  'status?': type("'EXPORT_STATUS_UNSPECIFIED' | 'COMPLETED' | 'FAILED' | 'IN_PROGRESS'").describe(
    'Output only. The status of the export.',
  ),
}).describe(
  'An export. To work with Vault resources, the account must have the [required Vault privileges](https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
)

export type Export = typeof ExportSchema.infer

export const HeldOrgUnitSchema = type({
  'holdTime?': type('string').describe(
    'When the organizational unit was put on hold. This property is immutable.',
  ),
  'orgUnitId?': type('string').describe(
    "The organizational unit's immutable ID as provided by the [Admin SDK](https://developers.google.com/admin-sdk/).",
  ),
}).describe('The organizational unit covered by a hold. This structure is immutable.')

export type HeldOrgUnit = typeof HeldOrgUnitSchema.infer

export const HoldSchema = type({
  'accounts?': type(HeldAccountSchema)
    .array()
    .describe('If set, the hold applies to the specified accounts and **orgUnit** must be empty.'),
  'corpus?': type(
    "'CORPUS_TYPE_UNSPECIFIED' | 'DRIVE' | 'MAIL' | 'GROUPS' | 'HANGOUTS_CHAT' | 'VOICE'",
  ).describe('The service to be searched.'),
  'holdId?': type('string').describe(
    'The unique immutable ID of the hold. Assigned during creation.',
  ),
  'name?': type('string').describe('The name of the hold.'),
  'orgUnit?': HeldOrgUnitSchema.describe(
    'If set, the hold applies to all members of the organizational unit and **accounts** must be empty. This property is mutable. For Groups holds, set **accounts**.',
  ),
  'query?': CorpusQuerySchema.describe(
    'Service-specific options. If set, **CorpusQuery** must match **CorpusType**.',
  ),
  'updateTime?': type('string').describe('The last time this hold was modified.'),
}).describe(
  'A hold. A hold prevents the specified Google Workspace service from purging data for specific accounts or all members of an organizational unit. To work with Vault resources, the account must have the [required Vault privileges] (https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
)

export type Hold = typeof HoldSchema.infer

export const ListExportsResponseSchema = type({
  'exports?': type(ExportSchema).array().describe('The list of exports.'),
  'nextPageToken?': type('string').describe(
    'Page token to retrieve the next page of results in the list.',
  ),
}).describe('The exports for a matter.')

export type ListExportsResponse = typeof ListExportsResponseSchema.infer

export const ListHeldAccountsResponseSchema = type({
  'accounts?': type(HeldAccountSchema).array().describe('The held accounts on a hold.'),
}).describe('Returns a list of the accounts covered by a hold.')

export type ListHeldAccountsResponse = typeof ListHeldAccountsResponseSchema.infer

export const ListHoldsResponseSchema = type({
  'holds?': type(HoldSchema).array().describe('The list of holds.'),
  'nextPageToken?': type('string').describe(
    'Page token to retrieve the next page of results in the list. If this is empty, then there are no more holds to list.',
  ),
}).describe('The holds for a matter.')

export type ListHoldsResponse = typeof ListHoldsResponseSchema.infer

export const ListMattersResponseSchema = type({
  'matters?': type(MatterSchema).array().describe('List of matters.'),
  'nextPageToken?': type('string').describe(
    'Page token to retrieve the next page of results in the list.',
  ),
}).describe('Provides the list of matters.')

export type ListMattersResponse = typeof ListMattersResponseSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': StatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type Operation = typeof OperationSchema.infer

export const ListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(OperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type ListOperationsResponse = typeof ListOperationsResponseSchema.infer

export const SavedQuerySchema = type({
  'createTime?': type('string').describe(
    'Output only. The server-generated timestamp when the saved query was created.',
  ),
  'displayName?': type('string').describe('The name of the saved query.'),
  'matterId?': type('string').describe(
    'Output only. The matter ID of the matter the saved query is saved in. The server does not use this field during create and always uses matter ID in the URL.',
  ),
  'query?': QuerySchema.describe('The search parameters of the saved query.'),
  'savedQueryId?': type('string').describe('A unique identifier for the saved query.'),
}).describe(
  'The definition of a saved query. To work with Vault resources, the account must have the [required Vault privileges](https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
)

export type SavedQuery = typeof SavedQuerySchema.infer

export const ListSavedQueriesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Page token to retrieve the next page of results in the list. If this is empty, then there are no more saved queries to list.',
  ),
  'savedQueries?': type(SavedQuerySchema).array().describe('List of saved queries.'),
}).describe('Definition of the response for method ListSaveQuery.')

export type ListSavedQueriesResponse = typeof ListSavedQueriesResponseSchema.infer

export const RemoveHeldAccountsRequestSchema = type({
  'accountIds?': type('string[]').describe(
    'The account IDs of the accounts to remove from the hold.',
  ),
}).describe('Remove a list of accounts from a hold.')

export type RemoveHeldAccountsRequest = typeof RemoveHeldAccountsRequestSchema.infer

export const RemoveHeldAccountsResponseSchema = type({
  'statuses?': type(StatusSchema)
    .array()
    .describe(
      'A list of statuses for the deleted accounts. Results have the same order as the request.',
    ),
}).describe('Response for batch delete held accounts.')

export type RemoveHeldAccountsResponse = typeof RemoveHeldAccountsResponseSchema.infer

export const RemoveMatterPermissionsRequestSchema = type({
  'accountId?': type('string').describe('The account ID.'),
}).describe('Remove an account as a matter collaborator.')

export type RemoveMatterPermissionsRequest = typeof RemoveMatterPermissionsRequestSchema.infer

export const ReopenMatterRequestSchema = type({}).describe('Reopen a matter by ID.')

export type ReopenMatterRequest = typeof ReopenMatterRequestSchema.infer

export const ReopenMatterResponseSchema = type({
  'matter?': MatterSchema.describe('The updated matter, with state **OPEN**.'),
}).describe('Response to a ReopenMatterRequest.')

export type ReopenMatterResponse = typeof ReopenMatterResponseSchema.infer

export const UndeleteMatterRequestSchema = type({}).describe('Undelete a matter by ID.')

export type UndeleteMatterRequest = typeof UndeleteMatterRequestSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'state?': "'STATE_UNSPECIFIED' | 'OPEN' | 'CLOSED' | 'DELETED'",
      'view?': "'VIEW_UNSPECIFIED' | 'BASIC' | 'FULL'",
    })['~standard'],
  },
  response: { '~standard': ListMattersResponseSchema['~standard'] },
})

export const postV1MattersHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': MatterSchema['~standard'] },
  response: { '~standard': MatterSchema['~standard'] },
})

export const getV1MattersMatterIdHandler = defineHandler({
  param: { '~standard': type({ matterId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'view?': "'VIEW_UNSPECIFIED' | 'BASIC' | 'FULL'",
    })['~standard'],
  },
  response: { '~standard': MatterSchema['~standard'] },
})

export const putV1MattersMatterIdHandler = defineHandler({
  param: { '~standard': type({ matterId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': MatterSchema['~standard'] },
  response: { '~standard': MatterSchema['~standard'] },
})

export const deleteV1MattersMatterIdHandler = defineHandler({
  param: { '~standard': type({ matterId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': MatterSchema['~standard'] },
})

export const getV1MattersMatterIdExportsHandler = defineHandler({
  param: { '~standard': type({ matterId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListExportsResponseSchema['~standard'] },
})

export const postV1MattersMatterIdExportsHandler = defineHandler({
  param: { '~standard': type({ matterId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ExportSchema['~standard'] },
  response: { '~standard': ExportSchema['~standard'] },
})

export const getV1MattersMatterIdExportsExportIdHandler = defineHandler({
  param: { '~standard': type({ matterId: 'string', exportId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ExportSchema['~standard'] },
})

export const deleteV1MattersMatterIdExportsExportIdHandler = defineHandler({
  param: { '~standard': type({ matterId: 'string', exportId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV1MattersMatterIdHoldsHandler = defineHandler({
  param: { '~standard': type({ matterId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'view?': "'HOLD_VIEW_UNSPECIFIED' | 'BASIC_HOLD' | 'FULL_HOLD'",
    })['~standard'],
  },
  response: { '~standard': ListHoldsResponseSchema['~standard'] },
})

export const postV1MattersMatterIdHoldsHandler = defineHandler({
  param: { '~standard': type({ matterId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': HoldSchema['~standard'] },
  response: { '~standard': HoldSchema['~standard'] },
})

export const getV1MattersMatterIdHoldsHoldIdHandler = defineHandler({
  param: { '~standard': type({ matterId: 'string', holdId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'view?': "'HOLD_VIEW_UNSPECIFIED' | 'BASIC_HOLD' | 'FULL_HOLD'",
    })['~standard'],
  },
  response: { '~standard': HoldSchema['~standard'] },
})

export const putV1MattersMatterIdHoldsHoldIdHandler = defineHandler({
  param: { '~standard': type({ matterId: 'string', holdId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': HoldSchema['~standard'] },
  response: { '~standard': HoldSchema['~standard'] },
})

export const deleteV1MattersMatterIdHoldsHoldIdHandler = defineHandler({
  param: { '~standard': type({ matterId: 'string', holdId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV1MattersMatterIdHoldsHoldIdAccountsHandler = defineHandler({
  param: { '~standard': type({ matterId: 'string', holdId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListHeldAccountsResponseSchema['~standard'] },
})

export const postV1MattersMatterIdHoldsHoldIdAccountsHandler = defineHandler({
  param: { '~standard': type({ matterId: 'string', holdId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': HeldAccountSchema['~standard'] },
  response: { '~standard': HeldAccountSchema['~standard'] },
})

export const deleteV1MattersMatterIdHoldsHoldIdAccountsAccountIdHandler = defineHandler({
  param: {
    '~standard': type({ matterId: 'string', holdId: 'string', accountId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1MattersMatterIdHoldsHoldIdAddHeldAccountsHandler = defineHandler({
  param: { '~standard': type({ matterId: 'string', holdId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AddHeldAccountsRequestSchema['~standard'] },
  response: { '~standard': AddHeldAccountsResponseSchema['~standard'] },
})

export const postV1MattersMatterIdHoldsHoldIdRemoveHeldAccountsHandler = defineHandler({
  param: { '~standard': type({ matterId: 'string', holdId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RemoveHeldAccountsRequestSchema['~standard'] },
  response: { '~standard': RemoveHeldAccountsResponseSchema['~standard'] },
})

export const getV1MattersMatterIdSavedQueriesHandler = defineHandler({
  param: { '~standard': type({ matterId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSavedQueriesResponseSchema['~standard'] },
})

export const postV1MattersMatterIdSavedQueriesHandler = defineHandler({
  param: { '~standard': type({ matterId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SavedQuerySchema['~standard'] },
  response: { '~standard': SavedQuerySchema['~standard'] },
})

export const getV1MattersMatterIdSavedQueriesSavedQueryIdHandler = defineHandler({
  param: { '~standard': type({ matterId: 'string', savedQueryId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': SavedQuerySchema['~standard'] },
})

export const deleteV1MattersMatterIdSavedQueriesSavedQueryIdHandler = defineHandler({
  param: { '~standard': type({ matterId: 'string', savedQueryId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1MattersMatterIdAddPermissionsHandler = defineHandler({
  param: { '~standard': type({ matterId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AddMatterPermissionsRequestSchema['~standard'] },
  response: { '~standard': MatterPermissionSchema['~standard'] },
})

export const postV1MattersMatterIdCloseHandler = defineHandler({
  param: { '~standard': type({ matterId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CloseMatterRequestSchema['~standard'] },
  response: { '~standard': CloseMatterResponseSchema['~standard'] },
})

export const postV1MattersMatterIdCountHandler = defineHandler({
  param: { '~standard': type({ matterId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CountArtifactsRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1MattersMatterIdRemovePermissionsHandler = defineHandler({
  param: { '~standard': type({ matterId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RemoveMatterPermissionsRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1MattersMatterIdReopenHandler = defineHandler({
  param: { '~standard': type({ matterId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReopenMatterRequestSchema['~standard'] },
  response: { '~standard': ReopenMatterResponseSchema['~standard'] },
})

export const postV1MattersMatterIdUndeleteHandler = defineHandler({
  param: { '~standard': type({ matterId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': UndeleteMatterRequestSchema['~standard'] },
  response: { '~standard': MatterSchema['~standard'] },
})

export const getV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListOperationsResponseSchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1NameCancelHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CancelOperationRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})
