import { Hono } from 'hono'
import {
  getApiApikeysHandler,
  getApiAuthsHandler,
  postApiAuthsHandler,
  getApiAuthsIdHandler,
  putApiAuthsIdHandler,
  deleteApiAuthsIdHandler,
  patchApiAuthsIdHandler,
  getApiCertificatesHandler,
  postApiCertificatesHandler,
  getApiCertificatesIdHandler,
  putApiCertificatesIdHandler,
  deleteApiCertificatesIdHandler,
  patchApiCertificatesIdHandler,
  getApiClientValidatorsHandler,
  postApiClientValidatorsHandler,
  getApiClientValidatorsIdHandler,
  putApiClientValidatorsIdHandler,
  deleteApiClientValidatorsIdHandler,
  patchApiClientValidatorsIdHandler,
  getApiDataExporterConfigsHandler,
  postApiDataExporterConfigsHandler,
  putApiDataExporterConfigsBulkHandler,
  postApiDataExporterConfigsBulkHandler,
  deleteApiDataExporterConfigsBulkHandler,
  patchApiDataExporterConfigsBulkHandler,
  getApiDataExporterConfigsTemplateHandler,
  getApiDataExporterConfigsDataExporterConfigIdHandler,
  putApiDataExporterConfigsDataExporterConfigIdHandler,
  deleteApiDataExporterConfigsDataExporterConfigIdHandler,
  patchApiDataExporterConfigsDataExporterConfigIdHandler,
  getApiGlobalconfigHandler,
  putApiGlobalconfigHandler,
  patchApiGlobalconfigHandler,
  getApiGroupsHandler,
  postApiGroupsHandler,
  getApiGroupsGroupIdApikeysHandler,
  postApiGroupsGroupIdApikeysHandler,
  getApiGroupsGroupIdApikeysClientIdHandler,
  putApiGroupsGroupIdApikeysClientIdHandler,
  deleteApiGroupsGroupIdApikeysClientIdHandler,
  patchApiGroupsGroupIdApikeysClientIdHandler,
  getApiGroupsGroupIdApikeysClientIdQuotasHandler,
  deleteApiGroupsGroupIdApikeysClientIdQuotasHandler,
  getApiGroupsServiceGroupIdHandler,
  putApiGroupsServiceGroupIdHandler,
  deleteApiGroupsServiceGroupIdHandler,
  patchApiGroupsServiceGroupIdHandler,
  getApiGroupsServiceGroupIdServicesHandler,
  postApiImportHandler,
  getApiLiveHandler,
  getApiLiveIdHandler,
  getApiOtoroshiJsonHandler,
  postApiOtoroshiJsonHandler,
  getApiScriptsHandler,
  postApiScriptsHandler,
  postApiScriptsCompileHandler,
  getApiScriptsScriptIdHandler,
  putApiScriptsScriptIdHandler,
  deleteApiScriptsScriptIdHandler,
  patchApiScriptsScriptIdHandler,
  getApiServicesHandler,
  postApiServicesHandler,
  getApiServicesServiceIdHandler,
  putApiServicesServiceIdHandler,
  deleteApiServicesServiceIdHandler,
  patchApiServicesServiceIdHandler,
  getApiServicesServiceIdApikeysHandler,
  postApiServicesServiceIdApikeysHandler,
  getApiServicesServiceIdApikeysClientIdHandler,
  putApiServicesServiceIdApikeysClientIdHandler,
  deleteApiServicesServiceIdApikeysClientIdHandler,
  patchApiServicesServiceIdApikeysClientIdHandler,
  getApiServicesServiceIdApikeysClientIdGroupHandler,
  getApiServicesServiceIdApikeysClientIdQuotasHandler,
  deleteApiServicesServiceIdApikeysClientIdQuotasHandler,
  getApiServicesServiceIdTargetsHandler,
  postApiServicesServiceIdTargetsHandler,
  deleteApiServicesServiceIdTargetsHandler,
  patchApiServicesServiceIdTargetsHandler,
  getApiServicesServiceIdTemplateHandler,
  putApiServicesServiceIdTemplateHandler,
  postApiServicesServiceIdTemplateHandler,
  deleteApiServicesServiceIdTemplateHandler,
  postApiSnowmonkeyStartHandler,
  postApiSnowmonkeyStopHandler,
  getApiSnowmonkeyConfigHandler,
  putApiSnowmonkeyConfigHandler,
  patchApiSnowmonkeyConfigHandler,
  getApiSnowmonkeyOutagesHandler,
  deleteApiSnowmonkeyOutagesHandler,
  getApiVerifiersHandler,
  postApiVerifiersHandler,
  getApiVerifiersVerifierIdHandler,
  putApiVerifiersVerifierIdHandler,
  deleteApiVerifiersVerifierIdHandler,
  patchApiVerifiersVerifierIdHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/apikeys',
    getApiApikeysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/auths',
    getApiAuthsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/auths',
    postApiAuthsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/auths/:id',
    getApiAuthsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/auths/:id',
    putApiAuthsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/auths/:id',
    deleteApiAuthsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/auths/:id',
    patchApiAuthsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/certificates',
    getApiCertificatesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/certificates',
    postApiCertificatesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/certificates/:id',
    getApiCertificatesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/certificates/:id',
    putApiCertificatesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/certificates/:id',
    deleteApiCertificatesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/certificates/:id',
    patchApiCertificatesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/client-validators',
    getApiClientValidatorsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/client-validators',
    postApiClientValidatorsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/client-validators/:id',
    getApiClientValidatorsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/client-validators/:id',
    putApiClientValidatorsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/client-validators/:id',
    deleteApiClientValidatorsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/client-validators/:id',
    patchApiClientValidatorsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/data-exporter-configs',
    getApiDataExporterConfigsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/data-exporter-configs',
    postApiDataExporterConfigsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/data-exporter-configs/_bulk',
    putApiDataExporterConfigsBulkHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/data-exporter-configs/_bulk',
    postApiDataExporterConfigsBulkHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/data-exporter-configs/_bulk',
    deleteApiDataExporterConfigsBulkHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/data-exporter-configs/_bulk',
    patchApiDataExporterConfigsBulkHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/data-exporter-configs/_template',
    getApiDataExporterConfigsTemplateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/data-exporter-configs/:dataExporterConfigId',
    getApiDataExporterConfigsDataExporterConfigIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/data-exporter-configs/:dataExporterConfigId',
    putApiDataExporterConfigsDataExporterConfigIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/data-exporter-configs/:dataExporterConfigId',
    deleteApiDataExporterConfigsDataExporterConfigIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/data-exporter-configs/:dataExporterConfigId',
    patchApiDataExporterConfigsDataExporterConfigIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/globalconfig',
    getApiGlobalconfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/globalconfig',
    putApiGlobalconfigHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/globalconfig',
    patchApiGlobalconfigHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/groups',
    getApiGroupsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/groups',
    postApiGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/groups/:groupId/apikeys',
    getApiGroupsGroupIdApikeysHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/groups/:groupId/apikeys',
    postApiGroupsGroupIdApikeysHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/groups/:groupId/apikeys/:clientId',
    getApiGroupsGroupIdApikeysClientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/groups/:groupId/apikeys/:clientId',
    putApiGroupsGroupIdApikeysClientIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/groups/:groupId/apikeys/:clientId',
    deleteApiGroupsGroupIdApikeysClientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/groups/:groupId/apikeys/:clientId',
    patchApiGroupsGroupIdApikeysClientIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/groups/:groupId/apikeys/:clientId/quotas',
    getApiGroupsGroupIdApikeysClientIdQuotasHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/groups/:groupId/apikeys/:clientId/quotas',
    deleteApiGroupsGroupIdApikeysClientIdQuotasHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/groups/:serviceGroupId',
    getApiGroupsServiceGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/groups/:serviceGroupId',
    putApiGroupsServiceGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/groups/:serviceGroupId',
    deleteApiGroupsServiceGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/groups/:serviceGroupId',
    patchApiGroupsServiceGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/groups/:serviceGroupId/services',
    getApiGroupsServiceGroupIdServicesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/import',
    postApiImportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/live',
    getApiLiveHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/live/:id',
    getApiLiveIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/otoroshi.json',
    getApiOtoroshiJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/otoroshi.json',
    postApiOtoroshiJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/scripts',
    getApiScriptsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/scripts',
    postApiScriptsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/scripts/_compile',
    postApiScriptsCompileHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/scripts/:scriptId',
    getApiScriptsScriptIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/scripts/:scriptId',
    putApiScriptsScriptIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/scripts/:scriptId',
    deleteApiScriptsScriptIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/scripts/:scriptId',
    patchApiScriptsScriptIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/services',
    getApiServicesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/services',
    postApiServicesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/services/:serviceId',
    getApiServicesServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/services/:serviceId',
    putApiServicesServiceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/services/:serviceId',
    deleteApiServicesServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/services/:serviceId',
    patchApiServicesServiceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/services/:serviceId/apikeys',
    getApiServicesServiceIdApikeysHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/services/:serviceId/apikeys',
    postApiServicesServiceIdApikeysHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/services/:serviceId/apikeys/:clientId',
    getApiServicesServiceIdApikeysClientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/services/:serviceId/apikeys/:clientId',
    putApiServicesServiceIdApikeysClientIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/services/:serviceId/apikeys/:clientId',
    deleteApiServicesServiceIdApikeysClientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/services/:serviceId/apikeys/:clientId',
    patchApiServicesServiceIdApikeysClientIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/services/:serviceId/apikeys/:clientId/group',
    getApiServicesServiceIdApikeysClientIdGroupHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/services/:serviceId/apikeys/:clientId/quotas',
    getApiServicesServiceIdApikeysClientIdQuotasHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/services/:serviceId/apikeys/:clientId/quotas',
    deleteApiServicesServiceIdApikeysClientIdQuotasHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/services/:serviceId/targets',
    getApiServicesServiceIdTargetsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/services/:serviceId/targets',
    postApiServicesServiceIdTargetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/services/:serviceId/targets',
    deleteApiServicesServiceIdTargetsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/services/:serviceId/targets',
    patchApiServicesServiceIdTargetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/services/:serviceId/template',
    getApiServicesServiceIdTemplateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/services/:serviceId/template',
    putApiServicesServiceIdTemplateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/services/:serviceId/template',
    postApiServicesServiceIdTemplateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/services/:serviceId/template',
    deleteApiServicesServiceIdTemplateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/snowmonkey/_start',
    postApiSnowmonkeyStartHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/snowmonkey/_stop',
    postApiSnowmonkeyStopHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/snowmonkey/config',
    getApiSnowmonkeyConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/snowmonkey/config',
    putApiSnowmonkeyConfigHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/snowmonkey/config',
    patchApiSnowmonkeyConfigHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/snowmonkey/outages',
    getApiSnowmonkeyOutagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/snowmonkey/outages',
    deleteApiSnowmonkeyOutagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/verifiers',
    getApiVerifiersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/verifiers',
    postApiVerifiersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/verifiers/:verifierId',
    getApiVerifiersVerifierIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/verifiers/:verifierId',
    putApiVerifiersVerifierIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/verifiers/:verifierId',
    deleteApiVerifiersVerifierIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/verifiers/:verifierId',
    patchApiVerifiersVerifierIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
