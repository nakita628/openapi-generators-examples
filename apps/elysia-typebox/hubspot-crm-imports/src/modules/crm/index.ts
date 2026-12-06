import { Elysia, t } from 'elysia'
import {
  ActionResponseSchema,
  CollectionResponsePublicImportErrorForwardPagingSchema,
  CollectionResponsePublicImportResponseForwardPagingSchema,
  ForwardPagingSchema,
  ImportRowCoreSchema,
  ImportTemplateSchema,
  MaskedSubstringSchema,
  MaskedSubstringsSchema,
  NextPageSchema,
  PropertyValueSchema,
  PublicImportErrorSchema,
  PublicImportMetadataSchema,
  PublicImportResponseSchema,
  PublicObjectListRecordSchema,
} from '../../components/schemas'
import { CrmModel } from './model'

export const crm = new Elysia()
  .model({
    ActionResponse: ActionResponseSchema,
    CollectionResponsePublicImportErrorForwardPaging:
      CollectionResponsePublicImportErrorForwardPagingSchema,
    CollectionResponsePublicImportResponseForwardPaging:
      CollectionResponsePublicImportResponseForwardPagingSchema,
    ForwardPaging: ForwardPagingSchema,
    ImportRowCore: ImportRowCoreSchema,
    ImportTemplate: ImportTemplateSchema,
    MaskedSubstring: MaskedSubstringSchema,
    MaskedSubstrings: MaskedSubstringsSchema,
    NextPage: NextPageSchema,
    PropertyValue: PropertyValueSchema,
    PublicImportError: PublicImportErrorSchema,
    PublicImportMetadata: PublicImportMetadataSchema,
    PublicImportResponse: PublicImportResponseSchema,
    PublicObjectListRecord: PublicObjectListRecordSchema,
  })
  .get('/crm/imports/2026-09', ({ query }) => { throw new Error('Not implemented') }, {
    query: CrmModel.getCrmImports202609CrmImportsV3Query,
    response: { 200: 'CollectionResponsePublicImportResponseForwardPaging', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'List Imports',
      description:
        'Retrieve a list of imports in your HubSpot account. This endpoint allows you to view the imports that have been processed, providing details about each import. It supports pagination to navigate through large sets of import data.',
      operationId: 'get-/crm/imports/2026-09_/crm/imports/v3',
      security: [
        { oauth2: ['crm.objects.contacts.import'] },
        { oauth2: ['crm.import'] },
        { oauth2: ['crm.objects.companies.import'] },
        { oauth2: ['crm.objects.deals.import'] },
      ],
    },
  })
  .post('/crm/imports/2026-09', ({ body }) => { throw new Error('Not implemented') }, {
    body: CrmModel.postCrmImports202609CrmImportsV3Body,
    response: { 200: 'PublicImportResponse', default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Create Import',
      description:
        'Create a new import in your HubSpot account by uploading files and specifying import settings. This endpoint allows you to initiate the import process by providing the necessary files and configuration details.',
      operationId: 'post-/crm/imports/2026-09_/crm/imports/v3',
      security: [{ oauth2: ['crm.import'] }],
    },
  })
  .get('/crm/imports/2026-09/:importId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.getCrmImports202609ImportIdCrmImportsV3ImportIdParams,
    response: { 200: 'PublicImportResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Get the information on any import',
      description: 'A complete summary of an import record, including any updates.',
      operationId: 'get-/crm/imports/2026-09/{importId}_/crm/imports/v3/{importId}',
      security: [
        { oauth2: ['crm.objects.contacts.import'] },
        { oauth2: ['crm.import'] },
        { oauth2: ['crm.objects.companies.import'] },
        { oauth2: ['crm.objects.deals.import'] },
      ],
    },
  })
  .post('/crm/imports/2026-09/:importId/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.postCrmImports202609ImportIdCancelCrmImportsV3ImportIdCancelParams,
    response: { 200: 'ActionResponse', default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Cancel an active import',
      description: 'This allows a developer to cancel an active import.',
      operationId: 'post-/crm/imports/2026-09/{importId}/cancel_/crm/imports/v3/{importId}/cancel',
      security: [{ oauth2: ['crm.import'] }],
    },
  })
  .get('/crm/imports/2026-09/:importId/errors', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CrmModel.getCrmImports202609ImportIdErrorsCrmImportsV3ImportIdErrorsParams,
    query: CrmModel.getCrmImports202609ImportIdErrorsCrmImportsV3ImportIdErrorsQuery,
    response: { 200: 'CollectionResponsePublicImportErrorForwardPaging', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve errors for a specific import',
      description:
        'Retrieves detailed error records for a specific import operation, enabling you to identify and troubleshoot records that failed during processing.',
      operationId: 'get-/crm/imports/2026-09/{importId}/errors_/crm/imports/v3/{importId}/errors',
      security: [
        { oauth2: ['crm.objects.contacts.import'] },
        { oauth2: ['crm.import'] },
        { oauth2: ['crm.objects.companies.import'] },
        { oauth2: ['crm.objects.deals.import'] },
      ],
    },
  })
