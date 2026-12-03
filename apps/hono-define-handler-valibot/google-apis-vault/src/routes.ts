import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const UserInfoSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(v.string(), v.description('The displayed name of the user.')),
      email: v.pipe(v.string(), v.description('The email address of the user.')),
    }),
  ),
  v.description("User's information."),
)

export type UserInfo = v.InferOutput<typeof UserInfoSchema>

export const AccountCountSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(UserInfoSchema, v.description('Account owner.')),
      count: v.pipe(
        v.string(),
        v.description('The number of results (messages or files) found for this account.'),
      ),
    }),
  ),
  v.description('The results count for each account.'),
)

export type AccountCount = v.InferOutput<typeof AccountCountSchema>

export const AccountCountErrorSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(UserInfoSchema, v.description('Account owner.')),
      errorType: v.pipe(
        v.picklist([
          'ERROR_TYPE_UNSPECIFIED',
          'WILDCARD_TOO_BROAD',
          'TOO_MANY_TERMS',
          'LOCATION_UNAVAILABLE',
          'UNKNOWN',
          'DEADLINE_EXCEEDED',
        ]),
        v.description('Account query error.'),
      ),
    }),
  ),
  v.description('An error that occurred when querying a specific account'),
)

export type AccountCountError = v.InferOutput<typeof AccountCountErrorSchema>

export const AccountInfoSchema = v.pipe(
  v.partial(
    v.object({
      emails: v.pipe(v.array(v.string()), v.description('A set of accounts to search.')),
    }),
  ),
  v.description('The accounts to search'),
)

export type AccountInfo = v.InferOutput<typeof AccountInfoSchema>

export const HeldAccountSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'The account ID, as provided by the [Admin SDK](https://developers.google.com/admin-sdk/).',
        ),
      ),
      email: v.pipe(
        v.string(),
        v.description(
          'The primary email address of the account. If used as an input, this takes precedence over **accountId**.',
        ),
      ),
      firstName: v.pipe(
        v.string(),
        v.description('Output only. The first name of the account holder.'),
      ),
      holdTime: v.pipe(v.string(), v.description('Output only. When the account was put on hold.')),
      lastName: v.pipe(
        v.string(),
        v.description('Output only. The last name of the account holder.'),
      ),
    }),
  ),
  v.description(
    'An account covered by a hold. This structure is immutable. It can be an individual account or a Google Group, depending on the service. To work with Vault resources, the account must have the [required Vault privileges] (https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
  ),
)

export type HeldAccount = v.InferOutput<typeof HeldAccountSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const AddHeldAccountResultSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(
        HeldAccountSchema,
        v.description('Returned when the account was successfully created.'),
      ),
      status: v.pipe(
        StatusSchema,
        v.description('Reports the request status. If it failed, returns an error message.'),
      ),
    }),
  ),
  v.description('The status of each account creation, and the **HeldAccount**, if successful.'),
)

export type AddHeldAccountResult = v.InferOutput<typeof AddHeldAccountResultSchema>

export const AddHeldAccountsRequestSchema = v.pipe(
  v.partial(
    v.object({
      accountIds: v.pipe(
        v.array(v.string()),
        v.description(
          'A comma-separated list of the account IDs of the accounts to add to the hold. Specify either **emails** or **account_ids**, but not both.',
        ),
      ),
      emails: v.pipe(
        v.array(v.string()),
        v.description(
          'A comma-separated list of the emails of the accounts to add to the hold. Specify either **emails** or **account_ids**, but not both.',
        ),
      ),
    }),
  ),
  v.description('Add a list of accounts to a hold.'),
)

export type AddHeldAccountsRequest = v.InferOutput<typeof AddHeldAccountsRequestSchema>

export const AddHeldAccountsResponseSchema = v.pipe(
  v.partial(
    v.object({
      responses: v.pipe(
        v.array(AddHeldAccountResultSchema),
        v.description('The list of responses, in the same order as the batch request.'),
      ),
    }),
  ),
  v.description('Response for batch create held accounts.'),
)

export type AddHeldAccountsResponse = v.InferOutput<typeof AddHeldAccountsResponseSchema>

export const MatterPermissionSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'The account ID, as provided by the [Admin SDK](https://developers.google.com/admin-sdk/).',
        ),
      ),
      role: v.pipe(
        v.picklist(['ROLE_UNSPECIFIED', 'COLLABORATOR', 'OWNER']),
        v.description("The user's role for the matter."),
      ),
    }),
  ),
  v.description(
    'Users can be matter owners or collaborators. Each matter has only one owner. All others users who can access the matter are collaborators. When an account is purged, its corresponding MatterPermission resources cease to exist.',
  ),
)

export type MatterPermission = v.InferOutput<typeof MatterPermissionSchema>

export const AddMatterPermissionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      ccMe: v.pipe(
        v.boolean(),
        v.description(
          'Only relevant if **sendEmails** is **true**. To CC the requestor in the email message, set to **true**. To not CC requestor, set to **false**.',
        ),
      ),
      matterPermission: v.pipe(
        MatterPermissionSchema,
        v.description('The account and its role to add.'),
      ),
      sendEmails: v.pipe(
        v.boolean(),
        v.description(
          'To send a notification email to the added account, set to **true**. To not send a notification email, set to **false**.',
        ),
      ),
    }),
  ),
  v.description(
    'Add an account with the permission specified. The role cannot be owner. If an account already has a role in the matter, the existing role is overwritten.',
  ),
)

