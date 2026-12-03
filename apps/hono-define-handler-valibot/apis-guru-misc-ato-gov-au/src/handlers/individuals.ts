import { Hono } from 'hono'
import {
  getIndividualsHandler,
  postIndividualsHandler,
  getIndividualsPartyIdHandler,
  putIndividualsPartyIdHandler,
  deleteIndividualsPartyIdHandler,
  getIndividualsPartyIdAddressesHandler,
  postIndividualsPartyIdAddressesHandler,
  getIndividualsPartyIdAddressesAddressIdHandler,
  putIndividualsPartyIdAddressesAddressIdHandler,
  deleteIndividualsPartyIdAddressesAddressIdHandler,
  getIndividualsPartyIdBusinessNamesHandler,
  postIndividualsPartyIdBusinessNamesHandler,
  getIndividualsPartyIdBusinessNamesProductIdHandler,
  putIndividualsPartyIdBusinessNamesProductIdHandler,
  deleteIndividualsPartyIdBusinessNamesProductIdHandler,
  getIndividualsPartyIdElectronicAddressesHandler,
  postIndividualsPartyIdElectronicAddressesHandler,
  getIndividualsPartyIdElectronicAddressesAddressIdHandler,
  putIndividualsPartyIdElectronicAddressesAddressIdHandler,
  deleteIndividualsPartyIdElectronicAddressesAddressIdHandler,
  getIndividualsPartyIdLicensesHandler,
  postIndividualsPartyIdLicensesHandler,
  getIndividualsPartyIdLicensesProductIdHandler,
  putIndividualsPartyIdLicensesProductIdHandler,
  deleteIndividualsPartyIdLicensesProductIdHandler,
  getIndividualsPartyIdRolesHandler,
  postIndividualsPartyIdRolesHandler,
  getIndividualsPartyIdRolesRoleIdHandler,
  putIndividualsPartyIdRolesRoleIdHandler,
  deleteIndividualsPartyIdRolesRoleIdHandler,
} from '../routes'

export const individualsHandler = new Hono()
  .get(
    '/individuals',
    getIndividualsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/individuals',
    postIndividualsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/individuals/:partyId',
    getIndividualsPartyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/individuals/:partyId',
    putIndividualsPartyIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/individuals/:partyId',
    deleteIndividualsPartyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/individuals/:partyId/addresses',
    getIndividualsPartyIdAddressesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/individuals/:partyId/addresses',
    postIndividualsPartyIdAddressesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/individuals/:partyId/addresses/:addressId',
    getIndividualsPartyIdAddressesAddressIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/individuals/:partyId/addresses/:addressId',
    putIndividualsPartyIdAddressesAddressIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/individuals/:partyId/addresses/:addressId',
    deleteIndividualsPartyIdAddressesAddressIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/individuals/:partyId/business-names',
    getIndividualsPartyIdBusinessNamesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/individuals/:partyId/business-names',
    postIndividualsPartyIdBusinessNamesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/individuals/:partyId/business-names/:productId',
    getIndividualsPartyIdBusinessNamesProductIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/individuals/:partyId/business-names/:productId',
    putIndividualsPartyIdBusinessNamesProductIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/individuals/:partyId/business-names/:productId',
    deleteIndividualsPartyIdBusinessNamesProductIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/individuals/:partyId/electronic-addresses',
    getIndividualsPartyIdElectronicAddressesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/individuals/:partyId/electronic-addresses',
    postIndividualsPartyIdElectronicAddressesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/individuals/:partyId/electronic-addresses/:addressId',
    getIndividualsPartyIdElectronicAddressesAddressIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/individuals/:partyId/electronic-addresses/:addressId',
    putIndividualsPartyIdElectronicAddressesAddressIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/individuals/:partyId/electronic-addresses/:addressId',
    deleteIndividualsPartyIdElectronicAddressesAddressIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/individuals/:partyId/licenses',
    getIndividualsPartyIdLicensesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/individuals/:partyId/licenses',
    postIndividualsPartyIdLicensesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/individuals/:partyId/licenses/:productId',
    getIndividualsPartyIdLicensesProductIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/individuals/:partyId/licenses/:productId',
    putIndividualsPartyIdLicensesProductIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/individuals/:partyId/licenses/:productId',
    deleteIndividualsPartyIdLicensesProductIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/individuals/:partyId/roles',
    getIndividualsPartyIdRolesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/individuals/:partyId/roles',
    postIndividualsPartyIdRolesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/individuals/:partyId/roles/:roleId',
    getIndividualsPartyIdRolesRoleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/individuals/:partyId/roles/:roleId',
    putIndividualsPartyIdRolesRoleIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/individuals/:partyId/roles/:roleId',
    deleteIndividualsPartyIdRolesRoleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
