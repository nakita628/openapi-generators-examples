import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const UserInfoSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'The displayed name of the user.' })),
    email: Type.Optional(Type.String({ description: 'The email address of the user.' })),
  },
  { ref: 'UserInfo', description: "User's information." },
)

export type UserInfo = Static<typeof UserInfoSchema>

export const AccountCountSchema = Type.Object(
  {
    account: Type.Optional(UserInfoSchema),
    count: Type.Optional(
      Type.String({
        description: 'The number of results (messages or files) found for this account.',
      }),
    ),
  },
  { ref: 'AccountCount', description: 'The results count for each account.' },
)

export type AccountCount = Static<typeof AccountCountSchema>

export const AccountCountErrorSchema = Type.Object(
  {
    account: Type.Optional(UserInfoSchema),
    errorType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ERROR_TYPE_UNSPECIFIED'),
          Type.Literal('WILDCARD_TOO_BROAD'),
          Type.Literal('TOO_MANY_TERMS'),
          Type.Literal('LOCATION_UNAVAILABLE'),
          Type.Literal('UNKNOWN'),
          Type.Literal('DEADLINE_EXCEEDED'),
        ],
        { description: 'Account query error.' },
      ),
    ),
  },
  {
    ref: 'AccountCountError',
    description: 'An error that occurred when querying a specific account',
  },
)

export type AccountCountError = Static<typeof AccountCountErrorSchema>

export const AccountInfoSchema = Type.Object(
  {
    emails: Type.Optional(
      Type.Array(Type.String(), { description: 'A set of accounts to search.' }),
    ),
  },
  { ref: 'AccountInfo', description: 'The accounts to search' },
)

export type AccountInfo = Static<typeof AccountInfoSchema>

export const HeldAccountSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'The account ID, as provided by the [Admin SDK](https://developers.google.com/admin-sdk/).',
      }),
    ),
    email: Type.Optional(
      Type.String({
        description:
          'The primary email address of the account. If used as an input, this takes precedence over **accountId**.',
      }),
    ),
    firstName: Type.Optional(
      Type.String({ description: 'Output only. The first name of the account holder.' }),
    ),
    holdTime: Type.Optional(
      Type.String({ description: 'Output only. When the account was put on hold.' }),
    ),
    lastName: Type.Optional(
      Type.String({ description: 'Output only. The last name of the account holder.' }),
    ),
  },
  {
    ref: 'HeldAccount',
    description:
      'An account covered by a hold. This structure is immutable. It can be an individual account or a Google Group, depending on the service. To work with Vault resources, the account must have the [required Vault privileges] (https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
  },
)

export type HeldAccount = Static<typeof HeldAccountSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const AddHeldAccountResultSchema = Type.Object(
  { account: Type.Optional(HeldAccountSchema), status: Type.Optional(StatusSchema) },
  {
    ref: 'AddHeldAccountResult',
    description: 'The status of each account creation, and the **HeldAccount**, if successful.',
  },
)

export type AddHeldAccountResult = Static<typeof AddHeldAccountResultSchema>

export const AddHeldAccountsRequestSchema = Type.Object(
  {
    accountIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A comma-separated list of the account IDs of the accounts to add to the hold. Specify either **emails** or **account_ids**, but not both.',
      }),
    ),
    emails: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A comma-separated list of the emails of the accounts to add to the hold. Specify either **emails** or **account_ids**, but not both.',
      }),
    ),
  },
  { ref: 'AddHeldAccountsRequest', description: 'Add a list of accounts to a hold.' },
)

export type AddHeldAccountsRequest = Static<typeof AddHeldAccountsRequestSchema>

export const AddHeldAccountsResponseSchema = Type.Object(
  {
    responses: Type.Optional(
      Type.Array(AddHeldAccountResultSchema, {
        description: 'The list of responses, in the same order as the batch request.',
      }),
    ),
  },
  { ref: 'AddHeldAccountsResponse', description: 'Response for batch create held accounts.' },
)

export type AddHeldAccountsResponse = Static<typeof AddHeldAccountsResponseSchema>

export const MatterPermissionSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'The account ID, as provided by the [Admin SDK](https://developers.google.com/admin-sdk/).',
      }),
    ),
    role: Type.Optional(
      Type.Union(
        [Type.Literal('ROLE_UNSPECIFIED'), Type.Literal('COLLABORATOR'), Type.Literal('OWNER')],
        { description: "The user's role for the matter." },
      ),
    ),
  },
  {
    ref: 'MatterPermission',
    description:
      'Users can be matter owners or collaborators. Each matter has only one owner. All others users who can access the matter are collaborators. When an account is purged, its corresponding MatterPermission resources cease to exist.',
  },
)

