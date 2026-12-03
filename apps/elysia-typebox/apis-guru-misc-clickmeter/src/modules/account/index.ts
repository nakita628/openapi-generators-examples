import { Elysia, t } from 'elysia'
import {
  ApiCoreDtoAccountingConversionOptionsSchema,
  ApiCoreDtoAccountingDomainWhitelistEntrySchema,
  ApiCoreDtoAccountingExtendedGrantsSchema,
  ApiCoreDtoAccountingGuestSchema,
  ApiCoreDtoAccountingHitOptionsSchema,
  ApiCoreDtoAccountingIpBlacklistEntrySchema,
  ApiCoreDtoAccountingPlanSchema,
  ApiCoreDtoAccountingUserSchema,
  ApiCoreDtoGrantsGrantSchema,
  ApiCoreRequestsPermissionPatchRequestSchema,
  ApiCoreResponsesCountResponceSchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema,
  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesEntityUriSystemInt64Schema,
} from '../../components/schemas'
import { AccountModel } from './model'

export const account = new Elysia()
  .model({
    ApiCoreDtoAccountingConversionOptions: ApiCoreDtoAccountingConversionOptionsSchema,
    ApiCoreDtoAccountingDomainWhitelistEntry: ApiCoreDtoAccountingDomainWhitelistEntrySchema,
    ApiCoreDtoAccountingExtendedGrants: ApiCoreDtoAccountingExtendedGrantsSchema,
    ApiCoreDtoAccountingGuest: ApiCoreDtoAccountingGuestSchema,
    ApiCoreDtoAccountingHitOptions: ApiCoreDtoAccountingHitOptionsSchema,
    ApiCoreDtoAccountingIpBlacklistEntry: ApiCoreDtoAccountingIpBlacklistEntrySchema,
    ApiCoreDtoAccountingPlan: ApiCoreDtoAccountingPlanSchema,
    ApiCoreDtoAccountingUser: ApiCoreDtoAccountingUserSchema,
    ApiCoreDtoGrantsGrant: ApiCoreDtoGrantsGrantSchema,
    ApiCoreRequestsPermissionPatchRequest: ApiCoreRequestsPermissionPatchRequestSchema,
    ApiCoreResponsesCountResponce: ApiCoreResponsesCountResponceSchema,
    ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntry:
      ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema,
    ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntry:
      ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema,
    ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrant:
      ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema,
    ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64:
      ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
    ApiCoreResponsesEntityUriSystemInt64: ApiCoreResponsesEntityUriSystemInt64Schema,
  })
  .get('/account', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApiCoreDtoAccountingUser', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Retrieve current account data',
      operationId: 'Account_Get',
    },
  })
  .post('/account', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApiCoreDtoAccountingUser',
    response: { 200: 'ApiCoreDtoAccountingUser', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Update current account data',
      operationId: 'Account_Post',
    },
  })
  .get('/account/domainwhitelist', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.Account_GetDomainWhitelistQuery,
    response: {
      200: 'ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntry',
      401: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account'],
      summary: 'Retrieve list of a domains allowed to redirect in DDU mode',
      operationId: 'Account_GetDomainWhitelist',
    },
  })
  .post('/account/domainwhitelist', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApiCoreDtoAccountingDomainWhitelistEntry',
    response: { 200: 'ApiCoreDtoAccountingDomainWhitelistEntry', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Create an domain entry',
      operationId: 'Account_PutDomainWhitelist',
    },
  })
  .delete('/account/domainwhitelist/:whitelistId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.Account_DeleteDomainWhitelistParams,
    response: { 200: 'ApiCoreDtoAccountingDomainWhitelistEntry', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Delete an domain entry',
      operationId: 'Account_DeleteDomainWhitelist',
    },
  })
  .get('/account/guests', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.Account_GetGuestsQuery,
    response: {
      200: 'ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account'],
      summary: 'Retrieve list of a guest',
      operationId: 'Account_GetGuests',
    },
  })
  .post('/account/guests', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApiCoreDtoAccountingGuest',
    response: { 200: 'ApiCoreDtoAccountingGuest', 401: t.Void(), 500: t.Void() },
    detail: { tags: ['Account'], summary: 'Create a guest', operationId: 'Account_PutGuest' },
  })
  .get('/account/guests/count', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.Account_GetGuestsCountQuery,
    response: { 200: 'ApiCoreResponsesCountResponce', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Retrieve count of guests',
      operationId: 'Account_GetGuestsCount',
    },
  })
  .get('/account/guests/:guestId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.Account_GetGuestParams,
    response: { 200: 'ApiCoreDtoAccountingGuest', 401: t.Void(), 500: t.Void() },
    detail: { tags: ['Account'], summary: 'Retrieve a guest', operationId: 'Account_GetGuest' },
  })
  .post('/account/guests/:guestId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.Account_PostGuestParams,
    body: 'ApiCoreDtoAccountingGuest',
    response: { 200: 'ApiCoreDtoAccountingGuest', 401: t.Void(), 500: t.Void() },
    detail: { tags: ['Account'], summary: 'Update a guest', operationId: 'Account_PostGuest' },
  })
  .delete('/account/guests/:guestId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.Account_DeleteGuestParams,
    response: { 200: 'ApiCoreResponsesEntityUriSystemInt64', 401: t.Void(), 500: t.Void() },
    detail: { tags: ['Account'], summary: 'Delete a guest', operationId: 'Account_DeleteGuest' },
  })
  .get('/account/guests/:guestId/permissions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountModel.Account_GetPermissionsParams,
    query: AccountModel.Account_GetPermissionsQuery,
    response: {
      200: 'ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrant',
      401: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account'],
      summary: 'Retrieve permissions for a guest',
      operationId: 'Account_GetPermissions',
    },
  })
  .get('/account/guests/:guestId/permissions/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountModel.Account_GetPermissionsCountParams,
    query: AccountModel.Account_GetPermissionsCountQuery,
    response: { 200: 'ApiCoreResponsesCountResponce', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Retrieve count of the permissions for a guest',
      operationId: 'Account_GetPermissionsCount',
    },
  })
  .put('/account/guests/:guestId/:type/permissions/patch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.Account_PatchPermissionsParams,
    body: 'ApiCoreRequestsPermissionPatchRequest',
    response: { 200: 'ApiCoreResponsesEntityUriSystemInt64', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Change the permission on a shared object',
      operationId: 'Account_PatchPermissions',
    },
  })
  .post('/account/guests/:guestId/:type/permissions/patch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.postAccountGuestsByGuestIdByTypePermissionsPatchParams,
    body: 'ApiCoreRequestsPermissionPatchRequest',
    response: { 200: 'ApiCoreResponsesEntityUriSystemInt64', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Change the permission on a shared object',
      operationId: 'postAccountGuestsByGuestIdByTypePermissionsPatch',
    },
  })
  .get('/account/ipblacklist', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.Account_GetIpBlacklistQuery,
    response: {
      200: 'ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntry',
      401: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account'],
      summary: 'Retrieve list of a ip to exclude from event tracking',
      operationId: 'Account_GetIpBlacklist',
    },
  })
  .post('/account/ipblacklist', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApiCoreDtoAccountingIpBlacklistEntry',
    response: { 200: 'ApiCoreDtoAccountingIpBlacklistEntry', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Create an ip blacklist entry',
      operationId: 'Account_PutIpBlacklist',
    },
  })
  .delete('/account/ipblacklist/:blacklistId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.Account_DeleteIpBlacklistParams,
    response: { 200: 'ApiCoreDtoAccountingIpBlacklistEntry', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Delete an ip blacklist entry',
      operationId: 'Account_DeleteIpBlacklist',
    },
  })
  .get('/account/plan', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApiCoreDtoAccountingPlan', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Retrieve current account plan',
      operationId: 'Account_GetPlan',
    },
  })
