import { Elysia, t } from 'elysia'
import {
  OrganizationsSchema,
  OrganizationsDescSchema,
  OrganizationsDisplayNameSchema,
  OrganizationsLogoSchema,
  OrganizationsMembersSchema,
  OrganizationsMembersDeactivatedSchema,
  OrganizationsMembershipsSchema,
  OrganizationsNameSchema,
  OrganizationsWebsiteSchema,
  PrefsAssociatedDomainSchema,
  PrefsBoardVisibilityRestrictSchema,
  PrefsExternalMembersDisabledSchema,
  PrefsGoogleAppsVersionSchema,
  PrefsOrgInviteRestrictSchema,
  PrefsPermissionLevelSchema,
} from '../../components/schemas'
import { OrganizationsModel } from './model'

export const organizations = new Elysia()
  .model({
    Organizations: OrganizationsSchema,
    OrganizationsDesc: OrganizationsDescSchema,
    OrganizationsDisplayName: OrganizationsDisplayNameSchema,
    OrganizationsLogo: OrganizationsLogoSchema,
    OrganizationsMembers: OrganizationsMembersSchema,
    OrganizationsMembersDeactivated: OrganizationsMembersDeactivatedSchema,
    OrganizationsMemberships: OrganizationsMembershipsSchema,
    OrganizationsName: OrganizationsNameSchema,
    OrganizationsWebsite: OrganizationsWebsiteSchema,
    PrefsAssociatedDomain: PrefsAssociatedDomainSchema,
    PrefsBoardVisibilityRestrict: PrefsBoardVisibilityRestrictSchema,
    PrefsExternalMembersDisabled: PrefsExternalMembersDisabledSchema,
    PrefsGoogleAppsVersion: PrefsGoogleAppsVersionSchema,
    PrefsOrgInviteRestrict: PrefsOrgInviteRestrictSchema,
    PrefsPermissionLevel: PrefsPermissionLevelSchema,
  })
  .post('/organizations', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: OrganizationsModel.addOrganizationsQuery,
    body: 'Organizations',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'addOrganizations()',
      operationId: 'addOrganizations',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/organizations/:idOrg', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationsByIdOrgParams,
    query: OrganizationsModel.getOrganizationsByIdOrgQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'getOrganizationsByIdOrg()',
      operationId: 'getOrganizationsByIdOrg',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/organizations/:idOrg', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationsByIdOrgParams,
    query: OrganizationsModel.updateOrganizationsByIdOrgQuery,
    body: 'Organizations',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'updateOrganizationsByIdOrg()',
      operationId: 'updateOrganizationsByIdOrg',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete('/organizations/:idOrg', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationsByIdOrgParams,
    query: OrganizationsModel.deleteOrganizationsByIdOrgQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'deleteOrganizationsByIdOrg()',
      operationId: 'deleteOrganizationsByIdOrg',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/organizations/:idOrg/actions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationsActionsByIdOrgParams,
    query: OrganizationsModel.getOrganizationsActionsByIdOrgQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'getOrganizationsActionsByIdOrg()',
      operationId: 'getOrganizationsActionsByIdOrg',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/organizations/:idOrg/boards', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationsBoardsByIdOrgParams,
    query: OrganizationsModel.getOrganizationsBoardsByIdOrgQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'getOrganizationsBoardsByIdOrg()',
      operationId: 'getOrganizationsBoardsByIdOrg',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/organizations/:idOrg/boards/:filter', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationsBoardsByIdOrgByFilterParams,
    query: OrganizationsModel.getOrganizationsBoardsByIdOrgByFilterQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'getOrganizationsBoardsByIdOrgByFilter()',
      operationId: 'getOrganizationsBoardsByIdOrgByFilter',
    },
  })
  .get('/organizations/:idOrg/deltas', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationsDeltasByIdOrgParams,
    query: OrganizationsModel.getOrganizationsDeltasByIdOrgQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'getOrganizationsDeltasByIdOrg()',
      operationId: 'getOrganizationsDeltasByIdOrg',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/organizations/:idOrg/desc', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationsDescByIdOrgParams,
    query: OrganizationsModel.updateOrganizationsDescByIdOrgQuery,
    body: 'OrganizationsDesc',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'updateOrganizationsDescByIdOrg()',
      operationId: 'updateOrganizationsDescByIdOrg',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/organizations/:idOrg/displayName', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationsDisplayNameByIdOrgParams,
    query: OrganizationsModel.updateOrganizationsDisplayNameByIdOrgQuery,
    body: 'OrganizationsDisplayName',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'updateOrganizationsDisplayNameByIdOrg()',
      operationId: 'updateOrganizationsDisplayNameByIdOrg',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .post('/organizations/:idOrg/logo', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.addOrganizationsLogoByIdOrgParams,
    query: OrganizationsModel.addOrganizationsLogoByIdOrgQuery,
    body: 'OrganizationsLogo',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'addOrganizationsLogoByIdOrg()',
      operationId: 'addOrganizationsLogoByIdOrg',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete('/organizations/:idOrg/logo', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationsLogoByIdOrgParams,
    query: OrganizationsModel.deleteOrganizationsLogoByIdOrgQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'deleteOrganizationsLogoByIdOrg()',
      operationId: 'deleteOrganizationsLogoByIdOrg',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/organizations/:idOrg/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationsMembersByIdOrgParams,
    query: OrganizationsModel.getOrganizationsMembersByIdOrgQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'getOrganizationsMembersByIdOrg()',
      operationId: 'getOrganizationsMembersByIdOrg',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/organizations/:idOrg/members', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationsMembersByIdOrgParams,
    query: OrganizationsModel.updateOrganizationsMembersByIdOrgQuery,
    body: 'OrganizationsMembers',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'updateOrganizationsMembersByIdOrg()',
      operationId: 'updateOrganizationsMembersByIdOrg',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/organizations/:idOrg/members/:idMember', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationsMembersByIdOrgByFilterParams,
    query: OrganizationsModel.getOrganizationsMembersByIdOrgByFilterQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'getOrganizationsMembersByIdOrgByFilter()',
      operationId: 'getOrganizationsMembersByIdOrgByFilter',
    },
  })
  .put('/organizations/:idOrg/members/:idMember', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationsMembersByIdOrgByIdMemberParams,
    query: OrganizationsModel.updateOrganizationsMembersByIdOrgByIdMemberQuery,
    body: 'OrganizationsMembers',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'updateOrganizationsMembersByIdOrgByIdMember()',
      operationId: 'updateOrganizationsMembersByIdOrgByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete('/organizations/:idOrg/members/:idMember', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationsMembersByIdOrgByIdMemberParams,
    query: OrganizationsModel.deleteOrganizationsMembersByIdOrgByIdMemberQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'deleteOrganizationsMembersByIdOrgByIdMember()',
      operationId: 'deleteOrganizationsMembersByIdOrgByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete('/organizations/:idOrg/members/:idMember/all', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationsMembersAllByIdOrgByIdMemberParams,
    query: OrganizationsModel.deleteOrganizationsMembersAllByIdOrgByIdMemberQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'deleteOrganizationsMembersAllByIdOrgByIdMember()',
      operationId: 'deleteOrganizationsMembersAllByIdOrgByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/organizations/:idOrg/members/:idMember/cards', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationsMembersCardsByIdOrgByIdMemberParams,
    query: OrganizationsModel.getOrganizationsMembersCardsByIdOrgByIdMemberQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'getOrganizationsMembersCardsByIdOrgByIdMember()',
      operationId: 'getOrganizationsMembersCardsByIdOrgByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/organizations/:idOrg/members/:idMember/deactivated', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationsMembersDeactivatedByIdOrgByIdMemberParams,
    query: OrganizationsModel.updateOrganizationsMembersDeactivatedByIdOrgByIdMemberQuery,
    body: 'OrganizationsMembersDeactivated',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'updateOrganizationsMembersDeactivatedByIdOrgByIdMember()',
      operationId: 'updateOrganizationsMembersDeactivatedByIdOrgByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/organizations/:idOrg/membersInvited', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationsMembersInvitedByIdOrgParams,
    query: OrganizationsModel.getOrganizationsMembersInvitedByIdOrgQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'getOrganizationsMembersInvitedByIdOrg()',
      operationId: 'getOrganizationsMembersInvitedByIdOrg',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/organizations/:idOrg/membersInvited/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationsMembersInvitedByIdOrgByFieldParams,
    query: OrganizationsModel.getOrganizationsMembersInvitedByIdOrgByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'getOrganizationsMembersInvitedByIdOrgByField()',
      operationId: 'getOrganizationsMembersInvitedByIdOrgByField',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/organizations/:idOrg/memberships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationsMembershipsByIdOrgParams,
    query: OrganizationsModel.getOrganizationsMembershipsByIdOrgQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'getOrganizationsMembershipsByIdOrg()',
      operationId: 'getOrganizationsMembershipsByIdOrg',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/organizations/:idOrg/memberships/:idMembership', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationsMembershipsByIdOrgByIdMembershipParams,
    query: OrganizationsModel.getOrganizationsMembershipsByIdOrgByIdMembershipQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'getOrganizationsMembershipsByIdOrgByIdMembership()',
      operationId: 'getOrganizationsMembershipsByIdOrgByIdMembership',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/organizations/:idOrg/memberships/:idMembership', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationsMembershipsByIdOrgByIdMembershipParams,
    query: OrganizationsModel.updateOrganizationsMembershipsByIdOrgByIdMembershipQuery,
    body: 'OrganizationsMemberships',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'updateOrganizationsMembershipsByIdOrgByIdMembership()',
      operationId: 'updateOrganizationsMembershipsByIdOrgByIdMembership',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/organizations/:idOrg/name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationsNameByIdOrgParams,
    query: OrganizationsModel.updateOrganizationsNameByIdOrgQuery,
    body: 'OrganizationsName',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'updateOrganizationsNameByIdOrg()',
      operationId: 'updateOrganizationsNameByIdOrg',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/organizations/:idOrg/prefs/associatedDomain', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationsPrefsAssociatedDomainByIdOrgParams,
    query: OrganizationsModel.updateOrganizationsPrefsAssociatedDomainByIdOrgQuery,
    body: 'PrefsAssociatedDomain',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'updateOrganizationsPrefsAssociatedDomainByIdOrg()',
      operationId: 'updateOrganizationsPrefsAssociatedDomainByIdOrg',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete('/organizations/:idOrg/prefs/associatedDomain', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationsPrefsAssociatedDomainByIdOrgParams,
    query: OrganizationsModel.deleteOrganizationsPrefsAssociatedDomainByIdOrgQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'deleteOrganizationsPrefsAssociatedDomainByIdOrg()',
      operationId: 'deleteOrganizationsPrefsAssociatedDomainByIdOrg',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/organizations/:idOrg/prefs/boardVisibilityRestrict/org', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationsPrefsBoardVisibilityRestrictOrgByIdOrgParams,
    query: OrganizationsModel.updateOrganizationsPrefsBoardVisibilityRestrictOrgByIdOrgQuery,
    body: 'PrefsBoardVisibilityRestrict',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'updateOrganizationsPrefsBoardVisibilityRestrictOrgByIdOrg()',
      operationId: 'updateOrganizationsPrefsBoardVisibilityRestrictOrgByIdOrg',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put(
    '/organizations/:idOrg/prefs/boardVisibilityRestrict/private',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.updateOrganizationsPrefsBoardVisibilityRestrictPrivateByIdOrgParams,
      query: OrganizationsModel.updateOrganizationsPrefsBoardVisibilityRestrictPrivateByIdOrgQuery,
      body: 'PrefsBoardVisibilityRestrict',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['organization'],
        summary: 'updateOrganizationsPrefsBoardVisibilityRestrictPrivateByIdOrg()',
        operationId: 'updateOrganizationsPrefsBoardVisibilityRestrictPrivateByIdOrg',
        security: [{ api_key: [] }, { api_token: [] }],
      },
    },
  )
  .put(
    '/organizations/:idOrg/prefs/boardVisibilityRestrict/public',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationsPrefsBoardVisibilityRestrictPublicByIdOrgParams,
      query: OrganizationsModel.updateOrganizationsPrefsBoardVisibilityRestrictPublicByIdOrgQuery,
      body: 'PrefsBoardVisibilityRestrict',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['organization'],
        summary: 'updateOrganizationsPrefsBoardVisibilityRestrictPublicByIdOrg()',
        operationId: 'updateOrganizationsPrefsBoardVisibilityRestrictPublicByIdOrg',
        security: [{ api_key: [] }, { api_token: [] }],
      },
    },
  )
  .put('/organizations/:idOrg/prefs/externalMembersDisabled', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationsPrefsExternalMembersDisabledByIdOrgParams,
    query: OrganizationsModel.updateOrganizationsPrefsExternalMembersDisabledByIdOrgQuery,
    body: 'PrefsExternalMembersDisabled',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'updateOrganizationsPrefsExternalMembersDisabledByIdOrg()',
      operationId: 'updateOrganizationsPrefsExternalMembersDisabledByIdOrg',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/organizations/:idOrg/prefs/googleAppsVersion', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationsPrefsGoogleAppsVersionByIdOrgParams,
    query: OrganizationsModel.updateOrganizationsPrefsGoogleAppsVersionByIdOrgQuery,
    body: 'PrefsGoogleAppsVersion',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'updateOrganizationsPrefsGoogleAppsVersionByIdOrg()',
      operationId: 'updateOrganizationsPrefsGoogleAppsVersionByIdOrg',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/organizations/:idOrg/prefs/orgInviteRestrict', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationsPrefsOrgInviteRestrictByIdOrgParams,
    query: OrganizationsModel.updateOrganizationsPrefsOrgInviteRestrictByIdOrgQuery,
    body: 'PrefsOrgInviteRestrict',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'updateOrganizationsPrefsOrgInviteRestrictByIdOrg()',
      operationId: 'updateOrganizationsPrefsOrgInviteRestrictByIdOrg',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete('/organizations/:idOrg/prefs/orgInviteRestrict', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationsPrefsOrgInviteRestrictByIdOrgParams,
    query: OrganizationsModel.deleteOrganizationsPrefsOrgInviteRestrictByIdOrgQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'deleteOrganizationsPrefsOrgInviteRestrictByIdOrg()',
      operationId: 'deleteOrganizationsPrefsOrgInviteRestrictByIdOrg',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/organizations/:idOrg/prefs/permissionLevel', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationsPrefsPermissionLevelByIdOrgParams,
    query: OrganizationsModel.updateOrganizationsPrefsPermissionLevelByIdOrgQuery,
    body: 'PrefsPermissionLevel',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'updateOrganizationsPrefsPermissionLevelByIdOrg()',
      operationId: 'updateOrganizationsPrefsPermissionLevelByIdOrg',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/organizations/:idOrg/website', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationsWebsiteByIdOrgParams,
    query: OrganizationsModel.updateOrganizationsWebsiteByIdOrgQuery,
    body: 'OrganizationsWebsite',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'updateOrganizationsWebsiteByIdOrg()',
      operationId: 'updateOrganizationsWebsiteByIdOrg',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/organizations/:idOrg/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationsByIdOrgByFieldParams,
    query: OrganizationsModel.getOrganizationsByIdOrgByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['organization'],
      summary: 'getOrganizationsByIdOrgByField()',
      operationId: 'getOrganizationsByIdOrgByField',
    },
  })