export type AddMatterPermissionsRequest = v.InferOutput<typeof AddMatterPermissionsRequestSchema>

export const CancelOperationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request message for Operations.CancelOperation.'),
)

export type CancelOperationRequest = v.InferOutput<typeof CancelOperationRequestSchema>

export const CloseMatterRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Close a matter by ID.'),
)

export type CloseMatterRequest = v.InferOutput<typeof CloseMatterRequestSchema>

export const MatterSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('An optional description for the matter.')),
      matterId: v.pipe(
        v.string(),
        v.description(
          'The matter ID, which is generated by the server. Leave blank when creating a matter.',
        ),
      ),
      matterPermissions: v.pipe(
        v.array(MatterPermissionSchema),
        v.description(
          'Lists the users and their permission for the matter. Currently there is no programmer defined limit on the number of permissions a matter can have.',
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the matter.')),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'OPEN', 'CLOSED', 'DELETED']),
        v.description('The state of the matter.'),
      ),
    }),
  ),
  v.description(
    'Represents a matter. To work with Vault resources, the account must have the [required Vault privileges] (https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
  ),
)

export type Matter = v.InferOutput<typeof MatterSchema>

export const CloseMatterResponseSchema = v.pipe(
  v.partial(
    v.object({
      matter: v.pipe(MatterSchema, v.description('The updated matter, with state **CLOSED**.')),
    }),
  ),
  v.description('Response to a CloseMatterRequest.'),
)

export type CloseMatterResponse = v.InferOutput<typeof CloseMatterResponseSchema>

export const CloudStorageFileSchema = v.pipe(
  v.partial(
    v.object({
      bucketName: v.pipe(
        v.string(),
        v.description(
          'The name of the Cloud Storage bucket for the export file. You can use this value in the [Cloud Storage JSON or XML APIs](https://cloud.google.com/storage/docs/apis), but not to list the bucket contents. Instead, you can [get individual export files](https://cloud.google.com/storage/docs/json_api/v1/objects/get) by object name.',
        ),
      ),
      md5Hash: v.pipe(v.string(), v.description('The md5 hash of the file.')),
      objectName: v.pipe(
        v.string(),
        v.description(
          'The name of the Cloud Storage object for the export file. You can use this value in the [Cloud Storage JSON or XML APIs](https://cloud.google.com/storage/docs/apis).',
        ),
      ),
      size: v.pipe(v.string(), v.description('The export file size.')),
    }),
  ),
  v.description('The export file in Cloud Storage'),
)

export type CloudStorageFile = v.InferOutput<typeof CloudStorageFileSchema>

export const CloudStorageSinkSchema = v.pipe(
  v.partial(
    v.object({
      files: v.pipe(
        v.array(CloudStorageFileSchema),
        v.description('Output only. The exported files in Cloud Storage.'),
      ),
    }),
  ),
  v.description('Export sink for Cloud Storage files.'),
)

export type CloudStorageSink = v.InferOutput<typeof CloudStorageSinkSchema>

export const HeldDriveQuerySchema = v.pipe(
  v.partial(
    v.object({
      includeSharedDriveFiles: v.pipe(
        v.boolean(),
        v.description('To include files in shared drives in the hold, set to **true**.'),
      ),
      includeTeamDriveFiles: v.pipe(
        v.boolean(),
        v.description('To include files in Team Drives in the hold, set to **true**.'),
      ),
    }),
  ),
  v.description('Options for Drive holds.'),
)

export type HeldDriveQuery = v.InferOutput<typeof HeldDriveQuerySchema>

export const HeldGroupsQuerySchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description(
          'The end time for the query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
        ),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'The start time for the query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
        ),
      ),
      terms: v.pipe(
        v.string(),
        v.description(
          'The [search operators](https://support.google.com/vault/answer/2474474) used to refine the messages covered by the hold.',
        ),
      ),
    }),
  ),
  v.description('Query options for group holds.'),
)

export type HeldGroupsQuery = v.InferOutput<typeof HeldGroupsQuerySchema>

export const HeldHangoutsChatQuerySchema = v.pipe(
  v.partial(
    v.object({
      includeRooms: v.pipe(
        v.boolean(),
        v.description(
          'To include messages in Chat spaces the user was a member of, set to **true**.',
        ),
      ),
    }),
  ),
  v.description('Options for Chat holds.'),
)

export type HeldHangoutsChatQuery = v.InferOutput<typeof HeldHangoutsChatQuerySchema>

export const HeldMailQuerySchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description(
          'The end time for the query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
        ),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'The start time for the query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
        ),
      ),
      terms: v.pipe(
        v.string(),
        v.description(
          'The [search operators](https://support.google.com/vault/answer/2474474) used to refine the messages covered by the hold.',
        ),
      ),
    }),
  ),
  v.description('Query options for Gmail holds.'),
)

export type HeldMailQuery = v.InferOutput<typeof HeldMailQuerySchema>

export const HeldVoiceQuerySchema = v.pipe(
  v.partial(
    v.object({
      coveredData: v.pipe(
        v.array(
          v.picklist(['COVERED_DATA_UNSPECIFIED', 'TEXT_MESSAGES', 'VOICEMAILS', 'CALL_LOGS']),
        ),
        v.description(
          'A list of data types covered by the hold. Should be non-empty. Order does not matter and duplicates are ignored.',
        ),
      ),
    }),
  ),
  v.description('Options for Voice holds.'),
)

