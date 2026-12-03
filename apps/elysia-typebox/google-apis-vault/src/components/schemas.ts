import { t } from 'elysia'

export const UserInfoSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'The displayed name of the user.' })),
    email: t.Optional(t.String({ description: 'The email address of the user.' })),
  },
  { description: "User's information." },
)

export const AccountCountSchema = t.Object(
  {
    account: t.Optional(UserInfoSchema),
    count: t.Optional(
      t.String({
        description: 'The number of results (messages or files) found for this account.',
      }),
    ),
  },
  { description: 'The results count for each account.' },
)

export const AccountCountErrorSchema = t.Object(
  {
    account: t.Optional(UserInfoSchema),
    errorType: t.Optional(
      t.UnionEnum(
        [
          'ERROR_TYPE_UNSPECIFIED',
          'WILDCARD_TOO_BROAD',
          'TOO_MANY_TERMS',
          'LOCATION_UNAVAILABLE',
          'UNKNOWN',
          'DEADLINE_EXCEEDED',
        ],
        { description: 'Account query error.', default: undefined },
      ),
    ),
  },
  { description: 'An error that occurred when querying a specific account' },
)

export const AccountInfoSchema = t.Object(
  { emails: t.Optional(t.Array(t.String(), { description: 'A set of accounts to search.' })) },
  { description: 'The accounts to search' },
)

export const HeldAccountSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'The account ID, as provided by the [Admin SDK](https://developers.google.com/admin-sdk/).',
      }),
    ),
    email: t.Optional(
      t.String({
        description:
          'The primary email address of the account. If used as an input, this takes precedence over **accountId**.',
      }),
    ),
    firstName: t.Optional(
      t.String({ description: 'Output only. The first name of the account holder.' }),
    ),
    holdTime: t.Optional(
      t.String({ description: 'Output only. When the account was put on hold.' }),
    ),
    lastName: t.Optional(
      t.String({ description: 'Output only. The last name of the account holder.' }),
    ),
  },
  {
    description:
      'An account covered by a hold. This structure is immutable. It can be an individual account or a Google Group, depending on the service. To work with Vault resources, the account must have the [required Vault privileges] (https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
  },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const AddHeldAccountResultSchema = t.Object(
  { account: t.Optional(HeldAccountSchema), status: t.Optional(StatusSchema) },
  { description: 'The status of each account creation, and the **HeldAccount**, if successful.' },
)

export const AddHeldAccountsRequestSchema = t.Object(
  {
    accountIds: t.Optional(
      t.Array(t.String(), {
        description:
          'A comma-separated list of the account IDs of the accounts to add to the hold. Specify either **emails** or **account_ids**, but not both.',
      }),
    ),
    emails: t.Optional(
      t.Array(t.String(), {
        description:
          'A comma-separated list of the emails of the accounts to add to the hold. Specify either **emails** or **account_ids**, but not both.',
      }),
    ),
  },
  { description: 'Add a list of accounts to a hold.' },
)

export const AddHeldAccountsResponseSchema = t.Object(
  {
    responses: t.Optional(
      t.Array(AddHeldAccountResultSchema, {
        description: 'The list of responses, in the same order as the batch request.',
      }),
    ),
  },
  { description: 'Response for batch create held accounts.' },
)

