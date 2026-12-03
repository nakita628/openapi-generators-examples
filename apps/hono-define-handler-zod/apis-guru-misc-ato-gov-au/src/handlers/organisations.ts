import { Hono } from 'hono'
import {
  getOrganisationsHandler,
  postOrganisationsHandler,
  getOrganisationsPartyIdHandler,
  putOrganisationsPartyIdHandler,
  deleteOrganisationsPartyIdHandler,
  getOrganisationsPartyIdAddressesHandler,
  postOrganisationsPartyIdAddressesHandler,
  getOrganisationsPartyIdAddressesAddressIdHandler,
  putOrganisationsPartyIdAddressesAddressIdHandler,
  deleteOrganisationsPartyIdAddressesAddressIdHandler,
  getOrganisationsPartyIdBusinessNamesHandler,
  postOrganisationsPartyIdBusinessNamesHandler,
  getOrganisationsPartyIdBusinessNamesProductIdHandler,
  putOrganisationsPartyIdBusinessNamesProductIdHandler,
  deleteOrganisationsPartyIdBusinessNamesProductIdHandler,
  getOrganisationsPartyIdElectronicAddressesHandler,
  postOrganisationsPartyIdElectronicAddressesHandler,
  getOrganisationsPartyIdElectronicAddressesAddressIdHandler,
  putOrganisationsPartyIdElectronicAddressesAddressIdHandler,
  deleteOrganisationsPartyIdElectronicAddressesAddressIdHandler,
  getOrganisationsPartyIdLicensesHandler,
  postOrganisationsPartyIdLicensesHandler,
  getOrganisationsPartyIdLicensesProductIdHandler,
  putOrganisationsPartyIdLicensesProductIdHandler,
  deleteOrganisationsPartyIdLicensesProductIdHandler,
  getOrganisationsPartyIdRolesHandler,
  postOrganisationsPartyIdRolesHandler,
  getOrganisationsPartyIdRolesRoleIdHandler,
  putOrganisationsPartyIdRolesRoleIdHandler,
  deleteOrganisationsPartyIdRolesRoleIdHandler,
} from '../routes'

export const organisationsHandler = new Hono()
  .get(
    '/organisations',
    getOrganisationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organisations',
    postOrganisationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:partyId',
    getOrganisationsPartyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organisations/:partyId',
    putOrganisationsPartyIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organisations/:partyId',
    deleteOrganisationsPartyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:partyId/addresses',
    getOrganisationsPartyIdAddressesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organisations/:partyId/addresses',
    postOrganisationsPartyIdAddressesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:partyId/addresses/:addressId',
    getOrganisationsPartyIdAddressesAddressIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organisations/:partyId/addresses/:addressId',
    putOrganisationsPartyIdAddressesAddressIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organisations/:partyId/addresses/:addressId',
    deleteOrganisationsPartyIdAddressesAddressIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:partyId/business-names',
    getOrganisationsPartyIdBusinessNamesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organisations/:partyId/business-names',
    postOrganisationsPartyIdBusinessNamesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:partyId/business-names/:productId',
    getOrganisationsPartyIdBusinessNamesProductIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organisations/:partyId/business-names/:productId',
    putOrganisationsPartyIdBusinessNamesProductIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organisations/:partyId/business-names/:productId',
    deleteOrganisationsPartyIdBusinessNamesProductIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:partyId/electronic-addresses',
    getOrganisationsPartyIdElectronicAddressesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organisations/:partyId/electronic-addresses',
    postOrganisationsPartyIdElectronicAddressesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:partyId/electronic-addresses/:addressId',
    getOrganisationsPartyIdElectronicAddressesAddressIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organisations/:partyId/electronic-addresses/:addressId',
    putOrganisationsPartyIdElectronicAddressesAddressIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organisations/:partyId/electronic-addresses/:addressId',
    deleteOrganisationsPartyIdElectronicAddressesAddressIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organisations/:partyId/licenses',
    getOrganisationsPartyIdLicensesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organisations/:partyId/licenses',
    postOrganisationsPartyIdLicensesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:partyId/licenses/:productId',
    getOrganisationsPartyIdLicensesProductIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organisations/:partyId/licenses/:productId',
    putOrganisationsPartyIdLicensesProductIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organisations/:partyId/licenses/:productId',
    deleteOrganisationsPartyIdLicensesProductIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:partyId/roles',
    getOrganisationsPartyIdRolesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organisations/:partyId/roles',
    postOrganisationsPartyIdRolesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:partyId/roles/:roleId',
    getOrganisationsPartyIdRolesRoleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organisations/:partyId/roles/:roleId',
    putOrganisationsPartyIdRolesRoleIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organisations/:partyId/roles/:roleId',
    deleteOrganisationsPartyIdRolesRoleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