export type HeldVoiceQuery = v.InferOutput<typeof HeldVoiceQuerySchema>

export const CorpusQuerySchema = v.pipe(
  v.partial(
    v.object({
      driveQuery: v.pipe(
        HeldDriveQuerySchema,
        v.description(
          'Service-specific options for Drive holds. If set, **CorpusType** must be **DRIVE**.',
        ),
      ),
      groupsQuery: v.pipe(
        HeldGroupsQuerySchema,
        v.description(
          'Service-specific options for Groups holds. If set, **CorpusType** must be **GROUPS**.',
        ),
      ),
      hangoutsChatQuery: v.pipe(
        HeldHangoutsChatQuerySchema,
        v.description(
          'Service-specific options for Chat holds. If set, **CorpusType** must be **HANGOUTS_CHAT**.',
        ),
      ),
      mailQuery: v.pipe(
        HeldMailQuerySchema,
        v.description(
          'Service-specific options for Gmail holds. If set, **CorpusType** must be **MAIL**.',
        ),
      ),
      voiceQuery: v.pipe(
        HeldVoiceQuerySchema,
        v.description(
          'Service-specific options for Voice holds. If set, **CorpusType** must be **VOICE**.',
        ),
      ),
    }),
  ),
  v.description('Service-specific options for holds.'),
)

export type CorpusQuery = v.InferOutput<typeof CorpusQuerySchema>

export const DriveOptionsSchema = v.pipe(
  v.partial(
    v.object({
      clientSideEncryptedOption: v.pipe(
        v.picklist([
          'CLIENT_SIDE_ENCRYPTED_OPTION_UNSPECIFIED',
          'CLIENT_SIDE_ENCRYPTED_OPTION_ANY',
          'CLIENT_SIDE_ENCRYPTED_OPTION_ENCRYPTED',
          'CLIENT_SIDE_ENCRYPTED_OPTION_UNENCRYPTED',
        ]),
        v.description(
          'Set whether the results include only content encrypted with [Google Workspace Client-side encryption](https://support.google.com/a?p=cse_ov) content, only unencrypted content, or both. Defaults to both. Currently supported for Drive.',
        ),
      ),
      includeSharedDrives: v.pipe(
        v.boolean(),
        v.description('Set to **true** to include shared drives.'),
      ),
      includeTeamDrives: v.pipe(v.boolean(), v.description('Set to true to include Team Drive.')),
      versionDate: v.pipe(
        v.string(),
        v.description(
          'Search the current version of the Drive file, but export the contents of the last version saved before 12:00 AM UTC on the specified date. Enter the date in UTC.',
        ),
      ),
    }),
  ),
  v.description('Additional options for Drive search'),
)

export type DriveOptions = v.InferOutput<typeof DriveOptionsSchema>

export const HangoutsChatInfoSchema = v.pipe(
  v.partial(
    v.object({
      roomId: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of Chat spaces IDs, as provided by the [Chat API](https://developers.google.com/chat). There is a limit of exporting from 500 Chat spaces per request.',
        ),
      ),
    }),
  ),
  v.description('The Chat spaces to search'),
)

export type HangoutsChatInfo = v.InferOutput<typeof HangoutsChatInfoSchema>

export const HangoutsChatOptionsSchema = v.pipe(
  v.partial(
    v.object({
      includeRooms: v.pipe(
        v.boolean(),
        v.description(
          'For searches by account or organizational unit, set to **true** to include rooms.',
        ),
      ),
    }),
  ),
  v.description('Additional options for Google Chat search'),
)

export type HangoutsChatOptions = v.InferOutput<typeof HangoutsChatOptionsSchema>

export const MailOptionsSchema = v.pipe(
  v.partial(
    v.object({
      clientSideEncryptedOption: v.pipe(
        v.picklist([
          'CLIENT_SIDE_ENCRYPTED_OPTION_UNSPECIFIED',
          'CLIENT_SIDE_ENCRYPTED_OPTION_ANY',
          'CLIENT_SIDE_ENCRYPTED_OPTION_ENCRYPTED',
          'CLIENT_SIDE_ENCRYPTED_OPTION_UNENCRYPTED',
        ]),
        v.description(
          'Specifies whether the results should include encrypted content, unencrypted content, or both. Defaults to including both.',
        ),
      ),
      excludeDrafts: v.pipe(v.boolean(), v.description('Set to **true** to exclude drafts.')),
    }),
  ),
  v.description('Additional options for Gmail search'),
)

export type MailOptions = v.InferOutput<typeof MailOptionsSchema>

export const OrgUnitInfoSchema = v.pipe(
  v.partial(
    v.object({
      orgUnitId: v.pipe(
        v.string(),
        v.description(
          'The name of the organizational unit to search, as provided by the [Admin SDK Directory API](https://developers.google.com/admin-sdk/directory/).',
        ),
      ),
    }),
  ),
  v.description('The organizational unit to search'),
)

export type OrgUnitInfo = v.InferOutput<typeof OrgUnitInfoSchema>

export const SharedDriveInfoSchema = v.pipe(
  v.partial(
    v.object({
      sharedDriveIds: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of shared drive IDs, as provided by the [Drive API](https://developers.google.com/drive).',
        ),
      ),
    }),
  ),
  v.description('The shared drives to search'),
)

export type SharedDriveInfo = v.InferOutput<typeof SharedDriveInfoSchema>