export type MatterPermission = Static<typeof MatterPermissionSchema>

export const AddMatterPermissionsRequestSchema = Type.Object(
  {
    ccMe: Type.Optional(
      Type.Boolean({
        description:
          'Only relevant if **sendEmails** is **true**. To CC the requestor in the email message, set to **true**. To not CC requestor, set to **false**.',
      }),
    ),
    matterPermission: Type.Optional(MatterPermissionSchema),
    sendEmails: Type.Optional(
      Type.Boolean({
        description:
          'To send a notification email to the added account, set to **true**. To not send a notification email, set to **false**.',
      }),
    ),
  },
  {
    ref: 'AddMatterPermissionsRequest',
    description:
      'Add an account with the permission specified. The role cannot be owner. If an account already has a role in the matter, the existing role is overwritten.',
  },
)

export type AddMatterPermissionsRequest = Static<typeof AddMatterPermissionsRequestSchema>

export const CancelOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'CancelOperationRequest',
    description: 'The request message for Operations.CancelOperation.',
  },
)

export type CancelOperationRequest = Static<typeof CancelOperationRequestSchema>

export const CloseMatterRequestSchema = Type.Object(
  {},
  { ref: 'CloseMatterRequest', description: 'Close a matter by ID.' },
)

export type CloseMatterRequest = Static<typeof CloseMatterRequestSchema>

export const MatterSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'An optional description for the matter.' }),
    ),
    matterId: Type.Optional(
      Type.String({
        description:
          'The matter ID, which is generated by the server. Leave blank when creating a matter.',
      }),
    ),
    matterPermissions: Type.Optional(
      Type.Array(MatterPermissionSchema, {
        description:
          'Lists the users and their permission for the matter. Currently there is no programmer defined limit on the number of permissions a matter can have.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the matter.' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('OPEN'),
          Type.Literal('CLOSED'),
          Type.Literal('DELETED'),
        ],
        { description: 'The state of the matter.' },
      ),
    ),
  },
  {
    ref: 'Matter',
    description:
      'Represents a matter. To work with Vault resources, the account must have the [required Vault privileges] (https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
  },
)

export type Matter = Static<typeof MatterSchema>

export const CloseMatterResponseSchema = Type.Object(
  { matter: Type.Optional(MatterSchema) },
  { ref: 'CloseMatterResponse', description: 'Response to a CloseMatterRequest.' },
)

export type CloseMatterResponse = Static<typeof CloseMatterResponseSchema>

export const CloudStorageFileSchema = Type.Object(
  {
    bucketName: Type.Optional(
      Type.String({
        description:
          'The name of the Cloud Storage bucket for the export file. You can use this value in the [Cloud Storage JSON or XML APIs](https://cloud.google.com/storage/docs/apis), but not to list the bucket contents. Instead, you can [get individual export files](https://cloud.google.com/storage/docs/json_api/v1/objects/get) by object name.',
      }),
    ),
    md5Hash: Type.Optional(Type.String({ description: 'The md5 hash of the file.' })),
    objectName: Type.Optional(
      Type.String({
        description:
          'The name of the Cloud Storage object for the export file. You can use this value in the [Cloud Storage JSON or XML APIs](https://cloud.google.com/storage/docs/apis).',
      }),
    ),
    size: Type.Optional(Type.String({ description: 'The export file size.' })),
  },
  { ref: 'CloudStorageFile', description: 'The export file in Cloud Storage' },
)

export type CloudStorageFile = Static<typeof CloudStorageFileSchema>

export const CloudStorageSinkSchema = Type.Object(
  {
    files: Type.Optional(
      Type.Array(CloudStorageFileSchema, {
        description: 'Output only. The exported files in Cloud Storage.',
      }),
    ),
  },
  { ref: 'CloudStorageSink', description: 'Export sink for Cloud Storage files.' },
)

export type CloudStorageSink = Static<typeof CloudStorageSinkSchema>

export const HeldDriveQuerySchema = Type.Object(
  {
    includeSharedDriveFiles: Type.Optional(
      Type.Boolean({
        description: 'To include files in shared drives in the hold, set to **true**.',
      }),
    ),
    includeTeamDriveFiles: Type.Optional(
      Type.Boolean({
        description: 'To include files in Team Drives in the hold, set to **true**.',
      }),
    ),
  },
  { ref: 'HeldDriveQuery', description: 'Options for Drive holds.' },
)

export type HeldDriveQuery = Static<typeof HeldDriveQuerySchema>

