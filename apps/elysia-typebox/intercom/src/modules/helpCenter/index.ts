import { Elysia } from 'elysia'
import {
  CollectionSchema,
  CollectionListSchema,
  CreateCollectionRequestSchema,
  CreateHelpCenterRedirectRequestSchema,
  DeletedCollectionObjectSchema,
  DeletedHelpCenterRedirectObjectSchema,
  ErrorSchema,
  GroupContentSchema,
  GroupTranslatedContentSchema,
  HelpCenterSchema,
  HelpCenterListSchema,
  HelpCenterRedirectSchema,
  HelpCenterRedirectListSchema,
  PagesLinkSchema,
  UpdateCollectionRequestSchema,
} from '../../components/schemas'
import { HelpCenterModel } from './model'

export const helpCenter = new Elysia()
  .model({
    Collection: CollectionSchema,
    CollectionList: CollectionListSchema,
    CreateCollectionRequest: CreateCollectionRequestSchema,
    CreateHelpCenterRedirectRequest: CreateHelpCenterRedirectRequestSchema,
    DeletedCollectionObject: DeletedCollectionObjectSchema,
    DeletedHelpCenterRedirectObject: DeletedHelpCenterRedirectObjectSchema,
    Error: ErrorSchema,
    GroupContent: GroupContentSchema,
    GroupTranslatedContent: GroupTranslatedContentSchema,
    HelpCenter: HelpCenterSchema,
    HelpCenterList: HelpCenterListSchema,
    HelpCenterRedirect: HelpCenterRedirectSchema,
    HelpCenterRedirectList: HelpCenterRedirectListSchema,
    PagesLink: PagesLinkSchema,
    UpdateCollectionRequest: UpdateCollectionRequestSchema,
  })
  .get('/help_center/help_centers/:help_center_id/redirects', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: HelpCenterModel.listHelpCenterRedirectsParams,
    query: HelpCenterModel.listHelpCenterRedirectsQuery,
    headers: HelpCenterModel.listHelpCenterRedirectsHeaders,
    response: { 200: 'HelpCenterRedirectList', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Help Center'],
      summary: 'List all redirects for a help center',
      description:
        'You can fetch a list of all URL redirects for a help center by making a GET request to `https://api.intercom.io/help_center/help_centers/{help_center_id}/redirects`.\n\nRedirects are returned in ascending alphabetical order of `from_url`.\n\nRequires the `read_help_center_redirects_scope` OAuth scope.\n',
      operationId: 'listHelpCenterRedirects',
    },
  })
  .post('/help_center/help_centers/:help_center_id/redirects', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: HelpCenterModel.createHelpCenterRedirectParams,
    headers: HelpCenterModel.createHelpCenterRedirectHeaders,
    body: 'CreateHelpCenterRedirectRequest',
    response: {
      200: 'HelpCenterRedirect',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      422: 'Error',
    },
    detail: {
      tags: ['Help Center'],
      summary: 'Create a redirect',
      description:
        'You can create a new URL redirect by making a POST request to `https://api.intercom.io/help_center/help_centers/{help_center_id}/redirects`.\n\nRequires the `read_write_help_center_redirects_scope` OAuth scope.\n',
      operationId: 'createHelpCenterRedirect',
    },
  })
  .get('/help_center/help_centers/:help_center_id/redirects/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: HelpCenterModel.retrieveHelpCenterRedirectParams,
    headers: HelpCenterModel.retrieveHelpCenterRedirectHeaders,
    response: { 200: 'HelpCenterRedirect', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Help Center'],
      summary: 'Retrieve a redirect',
      description:
        'You can fetch the details of a single redirect by making a GET request to `https://api.intercom.io/help_center/help_centers/{help_center_id}/redirects/{id}`.\n\nRequires the `read_help_center_redirects_scope` OAuth scope.\n',
      operationId: 'retrieveHelpCenterRedirect',
    },
  })
  .delete('/help_center/help_centers/:help_center_id/redirects/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: HelpCenterModel.deleteHelpCenterRedirectParams,
    headers: HelpCenterModel.deleteHelpCenterRedirectHeaders,
    response: { 200: 'DeletedHelpCenterRedirectObject', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Help Center'],
      summary: 'Delete a redirect',
      description:
        'You can delete a single redirect by making a DELETE request to `https://api.intercom.io/help_center/help_centers/{help_center_id}/redirects/{id}`.\n\nRequires the `read_write_help_center_redirects_scope` OAuth scope.\n',
      operationId: 'deleteHelpCenterRedirect',
    },
  })
  .get('/help_center/collections', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: HelpCenterModel.listAllCollectionsQuery,
    headers: HelpCenterModel.listAllCollectionsHeaders,
    response: { 200: 'CollectionList', 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Help Center'],
      summary: 'List all collections',
      description:
        'You can fetch a list of all collections by making a GET request to `https://api.intercom.io/help_center/collections`.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n',
      operationId: 'listAllCollections',
    },
  })
  .post('/help_center/collections', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: HelpCenterModel.createCollectionHeaders,
    body: 'CreateCollectionRequest',
    response: { 200: 'Collection', 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Help Center'],
      summary: 'Create a collection',
      description:
        'You can create a new collection by making a POST request to `https://api.intercom.io/help_center/collections`.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n',
      operationId: 'createCollection',
    },
  })
  .get('/help_center/collections/:collection_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: HelpCenterModel.retrieveCollectionParams,
    headers: HelpCenterModel.retrieveCollectionHeaders,
    response: { 200: 'Collection', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Help Center'],
      summary: 'Retrieve a collection',
      description:
        'You can fetch the details of a single collection by making a GET request to `https://api.intercom.io/help_center/collections/<id>`.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n',
      operationId: 'retrieveCollection',
    },
  })
  .put('/help_center/collections/:collection_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: HelpCenterModel.updateCollectionParams,
    headers: HelpCenterModel.updateCollectionHeaders,
    body: 'UpdateCollectionRequest',
    response: { 200: 'Collection', 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Help Center'],
      summary: 'Update a collection',
      description:
        "You can update the details of a single collection by making a PUT request to `https://api.intercom.io/help_center/collections/<id>`.\n\n`help_center_id` is checked but never applied. It must match the help center of the collection's articles and sub-collections, or the request returns a `400`. A collection with no content rejects any `help_center_id`, so leave it out. Moving a collection to another help center isn't supported.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n",
      operationId: 'updateCollection',
    },
  })
  .delete('/help_center/collections/:collection_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: HelpCenterModel.deleteCollectionParams,
    headers: HelpCenterModel.deleteCollectionHeaders,
    response: { 200: 'DeletedCollectionObject', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Help Center'],
      summary: 'Delete a collection',
      description:
        'You can delete a single collection by making a DELETE request to `https://api.intercom.io/help_center/collections/<id>`.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      operationId: 'deleteCollection',
    },
  })
  .get('/help_center/help_centers/:help_center_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: HelpCenterModel.retrieveHelpCenterParams,
    headers: HelpCenterModel.retrieveHelpCenterHeaders,
    response: { 200: 'HelpCenter', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Help Center'],
      summary: 'Retrieve a Help Center',
      description:
        'You can fetch the details of a single Help Center by making a GET request to `https://api.intercom.io/help_center/help_centers/<id>`.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n',
      operationId: 'retrieveHelpCenter',
    },
  })
  .get('/help_center/help_centers', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: HelpCenterModel.listHelpCentersHeaders,
    response: { 200: 'HelpCenterList', 401: 'Error' },
    detail: {
      tags: ['Help Center'],
      summary: 'List all Help Centers',
      description:
        'You can list all Help Centers by making a GET request to `https://api.intercom.io/help_center/help_centers`.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n',
      operationId: 'listHelpCenters',
    },
  })