export const SitesUrlInfoSchema = v.pipe(
  v.partial(
    v.object({
      urls: v.pipe(v.array(v.string()), v.description('A list of published site URLs.')),
    }),
  ),
  v.description('The published site URLs of new Google Sites to search'),
)

export type SitesUrlInfo = v.InferOutput<typeof SitesUrlInfoSchema>

export const TeamDriveInfoSchema = v.pipe(
  v.partial(
    v.object({
      teamDriveIds: v.pipe(
        v.array(v.string()),
        v.description(
          'List of Team Drive IDs, as provided by the [Drive API](https://developers.google.com/drive).',
        ),
      ),
    }),
  ),
  v.description('Team Drives to search'),
)

export type TeamDriveInfo = v.InferOutput<typeof TeamDriveInfoSchema>

export const VoiceOptionsSchema = v.pipe(
  v.partial(
    v.object({
      coveredData: v.pipe(
        v.array(
          v.picklist(['COVERED_DATA_UNSPECIFIED', 'TEXT_MESSAGES', 'VOICEMAILS', 'CALL_LOGS']),
        ),
        v.description('Datatypes to search'),
      ),
    }),
  ),
  v.description('Additional options for Voice search'),
)

export type VoiceOptions = v.InferOutput<typeof VoiceOptionsSchema>

export const QuerySchema = v.pipe(
  v.partial(
    v.object({
      accountInfo: v.pipe(
        AccountInfoSchema,
        v.description('Required when **SearchMethod** is **ACCOUNT**.'),
      ),
      corpus: v.pipe(
        v.picklist([
          'CORPUS_TYPE_UNSPECIFIED',
          'DRIVE',
          'MAIL',
          'GROUPS',
          'HANGOUTS_CHAT',
          'VOICE',
        ]),
        v.description('The Google Workspace service to search.'),
      ),
      dataScope: v.pipe(
        v.picklist(['DATA_SCOPE_UNSPECIFIED', 'ALL_DATA', 'HELD_DATA', 'UNPROCESSED_DATA']),
        v.description('The data source to search.'),
      ),
      driveOptions: v.pipe(DriveOptionsSchema, v.description('Set Drive search-specific options.')),
      endTime: v.pipe(
        v.string(),
        v.description(
          'The end time for the search query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
        ),
      ),
      hangoutsChatInfo: v.pipe(
        HangoutsChatInfoSchema,
        v.description('Required when **SearchMethod** is **ROOM**. (read-only)'),
      ),
      hangoutsChatOptions: v.pipe(
        HangoutsChatOptionsSchema,
        v.description('Set Chat search-specific options. (read-only)'),
      ),
      mailOptions: v.pipe(MailOptionsSchema, v.description('Set Gmail search-specific options.')),
      method: v.pipe(
        v.picklist([
          'SEARCH_METHOD_UNSPECIFIED',
          'ACCOUNT',
          'ORG_UNIT',
          'TEAM_DRIVE',
          'ENTIRE_ORG',
          'ROOM',
          'SITES_URL',
          'SHARED_DRIVE',
        ]),
        v.description(
          'The entity to search. This field replaces **searchMethod** to support shared drives. When **searchMethod** is **TEAM_DRIVE**, the response of this field is **SHARED_DRIVE**.',
        ),
      ),
      orgUnitInfo: v.pipe(
        OrgUnitInfoSchema,
        v.description('Required when **SearchMethod** is **ORG_UNIT**.'),
      ),
      searchMethod: v.pipe(
        v.picklist([
          'SEARCH_METHOD_UNSPECIFIED',
          'ACCOUNT',
          'ORG_UNIT',
          'TEAM_DRIVE',
          'ENTIRE_ORG',
          'ROOM',
          'SITES_URL',
          'SHARED_DRIVE',
        ]),
        v.description('The search method to use.'),
      ),
      sharedDriveInfo: v.pipe(
        SharedDriveInfoSchema,
        v.description('Required when **SearchMethod** is **SHARED_DRIVE**.'),
      ),
      sitesUrlInfo: v.pipe(
        SitesUrlInfoSchema,
        v.description('Required when **SearchMethod** is **SITES_URL**.'),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'The start time for the search query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
        ),
      ),
      teamDriveInfo: v.pipe(
        TeamDriveInfoSchema,
        v.description('Required when **SearchMethod** is **TEAM_DRIVE**.'),
      ),
      terms: v.pipe(
        v.string(),
        v.description(
          'Service-specific [search operators](https://support.google.com/vault/answer/2474474) to filter search results.',
        ),
      ),
      timeZone: v.pipe(
        v.string(),
        v.description(
          'The time zone name. It should be an IANA TZ name, such as "America/Los_Angeles". For a list of time zone names, see [Time Zone](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). For more information about how Vault uses time zones, see [the Vault help center](https://support.google.com/vault/answer/6092995#time).',
        ),
      ),
      voiceOptions: v.pipe(VoiceOptionsSchema, v.description('Set Voice search-specific options.')),
    }),
  ),
  v.description('The query definition used for search and export.'),
)

export type Query = v.InferOutput<typeof QuerySchema>

export const CountArtifactsMetadataSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description('End time of count operation. Available when operation is done.'),
      ),
      matterId: v.pipe(v.string(), v.description('The matter ID of the associated matter.')),
      query: v.pipe(QuerySchema, v.description('The search query from the request.')),
      startTime: v.pipe(v.string(), v.description('Creation time of count operation.')),
    }),
  ),
  v.description('Long running operation metadata for CountArtifacts.'),
)

