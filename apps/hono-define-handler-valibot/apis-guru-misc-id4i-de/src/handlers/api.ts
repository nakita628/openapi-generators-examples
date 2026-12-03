import { Hono } from 'hono'
import {
  getApiV1ApikeysHandler,
  postApiV1ApikeysHandler,
  getApiV1ApikeysPrivilegesHandler,
  getApiV1ApikeysKeyHandler,
  putApiV1ApikeysKeyHandler,
  deleteApiV1ApikeysKeyHandler,
  getApiV1ApikeysKeyPrivilegesHandler,
  postApiV1ApikeysKeyPrivilegesHandler,
  deleteApiV1ApikeysKeyPrivilegesHandler,
  getApiV1ApikeysKeyPrivilegesPrivilegeId4nsHandler,
  postApiV1ApikeysKeyPrivilegesPrivilegeId4nsHandler,
  deleteApiV1ApikeysKeyPrivilegesPrivilegeId4nsHandler,
  getApiV1BillingOrganizationIdHandler,
  getApiV1BillingOrganizationIdPositionsHandler,
  getApiV1ChangelogOrganizationOrganizationIdIndexHandler,
  postApiV1CollectionsHandler,
  getApiV1CollectionsId4nHandler,
  deleteApiV1CollectionsId4nHandler,
  patchApiV1CollectionsId4nHandler,
  getApiV1CollectionsId4nElementsHandler,
  postApiV1CollectionsId4nElementsHandler,
  deleteApiV1CollectionsId4nElementsHandler,
  getApiV1CountriesHandler,
  getApiV1DocumentsId4nHandler,
  getApiV1DocumentsId4nOrganizationIdHandler,
  putApiV1DocumentsId4nOrganizationIdHandler,
  postApiV1DocumentsId4nOrganizationIdHandler,
  getApiV1DocumentsId4nOrganizationIdFileNameHandler,
  deleteApiV1DocumentsId4nOrganizationIdFileNameHandler,
  getApiV1DocumentsId4nOrganizationIdFileNameMetadataHandler,
  patchApiV1DocumentsId4nOrganizationIdFileNameMetadataHandler,
  postApiV1GuidsHandler,
  getApiV1GuidsWithoutCollectionHandler,
  getApiV1GuidsId4nHandler,
  patchApiV1GuidsId4nHandler,
  getApiV1HistoryId4nHandler,
  postApiV1HistoryId4nHandler,
  getApiV1HistoryId4nOrganizationIdHandler,
  getApiV1HistoryId4nOrganizationIdSequenceIdHandler,
  patchApiV1HistoryId4nOrganizationIdSequenceIdHandler,
  putApiV1HistoryId4nOrganizationIdSequenceIdVisibilityHandler,
  getApiV1Id4nsId4nHandler,
  getApiV1Id4nsId4nAliasHandler,
  postApiV1Id4nsId4nAliasAliasTypeHandler,
  deleteApiV1Id4nsId4nAliasAliasTypeHandler,
  getApiV1Id4nsId4nCollectionsHandler,
  getApiV1Id4nsId4nPropertiesHandler,
  deleteApiV1Id4nsId4nPropertiesHandler,
  patchApiV1Id4nsId4nPropertiesHandler,
  postApiV1ImportGs1Handler,
  getApiV1InfoHandler,
  getApiV1MicrostorageId4nOrganizationHandler,
  putApiV1MicrostorageId4nOrganizationHandler,
  getApiV1MultipleId4nsPropertiesHandler,
  postApiV1OrganizationsHandler,
  getApiV1OrganizationsOrganizationIdHandler,
  putApiV1OrganizationsOrganizationIdHandler,
  deleteApiV1OrganizationsOrganizationIdHandler,
  getApiV1OrganizationsOrganizationIdAddressesBillingHandler,
  putApiV1OrganizationsOrganizationIdAddressesBillingHandler,
  deleteApiV1OrganizationsOrganizationIdAddressesBillingHandler,
  getApiV1OrganizationsOrganizationIdAddressesDefaultHandler,
  putApiV1OrganizationsOrganizationIdAddressesDefaultHandler,
  getApiV1OrganizationsOrganizationIdCollectionsHandler,
  postApiV1OrganizationsOrganizationIdLogoHandler,
  deleteApiV1OrganizationsOrganizationIdLogoHandler,
  getApiV1OrganizationsOrganizationIdMessagingHandler,
  patchApiV1OrganizationsOrganizationIdMessagingHandler,
  postApiV1OrganizationsOrganizationIdMessagingEnqueueCustomMessageHandler,
  getApiV1OrganizationsOrganizationIdPartnerHandler,
  putApiV1OrganizationsOrganizationIdPartnerHandler,
  deleteApiV1OrganizationsOrganizationIdPartnerHandler,
  getApiV1OrganizationsOrganizationIdPrivilegesHandler,
  getApiV1OrganizationsOrganizationIdRolesHandler,
  getApiV1OrganizationsOrganizationIdUsersHandler,
  postApiV1OrganizationsOrganizationIdUsersInviteHandler,
  getApiV1OrganizationsOrganizationIdUsersUsernameRolesHandler,
  postApiV1OrganizationsOrganizationIdUsersUsernameRolesHandler,
  deleteApiV1OrganizationsOrganizationIdUsersUsernameRolesHandler,
  getApiV1PublicDocumentsId4nHandler,
  getApiV1PublicDocumentsId4nOrganizationIdFileNameHandler,
  getApiV1PublicDocumentsId4nOrganizationIdFileNameMetadataHandler,
  getApiV1PublicHistoryId4nHandler,
  getApiV1PublicImageImageIDHandler,
  getApiV1PublicOrganizationsOrganizationIdHandler,
  getApiV1PublicRoutesId4nHandler,
  getApiV1RolesHandler,
  getApiV1RoutingfilesId4nHandler,
  putApiV1RoutingfilesId4nHandler,
  getApiV1RoutingfilesId4nRouteTypeHandler,
  getApiV1RoutingfilesId4nRoutesTypeHandler,
  getApiV1SearchGuidsHandler,
  getApiV1SearchGuidsAliasesTypesHandler,
  putApiV1TransfersId4nReceiveInfoHandler,
  getApiV1TransfersId4nSendInfoHandler,
  putApiV1TransfersId4nSendInfoHandler,
  getApiV1UserOrganizationsHandler,
  getApiV1UsersHandler,
  getApiV1UsersUsernameHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/apikeys',
    getApiV1ApikeysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/apikeys',
    postApiV1ApikeysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/apikeys/privileges',
    getApiV1ApikeysPrivilegesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/apikeys/:key',
    getApiV1ApikeysKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/apikeys/:key',
    putApiV1ApikeysKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/apikeys/:key',
    deleteApiV1ApikeysKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/apikeys/:key/privileges',
    getApiV1ApikeysKeyPrivilegesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/apikeys/:key/privileges',
    postApiV1ApikeysKeyPrivilegesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/apikeys/:key/privileges',
    deleteApiV1ApikeysKeyPrivilegesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/apikeys/:key/privileges/:privilege/id4ns',
    getApiV1ApikeysKeyPrivilegesPrivilegeId4nsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/apikeys/:key/privileges/:privilege/id4ns',
    postApiV1ApikeysKeyPrivilegesPrivilegeId4nsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/apikeys/:key/privileges/:privilege/id4ns',
    deleteApiV1ApikeysKeyPrivilegesPrivilegeId4nsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/billing/:organizationId',
    getApiV1BillingOrganizationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/billing/:organizationId/positions',
    getApiV1BillingOrganizationIdPositionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/changelog/organization/:organizationId/',
    getApiV1ChangelogOrganizationOrganizationIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/collections',
    postApiV1CollectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/collections/:id4n',
    getApiV1CollectionsId4nHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/collections/:id4n',
    deleteApiV1CollectionsId4nHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/collections/:id4n',
    patchApiV1CollectionsId4nHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/collections/:id4n/elements',
    getApiV1CollectionsId4nElementsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/collections/:id4n/elements',
    postApiV1CollectionsId4nElementsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/collections/:id4n/elements',
    deleteApiV1CollectionsId4nElementsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/countries',
    getApiV1CountriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/documents/:id4n',
    getApiV1DocumentsId4nHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/documents/:id4n/:organizationId',
    getApiV1DocumentsId4nOrganizationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/documents/:id4n/:organizationId',
    putApiV1DocumentsId4nOrganizationIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/documents/:id4n/:organizationId',
    postApiV1DocumentsId4nOrganizationIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/documents/:id4n/:organizationId/:fileName',
    getApiV1DocumentsId4nOrganizationIdFileNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/documents/:id4n/:organizationId/:fileName',
    deleteApiV1DocumentsId4nOrganizationIdFileNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/documents/:id4n/:organizationId/:fileName/metadata',
    getApiV1DocumentsId4nOrganizationIdFileNameMetadataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/documents/:id4n/:organizationId/:fileName/metadata',
    patchApiV1DocumentsId4nOrganizationIdFileNameMetadataHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/guids',
    postApiV1GuidsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/guids/withoutCollection',
    getApiV1GuidsWithoutCollectionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/guids/:id4n',
    getApiV1GuidsId4nHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/guids/:id4n',
    patchApiV1GuidsId4nHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/history/:id4n',
    getApiV1HistoryId4nHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/history/:id4n',
    postApiV1HistoryId4nHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/history/:id4n/:organizationId',
    getApiV1HistoryId4nOrganizationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/history/:id4n/:organizationId/:sequenceId',
    getApiV1HistoryId4nOrganizationIdSequenceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/history/:id4n/:organizationId/:sequenceId',
    patchApiV1HistoryId4nOrganizationIdSequenceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/history/:id4n/:organizationId/:sequenceId/visibility',
    putApiV1HistoryId4nOrganizationIdSequenceIdVisibilityHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/id4ns/:id4n',
    getApiV1Id4nsId4nHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/id4ns/:id4n/alias',
    getApiV1Id4nsId4nAliasHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/id4ns/:id4n/alias/:aliasType',
    postApiV1Id4nsId4nAliasAliasTypeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/id4ns/:id4n/alias/:aliasType',
    deleteApiV1Id4nsId4nAliasAliasTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/id4ns/:id4n/collections',
    getApiV1Id4nsId4nCollectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/id4ns/:id4n/properties',
    getApiV1Id4nsId4nPropertiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/id4ns/:id4n/properties',
    deleteApiV1Id4nsId4nPropertiesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/id4ns/:id4n/properties',
    patchApiV1Id4nsId4nPropertiesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/import/gs1',
    postApiV1ImportGs1Handler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/info',
    getApiV1InfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/microstorage/:id4n/:organization',
    getApiV1MicrostorageId4nOrganizationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/microstorage/:id4n/:organization',
    putApiV1MicrostorageId4nOrganizationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/multiple/id4ns/properties',
    getApiV1MultipleId4nsPropertiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/organizations',
    postApiV1OrganizationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/organizations/:organizationId',
    getApiV1OrganizationsOrganizationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/organizations/:organizationId',
    putApiV1OrganizationsOrganizationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/organizations/:organizationId',
    deleteApiV1OrganizationsOrganizationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/organizations/:organizationId/addresses/billing',
    getApiV1OrganizationsOrganizationIdAddressesBillingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/organizations/:organizationId/addresses/billing',
    putApiV1OrganizationsOrganizationIdAddressesBillingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/organizations/:organizationId/addresses/billing',
    deleteApiV1OrganizationsOrganizationIdAddressesBillingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/organizations/:organizationId/addresses/default',
    getApiV1OrganizationsOrganizationIdAddressesDefaultHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/organizations/:organizationId/addresses/default',
    putApiV1OrganizationsOrganizationIdAddressesDefaultHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/organizations/:organizationId/collections',
    getApiV1OrganizationsOrganizationIdCollectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/organizations/:organizationId/logo',
    postApiV1OrganizationsOrganizationIdLogoHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/organizations/:organizationId/logo',
    deleteApiV1OrganizationsOrganizationIdLogoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/organizations/:organizationId/messaging',
    getApiV1OrganizationsOrganizationIdMessagingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/organizations/:organizationId/messaging',
    patchApiV1OrganizationsOrganizationIdMessagingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/organizations/:organizationId/messaging/enqueueCustomMessage',
    postApiV1OrganizationsOrganizationIdMessagingEnqueueCustomMessageHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/organizations/:organizationId/partner',
    getApiV1OrganizationsOrganizationIdPartnerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/organizations/:organizationId/partner',
    putApiV1OrganizationsOrganizationIdPartnerHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/organizations/:organizationId/partner',
    deleteApiV1OrganizationsOrganizationIdPartnerHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/organizations/:organizationId/privileges',
    getApiV1OrganizationsOrganizationIdPrivilegesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/organizations/:organizationId/roles',
    getApiV1OrganizationsOrganizationIdRolesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/organizations/:organizationId/users',
    getApiV1OrganizationsOrganizationIdUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/organizations/:organizationId/users/invite',
    postApiV1OrganizationsOrganizationIdUsersInviteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/organizations/:organizationId/users/:username/roles',
    getApiV1OrganizationsOrganizationIdUsersUsernameRolesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/organizations/:organizationId/users/:username/roles',
    postApiV1OrganizationsOrganizationIdUsersUsernameRolesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/organizations/:organizationId/users/:username/roles',
    deleteApiV1OrganizationsOrganizationIdUsersUsernameRolesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/public/documents/:id4n',
    getApiV1PublicDocumentsId4nHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/public/documents/:id4n/:organizationId/:fileName',
    getApiV1PublicDocumentsId4nOrganizationIdFileNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/public/documents/:id4n/:organizationId/:fileName/metadata',
    getApiV1PublicDocumentsId4nOrganizationIdFileNameMetadataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/public/history/:id4n',
    getApiV1PublicHistoryId4nHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/public/image/:imageID',
    getApiV1PublicImageImageIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/public/organizations/:organizationId',
    getApiV1PublicOrganizationsOrganizationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/public/routes/:id4n',
    getApiV1PublicRoutesId4nHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/roles',
    getApiV1RolesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/routingfiles/:id4n',
    getApiV1RoutingfilesId4nHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/routingfiles/:id4n',
    putApiV1RoutingfilesId4nHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/routingfiles/:id4n/route/:type',
    getApiV1RoutingfilesId4nRouteTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/routingfiles/:id4n/routes/:type',
    getApiV1RoutingfilesId4nRoutesTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/search/guids',
    getApiV1SearchGuidsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/search/guids/aliases/types',
    getApiV1SearchGuidsAliasesTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/transfers/:id4n/receiveInfo',
    putApiV1TransfersId4nReceiveInfoHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/transfers/:id4n/sendInfo',
    getApiV1TransfersId4nSendInfoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/transfers/:id4n/sendInfo',
    putApiV1TransfersId4nSendInfoHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/user/organizations',
    getApiV1UserOrganizationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users',
    getApiV1UsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/:username',
    getApiV1UsersUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