export const HeldGroupsQuerySchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description:
          'The end time for the query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'The start time for the query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
      }),
    ),
    terms: Type.Optional(
      Type.String({
        description:
          'The [search operators](https://support.google.com/vault/answer/2474474) used to refine the messages covered by the hold.',
      }),
    ),
  },
  { ref: 'HeldGroupsQuery', description: 'Query options for group holds.' },
)

export type HeldGroupsQuery = Static<typeof HeldGroupsQuerySchema>

export const HeldHangoutsChatQuerySchema = Type.Object(
  {
    includeRooms: Type.Optional(
      Type.Boolean({
        description:
          'To include messages in Chat spaces the user was a member of, set to **true**.',
      }),
    ),
  },
  { ref: 'HeldHangoutsChatQuery', description: 'Options for Chat holds.' },
)

export type HeldHangoutsChatQuery = Static<typeof HeldHangoutsChatQuerySchema>

export const HeldMailQuerySchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description:
          'The end time for the query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'The start time for the query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
      }),
    ),
    terms: Type.Optional(
      Type.String({
        description:
          'The [search operators](https://support.google.com/vault/answer/2474474) used to refine the messages covered by the hold.',
      }),
    ),
  },
  { ref: 'HeldMailQuery', description: 'Query options for Gmail holds.' },
)

export type HeldMailQuery = Static<typeof HeldMailQuerySchema>

export const HeldVoiceQuerySchema = Type.Object(
  {
    coveredData: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('COVERED_DATA_UNSPECIFIED'),
          Type.Literal('TEXT_MESSAGES'),
          Type.Literal('VOICEMAILS'),
          Type.Literal('CALL_LOGS'),
        ]),
        {
          description:
            'A list of data types covered by the hold. Should be non-empty. Order does not matter and duplicates are ignored.',
        },
      ),
    ),
  },
  { ref: 'HeldVoiceQuery', description: 'Options for Voice holds.' },
)

export type HeldVoiceQuery = Static<typeof HeldVoiceQuerySchema>

export const CorpusQuerySchema = Type.Object(
  {
    driveQuery: Type.Optional(HeldDriveQuerySchema),
    groupsQuery: Type.Optional(HeldGroupsQuerySchema),
    hangoutsChatQuery: Type.Optional(HeldHangoutsChatQuerySchema),
    mailQuery: Type.Optional(HeldMailQuerySchema),
    voiceQuery: Type.Optional(HeldVoiceQuerySchema),
  },
  { ref: 'CorpusQuery', description: 'Service-specific options for holds.' },
)

export type CorpusQuery = Static<typeof CorpusQuerySchema>

export const DriveOptionsSchema = Type.Object(
  {
    clientSideEncryptedOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('CLIENT_SIDE_ENCRYPTED_OPTION_UNSPECIFIED'),
          Type.Literal('CLIENT_SIDE_ENCRYPTED_OPTION_ANY'),
          Type.Literal('CLIENT_SIDE_ENCRYPTED_OPTION_ENCRYPTED'),
          Type.Literal('CLIENT_SIDE_ENCRYPTED_OPTION_UNENCRYPTED'),
        ],
        {
          description:
            'Set whether the results include only content encrypted with [Google Workspace Client-side encryption](https://support.google.com/a?p=cse_ov) content, only unencrypted content, or both. Defaults to both. Currently supported for Drive.',
        },
      ),
    ),
    includeSharedDrives: Type.Optional(
      Type.Boolean({ description: 'Set to **true** to include shared drives.' }),
    ),
    includeTeamDrives: Type.Optional(
      Type.Boolean({ description: 'Set to true to include Team Drive.' }),
    ),
    versionDate: Type.Optional(
      Type.String({
        description:
          'Search the current version of the Drive file, but export the contents of the last version saved before 12:00 AM UTC on the specified date. Enter the date in UTC.',
      }),
    ),
  },
  { ref: 'DriveOptions', description: 'Additional options for Drive search' },
)

export type DriveOptions = Static<typeof DriveOptionsSchema>

export const HangoutsChatInfoSchema = Type.Object(
  {
    roomId: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of Chat spaces IDs, as provided by the [Chat API](https://developers.google.com/chat). There is a limit of exporting from 500 Chat spaces per request.',
      }),
    ),
  },
  { ref: 'HangoutsChatInfo', description: 'The Chat spaces to search' },
)

export type HangoutsChatInfo = Static<typeof HangoutsChatInfoSchema>

export const HangoutsChatOptionsSchema = Type.Object(
  {
    includeRooms: Type.Optional(
      Type.Boolean({
        description:
          'For searches by account or organizational unit, set to **true** to include rooms.',
      }),
    ),
  },
  { ref: 'HangoutsChatOptions', description: 'Additional options for Google Chat search' },
)

