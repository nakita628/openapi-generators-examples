import { Hono } from 'hono'
import {
  postLegalEntitiesHandler,
  getLegalEntitiesIdHandler,
  deleteLegalEntitiesIdHandler,
  patchLegalEntitiesIdHandler,
  postLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersHandler,
  getLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdHandler,
  deleteLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdHandler,
  patchLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdHandler,
  postLegalEntitiesLegalEntityIdAdministrationsHandler,
  getLegalEntitiesLegalEntityIdAdministrationsIdHandler,
  deleteLegalEntitiesLegalEntityIdAdministrationsIdHandler,
  patchLegalEntitiesLegalEntityIdAdministrationsIdHandler,
  postLegalEntitiesLegalEntityIdPeppolIdentifiersHandler,
  deleteLegalEntitiesLegalEntityIdPeppolIdentifiersSuperschemeSchemeIdentifierHandler,
  postLegalEntitiesLegalEntityIdReceivedDocumentsHandler,
} from '../routes'

export const legalEntitiesHandler = new Hono()
  .post(
    '/legal_entities',
    postLegalEntitiesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/legal_entities/:id',
    getLegalEntitiesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/legal_entities/:id',
    deleteLegalEntitiesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/legal_entities/:id',
    patchLegalEntitiesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/legal_entities/:legal_entity_id/additional_tax_identifiers',
    postLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/legal_entities/:legal_entity_id/additional_tax_identifiers/:id',
    getLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/legal_entities/:legal_entity_id/additional_tax_identifiers/:id',
    deleteLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/legal_entities/:legal_entity_id/additional_tax_identifiers/:id',
    patchLegalEntitiesLegalEntityIdAdditionalTaxIdentifiersIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/legal_entities/:legal_entity_id/administrations',
    postLegalEntitiesLegalEntityIdAdministrationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/legal_entities/:legal_entity_id/administrations/:id',
    getLegalEntitiesLegalEntityIdAdministrationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/legal_entities/:legal_entity_id/administrations/:id',
    deleteLegalEntitiesLegalEntityIdAdministrationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/legal_entities/:legal_entity_id/administrations/:id',
    patchLegalEntitiesLegalEntityIdAdministrationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/legal_entities/:legal_entity_id/peppol_identifiers',
    postLegalEntitiesLegalEntityIdPeppolIdentifiersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/legal_entities/:legal_entity_id/peppol_identifiers/:superscheme/:scheme/:identifier',
    deleteLegalEntitiesLegalEntityIdPeppolIdentifiersSuperschemeSchemeIdentifierHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/legal_entities/:legal_entity_id/received_documents',
    postLegalEntitiesLegalEntityIdReceivedDocumentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