export const MatterPermissionSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'The account ID, as provided by the [Admin SDK](https://developers.google.com/admin-sdk/).',
      }),
    ),
    role: t.Optional(
      t.UnionEnum(['ROLE_UNSPECIFIED', 'COLLABORATOR', 'OWNER'], {
        description: "The user's role for the matter.",
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Users can be matter owners or collaborators. Each matter has only one owner. All others users who can access the matter are collaborators. When an account is purged, its corresponding MatterPermission resources cease to exist.',
  },
)

export const AddMatterPermissionsRequestSchema = t.Object(
  {
    ccMe: t.Optional(
      t.Boolean({
        description:
          'Only relevant if **sendEmails** is **true**. To CC the requestor in the email message, set to **true**. To not CC requestor, set to **false**.',
      }),
    ),
    matterPermission: t.Optional(MatterPermissionSchema),
    sendEmails: t.Optional(
      t.Boolean({
        description:
          'To send a notification email to the added account, set to **true**. To not send a notification email, set to **false**.',
      }),
    ),
  },
  {
    description:
      'Add an account with the permission specified. The role cannot be owner. If an account already has a role in the matter, the existing role is overwritten.',
  },
)

export const CancelOperationRequestSchema = t.Object(
  {},
  { description: 'The request message for Operations.CancelOperation.' },
)

export const CloseMatterRequestSchema = t.Object({}, { description: 'Close a matter by ID.' })

export const MatterSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'An optional description for the matter.' })),
    matterId: t.Optional(
      t.String({
        description:
          'The matter ID, which is generated by the server. Leave blank when creating a matter.',
      }),
    ),
    matterPermissions: t.Optional(
      t.Array(MatterPermissionSchema, {
        description:
          'Lists the users and their permission for the matter. Currently there is no programmer defined limit on the number of permissions a matter can have.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the matter.' })),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'OPEN', 'CLOSED', 'DELETED'], {
        description: 'The state of the matter.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Represents a matter. To work with Vault resources, the account must have the [required Vault privileges] (https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
  },
)

export const CloseMatterResponseSchema = t.Object(
  { matter: t.Optional(MatterSchema) },
  { description: 'Response to a CloseMatterRequest.' },
)

export const CloudStorageFileSchema = t.Object(
  {
    bucketName: t.Optional(
      t.String({
        description:
          'The name of the Cloud Storage bucket for the export file. You can use this value in the [Cloud Storage JSON or XML APIs](https://cloud.google.com/storage/docs/apis), but not to list the bucket contents. Instead, you can [get individual export files](https://cloud.google.com/storage/docs/json_api/v1/objects/get) by object name.',
      }),
    ),
    md5Hash: t.Optional(t.String({ description: 'The md5 hash of the file.' })),
    objectName: t.Optional(
      t.String({
        description:
          'The name of the Cloud Storage object for the export file. You can use this value in the [Cloud Storage JSON or XML APIs](https://cloud.google.com/storage/docs/apis).',
      }),
    ),
    size: t.Optional(t.String({ description: 'The export file size.' })),
  },
  { description: 'The export file in Cloud Storage' },
)

export const CloudStorageSinkSchema = t.Object(
  {
    files: t.Optional(
      t.Array(CloudStorageFileSchema, {
        description: 'Output only. The exported files in Cloud Storage.',
      }),
    ),
  },
  { description: 'Export sink for Cloud Storage files.' },
)

export const HeldDriveQuerySchema = t.Object(
  {
    includeSharedDriveFiles: t.Optional(
      t.Boolean({ description: 'To include files in shared drives in the hold, set to **true**.' }),
    ),
    includeTeamDriveFiles: t.Optional(
      t.Boolean({ description: 'To include files in Team Drives in the hold, set to **true**.' }),
    ),
  },
  { description: 'Options for Drive holds.' },
)

export const HeldGroupsQuerySchema = t.Object(
  {
    endTime: t.Optional(
      t.String({
        description:
          'The end time for the query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
      }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          'The start time for the query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
      }),
    ),
    terms: t.Optional(
      t.String({
        description:
          'The [search operators](https://support.google.com/vault/answer/2474474) used to refine the messages covered by the hold.',
      }),
    ),
  },
  { description: 'Query options for group holds.' },
)

export const HeldHangoutsChatQuerySchema = t.Object(
  {
    includeRooms: t.Optional(
      t.Boolean({
        description:
          'To include messages in Chat spaces the user was a member of, set to **true**.',
      }),
    ),
  },
  { description: 'Options for Chat holds.' },
)

export const HeldMailQuerySchema = t.Object(
  {
    endTime: t.Optional(
      t.String({
        description:
          'The end time for the query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
      }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          'The start time for the query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
      }),
    ),
    terms: t.Optional(
      t.String({
        description:
          'The [search operators](https://support.google.com/vault/answer/2474474) used to refine the messages covered by the hold.',
      }),
    ),
  },
  { description: 'Query options for Gmail holds.' },
)