export type HangoutsChatOptions = Static<typeof HangoutsChatOptionsSchema>

export const MailOptionsSchema = Type.Object(
  {
    clientSideEncryptedOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('CLIENT_SIDE_ENCRYPTED_OPTION_UNSPECIFIED'),
          Type.Literal('CLIENT_SIDE_ENCRYPTED_OPTION_ANY'),
          Type.Literal('CLIENT_SIDE_ENCRYPTED_OPTION_ENCRYPTED'),
          Type.Literal('CLIENT_SIDE_ENCRYPTED_OPTION_UNENCRYPTED'),
        ],
        {
          description:
            'Specifies whether the results should include encrypted content, unencrypted content, or both. Defaults to including both.',
        },
      ),
    ),
    excludeDrafts: Type.Optional(
      Type.Boolean({ description: 'Set to **true** to exclude drafts.' }),
    ),
  },
  { ref: 'MailOptions', description: 'Additional options for Gmail search' },
)

export type MailOptions = Static<typeof MailOptionsSchema>

export const OrgUnitInfoSchema = Type.Object(
  {
    orgUnitId: Type.Optional(
      Type.String({
        description:
          'The name of the organizational unit to search, as provided by the [Admin SDK Directory API](https://developers.google.com/admin-sdk/directory/).',
      }),
    ),
  },
  { ref: 'OrgUnitInfo', description: 'The organizational unit to search' },
)

export type OrgUnitInfo = Static<typeof OrgUnitInfoSchema>

export const SharedDriveInfoSchema = Type.Object(
  {
    sharedDriveIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of shared drive IDs, as provided by the [Drive API](https://developers.google.com/drive).',
      }),
    ),
  },
  { ref: 'SharedDriveInfo', description: 'The shared drives to search' },
)

export type SharedDriveInfo = Static<typeof SharedDriveInfoSchema>

export const SitesUrlInfoSchema = Type.Object(
  {
    urls: Type.Optional(
      Type.Array(Type.String(), { description: 'A list of published site URLs.' }),
    ),
  },
  { ref: 'SitesUrlInfo', description: 'The published site URLs of new Google Sites to search' },
)

export type SitesUrlInfo = Static<typeof SitesUrlInfoSchema>

export const TeamDriveInfoSchema = Type.Object(
  {
    teamDriveIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of Team Drive IDs, as provided by the [Drive API](https://developers.google.com/drive).',
      }),
    ),
  },
  { ref: 'TeamDriveInfo', description: 'Team Drives to search' },
)

export type TeamDriveInfo = Static<typeof TeamDriveInfoSchema>

export const VoiceOptionsSchema = Type.Object(
  {
    coveredData: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('COVERED_DATA_UNSPECIFIED'),
          Type.Literal('TEXT_MESSAGES'),
          Type.Literal('VOICEMAILS'),
          Type.Literal('CALL_LOGS'),
        ]),
        { description: 'Datatypes to search' },
      ),
    ),
  },
  { ref: 'VoiceOptions', description: 'Additional options for Voice search' },
)

export type VoiceOptions = Static<typeof VoiceOptionsSchema>