export type CountArtifactsMetadata = v.InferOutput<typeof CountArtifactsMetadataSchema>

export const CountArtifactsRequestSchema = v.pipe(
  v.partial(
    v.object({
      query: v.pipe(QuerySchema, v.description('The search query.')),
      view: v.pipe(
        v.picklist(['COUNT_RESULT_VIEW_UNSPECIFIED', 'TOTAL_COUNT', 'ALL']),
        v.description('Sets the granularity of the count results.'),
      ),
    }),
  ),
  v.description('Count artifacts request.'),
)

export type CountArtifactsRequest = v.InferOutput<typeof CountArtifactsRequestSchema>

export const GroupsCountResultSchema = v.pipe(
  v.partial(
    v.object({
      accountCountErrors: v.pipe(
        v.array(AccountCountErrorSchema),
        v.description('Error occurred when querying these accounts.'),
      ),
      accountCounts: v.pipe(
        v.array(AccountCountSchema),
        v.description('Subtotal count per matching account that have more than zero messages.'),
      ),
      matchingAccountsCount: v.pipe(
        v.string(),
        v.description(
          'Total number of accounts that can be queried and have more than zero messages.',
        ),
      ),
      nonQueryableAccounts: v.pipe(
        v.array(v.string()),
        v.description(
          'When **DataScope** is **HELD_DATA**, these accounts in the request are not queried because they are not on hold. For other data scope, this field is not set.',
        ),
      ),
      queriedAccountsCount: v.pipe(
        v.string(),
        v.description('Total number of accounts involved in this count operation.'),
      ),
    }),
  ),
  v.description('Groups specific count metrics.'),
)

export type GroupsCountResult = v.InferOutput<typeof GroupsCountResultSchema>

export const MailCountResultSchema = v.pipe(
  v.partial(
    v.object({
      accountCountErrors: v.pipe(
        v.array(AccountCountErrorSchema),
        v.description('Errors occurred when querying these accounts.'),
      ),
      accountCounts: v.pipe(
        v.array(AccountCountSchema),
        v.description('Subtotal count per matching account that have more than zero messages.'),
      ),
      matchingAccountsCount: v.pipe(
        v.string(),
        v.description(
          'Total number of accounts that can be queried and have more than zero messages.',
        ),
      ),
      nonQueryableAccounts: v.pipe(
        v.array(v.string()),
        v.description(
          'When **DataScope** is **HELD_DATA** and when account emails are passed in explicitly, the list of accounts in the request that are not queried because they are not on hold in the matter. For other data scopes, this field is not set.',
        ),
      ),
      queriedAccountsCount: v.pipe(
        v.string(),
        v.description('Total number of accounts involved in this count operation.'),
      ),
    }),
  ),
  v.description('Gmail and classic Hangouts-specific count metrics.'),
)

export type MailCountResult = v.InferOutput<typeof MailCountResultSchema>

export const CountArtifactsResponseSchema = v.pipe(
  v.partial(
    v.object({
      groupsCountResult: v.pipe(
        GroupsCountResultSchema,
        v.description('Count metrics for Groups.'),
      ),
      mailCountResult: v.pipe(
        MailCountResultSchema,
        v.description('Count metrics for Gmail and classic Hangouts.'),
      ),
      totalCount: v.pipe(v.string(), v.description('Total count of messages.')),
    }),
  ),
  v.description('Definition of the response for method CountArtifacts.'),
)

export type CountArtifactsResponse = v.InferOutput<typeof CountArtifactsResponseSchema>

export const DriveExportOptionsSchema = v.pipe(
  v.partial(
    v.object({
      includeAccessInfo: v.pipe(
        v.boolean(),
        v.description(
          'To include access level information for users with [indirect access](https://support.google.com/vault/answer/6099459#metadata) to files, set to **true**.',
        ),
      ),
    }),
  ),
  v.description('Options for Drive exports.'),
)

export type DriveExportOptions = v.InferOutput<typeof DriveExportOptionsSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const GroupsExportOptionsSchema = v.pipe(
  v.partial(
    v.object({
      exportFormat: v.pipe(
        v.picklist(['EXPORT_FORMAT_UNSPECIFIED', 'MBOX', 'PST']),
        v.description('The file format for exported messages.'),
      ),
    }),
  ),
  v.description('Options for Groups exports.'),
)

export type GroupsExportOptions = v.InferOutput<typeof GroupsExportOptionsSchema>

export const HangoutsChatExportOptionsSchema = v.pipe(
  v.partial(
    v.object({
      exportFormat: v.pipe(
        v.picklist(['EXPORT_FORMAT_UNSPECIFIED', 'MBOX', 'PST']),
        v.description('The file format for exported messages.'),
      ),
    }),
  ),
  v.description('Options for Chat exports.'),
)

export type HangoutsChatExportOptions = v.InferOutput<typeof HangoutsChatExportOptionsSchema>

export const MailExportOptionsSchema = v.pipe(
  v.partial(
    v.object({
      exportFormat: v.pipe(
        v.picklist(['EXPORT_FORMAT_UNSPECIFIED', 'MBOX', 'PST']),
        v.description('The file format for exported messages.'),
      ),
      showConfidentialModeContent: v.pipe(
        v.boolean(),
        v.description('To export confidential mode content, set to **true**.'),
      ),
      useNewExport: v.pipe(
        v.boolean(),
        v.description('To use the new export system, set to **true**.'),
      ),
    }),
  ),
  v.description('Options for Gmail exports.'),
)

