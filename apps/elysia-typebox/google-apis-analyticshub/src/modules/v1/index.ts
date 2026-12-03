import { Elysia } from 'elysia'
import {
  BigQueryDatasetSourceSchema,
  DataExchangeSchema,
  DataProviderSchema,
  EmptySchema,
  ListDataExchangesResponseSchema,
  ListListingsResponseSchema,
  ListOrgDataExchangesResponseSchema,
  ListingSchema,
  PublisherSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    BigQueryDatasetSource: BigQueryDatasetSourceSchema,
    DataExchange: DataExchangeSchema,
    DataProvider: DataProviderSchema,
    Empty: EmptySchema,
    ListDataExchangesResponse: ListDataExchangesResponseSchema,
    ListListingsResponse: ListListingsResponseSchema,
    ListOrgDataExchangesResponse: ListOrgDataExchangesResponseSchema,
    Listing: ListingSchema,
    Publisher: PublisherSchema,
  })
  .get('/v1/:organization', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.analyticshubProjectsLocationsDataExchangesListingsGetParams,
    query: V1Model.analyticshubProjectsLocationsDataExchangesListingsGetQuery,
    response: { 200: 'Listing' },
    detail: {
      tags: ['projects'],
      description: 'Gets the details of a listing.',
      operationId: 'analyticshub.projects.locations.dataExchanges.listings.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:organization', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.analyticshubProjectsLocationsDataExchangesListingsDeleteParams,
    query: V1Model.analyticshubProjectsLocationsDataExchangesListingsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes a listing.',
      operationId: 'analyticshub.projects.locations.dataExchanges.listings.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:organization', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.analyticshubProjectsLocationsDataExchangesListingsPatchParams,
    query: V1Model.analyticshubProjectsLocationsDataExchangesListingsPatchQuery,
    body: 'Listing',
    response: { 200: 'Listing' },
    detail: {
      tags: ['projects'],
      description: 'Updates an existing listing.',
      operationId: 'analyticshub.projects.locations.dataExchanges.listings.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:organization/dataExchanges', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.analyticshubOrganizationsLocationsDataExchangesListParams,
    query: V1Model.analyticshubOrganizationsLocationsDataExchangesListQuery,
    response: { 200: 'ListOrgDataExchangesResponse' },
    detail: {
      tags: ['organizations'],
      description: 'Lists all data exchanges from projects in a given organization and location.',
      operationId: 'analyticshub.organizations.locations.dataExchanges.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:organization/dataExchanges', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.analyticshubProjectsLocationsDataExchangesListParams,
    query: V1Model.analyticshubProjectsLocationsDataExchangesListQuery,
    response: { 200: 'ListDataExchangesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all data exchanges in a given project and location.',
      operationId: 'analyticshub.projects.locations.dataExchanges.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:organization/dataExchanges', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.analyticshubProjectsLocationsDataExchangesCreateParams,
    query: V1Model.analyticshubProjectsLocationsDataExchangesCreateQuery,
    body: 'DataExchange',
    response: { 200: 'DataExchange' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new data exchange.',
      operationId: 'analyticshub.projects.locations.dataExchanges.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:organization/listings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.analyticshubProjectsLocationsDataExchangesListingsListParams,
    query: V1Model.analyticshubProjectsLocationsDataExchangesListingsListQuery,
    response: { 200: 'ListListingsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all listings in a given project and location.',
      operationId: 'analyticshub.projects.locations.dataExchanges.listings.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:organization/listings', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.analyticshubProjectsLocationsDataExchangesListingsCreateParams,
    query: V1Model.analyticshubProjectsLocationsDataExchangesListingsCreateQuery,
    body: 'Listing',
    response: { 200: 'Listing' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new listing.',
      operationId: 'analyticshub.projects.locations.dataExchanges.listings.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