export const QuerySchema = Type.Object(
  {
    accountInfo: Type.Optional(AccountInfoSchema),
    corpus: Type.Optional(
      Type.Union(
        [
          Type.Literal('CORPUS_TYPE_UNSPECIFIED'),
          Type.Literal('DRIVE'),
          Type.Literal('MAIL'),
          Type.Literal('GROUPS'),
          Type.Literal('HANGOUTS_CHAT'),
          Type.Literal('VOICE'),
        ],
        { description: 'The Google Workspace service to search.' },
      ),
    ),
    dataScope: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_SCOPE_UNSPECIFIED'),
          Type.Literal('ALL_DATA'),
          Type.Literal('HELD_DATA'),
          Type.Literal('UNPROCESSED_DATA'),
        ],
        { description: 'The data source to search.' },
      ),
    ),
    driveOptions: Type.Optional(DriveOptionsSchema),
    endTime: Type.Optional(
      Type.String({
        description:
          'The end time for the search query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
      }),
    ),
    hangoutsChatInfo: Type.Optional(HangoutsChatInfoSchema),
    hangoutsChatOptions: Type.Optional(HangoutsChatOptionsSchema),
    mailOptions: Type.Optional(MailOptionsSchema),
    method: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEARCH_METHOD_UNSPECIFIED'),
          Type.Literal('ACCOUNT'),
          Type.Literal('ORG_UNIT'),
          Type.Literal('TEAM_DRIVE'),
          Type.Literal('ENTIRE_ORG'),
          Type.Literal('ROOM'),
          Type.Literal('SITES_URL'),
          Type.Literal('SHARED_DRIVE'),
        ],
        {
          description:
            'The entity to search. This field replaces **searchMethod** to support shared drives. When **searchMethod** is **TEAM_DRIVE**, the response of this field is **SHARED_DRIVE**.',
        },
      ),
    ),
    orgUnitInfo: Type.Optional(OrgUnitInfoSchema),
    searchMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEARCH_METHOD_UNSPECIFIED'),
          Type.Literal('ACCOUNT'),
          Type.Literal('ORG_UNIT'),
          Type.Literal('TEAM_DRIVE'),
          Type.Literal('ENTIRE_ORG'),
          Type.Literal('ROOM'),
          Type.Literal('SITES_URL'),
          Type.Literal('SHARED_DRIVE'),
        ],
        { description: 'The search method to use.' },
      ),
    ),
    sharedDriveInfo: Type.Optional(SharedDriveInfoSchema),
    sitesUrlInfo: Type.Optional(SitesUrlInfoSchema),
    startTime: Type.Optional(
      Type.String({
        description:
          'The start time for the search query. Specify in GMT. The value is rounded to 12 AM on the specified date.',
      }),
    ),
    teamDriveInfo: Type.Optional(TeamDriveInfoSchema),
    terms: Type.Optional(
      Type.String({
        description:
          'Service-specific [search operators](https://support.google.com/vault/answer/2474474) to filter search results.',
      }),
    ),
    timeZone: Type.Optional(
      Type.String({
        description:
          'The time zone name. It should be an IANA TZ name, such as "America/Los_Angeles". For a list of time zone names, see [Time Zone](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). For more information about how Vault uses time zones, see [the Vault help center](https://support.google.com/vault/answer/6092995#time).',
      }),
    ),
    voiceOptions: Type.Optional(VoiceOptionsSchema),
  },
  { ref: 'Query', description: 'The query definition used for search and export.' },
)

export type Query = Static<typeof QuerySchema>

export const CountArtifactsMetadataSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description: 'End time of count operation. Available when operation is done.',
      }),
    ),
    matterId: Type.Optional(
      Type.String({ description: 'The matter ID of the associated matter.' }),
    ),
    query: Type.Optional(QuerySchema),
    startTime: Type.Optional(Type.String({ description: 'Creation time of count operation.' })),
  },
  {
    ref: 'CountArtifactsMetadata',
    description: 'Long running operation metadata for CountArtifacts.',
  },
)

export type CountArtifactsMetadata = Static<typeof CountArtifactsMetadataSchema>

export const CountArtifactsRequestSchema = Type.Object(
  {
    query: Type.Optional(QuerySchema),
    view: Type.Optional(
      Type.Union(
        [
          Type.Literal('COUNT_RESULT_VIEW_UNSPECIFIED'),
          Type.Literal('TOTAL_COUNT'),
          Type.Literal('ALL'),
        ],
        { description: 'Sets the granularity of the count results.' },
      ),
    ),
  },
  { ref: 'CountArtifactsRequest', description: 'Count artifacts request.' },
)

export type CountArtifactsRequest = Static<typeof CountArtifactsRequestSchema>

export const GroupsCountResultSchema = Type.Object(
  {
    accountCountErrors: Type.Optional(
      Type.Array(AccountCountErrorSchema, {
        description: 'Error occurred when querying these accounts.',
      }),
    ),
    accountCounts: Type.Optional(
      Type.Array(AccountCountSchema, {
        description: 'Subtotal count per matching account that have more than zero messages.',
      }),
    ),
    matchingAccountsCount: Type.Optional(
      Type.String({
        description:
          'Total number of accounts that can be queried and have more than zero messages.',
      }),
    ),
    nonQueryableAccounts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'When **DataScope** is **HELD_DATA**, these accounts in the request are not queried because they are not on hold. For other data scope, this field is not set.',
      }),
    ),
    queriedAccountsCount: Type.Optional(
      Type.String({ description: 'Total number of accounts involved in this count operation.' }),
    ),
  },
  { ref: 'GroupsCountResult', description: 'Groups specific count metrics.' },
)

export type GroupsCountResult = Static<typeof GroupsCountResultSchema>