export const HeldVoiceQuerySchema = t.Object(
  {
    coveredData: t.Optional(
      t.Array(
        t.UnionEnum(['COVERED_DATA_UNSPECIFIED', 'TEXT_MESSAGES', 'VOICEMAILS', 'CALL_LOGS'], {
          default: undefined,
        }),
        {
          description:
            'A list of data types covered by the hold. Should be non-empty. Order does not matter and duplicates are ignored.',
        },
      ),
    ),
  },
  { description: 'Options for Voice holds.' },
)

export const CorpusQuerySchema = t.Object(
  {
    driveQuery: t.Optional(HeldDriveQuerySchema),
    groupsQuery: t.Optional(HeldGroupsQuerySchema),
    hangoutsChatQuery: t.Optional(HeldHangoutsChatQuerySchema),
    mailQuery: t.Optional(HeldMailQuerySchema),
    voiceQuery: t.Optional(HeldVoiceQuerySchema),
  },
  { description: 'Service-specific options for holds.' },
)

export const DriveOptionsSchema = t.Object(
  {
    clientSideEncryptedOption: t.Optional(
      t.UnionEnum(
        [
          'CLIENT_SIDE_ENCRYPTED_OPTION_UNSPECIFIED',
          'CLIENT_SIDE_ENCRYPTED_OPTION_ANY',
          'CLIENT_SIDE_ENCRYPTED_OPTION_ENCRYPTED',
          'CLIENT_SIDE_ENCRYPTED_OPTION_UNENCRYPTED',
        ],
        {
          description:
            'Set whether the results include only content encrypted with [Google Workspace Client-side encryption](https://support.google.com/a?p=cse_ov) content, only unencrypted content, or both. Defaults to both. Currently supported for Drive.',
          default: undefined,
        },
      ),
    ),
    includeSharedDrives: t.Optional(
      t.Boolean({ description: 'Set to **true** to include shared drives.' }),
    ),
    includeTeamDrives: t.Optional(t.Boolean({ description: 'Set to true to include Team Drive.' })),
    versionDate: t.Optional(
      t.String({
        description:
          'Search the current version of the Drive file, but export the contents of the last version saved before 12:00 AM UTC on the specified date. Enter the date in UTC.',
      }),
    ),
  },
  { description: 'Additional options for Drive search' },
)

export const HangoutsChatInfoSchema = t.Object(
  {
    roomId: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of Chat spaces IDs, as provided by the [Chat API](https://developers.google.com/chat). There is a limit of exporting from 500 Chat spaces per request.',
      }),
    ),
  },
  { description: 'The Chat spaces to search' },
)

export const HangoutsChatOptionsSchema = t.Object(
  {
    includeRooms: t.Optional(
      t.Boolean({
        description:
          'For searches by account or organizational unit, set to **true** to include rooms.',
      }),
    ),
  },
  { description: 'Additional options for Google Chat search' },
)

export const MailOptionsSchema = t.Object(
  {
    clientSideEncryptedOption: t.Optional(
      t.UnionEnum(
        [
          'CLIENT_SIDE_ENCRYPTED_OPTION_UNSPECIFIED',
          'CLIENT_SIDE_ENCRYPTED_OPTION_ANY',
          'CLIENT_SIDE_ENCRYPTED_OPTION_ENCRYPTED',
          'CLIENT_SIDE_ENCRYPTED_OPTION_UNENCRYPTED',
        ],
        {
          description:
            'Specifies whether the results should include encrypted content, unencrypted content, or both. Defaults to including both.',
          default: undefined,
        },
      ),
    ),
    excludeDrafts: t.Optional(t.Boolean({ description: 'Set to **true** to exclude drafts.' })),
  },
  { description: 'Additional options for Gmail search' },
)

export const OrgUnitInfoSchema = t.Object(
  {
    orgUnitId: t.Optional(
      t.String({
        description:
          'The name of the organizational unit to search, as provided by the [Admin SDK Directory API](https://developers.google.com/admin-sdk/directory/).',
      }),
    ),
  },
  { description: 'The organizational unit to search' },
)

export const SharedDriveInfoSchema = t.Object(
  {
    sharedDriveIds: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of shared drive IDs, as provided by the [Drive API](https://developers.google.com/drive).',
      }),
    ),
  },
  { description: 'The shared drives to search' },
)

