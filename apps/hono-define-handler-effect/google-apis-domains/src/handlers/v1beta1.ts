import { Hono } from 'hono'
import {
  getV1beta1LocationRegistrationsRetrieveImportableDomainsHandler,
  getV1beta1LocationRegistrationsRetrieveRegisterParametersHandler,
  getV1beta1LocationRegistrationsRetrieveTransferParametersHandler,
  getV1beta1LocationRegistrationsSearchDomainsHandler,
  getV1beta1NameHandler,
  deleteV1beta1NameHandler,
  patchV1beta1NameHandler,
  getV1beta1NameLocationsHandler,
  getV1beta1NameOperationsHandler,
  postV1beta1NameExportHandler,
  getV1beta1ParentRegistrationsHandler,
  postV1beta1ParentRegistrationsImportHandler,
  postV1beta1ParentRegistrationsRegisterHandler,
  postV1beta1ParentRegistrationsTransferHandler,
  postV1beta1RegistrationConfigureContactSettingsHandler,
  postV1beta1RegistrationConfigureDnsSettingsHandler,
  postV1beta1RegistrationConfigureManagementSettingsHandler,
  postV1beta1RegistrationResetAuthorizationCodeHandler,
  getV1beta1RegistrationRetrieveAuthorizationCodeHandler,
  getV1beta1ResourceGetIamPolicyHandler,
  postV1beta1ResourceSetIamPolicyHandler,
  postV1beta1ResourceTestIamPermissionsHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/:location/registrations:retrieveImportableDomains',
    getV1beta1LocationRegistrationsRetrieveImportableDomainsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1beta1/:location/registrations:retrieveRegisterParameters',
    getV1beta1LocationRegistrationsRetrieveRegisterParametersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1beta1/:location/registrations:retrieveTransferParameters',
    getV1beta1LocationRegistrationsRetrieveTransferParametersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1beta1/:location/registrations:searchDomains',
    getV1beta1LocationRegistrationsSearchDomainsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name',
    getV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta1/:name',
    deleteV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta1/:name',
    patchV1beta1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name/locations',
    getV1beta1NameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name/operations',
    getV1beta1NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:export',
    postV1beta1NameExportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/registrations',
    getV1beta1ParentRegistrationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/registrations:import',
    postV1beta1ParentRegistrationsImportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/registrations:register',
    postV1beta1ParentRegistrationsRegisterHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/registrations:transfer',
    postV1beta1ParentRegistrationsTransferHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:registration:configureContactSettings',
    postV1beta1RegistrationConfigureContactSettingsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:registration:configureDnsSettings',
    postV1beta1RegistrationConfigureDnsSettingsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:registration:configureManagementSettings',
    postV1beta1RegistrationConfigureManagementSettingsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1beta1/:registration:resetAuthorizationCode',
    postV1beta1RegistrationResetAuthorizationCodeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:registration:retrieveAuthorizationCode',
    getV1beta1RegistrationRetrieveAuthorizationCodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:resource:getIamPolicy',
    getV1beta1ResourceGetIamPolicyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:resource:setIamPolicy',
    postV1beta1ResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:resource:testIamPermissions',
    postV1beta1ResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
