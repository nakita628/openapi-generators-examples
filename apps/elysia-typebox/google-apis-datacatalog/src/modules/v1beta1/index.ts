import { Elysia } from 'elysia'
import {
  EmptySchema,
  GoogleCloudDatacatalogV1beta1BigQueryDateShardedSpecSchema,
  GoogleCloudDatacatalogV1beta1BigQueryTableSpecSchema,
  GoogleCloudDatacatalogV1beta1ColumnSchemaSchema,
  GoogleCloudDatacatalogV1beta1EntrySchema,
  GoogleCloudDatacatalogV1beta1EntryGroupSchema,
  GoogleCloudDatacatalogV1beta1ExportTaxonomiesResponseSchema,
  GoogleCloudDatacatalogV1beta1FieldTypeSchema,
  GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeSchema,
  GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeEnumValueSchema,
  GoogleCloudDatacatalogV1beta1GcsFileSpecSchema,
  GoogleCloudDatacatalogV1beta1GcsFilesetSpecSchema,
  GoogleCloudDatacatalogV1beta1ImportTaxonomiesRequestSchema,
  GoogleCloudDatacatalogV1beta1ImportTaxonomiesResponseSchema,
  GoogleCloudDatacatalogV1beta1InlineSourceSchema,
  GoogleCloudDatacatalogV1beta1ListEntriesResponseSchema,
  GoogleCloudDatacatalogV1beta1ListEntryGroupsResponseSchema,
  GoogleCloudDatacatalogV1beta1ListPolicyTagsResponseSchema,
  GoogleCloudDatacatalogV1beta1ListTagsResponseSchema,
  GoogleCloudDatacatalogV1beta1ListTaxonomiesResponseSchema,
  GoogleCloudDatacatalogV1beta1PolicyTagSchema,
  GoogleCloudDatacatalogV1beta1SchemaSchema,
  GoogleCloudDatacatalogV1beta1SearchCatalogRequestSchema,
  GoogleCloudDatacatalogV1beta1SearchCatalogRequestScopeSchema,
  GoogleCloudDatacatalogV1beta1SearchCatalogResponseSchema,
  GoogleCloudDatacatalogV1beta1SearchCatalogResultSchema,
  GoogleCloudDatacatalogV1beta1SerializedPolicyTagSchema,
  GoogleCloudDatacatalogV1beta1SerializedTaxonomySchema,
  GoogleCloudDatacatalogV1beta1SystemTimestampsSchema,
  GoogleCloudDatacatalogV1beta1TableSpecSchema,
  GoogleCloudDatacatalogV1beta1TagSchema,
  GoogleCloudDatacatalogV1beta1TagFieldSchema,
  GoogleCloudDatacatalogV1beta1TagFieldEnumValueSchema,
  GoogleCloudDatacatalogV1beta1TagTemplateSchema,
  GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema,
  GoogleCloudDatacatalogV1beta1TaxonomySchema,
  GoogleCloudDatacatalogV1beta1TaxonomyServiceSchema,
  GoogleCloudDatacatalogV1beta1UsageSignalSchema,
  GoogleCloudDatacatalogV1beta1UsageStatsSchema,
  GoogleCloudDatacatalogV1beta1ViewSpecSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    Empty: EmptySchema,
    GoogleCloudDatacatalogV1beta1BigQueryDateShardedSpec:
      GoogleCloudDatacatalogV1beta1BigQueryDateShardedSpecSchema,
    GoogleCloudDatacatalogV1beta1BigQueryTableSpec:
      GoogleCloudDatacatalogV1beta1BigQueryTableSpecSchema,
    GoogleCloudDatacatalogV1beta1ColumnSchema: GoogleCloudDatacatalogV1beta1ColumnSchemaSchema,
    GoogleCloudDatacatalogV1beta1Entry: GoogleCloudDatacatalogV1beta1EntrySchema,
    GoogleCloudDatacatalogV1beta1EntryGroup: GoogleCloudDatacatalogV1beta1EntryGroupSchema,
    GoogleCloudDatacatalogV1beta1ExportTaxonomiesResponse:
      GoogleCloudDatacatalogV1beta1ExportTaxonomiesResponseSchema,
    GoogleCloudDatacatalogV1beta1FieldType: GoogleCloudDatacatalogV1beta1FieldTypeSchema,
    GoogleCloudDatacatalogV1beta1FieldTypeEnumType:
      GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeSchema,
    GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeEnumValue:
      GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeEnumValueSchema,
    GoogleCloudDatacatalogV1beta1GcsFileSpec: GoogleCloudDatacatalogV1beta1GcsFileSpecSchema,
    GoogleCloudDatacatalogV1beta1GcsFilesetSpec: GoogleCloudDatacatalogV1beta1GcsFilesetSpecSchema,
    GoogleCloudDatacatalogV1beta1ImportTaxonomiesRequest:
      GoogleCloudDatacatalogV1beta1ImportTaxonomiesRequestSchema,
    GoogleCloudDatacatalogV1beta1ImportTaxonomiesResponse:
      GoogleCloudDatacatalogV1beta1ImportTaxonomiesResponseSchema,
    GoogleCloudDatacatalogV1beta1InlineSource: GoogleCloudDatacatalogV1beta1InlineSourceSchema,
    GoogleCloudDatacatalogV1beta1ListEntriesResponse:
      GoogleCloudDatacatalogV1beta1ListEntriesResponseSchema,
    GoogleCloudDatacatalogV1beta1ListEntryGroupsResponse:
      GoogleCloudDatacatalogV1beta1ListEntryGroupsResponseSchema,
    GoogleCloudDatacatalogV1beta1ListPolicyTagsResponse:
      GoogleCloudDatacatalogV1beta1ListPolicyTagsResponseSchema,
    GoogleCloudDatacatalogV1beta1ListTagsResponse:
      GoogleCloudDatacatalogV1beta1ListTagsResponseSchema,
    GoogleCloudDatacatalogV1beta1ListTaxonomiesResponse:
      GoogleCloudDatacatalogV1beta1ListTaxonomiesResponseSchema,
    GoogleCloudDatacatalogV1beta1PolicyTag: GoogleCloudDatacatalogV1beta1PolicyTagSchema,
    GoogleCloudDatacatalogV1beta1Schema: GoogleCloudDatacatalogV1beta1SchemaSchema,
    GoogleCloudDatacatalogV1beta1SearchCatalogRequest:
      GoogleCloudDatacatalogV1beta1SearchCatalogRequestSchema,
    GoogleCloudDatacatalogV1beta1SearchCatalogRequestScope:
      GoogleCloudDatacatalogV1beta1SearchCatalogRequestScopeSchema,
    GoogleCloudDatacatalogV1beta1SearchCatalogResponse:
      GoogleCloudDatacatalogV1beta1SearchCatalogResponseSchema,
    GoogleCloudDatacatalogV1beta1SearchCatalogResult:
      GoogleCloudDatacatalogV1beta1SearchCatalogResultSchema,
    GoogleCloudDatacatalogV1beta1SerializedPolicyTag:
      GoogleCloudDatacatalogV1beta1SerializedPolicyTagSchema,
    GoogleCloudDatacatalogV1beta1SerializedTaxonomy:
      GoogleCloudDatacatalogV1beta1SerializedTaxonomySchema,
    GoogleCloudDatacatalogV1beta1SystemTimestamps:
      GoogleCloudDatacatalogV1beta1SystemTimestampsSchema,
    GoogleCloudDatacatalogV1beta1TableSpec: GoogleCloudDatacatalogV1beta1TableSpecSchema,
    GoogleCloudDatacatalogV1beta1Tag: GoogleCloudDatacatalogV1beta1TagSchema,
    GoogleCloudDatacatalogV1beta1TagField: GoogleCloudDatacatalogV1beta1TagFieldSchema,
    GoogleCloudDatacatalogV1beta1TagFieldEnumValue:
      GoogleCloudDatacatalogV1beta1TagFieldEnumValueSchema,
    GoogleCloudDatacatalogV1beta1TagTemplate: GoogleCloudDatacatalogV1beta1TagTemplateSchema,
    GoogleCloudDatacatalogV1beta1TagTemplateField:
      GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema,
    GoogleCloudDatacatalogV1beta1Taxonomy: GoogleCloudDatacatalogV1beta1TaxonomySchema,
    GoogleCloudDatacatalogV1beta1TaxonomyService:
      GoogleCloudDatacatalogV1beta1TaxonomyServiceSchema,
    GoogleCloudDatacatalogV1beta1UsageSignal: GoogleCloudDatacatalogV1beta1UsageSignalSchema,
    GoogleCloudDatacatalogV1beta1UsageStats: GoogleCloudDatacatalogV1beta1UsageStatsSchema,
    GoogleCloudDatacatalogV1beta1ViewSpec: GoogleCloudDatacatalogV1beta1ViewSpecSchema,
  })
  .post('/v1beta1/catalog:search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.datacatalogCatalogSearchQuery,
    body: 'GoogleCloudDatacatalogV1beta1SearchCatalogRequest',
    response: { 200: 'GoogleCloudDatacatalogV1beta1SearchCatalogResponse' },
    detail: {
      tags: ['catalog'],
      description:
        'Searches Data Catalog for multiple resources like entries, tags that match a query. This is a custom method (https://cloud.google.com/apis/design/custom_methods) and does not return the complete resource, only the resource identifier and high level fields. Clients can subsequently call `Get` methods. Note that Data Catalog search queries do not guarantee full recall. Query results that match your query may not be returned, even in subsequent result pages. Also note that results returned (and not returned) can vary across repeated search queries. See [Data Catalog Search Syntax](https://cloud.google.com/data-catalog/docs/how-to/search-reference) for more information.',
      operationId: 'datacatalog.catalog.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/entries:lookup', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.datacatalogEntriesLookupQuery,
    response: { 200: 'GoogleCloudDatacatalogV1beta1Entry' },
    detail: {
      tags: ['entries'],
      description:
        'Get an entry by target resource name. This method allows clients to use the resource name from the source Google Cloud Platform service to get the Data Catalog Entry.',
      operationId: 'datacatalog.entries.lookup',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datacatalogProjectsLocationsTaxonomiesPolicyTagsGetParams,
    query: V1beta1Model.datacatalogProjectsLocationsTaxonomiesPolicyTagsGetQuery,
    response: { 200: 'GoogleCloudDatacatalogV1beta1PolicyTag' },
    detail: {
      tags: ['projects'],
      description: 'Gets a policy tag.',
      operationId: 'datacatalog.projects.locations.taxonomies.policyTags.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datacatalogProjectsLocationsTaxonomiesPolicyTagsDeleteParams,
    query: V1beta1Model.datacatalogProjectsLocationsTaxonomiesPolicyTagsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes a policy tag. Also deletes all of its descendant policy tags.',
      operationId: 'datacatalog.projects.locations.taxonomies.policyTags.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datacatalogProjectsLocationsTaxonomiesPolicyTagsPatchParams,
    query: V1beta1Model.datacatalogProjectsLocationsTaxonomiesPolicyTagsPatchQuery,
    body: 'GoogleCloudDatacatalogV1beta1PolicyTag',
    response: { 200: 'GoogleCloudDatacatalogV1beta1PolicyTag' },
    detail: {
      tags: ['projects'],
      description: 'Updates a policy tag.',
      operationId: 'datacatalog.projects.locations.taxonomies.policyTags.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/entries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datacatalogProjectsLocationsEntryGroupsEntriesListParams,
    query: V1beta1Model.datacatalogProjectsLocationsEntryGroupsEntriesListQuery,
    response: { 200: 'GoogleCloudDatacatalogV1beta1ListEntriesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists entries.',
      operationId: 'datacatalog.projects.locations.entryGroups.entries.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/entries', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datacatalogProjectsLocationsEntryGroupsEntriesCreateParams,
    query: V1beta1Model.datacatalogProjectsLocationsEntryGroupsEntriesCreateQuery,
    body: 'GoogleCloudDatacatalogV1beta1Entry',
    response: { 200: 'GoogleCloudDatacatalogV1beta1Entry' },
    detail: {
      tags: ['projects'],
      description:
        "Creates an entry. Only entries of 'FILESET' type or user-specified type can be created. Users should enable the Data Catalog API in the project identified by the `parent` parameter (see [Data Catalog Resource Project] (https://cloud.google.com/data-catalog/docs/concepts/resource-project) for more information). A maximum of 100,000 entries may be created per entry group.",
      operationId: 'datacatalog.projects.locations.entryGroups.entries.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/entryGroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datacatalogProjectsLocationsEntryGroupsListParams,
    query: V1beta1Model.datacatalogProjectsLocationsEntryGroupsListQuery,
    response: { 200: 'GoogleCloudDatacatalogV1beta1ListEntryGroupsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists entry groups.',
      operationId: 'datacatalog.projects.locations.entryGroups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/entryGroups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datacatalogProjectsLocationsEntryGroupsCreateParams,
    query: V1beta1Model.datacatalogProjectsLocationsEntryGroupsCreateQuery,
    body: 'GoogleCloudDatacatalogV1beta1EntryGroup',
    response: { 200: 'GoogleCloudDatacatalogV1beta1EntryGroup' },
    detail: {
      tags: ['projects'],
      description:
        'A maximum of 10,000 entry groups may be created per organization across all locations. Users should enable the Data Catalog API in the project identified by the `parent` parameter (see [Data Catalog Resource Project] (https://cloud.google.com/data-catalog/docs/concepts/resource-project) for more information).',
      operationId: 'datacatalog.projects.locations.entryGroups.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/fields', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datacatalogProjectsLocationsTagTemplatesFieldsCreateParams,
    query: V1beta1Model.datacatalogProjectsLocationsTagTemplatesFieldsCreateQuery,
    body: 'GoogleCloudDatacatalogV1beta1TagTemplateField',
    response: { 200: 'GoogleCloudDatacatalogV1beta1TagTemplateField' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a field in a tag template. The user should enable the Data Catalog API in the project identified by the `parent` parameter (see [Data Catalog Resource Project](https://cloud.google.com/data-catalog/docs/concepts/resource-project) for more information).',
      operationId: 'datacatalog.projects.locations.tagTemplates.fields.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/policyTags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datacatalogProjectsLocationsTaxonomiesPolicyTagsListParams,
    query: V1beta1Model.datacatalogProjectsLocationsTaxonomiesPolicyTagsListQuery,
    response: { 200: 'GoogleCloudDatacatalogV1beta1ListPolicyTagsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all policy tags in a taxonomy.',
      operationId: 'datacatalog.projects.locations.taxonomies.policyTags.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/policyTags', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datacatalogProjectsLocationsTaxonomiesPolicyTagsCreateParams,
    query: V1beta1Model.datacatalogProjectsLocationsTaxonomiesPolicyTagsCreateQuery,
    body: 'GoogleCloudDatacatalogV1beta1PolicyTag',
    response: { 200: 'GoogleCloudDatacatalogV1beta1PolicyTag' },
    detail: {
      tags: ['projects'],
      description: 'Creates a policy tag in the specified taxonomy.',
      operationId: 'datacatalog.projects.locations.taxonomies.policyTags.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/tagTemplates', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datacatalogProjectsLocationsTagTemplatesCreateParams,
    query: V1beta1Model.datacatalogProjectsLocationsTagTemplatesCreateQuery,
    body: 'GoogleCloudDatacatalogV1beta1TagTemplate',
    response: { 200: 'GoogleCloudDatacatalogV1beta1TagTemplate' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a tag template. The user should enable the Data Catalog API in the project identified by the `parent` parameter (see [Data Catalog Resource Project](https://cloud.google.com/data-catalog/docs/concepts/resource-project) for more information).',
      operationId: 'datacatalog.projects.locations.tagTemplates.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/tags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datacatalogProjectsLocationsEntryGroupsTagsListParams,
    query: V1beta1Model.datacatalogProjectsLocationsEntryGroupsTagsListQuery,
    response: { 200: 'GoogleCloudDatacatalogV1beta1ListTagsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists tags assigned to an Entry. The columns in the response are lowercased.',
      operationId: 'datacatalog.projects.locations.entryGroups.tags.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/tags', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datacatalogProjectsLocationsEntryGroupsTagsCreateParams,
    query: V1beta1Model.datacatalogProjectsLocationsEntryGroupsTagsCreateQuery,
    body: 'GoogleCloudDatacatalogV1beta1Tag',
    response: { 200: 'GoogleCloudDatacatalogV1beta1Tag' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a tag on an Entry. Note: The project identified by the `parent` parameter for the [tag](https://cloud.google.com/data-catalog/docs/reference/rest/v1beta1/projects.locations.entryGroups.entries.tags/create#path-parameters) and the [tag template](https://cloud.google.com/data-catalog/docs/reference/rest/v1beta1/projects.locations.tagTemplates/create#path-parameters) used to create the tag must be from the same organization.',
      operationId: 'datacatalog.projects.locations.entryGroups.tags.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/taxonomies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datacatalogProjectsLocationsTaxonomiesListParams,
    query: V1beta1Model.datacatalogProjectsLocationsTaxonomiesListQuery,
    response: { 200: 'GoogleCloudDatacatalogV1beta1ListTaxonomiesResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists all taxonomies in a project in a particular location that the caller has permission to view.',
      operationId: 'datacatalog.projects.locations.taxonomies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/taxonomies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datacatalogProjectsLocationsTaxonomiesCreateParams,
    query: V1beta1Model.datacatalogProjectsLocationsTaxonomiesCreateQuery,
    body: 'GoogleCloudDatacatalogV1beta1Taxonomy',
    response: { 200: 'GoogleCloudDatacatalogV1beta1Taxonomy' },
    detail: {
      tags: ['projects'],
      description: 'Creates a taxonomy in the specified project.',
      operationId: 'datacatalog.projects.locations.taxonomies.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/taxonomies:export', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datacatalogProjectsLocationsTaxonomiesExportParams,
    query: V1beta1Model.datacatalogProjectsLocationsTaxonomiesExportQuery,
    response: { 200: 'GoogleCloudDatacatalogV1beta1ExportTaxonomiesResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Exports all taxonomies and their policy tags in a project. This method generates SerializedTaxonomy protos with nested policy tags that can be used as an input for future ImportTaxonomies calls.',
      operationId: 'datacatalog.projects.locations.taxonomies.export',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/taxonomies:import', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datacatalogProjectsLocationsTaxonomiesImportParams,
    query: V1beta1Model.datacatalogProjectsLocationsTaxonomiesImportQuery,
    body: 'GoogleCloudDatacatalogV1beta1ImportTaxonomiesRequest',
    response: { 200: 'GoogleCloudDatacatalogV1beta1ImportTaxonomiesResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Imports all taxonomies and their policy tags to a project as new taxonomies. This method provides a bulk taxonomy / policy tag creation using nested proto structure.',
      operationId: 'datacatalog.projects.locations.taxonomies.import',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