export const SitesUrlInfoSchema = t.Object(
  { urls: t.Optional(t.Array(t.String(), { description: 'A list of published site URLs.' })) },
  { description: 'The published site URLs of new Google Sites to search' },
)

export const TeamDriveInfoSchema = t.Object(
  {
    teamDriveIds: t.Optional(
      t.Array(t.String(), {
        description:
          'List of Team Drive IDs, as provided by the [Drive API](https://developers.google.com/drive).',
      }),
    ),
  },
  { description: 'Team Drives to search' },
)

export const VoiceOptionsSchema = t.Object(
  {
    coveredData: t.Optional(
      t.Array(
        t.UnionEnum(['COVERED_DATA_UNSPECIFIED', 'TEXT_MESSAGES', 'VOICEMAILS', 'CALL_LOGS'], {
          default: undefined,
        }),
        { description: 'Datatypes to search' },
      ),
    ),
  },
  { description: 'Additional options for Voice search' },
)

export const QuerySchema = t.Object(
  {
    accountInfo: t.Optional(AccountInfoSchema),
    corpus: t.Optional(
      t.UnionEnum(
        ['CORPUS_TYPE_UNSPECIFIED', 'DRIVE', 'MAIL', 'GROUPS', 'HANGOUTS_CHAT', 'VOICE'],
        { description: 'The Google Workspace service to search.', default: undefined },
      ),
    ),
    dataScope: t.Optional(
      t.UnionEnum(['DATA_SCOPE_UNSPECIFIED', 'ALL_DATA', 'HELD_DATA', 'UNPROCESSED_DATA'], {
        description: 'The data source to search.',
        default: undefined,
      }),
    ),
    driveOptions: t.Optional(DriveOptionsSchema),
    endTime: t.Optional(
      t.String({
        description:
          'The end time for the search query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
      }),
    ),
    hangoutsChatInfo: t.Optional(HangoutsChatInfoSchema),
    hangoutsChatOptions: t.Optional(HangoutsChatOptionsSchema),
    mailOptions: t.Optional(MailOptionsSchema),
    method: t.Optional(
      t.UnionEnum(
        [
          'SEARCH_METHOD_UNSPECIFIED',
          'ACCOUNT',
          'ORG_UNIT',
          'TEAM_DRIVE',
          'ENTIRE_ORG',
          'ROOM',
          'SITES_URL',
          'SHARED_DRIVE',
        ],
        {
          description:
            'The entity to search. This field replaces **searchMethod** to support shared drives. When **searchMethod** is **TEAM_DRIVE**, the response of this field is **SHARED_DRIVE**.',
          default: undefined,
        },
      ),
    ),
    orgUnitInfo: t.Optional(OrgUnitInfoSchema),
    searchMethod: t.Optional(
      t.UnionEnum(
        [
          'SEARCH_METHOD_UNSPECIFIED',
          'ACCOUNT',
          'ORG_UNIT',
          'TEAM_DRIVE',
          'ENTIRE_ORG',
          'ROOM',
          'SITES_URL',
          'SHARED_DRIVE',
        ],
        { description: 'The search method to use.', default: undefined },
      ),
    ),
    sharedDriveInfo: t.Optional(SharedDriveInfoSchema),
    sitesUrlInfo: t.Optional(SitesUrlInfoSchema),
    startTime: t.Optional(
      t.String({
        description:
          'The start time for the search query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
      }),
    ),
    teamDriveInfo: t.Optional(TeamDriveInfoSchema),
    terms: t.Optional(
      t.String({
        description:
          'Service-specific [search operators](https://support.google.com/vault/answer/2474474) to filter search results.',
      }),
    ),
    timeZone: t.Optional(
      t.String({
        description:
          'The time zone name. It should be an IANA TZ name, such as "America/Los_Angeles". For a list of time zone names, see [Time Zone](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). For more information about how Vault uses time zones, see [the Vault help center](https://support.google.com/vault/answer/6092995#time).',
      }),
    ),
    voiceOptions: t.Optional(VoiceOptionsSchema),
  },
  { description: 'The query definition used for search and export.' },
)