export type MailExportOptions = v.InferOutput<typeof MailExportOptionsSchema>

export const VoiceExportOptionsSchema = v.pipe(
  v.partial(
    v.object({
      exportFormat: v.pipe(
        v.picklist(['EXPORT_FORMAT_UNSPECIFIED', 'MBOX', 'PST']),
        v.description('The file format for exported text messages.'),
      ),
    }),
  ),
  v.description('The options for Voice exports.'),
)

export type VoiceExportOptions = v.InferOutput<typeof VoiceExportOptionsSchema>

export const ExportOptionsSchema = v.pipe(
  v.partial(
    v.object({
      driveOptions: v.pipe(DriveExportOptionsSchema, v.description('Options for Drive exports.')),
      groupsOptions: v.pipe(
        GroupsExportOptionsSchema,
        v.description('Options for Groups exports.'),
      ),
      hangoutsChatOptions: v.pipe(
        HangoutsChatExportOptionsSchema,
        v.description('Options for Chat exports.'),
      ),
      mailOptions: v.pipe(MailExportOptionsSchema, v.description('Options for Gmail exports.')),
      region: v.pipe(
        v.picklist(['EXPORT_REGION_UNSPECIFIED', 'ANY', 'US', 'EUROPE']),
        v.description('The requested data region for the export.'),
      ),
      voiceOptions: v.pipe(VoiceExportOptionsSchema, v.description('Options for Voice exports.')),
    }),
  ),
  v.description('Additional options for exports'),
)

export type ExportOptions = v.InferOutput<typeof ExportOptionsSchema>

export const ExportStatsSchema = v.pipe(
  v.partial(
    v.object({
      exportedArtifactCount: v.pipe(
        v.string(),
        v.description('The number of messages or files already processed for export.'),
      ),
      sizeInBytes: v.pipe(v.string(), v.description('The size of export in bytes.')),
      totalArtifactCount: v.pipe(
        v.string(),
        v.description('The number of messages or files to be exported.'),
      ),
    }),
  ),
  v.description('Progress information for an export.'),
)

export type ExportStats = v.InferOutput<typeof ExportStatsSchema>

export const ExportSchema = v.pipe(
  v.partial(
    v.object({
      cloudStorageSink: v.pipe(
        CloudStorageSinkSchema,
        v.description('Output only. The sink for export files in Cloud Storage.'),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the export was created.'),
      ),
      exportOptions: v.pipe(ExportOptionsSchema, v.description('Additional export options.')),
      id: v.pipe(v.string(), v.description('Output only. The generated export ID.')),
      matterId: v.pipe(v.string(), v.description('Output only. The matter ID.')),
      name: v.pipe(
        v.string(),
        v.description(
          "The export name. Don't use special characters (~!$'(),;@:/?) in the name, they can prevent you from downloading exports.",
        ),
      ),
      query: v.pipe(QuerySchema, v.description('The query parameters used to create the export.')),
      requester: v.pipe(UserInfoSchema, v.description('Output only. The requester of the export.')),
      stats: v.pipe(
        ExportStatsSchema,
        v.description('Output only. Details about the export progress and size.'),
      ),
      status: v.pipe(
        v.picklist(['EXPORT_STATUS_UNSPECIFIED', 'COMPLETED', 'FAILED', 'IN_PROGRESS']),
        v.description('Output only. The status of the export.'),
      ),
    }),
  ),
  v.description(
    'An export. To work with Vault resources, the account must have the [required Vault privileges](https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
  ),
)

export type Export = v.InferOutput<typeof ExportSchema>

export const HeldOrgUnitSchema = v.pipe(
  v.partial(
    v.object({
      holdTime: v.pipe(
        v.string(),
        v.description('When the organizational unit was put on hold. This property is immutable.'),
      ),
      orgUnitId: v.pipe(
        v.string(),
        v.description(
          "The organizational unit's immutable ID as provided by the [Admin SDK](https://developers.google.com/admin-sdk/).",
        ),
      ),
    }),
  ),
  v.description('The organizational unit covered by a hold. This structure is immutable.'),
)

export type HeldOrgUnit = v.InferOutput<typeof HeldOrgUnitSchema>

export const HoldSchema = v.pipe(
  v.partial(
    v.object({
      accounts: v.pipe(
        v.array(HeldAccountSchema),
        v.description(
          'If set, the hold applies to the specified accounts and **orgUnit** must be empty.',
        ),
      ),
      corpus: v.pipe(
        v.picklist([
          'CORPUS_TYPE_UNSPECIFIED',
          'DRIVE',
          'MAIL',
          'GROUPS',
          'HANGOUTS_CHAT',
          'VOICE',
        ]),
        v.description('The service to be searched.'),
      ),
      holdId: v.pipe(
        v.string(),
        v.description('The unique immutable ID of the hold. Assigned during creation.'),
      ),
      name: v.pipe(v.string(), v.description('The name of the hold.')),
      orgUnit: v.pipe(
        HeldOrgUnitSchema,
        v.description(
          'If set, the hold applies to all members of the organizational unit and **accounts** must be empty. This property is mutable. For Groups holds, set **accounts**.',
        ),
      ),
      query: v.pipe(
        CorpusQuerySchema,
        v.description(
          'Service-specific options. If set, **CorpusQuery** must match **CorpusType**.',
        ),
      ),
      updateTime: v.pipe(v.string(), v.description('The last time this hold was modified.')),
    }),
  ),
  v.description(
    'A hold. A hold prevents the specified Google Workspace service from purging data for specific accounts or all members of an organizational unit. To work with Vault resources, the account must have the [required Vault privileges] (https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
  ),
)

