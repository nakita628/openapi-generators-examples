import { Elysia, t } from 'elysia'
import {
  AdditionalTaxIdentifierSchema,
  AdditionalTaxIdentifierCreateSchema,
  AdditionalTaxIdentifierUpdateSchema,
  AdministrationSchema,
  AdministrationCreateSchema,
  AdministrationUpdateSchema,
  CorpPassSchema,
  CorpPassCreateSchema,
  CountrySchema,
  ErrorModelSchema,
  LegalEntitySchema,
  LegalEntityCreateSchema,
  LegalEntityUpdateSchema,
  PeppolIdentifierSchema,
  PeppolIdentifierCreateSchema,
  ReaSchema,
  ReceivedDocumentSchema,
  ReceivedDocumentCreateSchema,
} from '../../components/schemas'
import { LegalEntitiesModel } from './model'

export const legalEntities = new Elysia()
  .model({
    AdditionalTaxIdentifier: AdditionalTaxIdentifierSchema,
    AdditionalTaxIdentifierCreate: AdditionalTaxIdentifierCreateSchema,
    AdditionalTaxIdentifierUpdate: AdditionalTaxIdentifierUpdateSchema,
    Administration: AdministrationSchema,
    AdministrationCreate: AdministrationCreateSchema,
    AdministrationUpdate: AdministrationUpdateSchema,
    CorpPass: CorpPassSchema,
    CorpPassCreate: CorpPassCreateSchema,
    Country: CountrySchema,
    ErrorModel: ErrorModelSchema,
    LegalEntity: LegalEntitySchema,
    LegalEntityCreate: LegalEntityCreateSchema,
    LegalEntityUpdate: LegalEntityUpdateSchema,
    PeppolIdentifier: PeppolIdentifierSchema,
    PeppolIdentifierCreate: PeppolIdentifierCreateSchema,
    Rea: ReaSchema,
    ReceivedDocument: ReceivedDocumentSchema,
    ReceivedDocumentCreate: ReceivedDocumentCreateSchema,
  })
  .post('/legal_entities', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LegalEntityCreate',
    response: {
      200: 'LegalEntity',
      401: t.Void(),
      403: t.Void(),
      422: LegalEntitiesModel.create_legal_entityResponse422,
    },
    detail: {
      tags: ['LegalEntities'],
      summary: 'Create a new LegalEntity',
      description: 'Create a new LegalEntity.',
      operationId: 'create_legal_entity',
    },
  })
  .get('/legal_entities/:legal_entity_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LegalEntitiesModel.get_legal_entityParams,
    response: { 200: 'LegalEntity', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['LegalEntities'],
      summary: 'Get LegalEntity',
      description: 'Get a specific LegalEntity.',
      operationId: 'get_legal_entity',
    },
  })
  .delete('/legal_entities/:legal_entity_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LegalEntitiesModel.delete_legal_entityParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['LegalEntities'],
      summary: 'Delete LegalEntity',
      description: 'Delete a specific LegalEntity.',
      operationId: 'delete_legal_entity',
    },
  })
  .patch('/legal_entities/:legal_entity_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LegalEntitiesModel.update_legal_entityParams,
    body: 'LegalEntityUpdate',
    response: {
      200: 'LegalEntity',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: LegalEntitiesModel.update_legal_entityResponse422,
    },
    detail: {
      tags: ['LegalEntities'],
      summary: 'Update LegalEntity',
      description: 'Update a specific LegalEntity.',
      operationId: 'update_legal_entity',
    },
  })
  .post('/legal_entities/:legal_entity_id/additional_tax_identifiers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LegalEntitiesModel.create_additional_tax_identifierParams,
    body: 'AdditionalTaxIdentifierCreate',
    response: {
      200: 'AdditionalTaxIdentifier',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: LegalEntitiesModel.create_additional_tax_identifierResponse422,
    },
    detail: {
      tags: ['AdditionalTaxIdentifiers'],
      summary: 'Create a new AdditionalTaxIdentifier',
      description:
        "Create a new AdditionalTaxIdentifier. An AdditionalTaxIdentifier is a seconday tax identifier that is used inside the EU when sending invoices to consumers. In that case, the VAT of the receiving country is used and if the sender has a local VAT identifier, that is used to identifiy the sender, instead of the sender's origin country VAT number. To use these identifiers, use the invoice.consumerTaxMode = true property.",
      operationId: 'create_additional_tax_identifier',
    },
  })
  .get('/legal_entities/:legal_entity_id/additional_tax_identifiers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LegalEntitiesModel.get_additional_tax_identifierParams,
    response: { 200: 'AdditionalTaxIdentifier', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['AdditionalTaxIdentifiers'],
      summary: 'Get AdditionalTaxIdentifier',
      description: 'Get an AdditionalTaxIdentifier',
      operationId: 'get_additional_tax_identifier',
    },
  })
  .delete('/legal_entities/:legal_entity_id/additional_tax_identifiers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LegalEntitiesModel.delete_additional_tax_identifierParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['AdditionalTaxIdentifiers'],
      summary: 'Delete AdditionalTaxIdentifier',
      description: 'Delete an AdditionalTaxIdentifier',
      operationId: 'delete_additional_tax_identifier',
    },
  })
  .patch(
    '/legal_entities/:legal_entity_id/additional_tax_identifiers/:id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: LegalEntitiesModel.update_additional_tax_identifierParams,
      body: 'AdditionalTaxIdentifierUpdate',
      response: { 200: 'AdditionalTaxIdentifier', 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['AdditionalTaxIdentifiers'],
        summary: 'Update AdditionalTaxIdentifier',
        description: 'Update an AdditionalTaxIdentifier',
        operationId: 'update_additional_tax_identifier',
      },
    },
  )
  .post('/legal_entities/:legal_entity_id/administrations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LegalEntitiesModel.create_administrationParams,
    body: 'AdministrationCreate',
    response: {
      200: 'Administration',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: LegalEntitiesModel.create_administrationResponse422,
    },
    detail: {
      tags: ['Administrations'],
      summary: 'Create a new Administration',
      description:
        'Deprecated. Create a new Administration. An Administration is an email destination for purchase invoices.',
      operationId: 'create_administration',
    },
  })
  .get('/legal_entities/:legal_entity_id/administrations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LegalEntitiesModel.get_administrationParams,
    response: { 200: 'Administration', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Administrations'],
      summary: 'Get Administration',
      description: 'Deprecated. Get an Administration',
      operationId: 'get_administration',
    },
  })
  .delete('/legal_entities/:legal_entity_id/administrations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LegalEntitiesModel.delete_administrationParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Administrations'],
      summary: 'Delete Administration',
      description: 'Deprecated. Delete an Administration',
      operationId: 'delete_administration',
    },
  })
  .patch('/legal_entities/:legal_entity_id/administrations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LegalEntitiesModel.update_administrationParams,
    body: 'AdministrationUpdate',
    response: { 200: 'Administration', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Administrations'],
      summary: 'Update Administration',
      description: 'Deprecated. Update an Administration',
      operationId: 'update_administration',
    },
  })
  .post('/legal_entities/:legal_entity_id/peppol_identifiers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LegalEntitiesModel.create_peppol_identifierParams,
    body: 'PeppolIdentifierCreate',
    response: {
      200: 'PeppolIdentifier',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: LegalEntitiesModel.create_peppol_identifierResponse422,
    },
    detail: {
      tags: ['PeppolIdentifiers'],
      summary: 'Create a new PeppolIdentifier',
      description:
        'Create a brand new new PeppolIdentifier. For <<_sg_singapore>>, special rules apply.',
      operationId: 'create_peppol_identifier',
    },
  })
  .delete(
    '/legal_entities/:legal_entity_id/peppol_identifiers/:superscheme/:scheme/:identifier',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: LegalEntitiesModel.delete_peppol_identifierParams,
      response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['PeppolIdentifiers'],
        summary: 'Delete PeppolIdentifier',
        description: 'Delete a PeppolIdentifier.',
        operationId: 'delete_peppol_identifier',
      },
    },
  )
  .post('/legal_entities/:legal_entity_id/received_documents', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LegalEntitiesModel.receive_documenhtParams,
    body: 'ReceivedDocumentCreate',
    response: {
      200: 'ReceivedDocument',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: LegalEntitiesModel.receive_documenhtResponse422,
    },
    detail: {
      tags: ['ReceivedDocuments'],
      summary: 'Receive a new Document',
      description: 'DEPRECATED - use new path /received_documents. Receive a new Document.',
      operationId: 'receive_documenht',
    },
  })
