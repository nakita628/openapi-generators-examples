import { Elysia, t } from 'elysia'
import { CollectionsModel } from './model'

export const collections = new Elysia()
  .get('/collections', () => { throw new Error('Not implemented') }, {
    response: { 200: CollectionsModel.allCollectionsResponse200 },
    detail: {
      tags: ['Collections'],
      summary: 'All Collections',
      description:
        'The `/collections` endpoint returns a list of all [collections](https://www.getpostman.com/docs/collections) that are accessible by you. The list includes your own collections and the collections that you have subscribed to.\n\nThe response contains an array of collection information containing the `name`, `id`, `owner` and `uid` of each collection.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'allCollections',
    },
  })
  .post('/collections', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsModel.createCollectionBody,
    response: {
      200: CollectionsModel.createCollectionResponse200,
      400: CollectionsModel.createCollectionResponse400,
    },
    detail: {
      tags: ['Collections'],
      summary: 'Create Collection',
      description:
        'This endpoint allows you to create collections using the Postman Collection v2 format. For more information about the v2 schema, check the format [here](https://schema.getpostman.com/json/collection/v2.0.0/docs/index.html).\n\nOn successful creation of the collection, the response returns the collection `name`, `id` and the `uid`.\n\nYou can also specify the context of a workspace to create a collection in directly by passing the `workspace` as a query param.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'createCollection',
    },
  })
  .post('/collections/fork/:collection_uid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.createAForkParams,
    query: CollectionsModel.createAForkQuery,
    body: CollectionsModel.createAForkBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Collections'],
      summary: 'Create a Fork',
      description:
        'This endpoint allows you to create a fork from an existing collection.\n\nOn successful creation of the collection, the response returns the collection `name`, `id`, `uid` along with `fork` information.\n\nYou can also specify the context of a workspace to fork a collection in by passing the `workspace` as a query param.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'createAFork',
    },
  })
  .post('/collections/merge', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsModel.mergeAForkBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Collections'],
      summary: 'Merge a Fork',
      description:
        'This endpoint allows you to merge a forked collection back to its destination collection.\n\nOn successful creation of the collection, the response returns the collection `name`, `id` and `uid`.\n\nYou need to specify the fork UID (as `source`) and destination collection UID (as `destination`) in the request body.\n\nOptionally, you can also specify the merge strategy as either `deleteSource` or `updateSourceWithDestination`. Following is an explanation of the merge strategies\n\n| Merge Strategy | Behaviour |\n| --- | --- |\n| deleteSource | Forked collection is deleted after merging |\n| updateSourceWithDestination | Forked collection is up to date with changes in destination collection |\n\nIf the collections cannot be merged (due to conflicts), appropriate error messages will be returned.\n\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'mergeAFork',
    },
  })
  .get('/collections/:collection_uid', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.singleCollectionParams,
    response: { 200: CollectionsModel.singleCollectionResponse200 },
    detail: {
      tags: ['Collections'],
      summary: 'Single Collection ',
      description:
        'Access the contents of a collection that is accessible to you using its unique id (`uid`).\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'singleCollection',
    },
  })
  .put('/collections/:collection_uid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.updateCollectionParams,
    body: CollectionsModel.updateCollectionBody,
    response: {
      200: CollectionsModel.updateCollectionResponse200,
      400: CollectionsModel.updateCollectionResponse400,
      403: CollectionsModel.updateCollectionResponse403,
      404: CollectionsModel.updateCollectionResponse404,
    },
    detail: {
      tags: ['Collections'],
      summary: 'Update Collection',
      description:
        'This endpoint allows you to update an existing collection using the Postman Collection v2 format. For more information about the v2 schema, check the format [here](https://schema.getpostman.com/json/collection/v2.0.0/docs/index.html).\n\nOn successful updation of the collection, the response returns the collection `name`, `id` and `uid`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.\n\nNote: Please be careful when trying to update the collection, as the existing collection will be replaced by the request body.',
      operationId: 'updateCollection',
    },
  })
  .delete('/collections/:collection_uid', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.deleteCollectionParams,
    response: {
      200: CollectionsModel.deleteCollectionResponse200,
      404: CollectionsModel.deleteCollectionResponse404,
    },
    detail: {
      tags: ['Collections'],
      summary: 'Delete Collection',
      description:
        'This endpoint allows you to delete an existing collection.\n\nOn successful deletion of the collection, the response returns the `id` and `uid`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'deleteCollection',
    },
  })
