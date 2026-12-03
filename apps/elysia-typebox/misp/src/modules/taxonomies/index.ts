import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  ExtendedTaxonomyEntrySchema,
  NotFoundApiErrorSchema,
  OrganisationIdSchema,
  RoleIdSchema,
  ServerIdSchema,
  TagNameSchema,
  TaxonomySchema,
  TaxonomyDescriptionSchema,
  TaxonomyEntrySchema,
  TaxonomyEntryExportSchema,
  TaxonomyIdSchema,
  TaxonomyNamespaceSchema,
  TaxonomyPredicateExpandedSchema,
  TaxonomyPredicateExportSchema,
  TaxonomyPredicateValueSchema,
  TaxonomyValueExportSchema,
  TaxonomyVersionSchema,
  TimestampSchema,
  UnauthorizedApiErrorSchema,
  UserIdSchema,
  UserNoIdSchema,
} from '../../components/schemas'
import { TaxonomiesModel } from './model'

export const taxonomies = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    ExtendedTaxonomyEntry: ExtendedTaxonomyEntrySchema,
    NotFoundApiError: NotFoundApiErrorSchema,
    OrganisationId: OrganisationIdSchema,
    RoleId: RoleIdSchema,
    ServerId: ServerIdSchema,
    TagName: TagNameSchema,
    Taxonomy: TaxonomySchema,
    TaxonomyDescription: TaxonomyDescriptionSchema,
    TaxonomyEntry: TaxonomyEntrySchema,
    TaxonomyEntryExport: TaxonomyEntryExportSchema,
    TaxonomyId: TaxonomyIdSchema,
    TaxonomyNamespace: TaxonomyNamespaceSchema,
    TaxonomyPredicateExpanded: TaxonomyPredicateExpandedSchema,
    TaxonomyPredicateExport: TaxonomyPredicateExportSchema,
    TaxonomyPredicateValue: TaxonomyPredicateValueSchema,
    TaxonomyValueExport: TaxonomyValueExportSchema,
    TaxonomyVersion: TaxonomyVersionSchema,
    Timestamp: TimestampSchema,
    UnauthorizedApiError: UnauthorizedApiErrorSchema,
    UserId: UserIdSchema,
    UserNoId: UserNoIdSchema,
  })
  .get('/taxonomies', () => { throw new Error('Not implemented') }, {
    response: {
      200: TaxonomiesModel.getTaxonomiesResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Taxonomies'], summary: 'Get taxonomies', operationId: 'getTaxonomies' },
  })
  .get('/taxonomies/view/:taxonomyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TaxonomiesModel.getTaxonomyByIdParams,
    response: {
      200: TaxonomiesModel.getTaxonomyByIdResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Taxonomies'],
      summary: 'Get a taxonomy by ID',
      operationId: 'getTaxonomyById',
    },
  })
  .post('/taxonomies/enable/:taxonomyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TaxonomiesModel.enableTaxonomyParams,
    response: {
      200: TaxonomiesModel.enableTaxonomyResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Taxonomies'], summary: 'Enable taxonomy', operationId: 'enableTaxonomy' },
  })
  .post('/taxonomies/disable/:taxonomyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TaxonomiesModel.disableTaxonomyParams,
    response: {
      200: TaxonomiesModel.disableTaxonomyResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Taxonomies'], summary: 'Disable taxonomy', operationId: 'disableTaxonomy' },
  })
  .post('/taxonomies/update', () => { throw new Error('Not implemented') }, {
    response: {
      200: TaxonomiesModel.updateTaxonomiesResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Taxonomies'], summary: 'Update taxonomies', operationId: 'updateTaxonomies' },
  })
  .get('/taxonomies/taxonomy_tags/:taxonomyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TaxonomiesModel.getTaxonomyTagsParams,
    response: {
      200: TaxonomiesModel.getTaxonomyTagsResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Taxonomies'],
      summary: 'Get a taxonomy extended with tags used in events and attributes.',
      operationId: 'getTaxonomyTags',
    },
  })
  .get('/taxonomies/export/:taxonomyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TaxonomiesModel.exportTaxonomyParams,
    response: {
      200: TaxonomiesModel.exportTaxonomyResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Taxonomies'], summary: 'Export taxonomy.', operationId: 'exportTaxonomy' },
  })
