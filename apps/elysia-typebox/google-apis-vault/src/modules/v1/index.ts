import { Elysia } from 'elysia'
import {
  AccountInfoSchema,
  CloudStorageFileSchema,
  CloudStorageSinkSchema,
  CorpusQuerySchema,
  DriveExportOptionsSchema,
  DriveOptionsSchema,
  EmptySchema,
  ExportSchema,
  ExportOptionsSchema,
  ExportStatsSchema,
  GroupsExportOptionsSchema,
  HangoutsChatExportOptionsSchema,
  HangoutsChatInfoSchema,
  HangoutsChatOptionsSchema,
  HeldAccountSchema,
  HeldDriveQuerySchema,
  HeldGroupsQuerySchema,
  HeldHangoutsChatQuerySchema,
  HeldMailQuerySchema,
  HeldOrgUnitSchema,
  HeldVoiceQuerySchema,
  HoldSchema,
  ListExportsResponseSchema,
  ListHeldAccountsResponseSchema,
  ListHoldsResponseSchema,
  ListMattersResponseSchema,
  ListOperationsResponseSchema,
  ListSavedQueriesResponseSchema,
  MailExportOptionsSchema,
  MailOptionsSchema,
  MatterSchema,
  MatterPermissionSchema,
  OperationSchema,
  OrgUnitInfoSchema,
  QuerySchema,
  SavedQuerySchema,
  SharedDriveInfoSchema,
  SitesUrlInfoSchema,
  StatusSchema,
  TeamDriveInfoSchema,
  UserInfoSchema,
  VoiceExportOptionsSchema,
  VoiceOptionsSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AccountInfo: AccountInfoSchema,
    CloudStorageFile: CloudStorageFileSchema,
    CloudStorageSink: CloudStorageSinkSchema,
    CorpusQuery: CorpusQuerySchema,
    DriveExportOptions: DriveExportOptionsSchema,
    DriveOptions: DriveOptionsSchema,
    Empty: EmptySchema,
    Export: ExportSchema,
    ExportOptions: ExportOptionsSchema,
    ExportStats: ExportStatsSchema,
    GroupsExportOptions: GroupsExportOptionsSchema,
    HangoutsChatExportOptions: HangoutsChatExportOptionsSchema,
    HangoutsChatInfo: HangoutsChatInfoSchema,
    HangoutsChatOptions: HangoutsChatOptionsSchema,
    HeldAccount: HeldAccountSchema,
    HeldDriveQuery: HeldDriveQuerySchema,
    HeldGroupsQuery: HeldGroupsQuerySchema,
    HeldHangoutsChatQuery: HeldHangoutsChatQuerySchema,
    HeldMailQuery: HeldMailQuerySchema,
    HeldOrgUnit: HeldOrgUnitSchema,
    HeldVoiceQuery: HeldVoiceQuerySchema,
    Hold: HoldSchema,
    ListExportsResponse: ListExportsResponseSchema,
    ListHeldAccountsResponse: ListHeldAccountsResponseSchema,
    ListHoldsResponse: ListHoldsResponseSchema,
    ListMattersResponse: ListMattersResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListSavedQueriesResponse: ListSavedQueriesResponseSchema,
    MailExportOptions: MailExportOptionsSchema,
    MailOptions: MailOptionsSchema,
    Matter: MatterSchema,
    MatterPermission: MatterPermissionSchema,
    Operation: OperationSchema,
    OrgUnitInfo: OrgUnitInfoSchema,
    Query: QuerySchema,
    SavedQuery: SavedQuerySchema,
    SharedDriveInfo: SharedDriveInfoSchema,
    SitesUrlInfo: SitesUrlInfoSchema,
    Status: StatusSchema,
    TeamDriveInfo: TeamDriveInfoSchema,
    UserInfo: UserInfoSchema,
    VoiceExportOptions: VoiceExportOptionsSchema,
    VoiceOptions: VoiceOptionsSchema,
  })
  .get('/v1/matters', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.vaultMattersListQuery,
    response: { 200: 'ListMattersResponse' },
    detail: {
      tags: ['matters'],
      description: 'Lists matters the requestor has access to.',
      operationId: 'vault.matters.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery.readonly'],
        },
      ],
    },
  })
  .post('/v1/matters', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.vaultMattersCreateQuery,
    body: 'Matter',
    response: { 200: 'Matter' },
    detail: {
      tags: ['matters'],
      description:
        'Creates a matter with the given name and description. The initial state is open, and the owner is the method caller. Returns the created matter with default view.',
      operationId: 'vault.matters.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
    },
  })
  .get('/v1/matters/:matterId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.vaultMattersGetParams,
    query: V1Model.vaultMattersGetQuery,
    response: { 200: 'Matter' },
    detail: {
      tags: ['matters'],
      description: 'Gets the specified matter.',
      operationId: 'vault.matters.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery.readonly'],
        },
      ],
    },
  })
  .put('/v1/matters/:matterId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.vaultMattersUpdateParams,
    query: V1Model.vaultMattersUpdateQuery,
    body: 'Matter',
    response: { 200: 'Matter' },
    detail: {
      tags: ['matters'],
      description:
        'Updates the specified matter. This updates only the name and description of the matter, identified by matter ID. Changes to any other fields are ignored. Returns the default view of the matter.',
      operationId: 'vault.matters.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
    },
  })
  .delete('/v1/matters/:matterId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.vaultMattersDeleteParams,
    query: V1Model.vaultMattersDeleteQuery,
    response: { 200: 'Matter' },
    detail: {
      tags: ['matters'],
      description: 'Deletes the specified matter. Returns the matter with updated state.',
      operationId: 'vault.matters.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
    },
  })
  .get('/v1/matters/:matterId/exports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.vaultMattersExportsListParams,
    query: V1Model.vaultMattersExportsListQuery,
    response: { 200: 'ListExportsResponse' },
    detail: {
      tags: ['matters'],
      description: 'Lists details about the exports in the specified matter.',
      operationId: 'vault.matters.exports.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery.readonly'],
        },
      ],
    },
  })
  .post('/v1/matters/:matterId/exports', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.vaultMattersExportsCreateParams,
    query: V1Model.vaultMattersExportsCreateQuery,
    body: 'Export',
    response: { 200: 'Export' },
    detail: {
      tags: ['matters'],
      description: 'Creates an export.',
      operationId: 'vault.matters.exports.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
    },
  })
  .get('/v1/matters/:matterId/exports/:exportId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.vaultMattersExportsGetParams,
    query: V1Model.vaultMattersExportsGetQuery,
    response: { 200: 'Export' },
    detail: {
      tags: ['matters'],
      description: 'Gets an export.',
      operationId: 'vault.matters.exports.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery.readonly'],
        },
      ],
    },
  })
  .delete('/v1/matters/:matterId/exports/:exportId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.vaultMattersExportsDeleteParams,
    query: V1Model.vaultMattersExportsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['matters'],
      description: 'Deletes an export.',
      operationId: 'vault.matters.exports.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
    },
  })
  .get('/v1/matters/:matterId/holds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.vaultMattersHoldsListParams,
    query: V1Model.vaultMattersHoldsListQuery,
    response: { 200: 'ListHoldsResponse' },
    detail: {
      tags: ['matters'],
      description: 'Lists the holds in a matter.',
      operationId: 'vault.matters.holds.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery.readonly'],
        },
      ],
    },
  })
  .post('/v1/matters/:matterId/holds', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.vaultMattersHoldsCreateParams,
    query: V1Model.vaultMattersHoldsCreateQuery,
    body: 'Hold',
    response: { 200: 'Hold' },
    detail: {
      tags: ['matters'],
      description: 'Creates a hold in the specified matter.',
      operationId: 'vault.matters.holds.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
    },
  })
  .get('/v1/matters/:matterId/holds/:holdId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.vaultMattersHoldsGetParams,
    query: V1Model.vaultMattersHoldsGetQuery,
    response: { 200: 'Hold' },
    detail: {
      tags: ['matters'],
      description: 'Gets the specified hold.',
      operationId: 'vault.matters.holds.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery.readonly'],
        },
      ],
    },
  })
  .put('/v1/matters/:matterId/holds/:holdId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.vaultMattersHoldsUpdateParams,
    query: V1Model.vaultMattersHoldsUpdateQuery,
    body: 'Hold',
    response: { 200: 'Hold' },
    detail: {
      tags: ['matters'],
      description:
        'Updates the scope (organizational unit or accounts) and query parameters of a hold. You cannot add accounts to a hold that covers an organizational unit, nor can you add organizational units to a hold that covers individual accounts. If you try, the unsupported values are ignored.',
      operationId: 'vault.matters.holds.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
    },
  })
  .delete('/v1/matters/:matterId/holds/:holdId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.vaultMattersHoldsDeleteParams,
    query: V1Model.vaultMattersHoldsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['matters'],
      description:
        'Removes the specified hold and releases the accounts or organizational unit covered by the hold. If the data is not preserved by another hold or retention rule, it might be purged.',
      operationId: 'vault.matters.holds.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
    },
  })
  .get('/v1/matters/:matterId/holds/:holdId/accounts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.vaultMattersHoldsAccountsListParams,
    query: V1Model.vaultMattersHoldsAccountsListQuery,
    response: { 200: 'ListHeldAccountsResponse' },
    detail: {
      tags: ['matters'],
      description:
        'Lists the accounts covered by a hold. This can list only individually-specified accounts covered by the hold. If the hold covers an organizational unit, use the [Admin SDK](https://developers.google.com/admin-sdk/). to list the members of the organizational unit on hold.',
      operationId: 'vault.matters.holds.accounts.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery.readonly'],
        },
      ],
    },
  })
  .post('/v1/matters/:matterId/holds/:holdId/accounts', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.vaultMattersHoldsAccountsCreateParams,
    query: V1Model.vaultMattersHoldsAccountsCreateQuery,
    body: 'HeldAccount',
    response: { 200: 'HeldAccount' },
    detail: {
      tags: ['matters'],
      description:
        'Adds an account to a hold. Accounts can be added only to a hold that does not have an organizational unit set. If you try to add an account to an organizational unit-based hold, an error is returned.',
      operationId: 'vault.matters.holds.accounts.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
    },
  })
  .delete('/v1/matters/:matterId/holds/:holdId/accounts/:accountId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.vaultMattersHoldsAccountsDeleteParams,
    query: V1Model.vaultMattersHoldsAccountsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['matters'],
      description: 'Removes an account from a hold.',
      operationId: 'vault.matters.holds.accounts.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
    },
  })
  .get('/v1/matters/:matterId/savedQueries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.vaultMattersSavedQueriesListParams,
    query: V1Model.vaultMattersSavedQueriesListQuery,
    response: { 200: 'ListSavedQueriesResponse' },
    detail: {
      tags: ['matters'],
      description: 'Lists the saved queries in a matter.',
      operationId: 'vault.matters.savedQueries.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery.readonly'],
        },
      ],
    },
  })
  .post('/v1/matters/:matterId/savedQueries', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.vaultMattersSavedQueriesCreateParams,
    query: V1Model.vaultMattersSavedQueriesCreateQuery,
    body: 'SavedQuery',
    response: { 200: 'SavedQuery' },
    detail: {
      tags: ['matters'],
      description: 'Creates a saved query.',
      operationId: 'vault.matters.savedQueries.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
    },
  })
  .get('/v1/matters/:matterId/savedQueries/:savedQueryId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.vaultMattersSavedQueriesGetParams,
    query: V1Model.vaultMattersSavedQueriesGetQuery,
    response: { 200: 'SavedQuery' },
    detail: {
      tags: ['matters'],
      description: 'Retrieves the specified saved query.',
      operationId: 'vault.matters.savedQueries.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery.readonly'],
        },
      ],
    },
  })
  .delete('/v1/matters/:matterId/savedQueries/:savedQueryId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.vaultMattersSavedQueriesDeleteParams,
    query: V1Model.vaultMattersSavedQueriesDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['matters'],
      description: 'Deletes the specified saved query.',
      operationId: 'vault.matters.savedQueries.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
    },
  })
  .get('/v1/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.vaultOperationsListParams,
    query: V1Model.vaultOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['operations'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'vault.operations.list',
    },
  })
  .delete('/v1/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.vaultOperationsDeleteParams,
    query: V1Model.vaultOperationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['operations'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      operationId: 'vault.operations.delete',
    },
  })
