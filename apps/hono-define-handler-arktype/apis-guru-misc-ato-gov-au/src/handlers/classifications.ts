import { Hono } from 'hono'
import {
  getClassificationsAddressTypesHandler,
  getClassificationsBusinessNameLifecycleStatesHandler,
  getClassificationsElectronicAddressTypesHandler,
  getClassificationsGendersHandler,
  getClassificationsLegalEntityTypesHandler,
  getClassificationsLicenseLifecycleStatesHandler,
  getClassificationsLicenseTypesHandler,
  getClassificationsNameDirectionsHandler,
  getClassificationsNamePrefixesHandler,
  getClassificationsNameTypesHandler,
  getClassificationsRegisteredIdentifierTypesHandler,
  getClassificationsRolesHandler,
} from '../routes'

export const classificationsHandler = new Hono()
  .get(
    '/classifications/address-types',
    getClassificationsAddressTypesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/classifications/business-name-lifecycle-states',
    getClassificationsBusinessNameLifecycleStatesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/classifications/electronic-address-types',
    getClassificationsElectronicAddressTypesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/classifications/genders',
    getClassificationsGendersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/classifications/legal-entity-types',
    getClassificationsLegalEntityTypesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/classifications/license-lifecycle-states',
    getClassificationsLicenseLifecycleStatesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/classifications/license-types',
    getClassificationsLicenseTypesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/classifications/name-directions',
    getClassificationsNameDirectionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/classifications/name-prefixes',
    getClassificationsNamePrefixesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/classifications/name-types',
    getClassificationsNameTypesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/classifications/registered-identifier-types',
    getClassificationsRegisteredIdentifierTypesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/classifications/roles',
    getClassificationsRolesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