export const MailCountResultSchema = Type.Object(
  {
    accountCountErrors: Type.Optional(
      Type.Array(AccountCountErrorSchema, {
        description: 'Errors occurred when querying these accounts.',
      }),
    ),
    accountCounts: Type.Optional(
      Type.Array(AccountCountSchema, {
        description: 'Subtotal count per matching account that have more than zero messages.',
      }),
    ),
    matchingAccountsCount: Type.Optional(
      Type.String({
        description:
          'Total number of accounts that can be queried and have more than zero messages.',
      }),
    ),
    nonQueryableAccounts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'When **DataScope** is **HELD_DATA** and when account emails are passed in explicitly, the list of accounts in the request that are not queried because they are not on hold in the matter. For other data scopes, this field is not set.',
      }),
    ),
    queriedAccountsCount: Type.Optional(
      Type.String({ description: 'Total number of accounts involved in this count operation.' }),
    ),
  },
  { ref: 'MailCountResult', description: 'Gmail and classic Hangouts-specific count metrics.' },
)

export type MailCountResult = Static<typeof MailCountResultSchema>

export const CountArtifactsResponseSchema = Type.Object(
  {
    groupsCountResult: Type.Optional(GroupsCountResultSchema),
    mailCountResult: Type.Optional(MailCountResultSchema),
    totalCount: Type.Optional(Type.String({ description: 'Total count of messages.' })),
  },
  {
    ref: 'CountArtifactsResponse',
    description: 'Definition of the response for method CountArtifacts.',
  },
)

export type CountArtifactsResponse = Static<typeof CountArtifactsResponseSchema>

export const DriveExportOptionsSchema = Type.Object(
  {
    includeAccessInfo: Type.Optional(
      Type.Boolean({
        description:
          'To include access level information for users with [indirect access](https://support.google.com/vault/answer/6099459#metadata) to files, set to **true**.',
      }),
    ),
  },
  { ref: 'DriveExportOptions', description: 'Options for Drive exports.' },
)

export type DriveExportOptions = Static<typeof DriveExportOptionsSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const GroupsExportOptionsSchema = Type.Object(
  {
    exportFormat: Type.Optional(
      Type.Union(
        [Type.Literal('EXPORT_FORMAT_UNSPECIFIED'), Type.Literal('MBOX'), Type.Literal('PST')],
        { description: 'The file format for exported messages.' },
      ),
    ),
  },
  { ref: 'GroupsExportOptions', description: 'Options for Groups exports.' },
)

export type GroupsExportOptions = Static<typeof GroupsExportOptionsSchema>

export const HangoutsChatExportOptionsSchema = Type.Object(
  {
    exportFormat: Type.Optional(
      Type.Union(
        [Type.Literal('EXPORT_FORMAT_UNSPECIFIED'), Type.Literal('MBOX'), Type.Literal('PST')],
        { description: 'The file format for exported messages.' },
      ),
    ),
  },
  { ref: 'HangoutsChatExportOptions', description: 'Options for Chat exports.' },
)

export type HangoutsChatExportOptions = Static<typeof HangoutsChatExportOptionsSchema>

export const MailExportOptionsSchema = Type.Object(
  {
    exportFormat: Type.Optional(
      Type.Union(
        [Type.Literal('EXPORT_FORMAT_UNSPECIFIED'), Type.Literal('MBOX'), Type.Literal('PST')],
        { description: 'The file format for exported messages.' },
      ),
    ),
    showConfidentialModeContent: Type.Optional(
      Type.Boolean({ description: 'To export confidential mode content, set to **true**.' }),
    ),
    useNewExport: Type.Optional(
      Type.Boolean({ description: 'To use the new export system, set to **true**.' }),
    ),
  },
  { ref: 'MailExportOptions', description: 'Options for Gmail exports.' },
)

export type MailExportOptions = Static<typeof MailExportOptionsSchema>

export const VoiceExportOptionsSchema = Type.Object(
  {
    exportFormat: Type.Optional(
      Type.Union(
        [Type.Literal('EXPORT_FORMAT_UNSPECIFIED'), Type.Literal('MBOX'), Type.Literal('PST')],
        { description: 'The file format for exported text messages.' },
      ),
    ),
  },
  { ref: 'VoiceExportOptions', description: 'The options for Voice exports.' },
)

export type VoiceExportOptions = Static<typeof VoiceExportOptionsSchema>

export const ExportOptionsSchema = Type.Object(
  {
    driveOptions: Type.Optional(DriveExportOptionsSchema),
    groupsOptions: Type.Optional(GroupsExportOptionsSchema),
    hangoutsChatOptions: Type.Optional(HangoutsChatExportOptionsSchema),
    mailOptions: Type.Optional(MailExportOptionsSchema),
    region: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXPORT_REGION_UNSPECIFIED'),
          Type.Literal('ANY'),
          Type.Literal('US'),
          Type.Literal('EUROPE'),
        ],
        { description: 'The requested data region for the export.' },
      ),
    ),
    voiceOptions: Type.Optional(VoiceExportOptionsSchema),
  },
  { ref: 'ExportOptions', description: 'Additional options for exports' },
)

