import { Elysia, t } from 'elysia'
import {
  ActionSchema,
  BoardSchema,
  CardAgingSchema,
  ExportSchema,
  ImageDescriptorSchema,
  LimitsSchema,
  LimitsObjectSchema,
  MemberSchema,
  MemberPrefsSchema,
  MembershipsSchema,
  OrganizationSchema,
  OrganizationPrefsSchema,
  PluginDataSchema,
  PrefsSchema,
  TagSchema,
  TrelloIDSchema,
} from '../../components/schemas'
import { OrganizationsModel } from './model'

export const organizations = new Elysia()
  .model({
    Action: ActionSchema,
    Board: BoardSchema,
    CardAging: CardAgingSchema,
    Export: ExportSchema,
    ImageDescriptor: ImageDescriptorSchema,
    Limits: LimitsSchema,
    LimitsObject: LimitsObjectSchema,
    Member: MemberSchema,
    MemberPrefs: MemberPrefsSchema,
    Memberships: MembershipsSchema,
    Organization: OrganizationSchema,
    OrganizationPrefs: OrganizationPrefsSchema,
    PluginData: PluginDataSchema,
    Prefs: PrefsSchema,
    Tag: TagSchema,
    TrelloID: TrelloIDSchema,
  })
  .post('/organizations', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrganizationsModel.postOrganizationsQuery,
    response: { 200: OrganizationsModel.postOrganizationsResponse200 },
    detail: {
      tags: [],
      summary: 'Create a new Organization',
      description: 'Create a new Workspace',
      operationId: 'post-organizations',
      security: [{ OAuth2: ['write:organization:trello'] }],
    },
  })
  .get('/organizations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationsIdParams,
    response: { 200: 'Organization' },
    detail: {
      tags: [],
      summary: 'Get an Organization',
      operationId: 'get-organizations-id',
      security: [{ OAuth2: ['read:organization:trello'] }],
    },
  })
  .put('/organizations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.putOrganizationsIdParams,
    query: OrganizationsModel.putOrganizationsIdQuery,
    response: { 200: 'Organization' },
    detail: {
      tags: [],
      summary: 'Update an Organization',
      description: 'Update an organization',
      operationId: 'put-organizations-id',
      security: [{ OAuth2: ['read:organization:trello', 'write:organization:trello'] }],
    },
  })
  .delete('/organizations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationsIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Delete an Organization',
      description: 'Delete an Organization',
      operationId: 'delete-organizations-id',
      security: [{ OAuth2: ['read:organization:trello', 'write:organization:trello'] }],
    },
  })
  .get('/organizations/:id/:field', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationsIdFieldParams,
    response: { 200: 'Organization' },
    detail: {
      tags: [],
      summary: 'Get field on Organization',
      operationId: 'get-organizations-id-field',
      security: [{ OAuth2: ['read:organization:trello'] }],
    },
  })
  .get('/organizations/:id/actions', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationsIdActionsParams,
    response: { 200: OrganizationsModel.getOrganizationsIdActionsResponse200 },
    detail: {
      tags: [],
      summary: 'Get Actions for Organization',
      description: 'List the actions on a Workspace',
      operationId: 'get-organizations-id-actions',
      security: [{ OAuth2: ['read:organization:trello'] }],
    },
  })
  .get('/organizations/:id/boards', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationsIdBoardsParams,
    query: OrganizationsModel.getOrganizationsIdBoardsQuery,
    response: { 200: OrganizationsModel.getOrganizationsIdBoardsResponse200 },
    detail: {
      tags: [],
      summary: 'Get Boards in an Organization',
      description: 'List the boards in a Workspace',
      operationId: 'get-organizations-id-boards',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .get('/organizations/:id/exports', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationsIdExportsParams,
    response: { 200: OrganizationsModel.getOrganizationsIdExportsResponse200 },
    detail: {
      tags: [],
      summary: "Retrieve Organization's Exports",
      description: 'Retrieve the exports that exist for the given organization',
      operationId: 'get-organizations-id-exports',
      security: [{ OAuth2: ['read:organization:trello'] }],
    },
  })
  .post('/organizations/:id/exports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.postOrganizationsIdExportsParams,
    query: OrganizationsModel.postOrganizationsIdExportsQuery,
    response: { 200: 'Export' },
    detail: {
      tags: [],
      summary: 'Create Export for Organizations',
      description: 'Kick off CSV export for an organization',
      operationId: 'post-organizations-id-exports',
      security: [{ OAuth2: ['read:organization:trello', 'write:organization:trello'] }],
    },
  })
  .get('/organizations/:id/members', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationsIdMembersParams,
    response: { 200: OrganizationsModel.getOrganizationsIdMembersResponse200 },
    detail: {
      tags: [],
      summary: 'Get the Members of an Organization',
      description: 'List the members in a Workspace',
      operationId: 'get-organizations-id-members',
      security: [{ OAuth2: ['read:organization:trello'] }],
    },
  })
  .put('/organizations/:id/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.putOrganizationsIdMembersParams,
    query: OrganizationsModel.putOrganizationsIdMembersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "Update an Organization's Members",
      operationId: 'put-organizations-id-members',
      security: [{ OAuth2: ['write:organization:membership:trello'] }],
    },
  })
  .get('/organizations/:id/memberships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationsIdMembershipsParams,
    query: OrganizationsModel.getOrganizationsIdMembershipsQuery,
    response: { 200: OrganizationsModel.getOrganizationsIdMembershipsResponse200 },
    detail: {
      tags: [],
      summary: 'Get Memberships of an Organization',
      description: 'List the memberships of a Workspace',
      operationId: 'get-organizations-id-memberships',
      security: [{ OAuth2: ['read:organization:trello'] }],
    },
  })
  .get('/organizations/:id/memberships/:idMembership', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationsIdMembershipsIdmembershipParams,
    query: OrganizationsModel.getOrganizationsIdMembershipsIdmembershipQuery,
    response: { 200: OrganizationsModel.getOrganizationsIdMembershipsIdmembershipResponse200 },
    detail: {
      tags: [],
      summary: 'Get a Membership of an Organization',
      description: 'Get a single Membership for an Organization',
      operationId: 'get-organizations-id-memberships-idmembership',
      security: [{ OAuth2: ['read:organization:trello'] }],
    },
  })
  .get('/organizations/:id/pluginData', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationsIdPlugindataParams,
    response: { 200: OrganizationsModel.getOrganizationsIdPlugindataResponse200 },
    detail: {
      tags: [],
      summary: 'Get the pluginData Scoped to Organization',
      description: 'Get organization scoped pluginData on this Workspace',
      operationId: 'get-organizations-id-plugindata',
      security: [{ OAuth2: ['read:organization:trello'] }],
    },
  })
  .get('/organizations/:id/tags', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationsIdTagsParams,
    response: { 200: OrganizationsModel.getOrganizationsIdTagsResponse200 },
    detail: {
      tags: [],
      summary: 'Get Tags of an Organization',
      description: "List the organization's collections",
      operationId: 'get-organizations-id-tags',
      security: [{ OAuth2: ['read:organization:trello'] }],
    },
  })
  .post('/organizations/:id/tags', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.postOrganizationsIdTagsParams,
    response: { 200: OrganizationsModel.postOrganizationsIdTagsResponse200 },
    detail: {
      tags: [],
      summary: 'Create a Tag in Organization',
      description: 'Create a Tag in an Organization',
      operationId: 'post-organizations-id-tags',
      security: [{ OAuth2: ['write:organization:trello'] }],
    },
  })
  .put('/organizations/:id/members/:idMember', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.putOrganizationsIdMembersIdmemberParams,
    query: OrganizationsModel.putOrganizationsIdMembersIdmemberQuery,
    response: { 200: OrganizationsModel.putOrganizationsIdMembersIdmemberResponse200 },
    detail: {
      tags: [],
      summary: 'Update a Member of an Organization',
      description: 'Add a member to a Workspace or update their member type.',
      operationId: 'put-organizations-id-members-idmember',
      security: [{ OAuth2: ['read:organization:trello', 'write:organization:membership:trello'] }],
    },
  })
  .delete('/organizations/:id/members/:idMember', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationsIdMembersParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Remove a Member from an Organization',
      description: 'Remove a member from a Workspace',
      operationId: 'delete-organizations-id-members',
      security: [{ OAuth2: ['write:organization:membership:trello'] }],
    },
  })
  .put('/organizations/:id/members/:idMember/deactivated', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.putOrganizationsIdMembersIdmemberDeactivatedParams,
    query: OrganizationsModel.putOrganizationsIdMembersIdmemberDeactivatedQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Deactivate or reactivate a member of an Organization',
      description: 'Deactivate or reactivate a member of a Workspace',
      operationId: 'put-organizations-id-members-idmember-deactivated',
      security: [{ OAuth2: ['read:organization:trello', 'write:organization:membership:trello'] }],
    },
  })
  .post('/organizations/:id/logo', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.postOrganizationsIdLogoParams,
    query: OrganizationsModel.postOrganizationsIdLogoQuery,
    response: { 200: OrganizationsModel.postOrganizationsIdLogoResponse200 },
    detail: {
      tags: [],
      summary: 'Update logo for an Organization',
      description: 'Set the logo image for a Workspace',
      operationId: 'post-organizations-id-logo',
      security: [{ OAuth2: ['read:organization:trello', 'write:organization:trello'] }],
    },
  })
  .delete('/organizations/:id/logo', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationsIdLogoParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Delete Logo for Organization',
      description: 'Delete a the logo from a Workspace',
      operationId: 'delete-organizations-id-logo',
      security: [{ OAuth2: ['read:organization:trello', 'write:organization:trello'] }],
    },
  })
  .delete('/organizations/:id/members/:idMember/all', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.organizationsIdMembersIdmemberAllParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Remove a Member from an Organization and all Organization Boards',
      description: 'Remove a member from a Workspace and from all Workspace boards',
      operationId: 'organizations-id-members-idmember-all',
      security: [{ OAuth2: ['read:organization:trello', 'write:organization:membership:trello'] }],
    },
  })
  .delete('/organizations/:id/prefs/associatedDomain', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationsIdPrefsAssociateddomainParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Remove the associated Google Apps domain from a Workspace',
      description: 'Remove the associated Google Apps domain from a Workspace',
      operationId: 'delete-organizations-id-prefs-associateddomain',
    },
  })
  .delete('/organizations/:id/prefs/orgInviteRestrict', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationsIdPrefsOrginviterestrictParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Delete the email domain restriction on who can be invited to the Workspace',
      description: 'Remove the email domain restriction on who can be invited to the Workspace',
      operationId: 'delete-organizations-id-prefs-orginviterestrict',
      security: [{ OAuth2: ['read:organization:trello', 'write:organization:trello'] }],
    },
  })
  .delete('/organizations/:id/tags/:idTag', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationsIdTagsIdtagParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "Delete an Organization's Tag",
      description: "Delete an organization's tag",
      operationId: 'delete-organizations-id-tags-idtag',
      security: [{ OAuth2: ['write:organization:trello'] }],
    },
  })
  .get('/organizations/:id/newBillableGuests/:idBoard', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationsIdNewbillableguestsIdboardParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get Organizations new billable guests',
      description: 'Used to check whether the given board has new billable guests on it.',
      operationId: 'get-organizations-id-newbillableguests-idboard',
      security: [{ OAuth2: ['read:board:trello', 'read:organization:trello'] }],
    },
  })