export const CountArtifactsMetadataSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({ description: 'End time of count operation. Available when operation is done.' }),
    ),
    matterId: t.Optional(t.String({ description: 'The matter ID of the associated matter.' })),
    query: t.Optional(QuerySchema),
    startTime: t.Optional(t.String({ description: 'Creation time of count operation.' })),
  },
  { description: 'Long running operation metadata for CountArtifacts.' },
)

export const CountArtifactsRequestSchema = t.Object(
  {
    query: t.Optional(QuerySchema),
    view: t.Optional(
      t.UnionEnum(['COUNT_RESULT_VIEW_UNSPECIFIED', 'TOTAL_COUNT', 'ALL'], {
        description: 'Sets the granularity of the count results.',
        default: undefined,
      }),
    ),
  },
  { description: 'Count artifacts request.' },
)

export const GroupsCountResultSchema = t.Object(
  {
    accountCountErrors: t.Optional(
      t.Array(AccountCountErrorSchema, {
        description: 'Error occurred when querying these accounts.',
      }),
    ),
    accountCounts: t.Optional(
      t.Array(AccountCountSchema, {
        description: 'Subtotal count per matching account that have more than zero messages.',
      }),
    ),
    matchingAccountsCount: t.Optional(
      t.String({
        description:
          'Total number of accounts that can be queried and have more than zero messages.',
      }),
    ),
    nonQueryableAccounts: t.Optional(
      t.Array(t.String(), {
        description:
          'When **DataScope** is **HELD_DATA**, these accounts in the request are not queried because they are not on hold. For other data scope, this field is not set.',
      }),
    ),
    queriedAccountsCount: t.Optional(
      t.String({ description: 'Total number of accounts involved in this count operation.' }),
    ),
  },
  { description: 'Groups specific count metrics.' },
)

export const MailCountResultSchema = t.Object(
  {
    accountCountErrors: t.Optional(
      t.Array(AccountCountErrorSchema, {
        description: 'Errors occurred when querying these accounts.',
      }),
    ),
    accountCounts: t.Optional(
      t.Array(AccountCountSchema, {
        description: 'Subtotal count per matching account that have more than zero messages.',
      }),
    ),
    matchingAccountsCount: t.Optional(
      t.String({
        description:
          'Total number of accounts that can be queried and have more than zero messages.',
      }),
    ),
    nonQueryableAccounts: t.Optional(
      t.Array(t.String(), {
        description:
          'When **DataScope** is **HELD_DATA** and when account emails are passed in explicitly, the list of accounts in the request that are not queried because they are not on hold in the matter. For other data scopes, this field is not set.',
      }),
    ),
    queriedAccountsCount: t.Optional(
      t.String({ description: 'Total number of accounts involved in this count operation.' }),
    ),
  },
  { description: 'Gmail and classic Hangouts-specific count metrics.' },
)

export const CountArtifactsResponseSchema = t.Object(
  {
    groupsCountResult: t.Optional(GroupsCountResultSchema),
    mailCountResult: t.Optional(MailCountResultSchema),
    totalCount: t.Optional(t.String({ description: 'Total count of messages.' })),
  },
  { description: 'Definition of the response for method CountArtifacts.' },
)