export type ExportOptions = Static<typeof ExportOptionsSchema>

export const ExportStatsSchema = Type.Object(
  {
    exportedArtifactCount: Type.Optional(
      Type.String({ description: 'The number of messages or files already processed for export.' }),
    ),
    sizeInBytes: Type.Optional(Type.String({ description: 'The size of export in bytes.' })),
    totalArtifactCount: Type.Optional(
      Type.String({ description: 'The number of messages or files to be exported.' }),
    ),
  },
  { ref: 'ExportStats', description: 'Progress information for an export.' },
)

export type ExportStats = Static<typeof ExportStatsSchema>

export const ExportSchema = Type.Object(
  {
    cloudStorageSink: Type.Optional(CloudStorageSinkSchema),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The time when the export was created.' }),
    ),
    exportOptions: Type.Optional(ExportOptionsSchema),
    id: Type.Optional(Type.String({ description: 'Output only. The generated export ID.' })),
    matterId: Type.Optional(Type.String({ description: 'Output only. The matter ID.' })),
    name: Type.Optional(
      Type.String({
        description:
          "The export name. Don't use special characters (~!$'(),;@:/?) in the name, they can prevent you from downloading exports.",
      }),
    ),
    query: Type.Optional(QuerySchema),
    requester: Type.Optional(UserInfoSchema),
    stats: Type.Optional(ExportStatsSchema),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXPORT_STATUS_UNSPECIFIED'),
          Type.Literal('COMPLETED'),
          Type.Literal('FAILED'),
          Type.Literal('IN_PROGRESS'),
        ],
        { description: 'Output only. The status of the export.' },
      ),
    ),
  },
  {
    ref: 'Export',
    description:
      'An export. To work with Vault resources, the account must have the [required Vault privileges](https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
  },
)

export type Export = Static<typeof ExportSchema>

export const HeldOrgUnitSchema = Type.Object(
  {
    holdTime: Type.Optional(
      Type.String({
        description: 'When the organizational unit was put on hold. This property is immutable.',
      }),
    ),
    orgUnitId: Type.Optional(
      Type.String({
        description:
          "The organizational unit's immutable ID as provided by the [Admin SDK](https://developers.google.com/admin-sdk/).",
      }),
    ),
  },
  {
    ref: 'HeldOrgUnit',
    description: 'The organizational unit covered by a hold. This structure is immutable.',
  },
)

export type HeldOrgUnit = Static<typeof HeldOrgUnitSchema>

export const HoldSchema = Type.Object(
  {
    accounts: Type.Optional(
      Type.Array(HeldAccountSchema, {
        description:
          'If set, the hold applies to the specified accounts and **orgUnit** must be empty.',
      }),
    ),
    corpus: Type.Optional(
      Type.Union(
        [
          Type.Literal('CORPUS_TYPE_UNSPECIFIED'),
          Type.Literal('DRIVE'),
          Type.Literal('MAIL'),
          Type.Literal('GROUPS'),
          Type.Literal('HANGOUTS_CHAT'),
          Type.Literal('VOICE'),
        ],
        { description: 'The service to be searched.' },
      ),
    ),
    holdId: Type.Optional(
      Type.String({
        description: 'The unique immutable ID of the hold. Assigned during creation.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the hold.' })),
    orgUnit: Type.Optional(HeldOrgUnitSchema),
    query: Type.Optional(CorpusQuerySchema),
    updateTime: Type.Optional(
      Type.String({ description: 'The last time this hold was modified.' }),
    ),
  },
  {
    ref: 'Hold',
    description:
      'A hold. A hold prevents the specified Google Workspace service from purging data for specific accounts or all members of an organizational unit. To work with Vault resources, the account must have the [required Vault privileges] (https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
  },
)

export type Hold = Static<typeof HoldSchema>

export const ListExportsResponseSchema = Type.Object(
  {
    exports: Type.Optional(Type.Array(ExportSchema, { description: 'The list of exports.' })),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Page token to retrieve the next page of results in the list.' }),
    ),
  },
  { ref: 'ListExportsResponse', description: 'The exports for a matter.' },
)

export type ListExportsResponse = Static<typeof ListExportsResponseSchema>

