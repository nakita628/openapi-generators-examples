import { Hono } from 'hono'
import {
  getAdminDirectoryV1CustomerCustomerIdDevicesChromeosHandler,
  postAdminDirectoryV1CustomerCustomerIdDevicesChromeosMoveDevicesToOuHandler,
  getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdHandler,
  putAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdHandler,
  patchAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdHandler,
  getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandIdHandler,
  postAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdIssueCommandHandler,
  postAdminDirectoryV1CustomerCustomerIdDevicesChromeosResourceIdActionHandler,
  postAdminDirectoryV1CustomerCustomerIdDevicesChromeosBatchChangeStatusHandler,
  getAdminDirectoryV1CustomerCustomerIdDevicesMobileHandler,
  getAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdHandler,
  deleteAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdHandler,
  postAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdActionHandler,
  getAdminDirectoryV1CustomerCustomerIdOrgunitsHandler,
  postAdminDirectoryV1CustomerCustomerIdOrgunitsHandler,
  getAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathHandler,
  putAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathHandler,
  deleteAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathHandler,
  patchAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathHandler,
  getAdminDirectoryV1CustomerCustomerIdSchemasHandler,
  postAdminDirectoryV1CustomerCustomerIdSchemasHandler,
  getAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyHandler,
  putAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyHandler,
  deleteAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyHandler,
  patchAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyHandler,
  getAdminDirectoryV1CustomerCustomerDomainaliasesHandler,
  postAdminDirectoryV1CustomerCustomerDomainaliasesHandler,
  getAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameHandler,
  deleteAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameHandler,
  getAdminDirectoryV1CustomerCustomerDomainsHandler,
  postAdminDirectoryV1CustomerCustomerDomainsHandler,
  getAdminDirectoryV1CustomerCustomerDomainsDomainNameHandler,
  deleteAdminDirectoryV1CustomerCustomerDomainsDomainNameHandler,
  getAdminDirectoryV1CustomerCustomerResourcesBuildingsHandler,
  postAdminDirectoryV1CustomerCustomerResourcesBuildingsHandler,
  getAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdHandler,
  putAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdHandler,
  deleteAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdHandler,
  patchAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdHandler,
  getAdminDirectoryV1CustomerCustomerResourcesCalendarsHandler,
  postAdminDirectoryV1CustomerCustomerResourcesCalendarsHandler,
  getAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdHandler,
  putAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdHandler,
  deleteAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdHandler,
  patchAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdHandler,
  getAdminDirectoryV1CustomerCustomerResourcesFeaturesHandler,
  postAdminDirectoryV1CustomerCustomerResourcesFeaturesHandler,
  getAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyHandler,
  putAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyHandler,
  deleteAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyHandler,
  patchAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyHandler,
  postAdminDirectoryV1CustomerCustomerResourcesFeaturesOldNameRenameHandler,
  getAdminDirectoryV1CustomerCustomerRoleassignmentsHandler,
  postAdminDirectoryV1CustomerCustomerRoleassignmentsHandler,
  getAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdHandler,
  deleteAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdHandler,
  getAdminDirectoryV1CustomerCustomerRolesHandler,
  postAdminDirectoryV1CustomerCustomerRolesHandler,
  getAdminDirectoryV1CustomerCustomerRolesALLPrivilegesHandler,
  getAdminDirectoryV1CustomerCustomerRolesRoleIdHandler,
  putAdminDirectoryV1CustomerCustomerRolesRoleIdHandler,
  deleteAdminDirectoryV1CustomerCustomerRolesRoleIdHandler,
  patchAdminDirectoryV1CustomerCustomerRolesRoleIdHandler,
  getAdminDirectoryV1CustomersCustomerKeyHandler,
  putAdminDirectoryV1CustomersCustomerKeyHandler,
  patchAdminDirectoryV1CustomersCustomerKeyHandler,
  getAdminDirectoryV1GroupsHandler,
  postAdminDirectoryV1GroupsHandler,
  getAdminDirectoryV1GroupsGroupKeyHandler,
  putAdminDirectoryV1GroupsGroupKeyHandler,
  deleteAdminDirectoryV1GroupsGroupKeyHandler,
  patchAdminDirectoryV1GroupsGroupKeyHandler,
  getAdminDirectoryV1GroupsGroupKeyAliasesHandler,
  postAdminDirectoryV1GroupsGroupKeyAliasesHandler,
  deleteAdminDirectoryV1GroupsGroupKeyAliasesAliasHandler,
  getAdminDirectoryV1GroupsGroupKeyHasMemberMemberKeyHandler,
  getAdminDirectoryV1GroupsGroupKeyMembersHandler,
  postAdminDirectoryV1GroupsGroupKeyMembersHandler,
  getAdminDirectoryV1GroupsGroupKeyMembersMemberKeyHandler,
  putAdminDirectoryV1GroupsGroupKeyMembersMemberKeyHandler,
  deleteAdminDirectoryV1GroupsGroupKeyMembersMemberKeyHandler,
  patchAdminDirectoryV1GroupsGroupKeyMembersMemberKeyHandler,
  getAdminDirectoryV1UsersHandler,
  postAdminDirectoryV1UsersHandler,
  postAdminDirectoryV1UsersWatchHandler,
  getAdminDirectoryV1UsersUserKeyHandler,
  putAdminDirectoryV1UsersUserKeyHandler,
  deleteAdminDirectoryV1UsersUserKeyHandler,
  patchAdminDirectoryV1UsersUserKeyHandler,
  getAdminDirectoryV1UsersUserKeyAliasesHandler,
  postAdminDirectoryV1UsersUserKeyAliasesHandler,
  postAdminDirectoryV1UsersUserKeyAliasesWatchHandler,
  deleteAdminDirectoryV1UsersUserKeyAliasesAliasHandler,
  getAdminDirectoryV1UsersUserKeyAspsHandler,
  getAdminDirectoryV1UsersUserKeyAspsCodeIdHandler,
  deleteAdminDirectoryV1UsersUserKeyAspsCodeIdHandler,
  postAdminDirectoryV1UsersUserKeyMakeAdminHandler,
  getAdminDirectoryV1UsersUserKeyPhotosThumbnailHandler,
  putAdminDirectoryV1UsersUserKeyPhotosThumbnailHandler,
  deleteAdminDirectoryV1UsersUserKeyPhotosThumbnailHandler,
  patchAdminDirectoryV1UsersUserKeyPhotosThumbnailHandler,
  postAdminDirectoryV1UsersUserKeySignOutHandler,
  getAdminDirectoryV1UsersUserKeyTokensHandler,
  getAdminDirectoryV1UsersUserKeyTokensClientIdHandler,
  deleteAdminDirectoryV1UsersUserKeyTokensClientIdHandler,
  postAdminDirectoryV1UsersUserKeyTwoStepVerificationTurnOffHandler,
  postAdminDirectoryV1UsersUserKeyUndeleteHandler,
  getAdminDirectoryV1UsersUserKeyVerificationCodesHandler,
  postAdminDirectoryV1UsersUserKeyVerificationCodesGenerateHandler,
  postAdminDirectoryV1UsersUserKeyVerificationCodesInvalidateHandler,
  getAdminDirectoryV1NameHandler,
  deleteAdminDirectoryV1NameHandler,
  patchAdminDirectoryV1NameHandler,
  getAdminDirectoryV1ParentChromePrintServersHandler,
  postAdminDirectoryV1ParentChromePrintServersHandler,
  postAdminDirectoryV1ParentChromePrintServersBatchCreatePrintServersHandler,
  postAdminDirectoryV1ParentChromePrintServersBatchDeletePrintServersHandler,
  getAdminDirectoryV1ParentChromePrintersHandler,
  postAdminDirectoryV1ParentChromePrintersHandler,
  postAdminDirectoryV1ParentChromePrintersBatchCreatePrintersHandler,
  postAdminDirectoryV1ParentChromePrintersBatchDeletePrintersHandler,
  getAdminDirectoryV1ParentChromePrintersListPrinterModelsHandler,
  postAdminDirectoryV1ChannelsStopHandler,
} from '../routes'