export type Hold = v.InferOutput<typeof HoldSchema>

export const ListExportsResponseSchema = v.pipe(
  v.partial(
    v.object({
      exports: v.pipe(v.array(ExportSchema), v.description('The list of exports.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Page token to retrieve the next page of results in the list.'),
      ),
    }),
  ),
  v.description('The exports for a matter.'),
)

export type ListExportsResponse = v.InferOutput<typeof ListExportsResponseSchema>

export const ListHeldAccountsResponseSchema = v.pipe(
  v.partial(
    v.object({
      accounts: v.pipe(v.array(HeldAccountSchema), v.description('The held accounts on a hold.')),
    }),
  ),
  v.description('Returns a list of the accounts covered by a hold.'),
)

export type ListHeldAccountsResponse = v.InferOutput<typeof ListHeldAccountsResponseSchema>

export const ListHoldsResponseSchema = v.pipe(
  v.partial(
    v.object({
      holds: v.pipe(v.array(HoldSchema), v.description('The list of holds.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Page token to retrieve the next page of results in the list. If this is empty, then there are no more holds to list.',
        ),
      ),
    }),
  ),
  v.description('The holds for a matter.'),
)

export type ListHoldsResponse = v.InferOutput<typeof ListHoldsResponseSchema>

export const ListMattersResponseSchema = v.pipe(
  v.partial(
    v.object({
      matters: v.pipe(v.array(MatterSchema), v.description('List of matters.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Page token to retrieve the next page of results in the list.'),
      ),
    }),
  ),
  v.description('Provides the list of matters.'),
)

export type ListMattersResponse = v.InferOutput<typeof ListMattersResponseSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      operations: v.pipe(
        v.array(OperationSchema),
        v.description('A list of operations that matches the specified filter in the request.'),
      ),
    }),
  ),
  v.description('The response message for Operations.ListOperations.'),
)

export type ListOperationsResponse = v.InferOutput<typeof ListOperationsResponseSchema>

export const SavedQuerySchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The server-generated timestamp when the saved query was created.',
        ),
      ),
      displayName: v.pipe(v.string(), v.description('The name of the saved query.')),
      matterId: v.pipe(
        v.string(),
        v.description(
          'Output only. The matter ID of the matter the saved query is saved in. The server does not use this field during create and always uses matter ID in the URL.',
        ),
      ),
      query: v.pipe(QuerySchema, v.description('The search parameters of the saved query.')),
      savedQueryId: v.pipe(v.string(), v.description('A unique identifier for the saved query.')),
    }),
  ),
  v.description(
    'The definition of a saved query. To work with Vault resources, the account must have the [required Vault privileges](https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
  ),
)

export type SavedQuery = v.InferOutput<typeof SavedQuerySchema>

export const ListSavedQueriesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Page token to retrieve the next page of results in the list. If this is empty, then there are no more saved queries to list.',
        ),
      ),
      savedQueries: v.pipe(v.array(SavedQuerySchema), v.description('List of saved queries.')),
    }),
  ),
  v.description('Definition of the response for method ListSaveQuery.'),
)

export type ListSavedQueriesResponse = v.InferOutput<typeof ListSavedQueriesResponseSchema>

export const RemoveHeldAccountsRequestSchema = v.pipe(
  v.partial(
    v.object({
      accountIds: v.pipe(
        v.array(v.string()),
        v.description('The account IDs of the accounts to remove from the hold.'),
      ),
    }),
  ),
  v.description('Remove a list of accounts from a hold.'),
)

export type RemoveHeldAccountsRequest = v.InferOutput<typeof RemoveHeldAccountsRequestSchema>

export const RemoveHeldAccountsResponseSchema = v.pipe(
  v.partial(
    v.object({
      statuses: v.pipe(
        v.array(StatusSchema),
        v.description(
          'A list of statuses for the deleted accounts. Results have the same order as the request.',
        ),
      ),
    }),
  ),
  v.description('Response for batch delete held accounts.'),
)

export type RemoveHeldAccountsResponse = v.InferOutput<typeof RemoveHeldAccountsResponseSchema>

export const RemoveMatterPermissionsRequestSchema = v.pipe(
  v.partial(v.object({ accountId: v.pipe(v.string(), v.description('The account ID.')) })),
  v.description('Remove an account as a matter collaborator.'),
)

export type RemoveMatterPermissionsRequest = v.InferOutput<
  typeof RemoveMatterPermissionsRequestSchema
>

export const ReopenMatterRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Reopen a matter by ID.'),
)

export type ReopenMatterRequest = v.InferOutput<typeof ReopenMatterRequestSchema>

export const ReopenMatterResponseSchema = v.pipe(
  v.partial(
    v.object({
      matter: v.pipe(MatterSchema, v.description('The updated matter, with state **OPEN**.')),
    }),
  ),
  v.description('Response to a ReopenMatterRequest.'),
)

export type ReopenMatterResponse = v.InferOutput<typeof ReopenMatterResponseSchema>

export const UndeleteMatterRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Undelete a matter by ID.'),
)

export type UndeleteMatterRequest = v.InferOutput<typeof UndeleteMatterRequestSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      state: v.picklist(['STATE_UNSPECIFIED', 'OPEN', 'CLOSED', 'DELETED']),
      view: v.picklist(['VIEW_UNSPECIFIED', 'BASIC', 'FULL']),
    }),
  ),
  response: ListMattersResponseSchema,
})