export const ListHeldAccountsResponseSchema = Type.Object(
  {
    accounts: Type.Optional(
      Type.Array(HeldAccountSchema, { description: 'The held accounts on a hold.' }),
    ),
  },
  {
    ref: 'ListHeldAccountsResponse',
    description: 'Returns a list of the accounts covered by a hold.',
  },
)

export type ListHeldAccountsResponse = Static<typeof ListHeldAccountsResponseSchema>

export const ListHoldsResponseSchema = Type.Object(
  {
    holds: Type.Optional(Type.Array(HoldSchema, { description: 'The list of holds.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Page token to retrieve the next page of results in the list. If this is empty, then there are no more holds to list.',
      }),
    ),
  },
  { ref: 'ListHoldsResponse', description: 'The holds for a matter.' },
)

export type ListHoldsResponse = Static<typeof ListHoldsResponseSchema>

export const ListMattersResponseSchema = Type.Object(
  {
    matters: Type.Optional(Type.Array(MatterSchema, { description: 'List of matters.' })),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Page token to retrieve the next page of results in the list.' }),
    ),
  },
  { ref: 'ListMattersResponse', description: 'Provides the list of matters.' },
)

export type ListMattersResponse = Static<typeof ListMattersResponseSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'ListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const SavedQuerySchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. The server-generated timestamp when the saved query was created.',
      }),
    ),
    displayName: Type.Optional(Type.String({ description: 'The name of the saved query.' })),
    matterId: Type.Optional(
      Type.String({
        description:
          'Output only. The matter ID of the matter the saved query is saved in. The server does not use this field during create and always uses matter ID in the URL.',
      }),
    ),
    query: Type.Optional(QuerySchema),
    savedQueryId: Type.Optional(
      Type.String({ description: 'A unique identifier for the saved query.' }),
    ),
  },
  {
    ref: 'SavedQuery',
    description:
      'The definition of a saved query. To work with Vault resources, the account must have the [required Vault privileges](https://support.google.com/vault/answer/2799699) and access to the matter. To access a matter, the account must have created the matter, have the matter shared with them, or have the **View All Matters** privilege.',
  },
)

export type SavedQuery = Static<typeof SavedQuerySchema>

export const ListSavedQueriesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Page token to retrieve the next page of results in the list. If this is empty, then there are no more saved queries to list.',
      }),
    ),
    savedQueries: Type.Optional(
      Type.Array(SavedQuerySchema, { description: 'List of saved queries.' }),
    ),
  },
  {
    ref: 'ListSavedQueriesResponse',
    description: 'Definition of the response for method ListSaveQuery.',
  },
)

export type ListSavedQueriesResponse = Static<typeof ListSavedQueriesResponseSchema>

export const RemoveHeldAccountsRequestSchema = Type.Object(
  {
    accountIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The account IDs of the accounts to remove from the hold.',
      }),
    ),
  },
  { ref: 'RemoveHeldAccountsRequest', description: 'Remove a list of accounts from a hold.' },
)

export type RemoveHeldAccountsRequest = Static<typeof RemoveHeldAccountsRequestSchema>

export const RemoveHeldAccountsResponseSchema = Type.Object(
  {
    statuses: Type.Optional(
      Type.Array(StatusSchema, {
        description:
          'A list of statuses for the deleted accounts. Results have the same order as the request.',
      }),
    ),
  },
  { ref: 'RemoveHeldAccountsResponse', description: 'Response for batch delete held accounts.' },
)

export type RemoveHeldAccountsResponse = Static<typeof RemoveHeldAccountsResponseSchema>

export const RemoveMatterPermissionsRequestSchema = Type.Object(
  { accountId: Type.Optional(Type.String({ description: 'The account ID.' })) },
  {
    ref: 'RemoveMatterPermissionsRequest',
    description: 'Remove an account as a matter collaborator.',
  },
)

export type RemoveMatterPermissionsRequest = Static<typeof RemoveMatterPermissionsRequestSchema>

export const ReopenMatterRequestSchema = Type.Object(
  {},
  { ref: 'ReopenMatterRequest', description: 'Reopen a matter by ID.' },
)

export type ReopenMatterRequest = Static<typeof ReopenMatterRequestSchema>

export const ReopenMatterResponseSchema = Type.Object(
  { matter: Type.Optional(MatterSchema) },
  { ref: 'ReopenMatterResponse', description: 'Response to a ReopenMatterRequest.' },
)

export type ReopenMatterResponse = Static<typeof ReopenMatterResponseSchema>

export const UndeleteMatterRequestSchema = Type.Object(
  {},
  { ref: 'UndeleteMatterRequest', description: 'Undelete a matter by ID.' },
)

export type UndeleteMatterRequest = Static<typeof UndeleteMatterRequestSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