export const adminHandler = new Hono()
  .get(
    '/admin/directory/v1/customer/:customerId/devices/chromeos',
    getAdminDirectoryV1CustomerCustomerIdDevicesChromeosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/directory/v1/customer/:customerId/devices/chromeos/moveDevicesToOu',
    postAdminDirectoryV1CustomerCustomerIdDevicesChromeosMoveDevicesToOuHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/directory/v1/customer/:customerId/devices/chromeos/:deviceId',
    getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/admin/directory/v1/customer/:customerId/devices/chromeos/:deviceId',
    putAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/admin/directory/v1/customer/:customerId/devices/chromeos/:deviceId',
    patchAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/directory/v1/customer/:customerId/devices/chromeos/:deviceId/commands/:commandId',
    getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/directory/v1/customer/:customerId/devices/chromeos/:deviceId:issueCommand',
    postAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdIssueCommandHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/directory/v1/customer/:customerId/devices/chromeos/:resourceId/action',
    postAdminDirectoryV1CustomerCustomerIdDevicesChromeosResourceIdActionHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/directory/v1/customer/:customerId/devices/chromeos:batchChangeStatus',
    postAdminDirectoryV1CustomerCustomerIdDevicesChromeosBatchChangeStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/directory/v1/customer/:customerId/devices/mobile',
    getAdminDirectoryV1CustomerCustomerIdDevicesMobileHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/directory/v1/customer/:customerId/devices/mobile/:resourceId',
    getAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/directory/v1/customer/:customerId/devices/mobile/:resourceId',
    deleteAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/directory/v1/customer/:customerId/devices/mobile/:resourceId/action',
    postAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdActionHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/directory/v1/customer/:customerId/orgunits',
    getAdminDirectoryV1CustomerCustomerIdOrgunitsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/directory/v1/customer/:customerId/orgunits',
    postAdminDirectoryV1CustomerCustomerIdOrgunitsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/directory/v1/customer/:customerId/orgunits/:orgUnitPath',
    getAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/admin/directory/v1/customer/:customerId/orgunits/:orgUnitPath',
    putAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/directory/v1/customer/:customerId/orgunits/:orgUnitPath',
    deleteAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/admin/directory/v1/customer/:customerId/orgunits/:orgUnitPath',
    patchAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPathHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/directory/v1/customer/:customerId/schemas',
    getAdminDirectoryV1CustomerCustomerIdSchemasHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/directory/v1/customer/:customerId/schemas',
    postAdminDirectoryV1CustomerCustomerIdSchemasHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/directory/v1/customer/:customerId/schemas/:schemaKey',
    getAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/directory/v1/customer/:customerId/schemas/:schemaKey',
    putAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/directory/v1/customer/:customerId/schemas/:schemaKey',
    deleteAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/admin/directory/v1/customer/:customerId/schemas/:schemaKey',
    patchAdminDirectoryV1CustomerCustomerIdSchemasSchemaKeyHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/directory/v1/customer/:customer/domainaliases',
    getAdminDirectoryV1CustomerCustomerDomainaliasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/directory/v1/customer/:customer/domainaliases',
    postAdminDirectoryV1CustomerCustomerDomainaliasesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/directory/v1/customer/:customer/domainaliases/:domainAliasName',
    getAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/directory/v1/customer/:customer/domainaliases/:domainAliasName',
    deleteAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/directory/v1/customer/:customer/domains',
    getAdminDirectoryV1CustomerCustomerDomainsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/directory/v1/customer/:customer/domains',
    postAdminDirectoryV1CustomerCustomerDomainsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/directory/v1/customer/:customer/domains/:domainName',
    getAdminDirectoryV1CustomerCustomerDomainsDomainNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/directory/v1/customer/:customer/domains/:domainName',
    deleteAdminDirectoryV1CustomerCustomerDomainsDomainNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/directory/v1/customer/:customer/resources/buildings',
    getAdminDirectoryV1CustomerCustomerResourcesBuildingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/directory/v1/customer/:customer/resources/buildings',
    postAdminDirectoryV1CustomerCustomerResourcesBuildingsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/directory/v1/customer/:customer/resources/buildings/:buildingId',
    getAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/admin/directory/v1/customer/:customer/resources/buildings/:buildingId',
    putAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/directory/v1/customer/:customer/resources/buildings/:buildingId',
    deleteAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/admin/directory/v1/customer/:customer/resources/buildings/:buildingId',
    patchAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/directory/v1/customer/:customer/resources/calendars',
    getAdminDirectoryV1CustomerCustomerResourcesCalendarsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/directory/v1/customer/:customer/resources/calendars',
    postAdminDirectoryV1CustomerCustomerResourcesCalendarsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/directory/v1/customer/:customer/resources/calendars/:calendarResourceId',
    getAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/admin/directory/v1/customer/:customer/resources/calendars/:calendarResourceId',
    putAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/directory/v1/customer/:customer/resources/calendars/:calendarResourceId',
    deleteAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/admin/directory/v1/customer/:customer/resources/calendars/:calendarResourceId',
    patchAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/directory/v1/customer/:customer/resources/features',
    getAdminDirectoryV1CustomerCustomerResourcesFeaturesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/directory/v1/customer/:customer/resources/features',
    postAdminDirectoryV1CustomerCustomerResourcesFeaturesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/directory/v1/customer/:customer/resources/features/:featureKey',
    getAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/admin/directory/v1/customer/:customer/resources/features/:featureKey',
    putAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/directory/v1/customer/:customer/resources/features/:featureKey',
    deleteAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/admin/directory/v1/customer/:customer/resources/features/:featureKey',
    patchAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKeyHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/directory/v1/customer/:customer/resources/features/:oldName/rename',
    postAdminDirectoryV1CustomerCustomerResourcesFeaturesOldNameRenameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/directory/v1/customer/:customer/roleassignments',
    getAdminDirectoryV1CustomerCustomerRoleassignmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/directory/v1/customer/:customer/roleassignments',
    postAdminDirectoryV1CustomerCustomerRoleassignmentsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/directory/v1/customer/:customer/roleassignments/:roleAssignmentId',
    getAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/directory/v1/customer/:customer/roleassignments/:roleAssignmentId',
    deleteAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/directory/v1/customer/:customer/roles',
    getAdminDirectoryV1CustomerCustomerRolesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/directory/v1/customer/:customer/roles',
    postAdminDirectoryV1CustomerCustomerRolesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/directory/v1/customer/:customer/roles/ALL/privileges',
    getAdminDirectoryV1CustomerCustomerRolesALLPrivilegesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/directory/v1/customer/:customer/roles/:roleId',
    getAdminDirectoryV1CustomerCustomerRolesRoleIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/directory/v1/customer/:customer/roles/:roleId',
    putAdminDirectoryV1CustomerCustomerRolesRoleIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/directory/v1/customer/:customer/roles/:roleId',
    deleteAdminDirectoryV1CustomerCustomerRolesRoleIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/admin/directory/v1/customer/:customer/roles/:roleId',
    patchAdminDirectoryV1CustomerCustomerRolesRoleIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/directory/v1/customers/:customerKey',
    getAdminDirectoryV1CustomersCustomerKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/directory/v1/customers/:customerKey',
    putAdminDirectoryV1CustomersCustomerKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/admin/directory/v1/customers/:customerKey',
    patchAdminDirectoryV1CustomersCustomerKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/directory/v1/groups',
    getAdminDirectoryV1GroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/directory/v1/groups',
    postAdminDirectoryV1GroupsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/directory/v1/groups/:groupKey',
    getAdminDirectoryV1GroupsGroupKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/directory/v1/groups/:groupKey',
    putAdminDirectoryV1GroupsGroupKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/directory/v1/groups/:groupKey',
    deleteAdminDirectoryV1GroupsGroupKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/admin/directory/v1/groups/:groupKey',
    patchAdminDirectoryV1GroupsGroupKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/directory/v1/groups/:groupKey/aliases',
    getAdminDirectoryV1GroupsGroupKeyAliasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/directory/v1/groups/:groupKey/aliases',
    postAdminDirectoryV1GroupsGroupKeyAliasesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/directory/v1/groups/:groupKey/aliases/:alias',
    deleteAdminDirectoryV1GroupsGroupKeyAliasesAliasHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/directory/v1/groups/:groupKey/hasMember/:memberKey',
    getAdminDirectoryV1GroupsGroupKeyHasMemberMemberKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/directory/v1/groups/:groupKey/members',
    getAdminDirectoryV1GroupsGroupKeyMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/directory/v1/groups/:groupKey/members',
    postAdminDirectoryV1GroupsGroupKeyMembersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/directory/v1/groups/:groupKey/members/:memberKey',
    getAdminDirectoryV1GroupsGroupKeyMembersMemberKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/directory/v1/groups/:groupKey/members/:memberKey',
    putAdminDirectoryV1GroupsGroupKeyMembersMemberKeyHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/directory/v1/groups/:groupKey/members/:memberKey',
    deleteAdminDirectoryV1GroupsGroupKeyMembersMemberKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/admin/directory/v1/groups/:groupKey/members/:memberKey',
    patchAdminDirectoryV1GroupsGroupKeyMembersMemberKeyHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/directory/v1/users',
    getAdminDirectoryV1UsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/directory/v1/users',
    postAdminDirectoryV1UsersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/directory/v1/users/watch',
    postAdminDirectoryV1UsersWatchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/directory/v1/users/:userKey',
    getAdminDirectoryV1UsersUserKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/directory/v1/users/:userKey',
    putAdminDirectoryV1UsersUserKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/directory/v1/users/:userKey',
    deleteAdminDirectoryV1UsersUserKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/admin/directory/v1/users/:userKey',
    patchAdminDirectoryV1UsersUserKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/directory/v1/users/:userKey/aliases',
    getAdminDirectoryV1UsersUserKeyAliasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/directory/v1/users/:userKey/aliases',
    postAdminDirectoryV1UsersUserKeyAliasesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/directory/v1/users/:userKey/aliases/watch',
    postAdminDirectoryV1UsersUserKeyAliasesWatchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/directory/v1/users/:userKey/aliases/:alias',
    deleteAdminDirectoryV1UsersUserKeyAliasesAliasHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/directory/v1/users/:userKey/asps',
    getAdminDirectoryV1UsersUserKeyAspsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/directory/v1/users/:userKey/asps/:codeId',
    getAdminDirectoryV1UsersUserKeyAspsCodeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/directory/v1/users/:userKey/asps/:codeId',
    deleteAdminDirectoryV1UsersUserKeyAspsCodeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/directory/v1/users/:userKey/makeAdmin',
    postAdminDirectoryV1UsersUserKeyMakeAdminHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/directory/v1/users/:userKey/photos/thumbnail',
    getAdminDirectoryV1UsersUserKeyPhotosThumbnailHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/directory/v1/users/:userKey/photos/thumbnail',
    putAdminDirectoryV1UsersUserKeyPhotosThumbnailHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/directory/v1/users/:userKey/photos/thumbnail',
    deleteAdminDirectoryV1UsersUserKeyPhotosThumbnailHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/admin/directory/v1/users/:userKey/photos/thumbnail',
    patchAdminDirectoryV1UsersUserKeyPhotosThumbnailHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/directory/v1/users/:userKey/signOut',
    postAdminDirectoryV1UsersUserKeySignOutHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/directory/v1/users/:userKey/tokens',
    getAdminDirectoryV1UsersUserKeyTokensHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/directory/v1/users/:userKey/tokens/:clientId',
    getAdminDirectoryV1UsersUserKeyTokensClientIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/directory/v1/users/:userKey/tokens/:clientId',
    deleteAdminDirectoryV1UsersUserKeyTokensClientIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/directory/v1/users/:userKey/twoStepVerification/turnOff',
    postAdminDirectoryV1UsersUserKeyTwoStepVerificationTurnOffHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/directory/v1/users/:userKey/undelete',
    postAdminDirectoryV1UsersUserKeyUndeleteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/directory/v1/users/:userKey/verificationCodes',
    getAdminDirectoryV1UsersUserKeyVerificationCodesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/directory/v1/users/:userKey/verificationCodes/generate',
    postAdminDirectoryV1UsersUserKeyVerificationCodesGenerateHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/directory/v1/users/:userKey/verificationCodes/invalidate',
    postAdminDirectoryV1UsersUserKeyVerificationCodesInvalidateHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/directory/v1/:name',
    getAdminDirectoryV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/directory/v1/:name',
    deleteAdminDirectoryV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/admin/directory/v1/:name',
    patchAdminDirectoryV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/directory/v1/:parent/chrome/printServers',
    getAdminDirectoryV1ParentChromePrintServersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/directory/v1/:parent/chrome/printServers',
    postAdminDirectoryV1ParentChromePrintServersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/directory/v1/:parent/chrome/printServers:batchCreatePrintServers',
    postAdminDirectoryV1ParentChromePrintServersBatchCreatePrintServersHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/directory/v1/:parent/chrome/printServers:batchDeletePrintServers',
    postAdminDirectoryV1ParentChromePrintServersBatchDeletePrintServersHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/directory/v1/:parent/chrome/printers',
    getAdminDirectoryV1ParentChromePrintersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/directory/v1/:parent/chrome/printers',
    postAdminDirectoryV1ParentChromePrintersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/directory/v1/:parent/chrome/printers:batchCreatePrinters',
    postAdminDirectoryV1ParentChromePrintersBatchCreatePrintersHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/directory/v1/:parent/chrome/printers:batchDeletePrinters',
    postAdminDirectoryV1ParentChromePrintersBatchDeletePrintersHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/directory/v1/:parent/chrome/printers:listPrinterModels',
    getAdminDirectoryV1ParentChromePrintersListPrinterModelsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/directory_v1/channels/stop',
    postAdminDirectoryV1ChannelsStopHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