export const DriveExportOptionsSchema = t.Object(
  {
    includeAccessInfo: t.Optional(
      t.Boolean({
        description:
          'To include access level information for users with [indirect access](https://support.google.com/vault/answer/6099459#metadata) to files, set to **true**.',
      }),
    ),
  },
  { description: 'Options for Drive exports.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const GroupsExportOptionsSchema = t.Object(
  {
    exportFormat: t.Optional(
      t.UnionEnum(['EXPORT_FORMAT_UNSPECIFIED', 'MBOX', 'PST'], {
        description: 'The file format for exported messages.',
        default: undefined,
      }),
    ),
  },
  { description: 'Options for Groups exports.' },
)

export const HangoutsChatExportOptionsSchema = t.Object(
  {
    exportFormat: t.Optional(
      t.UnionEnum(['EXPORT_FORMAT_UNSPECIFIED', 'MBOX', 'PST'], {
        description: 'The file format for exported messages.',
        default: undefined,
      }),
    ),
  },
  { description: 'Options for Chat exports.' },
)

export const MailExportOptionsSchema = t.Object(
  {
    exportFormat: t.Optional(
      t.UnionEnum(['EXPORT_FORMAT_UNSPECIFIED', 'MBOX', 'PST'], {
        description: 'The file format for exported messages.',
        default: undefined,
      }),
    ),
    showConfidentialModeContent: t.Optional(
      t.Boolean({ description: 'To export confidential mode content, set to **true**.' }),
    ),
    useNewExport: t.Optional(
      t.Boolean({ description: 'To use the new export system, set to **true**.' }),
    ),
  },
  { description: 'Options for Gmail exports.' },
)

export const VoiceExportOptionsSchema = t.Object(
  {
    exportFormat: t.Optional(
      t.UnionEnum(['EXPORT_FORMAT_UNSPECIFIED', 'MBOX', 'PST'], {
        description: 'The file format for exported text messages.',
        default: undefined,
      }),
    ),
  },
  { description: 'The options for Voice exports.' },
)

export const ExportOptionsSchema = t.Object(
  {
    driveOptions: t.Optional(DriveExportOptionsSchema),
    groupsOptions: t.Optional(GroupsExportOptionsSchema),
    hangoutsChatOptions: t.Optional(HangoutsChatExportOptionsSchema),
    mailOptions: t.Optional(MailExportOptionsSchema),
    region: t.Optional(
      t.UnionEnum(['EXPORT_REGION_UNSPECIFIED', 'ANY', 'US', 'EUROPE'], {
        description: 'The requested data region for the export.',
        default: undefined,
      }),
    ),
    voiceOptions: t.Optional(VoiceExportOptionsSchema),
  },
  { description: 'Additional options for exports' },
)

export const ExportStatsSchema = t.Object(
  {
    exportedArtifactCount: t.Optional(
      t.String({ description: 'The number of messages or files already processed for export.' }),
    ),
    sizeInBytes: t.Optional(t.String({ description: 'The size of export in bytes.' })),
    totalArtifactCount: t.Optional(
      t.String({ description: 'The number of messages or files to be exported.' }),
    ),
  },
  { description: 'Progress information for an export.' },
)

export const ExportSchema = t.Object(
  {
    cloudStorageSink: t.Optional(CloudStorageSinkSchema),
    createTime: t.Optional(
      t.String({ description: 'Output only. The time when the export was created.' }),
    ),
    exportOptions: t.Optional(ExportOptionsSchema),
    id: t.Optional(t.String({ description: 'Output only. The generated export ID.' })),
    matterId: t.Optional(t.String({ description: 'Output only. The matter ID.' })),
    name: t.Optional(
      t.String({
        description:
          "The export name. Don't use special characters (~!$'(),;@:/?) in the name, they can prevent you from downloading exports.",
      }),
    ),
    query: t.Optional(QuerySchema),
    requester: t.Optional(UserInfoSchema),
    stats: t.Optional(ExportStatsSchema),
    status: t.Optional(
      t.UnionEnum(['EXPORT_STATUS_UNSPECIFIED', 'COMPLETED', 'FAILED', 'IN_PROGRESS'], {
        description: 'Output only. The status of the export.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'An export. To work with Vault resources, the account must have the [required Vault privileges](https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
  },
)

export const HeldOrgUnitSchema = t.Object(
  {
    holdTime: t.Optional(
      t.String({
        description: 'When the organizational unit was put on hold. This property is immutable.',
      }),
    ),
    orgUnitId: t.Optional(
      t.String({
        description:
          "The organizational unit's immutable ID as provided by the [Admin SDK](https://developers.google.com/admin-sdk/).",
      }),
    ),
  },
  { description: 'The organizational unit covered by a hold. This structure is immutable.' },
)

export const HoldSchema = t.Object(
  {
    accounts: t.Optional(
      t.Array(HeldAccountSchema, {
        description:
          'If set, the hold applies to the specified accounts and **orgUnit** must be empty.',
      }),
    ),
    corpus: t.Optional(
      t.UnionEnum(
        ['CORPUS_TYPE_UNSPECIFIED', 'DRIVE', 'MAIL', 'GROUPS', 'HANGOUTS_CHAT', 'VOICE'],
        { description: 'The service to be searched.', default: undefined },
      ),
    ),
    holdId: t.Optional(
      t.String({ description: 'The unique immutable ID of the hold. Assigned during creation.' }),
    ),
    name: t.Optional(t.String({ description: 'The name of the hold.' })),
    orgUnit: t.Optional(HeldOrgUnitSchema),
    query: t.Optional(CorpusQuerySchema),
    updateTime: t.Optional(t.String({ description: 'The last time this hold was modified.' })),
  },
  {
    description:
      'A hold. A hold prevents the specified Google Workspace service from purging data for specific accounts or all members of an organizational unit. To work with Vault resources, the account must have the [required Vault privileges] (https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
  },
)

export const ListExportsResponseSchema = t.Object(
  {
    exports: t.Optional(t.Array(ExportSchema, { description: 'The list of exports.' })),
    nextPageToken: t.Optional(
      t.String({ description: 'Page token to retrieve the next page of results in the list.' }),
    ),
  },
  { description: 'The exports for a matter.' },
)

export const ListHeldAccountsResponseSchema = t.Object(
  {
    accounts: t.Optional(
      t.Array(HeldAccountSchema, { description: 'The held accounts on a hold.' }),
    ),
  },
  { description: 'Returns a list of the accounts covered by a hold.' },
)

export const ListHoldsResponseSchema = t.Object(
  {
    holds: t.Optional(t.Array(HoldSchema, { description: 'The list of holds.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Page token to retrieve the next page of results in the list. If this is empty, then there are no more holds to list.',
      }),
    ),
  },
  { description: 'The holds for a matter.' },
)

export const ListMattersResponseSchema = t.Object(
  {
    matters: t.Optional(t.Array(MatterSchema, { description: 'List of matters.' })),
    nextPageToken: t.Optional(
      t.String({ description: 'Page token to retrieve the next page of results in the list.' }),
    ),
  },
  { description: 'Provides the list of matters.' },
)

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const ListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const SavedQuerySchema = t.Object(
  {
    createTime: t.Optional(
      t.String({
        description:
          'Output only. The server-generated timestamp when the saved query was created.',
      }),
    ),
    displayName: t.Optional(t.String({ description: 'The name of the saved query.' })),
    matterId: t.Optional(
      t.String({
        description:
          'Output only. The matter ID of the matter the saved query is saved in. The server does not use this field during create and always uses matter ID in the URL.',
      }),
    ),
    query: t.Optional(QuerySchema),
    savedQueryId: t.Optional(t.String({ description: 'A unique identifier for the saved query.' })),
  },
  {
    description:
      'The definition of a saved query. To work with Vault resources, the account must have the [required Vault privileges](https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
  },
)

export const ListSavedQueriesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Page token to retrieve the next page of results in the list. If this is empty, then there are no more saved queries to list.',
      }),
    ),
    savedQueries: t.Optional(t.Array(SavedQuerySchema, { description: 'List of saved queries.' })),
  },
  { description: 'Definition of the response for method ListSaveQuery.' },
)

export const RemoveHeldAccountsRequestSchema = t.Object(
  {
    accountIds: t.Optional(
      t.Array(t.String(), {
        description: 'The account IDs of the accounts to remove from the hold.',
      }),
    ),
  },
  { description: 'Remove a list of accounts from a hold.' },
)

export const RemoveHeldAccountsResponseSchema = t.Object(
  {
    statuses: t.Optional(
      t.Array(StatusSchema, {
        description:
          'A list of statuses for the deleted accounts. Results have the same order as the request.',
      }),
    ),
  },
  { description: 'Response for batch delete held accounts.' },
)

export const RemoveMatterPermissionsRequestSchema = t.Object(
  { accountId: t.Optional(t.String({ description: 'The account ID.' })) },
  { description: 'Remove an account as a matter collaborator.' },
)

export const ReopenMatterRequestSchema = t.Object({}, { description: 'Reopen a matter by ID.' })

export const ReopenMatterResponseSchema = t.Object(
  { matter: t.Optional(MatterSchema) },
  { description: 'Response to a ReopenMatterRequest.' },
)

export const UndeleteMatterRequestSchema = t.Object({}, { description: 'Undelete a matter by ID.' })