export const postV1MattersHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: MatterSchema,
  response: MatterSchema,
})

export const getV1MattersMatterIdHandler = defineHandler({
  param: v.object({ matterId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      view: v.picklist(['VIEW_UNSPECIFIED', 'BASIC', 'FULL']),
    }),
  ),
  response: MatterSchema,
})

export const putV1MattersMatterIdHandler = defineHandler({
  param: v.object({ matterId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: MatterSchema,
  response: MatterSchema,
})

export const deleteV1MattersMatterIdHandler = defineHandler({
  param: v.object({ matterId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: MatterSchema,
})

export const getV1MattersMatterIdExportsHandler = defineHandler({
  param: v.object({ matterId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListExportsResponseSchema,
})

export const postV1MattersMatterIdExportsHandler = defineHandler({
  param: v.object({ matterId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ExportSchema,
  response: ExportSchema,
})

export const getV1MattersMatterIdExportsExportIdHandler = defineHandler({
  param: v.object({ matterId: v.string(), exportId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ExportSchema,
})

export const deleteV1MattersMatterIdExportsExportIdHandler = defineHandler({
  param: v.object({ matterId: v.string(), exportId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const getV1MattersMatterIdHoldsHandler = defineHandler({
  param: v.object({ matterId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      view: v.picklist(['HOLD_VIEW_UNSPECIFIED', 'BASIC_HOLD', 'FULL_HOLD']),
    }),
  ),
  response: ListHoldsResponseSchema,
})

export const postV1MattersMatterIdHoldsHandler = defineHandler({
  param: v.object({ matterId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: HoldSchema,
  response: HoldSchema,
})

export const getV1MattersMatterIdHoldsHoldIdHandler = defineHandler({
  param: v.object({ matterId: v.string(), holdId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      view: v.picklist(['HOLD_VIEW_UNSPECIFIED', 'BASIC_HOLD', 'FULL_HOLD']),
    }),
  ),
  response: HoldSchema,
})

export const putV1MattersMatterIdHoldsHoldIdHandler = defineHandler({
  param: v.object({ matterId: v.string(), holdId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: HoldSchema,
  response: HoldSchema,
})

export const deleteV1MattersMatterIdHoldsHoldIdHandler = defineHandler({
  param: v.object({ matterId: v.string(), holdId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const getV1MattersMatterIdHoldsHoldIdAccountsHandler = defineHandler({
  param: v.object({ matterId: v.string(), holdId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ListHeldAccountsResponseSchema,
})

export const postV1MattersMatterIdHoldsHoldIdAccountsHandler = defineHandler({
  param: v.object({ matterId: v.string(), holdId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: HeldAccountSchema,
  response: HeldAccountSchema,
})

export const deleteV1MattersMatterIdHoldsHoldIdAccountsAccountIdHandler = defineHandler({
  param: v.object({ matterId: v.string(), holdId: v.string(), accountId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const postV1MattersMatterIdHoldsHoldIdAddHeldAccountsHandler = defineHandler({
  param: v.object({ matterId: v.string(), holdId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AddHeldAccountsRequestSchema,
  response: AddHeldAccountsResponseSchema,
})

export const postV1MattersMatterIdHoldsHoldIdRemoveHeldAccountsHandler = defineHandler({
  param: v.object({ matterId: v.string(), holdId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RemoveHeldAccountsRequestSchema,
  response: RemoveHeldAccountsResponseSchema,
})

export const getV1MattersMatterIdSavedQueriesHandler = defineHandler({
  param: v.object({ matterId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListSavedQueriesResponseSchema,
})

export const postV1MattersMatterIdSavedQueriesHandler = defineHandler({
  param: v.object({ matterId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SavedQuerySchema,
  response: SavedQuerySchema,
})

export const getV1MattersMatterIdSavedQueriesSavedQueryIdHandler = defineHandler({
  param: v.object({ matterId: v.string(), savedQueryId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: SavedQuerySchema,
})

export const deleteV1MattersMatterIdSavedQueriesSavedQueryIdHandler = defineHandler({
  param: v.object({ matterId: v.string(), savedQueryId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const postV1MattersMatterIdAddPermissionsHandler = defineHandler({
  param: v.object({ matterId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AddMatterPermissionsRequestSchema,
  response: MatterPermissionSchema,
})

export const postV1MattersMatterIdCloseHandler = defineHandler({
  param: v.object({ matterId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CloseMatterRequestSchema,
  response: CloseMatterResponseSchema,
})

export const postV1MattersMatterIdCountHandler = defineHandler({
  param: v.object({ matterId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CountArtifactsRequestSchema,
  response: OperationSchema,
})

export const postV1MattersMatterIdRemovePermissionsHandler = defineHandler({
  param: v.object({ matterId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RemoveMatterPermissionsRequestSchema,
  response: EmptySchema,
})

export const postV1MattersMatterIdReopenHandler = defineHandler({
  param: v.object({ matterId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ReopenMatterRequestSchema,
  response: ReopenMatterResponseSchema,
})

export const postV1MattersMatterIdUndeleteHandler = defineHandler({
  param: v.object({ matterId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: UndeleteMatterRequestSchema,
  response: MatterSchema,
})

export const getV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListOperationsResponseSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const postV1NameCancelHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})
