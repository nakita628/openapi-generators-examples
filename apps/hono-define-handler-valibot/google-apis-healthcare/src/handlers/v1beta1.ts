import { Hono } from 'hono'
import {
  postV1beta1ConsentStoreCheckDataAccessHandler,
  postV1beta1ConsentStoreEvaluateUserConsentsHandler,
  postV1beta1ConsentStoreQueryAccessibleDataHandler,
  getV1beta1NameHandler,
  putV1beta1NameHandler,
  deleteV1beta1NameHandler,
  patchV1beta1NameHandler,
  getV1beta1NameEverythingHandler,
  deleteV1beta1NamePurgeHandler,
  getV1beta1NameTranslateHandler,
  getV1beta1NameHistoryHandler,
  getV1beta1NameFhirMetadataHandler,
  getV1beta1NameLocationsHandler,
  getV1beta1NameOperationsHandler,
  postV1beta1NameActivateHandler,
  postV1beta1NameArchiveHandler,
  postV1beta1NameCancelHandler,
  postV1beta1NameConfigureSearchHandler,
  deleteV1beta1NameDeleteRevisionHandler,
  postV1beta1NameEvaluateHandler,
  postV1beta1NameExportHandler,
  getV1beta1NameGetFHIRStoreMetricsHandler,
  postV1beta1NameImportHandler,
  getV1beta1NameListRevisionsHandler,
  postV1beta1NameRejectHandler,
  postV1beta1NameRevokeHandler,
  postV1beta1NlpServiceAnalyzeEntitiesHandler,
  getV1beta1ParentAnnotationStoresHandler,
  postV1beta1ParentAnnotationStoresHandler,
  getV1beta1ParentAnnotationsHandler,
  postV1beta1ParentAnnotationsHandler,
  getV1beta1ParentAttributeDefinitionsHandler,
  postV1beta1ParentAttributeDefinitionsHandler,
  getV1beta1ParentConsentArtifactsHandler,
  postV1beta1ParentConsentArtifactsHandler,
  getV1beta1ParentConsentStoresHandler,
  postV1beta1ParentConsentStoresHandler,
  getV1beta1ParentConsentsHandler,
  postV1beta1ParentConsentsHandler,
  getV1beta1ParentDatasetsHandler,
  postV1beta1ParentDatasetsHandler,
  getV1beta1ParentDicomStoresHandler,
  postV1beta1ParentDicomStoresHandler,
  getV1beta1ParentDicomWebDicomWebPathHandler,
  postV1beta1ParentDicomWebDicomWebPathHandler,
  deleteV1beta1ParentDicomWebDicomWebPathHandler,
  postV1beta1ParentFhirHandler,
  getV1beta1ParentFhirReferencesHandler,
  getV1beta1ParentFhirConceptMapTranslateHandler,
  getV1beta1ParentFhirObservationLastnHandler,
  postV1beta1ParentFhirSearchHandler,
  postV1beta1ParentFhirResourceTypeSearchHandler,
  putV1beta1ParentFhirTypeHandler,
  postV1beta1ParentFhirTypeHandler,
  deleteV1beta1ParentFhirTypeHandler,
  patchV1beta1ParentFhirTypeHandler,
  postV1beta1ParentFhirTypeValidateHandler,
  getV1beta1ParentFhirStoresHandler,
  postV1beta1ParentFhirStoresHandler,
  getV1beta1ParentHl7V2StoresHandler,
  postV1beta1ParentHl7V2StoresHandler,
  getV1beta1ParentMessagesHandler,
  postV1beta1ParentMessagesHandler,
  getV1beta1ParentMessagesBatchGetHandler,
  postV1beta1ParentMessagesIngestHandler,
  getV1beta1ParentUserDataMappingsHandler,
  postV1beta1ParentUserDataMappingsHandler,
  getV1beta1ResourceGetIamPolicyHandler,
  postV1beta1ResourceSetIamPolicyHandler,
  postV1beta1ResourceTestIamPermissionsHandler,
  postV1beta1SourceDatasetDeidentifyHandler,
  postV1beta1SourceStoreDeidentifyHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .post(
    '/v1beta1/:consentStore:checkDataAccess',
    postV1beta1ConsentStoreCheckDataAccessHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:consentStore:evaluateUserConsents',
    postV1beta1ConsentStoreEvaluateUserConsentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:consentStore:queryAccessibleData',
    postV1beta1ConsentStoreQueryAccessibleDataHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name',
    getV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1beta1/:name',
    putV1beta1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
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
    '/v1beta1/:name/$everything',
    getV1beta1NameEverythingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta1/:name/$purge',
    deleteV1beta1NamePurgeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name/$translate',
    getV1beta1NameTranslateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name/_history',
    getV1beta1NameHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name/fhir/metadata',
    getV1beta1NameFhirMetadataHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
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
    '/v1beta1/:name:activate',
    postV1beta1NameActivateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:archive',
    postV1beta1NameArchiveHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:cancel',
    postV1beta1NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:configureSearch',
    postV1beta1NameConfigureSearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta1/:name:deleteRevision',
    deleteV1beta1NameDeleteRevisionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:evaluate',
    postV1beta1NameEvaluateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:export',
    postV1beta1NameExportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name:getFHIRStoreMetrics',
    getV1beta1NameGetFHIRStoreMetricsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:import',
    postV1beta1NameImportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name:listRevisions',
    getV1beta1NameListRevisionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:reject',
    postV1beta1NameRejectHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:revoke',
    postV1beta1NameRevokeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:nlpService:analyzeEntities',
    postV1beta1NlpServiceAnalyzeEntitiesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/annotationStores',
    getV1beta1ParentAnnotationStoresHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/annotationStores',
    postV1beta1ParentAnnotationStoresHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/annotations',
    getV1beta1ParentAnnotationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/annotations',
    postV1beta1ParentAnnotationsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/attributeDefinitions',
    getV1beta1ParentAttributeDefinitionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/attributeDefinitions',
    postV1beta1ParentAttributeDefinitionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/consentArtifacts',
    getV1beta1ParentConsentArtifactsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/consentArtifacts',
    postV1beta1ParentConsentArtifactsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/consentStores',
    getV1beta1ParentConsentStoresHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/consentStores',
    postV1beta1ParentConsentStoresHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/consents',
    getV1beta1ParentConsentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/consents',
    postV1beta1ParentConsentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/datasets',
    getV1beta1ParentDatasetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/datasets',
    postV1beta1ParentDatasetsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/dicomStores',
    getV1beta1ParentDicomStoresHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/dicomStores',
    postV1beta1ParentDicomStoresHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/dicomWeb/:dicomWebPath',
    getV1beta1ParentDicomWebDicomWebPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/dicomWeb/:dicomWebPath',
    postV1beta1ParentDicomWebDicomWebPathHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta1/:parent/dicomWeb/:dicomWebPath',
    deleteV1beta1ParentDicomWebDicomWebPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/fhir',
    postV1beta1ParentFhirHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/fhir/$references',
    getV1beta1ParentFhirReferencesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/fhir/ConceptMap/$translate',
    getV1beta1ParentFhirConceptMapTranslateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/fhir/Observation/$lastn',
    getV1beta1ParentFhirObservationLastnHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/fhir/_search',
    postV1beta1ParentFhirSearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/fhir/:resourceType/_search',
    postV1beta1ParentFhirResourceTypeSearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1beta1/:parent/fhir/:type',
    putV1beta1ParentFhirTypeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/fhir/:type',
    postV1beta1ParentFhirTypeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta1/:parent/fhir/:type',
    deleteV1beta1ParentFhirTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta1/:parent/fhir/:type',
    patchV1beta1ParentFhirTypeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/fhir/:type/$validate',
    postV1beta1ParentFhirTypeValidateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/fhirStores',
    getV1beta1ParentFhirStoresHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/fhirStores',
    postV1beta1ParentFhirStoresHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/hl7V2Stores',
    getV1beta1ParentHl7V2StoresHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/hl7V2Stores',
    postV1beta1ParentHl7V2StoresHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/messages',
    getV1beta1ParentMessagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/messages',
    postV1beta1ParentMessagesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/messages:batchGet',
    getV1beta1ParentMessagesBatchGetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/messages:ingest',
    postV1beta1ParentMessagesIngestHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/userDataMappings',
    getV1beta1ParentUserDataMappingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/userDataMappings',
    postV1beta1ParentUserDataMappingsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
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
  .post(
    '/v1beta1/:sourceDataset:deidentify',
    postV1beta1SourceDatasetDeidentifyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:sourceStore:deidentify',
    postV1beta1SourceStoreDeidentifyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
