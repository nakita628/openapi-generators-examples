import { Elysia, t } from 'elysia'
import { CollectionsModel } from './model'

export const collections = new Elysia()
  .get('/collections', ({ query }) => { throw new Error('Not implemented') }, {
    query: CollectionsModel.listCollectionsQuery,
    response: {
      200: CollectionsModel.listCollectionsResponse200,
      default: CollectionsModel.listCollectionsResponsedefault,
    },
    detail: {
      tags: ['Capabilities'],
      summary: 'List the avialable collections from the service',
      operationId: 'listCollections',
    },
  })
  .get('/collections/:collectionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.getQueriesParams,
    response: { 200: CollectionsModel.getQueriesResponse200, default: t.Void() },
    detail: {
      tags: ['Collection metadata'],
      summary: 'List query types supported by the collection',
      description:
        'This will provide information about the query types that are supported by the chosen collection Use content negotiation to request HTML or JSON',
      operationId: 'getQueries',
    },
  })
  .get('/collections/:collectionId/position', ({ query }) => { throw new Error('Not implemented') }, {
    query: CollectionsModel.GetDataForPointQuery,
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Collection data queries'],
      summary: 'Query end point for position queries  of collection {collectionId}',
      description: 'Query end point for position queries',
      operationId: 'GetDataForPoint',
    },
  })
  .post('/collections/:collectionId/position', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsModel.PostDataForPointBody,
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Collection data queries'],
      summary: 'Query end point for position queries  of collection {collectionId}',
      description: 'Query end point for position queries',
      operationId: 'PostDataForPoint',
    },
  })
  .get('/collections/:collectionId/radius', ({ query }) => { throw new Error('Not implemented') }, {
    query: CollectionsModel.GetDataForRadiusQuery,
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Collection data queries'],
      summary: 'Query end point for radius queries  of collection {collectionId}',
      description:
        'Query end point for to return values within a defined radius of a point queries',
      operationId: 'GetDataForRadius',
    },
  })
  .post('/collections/:collectionId/radius', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsModel.PostDataForRadiusBody,
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Collection data queries'],
      summary: 'Query end point for radius queries  of collection {collectionId}',
      description:
        'Query end point for to return values within a defined radius of a point queries',
      operationId: 'PostDataForRadius',
    },
  })
  .get('/collections/:collectionId/area', ({ query }) => { throw new Error('Not implemented') }, {
    query: CollectionsModel.GetDataForAreaQuery,
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: CollectionsModel.GetDataForAreaResponse400,
      404: CollectionsModel.GetDataForAreaResponse404,
      413: CollectionsModel.GetDataForAreaResponse413,
      default: t.Void(),
    },
    detail: {
      tags: ['Collection data queries'],
      summary:
        'Query end point for area queries  of collection {collectionId} defined by a polygon',
      description: 'Return the data values for the data area defined by the query parameters',
      operationId: 'GetDataForArea',
    },
  })
  .post('/collections/:collectionId/area', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsModel.PostDataForAreaBody,
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Collection data queries'],
      summary:
        'Query end point for area queries  of collection {collectionId} defined by a polygon',
      description: 'Return the data values for the data area defined by the query parameters',
      operationId: 'PostDataForArea',
    },
  })
  .get('/collections/:collectionId/cube', ({ query }) => { throw new Error('Not implemented') }, {
    query: CollectionsModel.GetDataForCubeQuery,
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Collection data queries'],
      summary: 'Query end point for Cube queries  of collection {collectionId} defined by a cube',
      description: 'Return the data values for the data Cube defined by the query parameters',
      operationId: 'GetDataForCube',
    },
  })
  .post('/collections/:collectionId/cube', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsModel.PostDataForCubeBody,
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Collection data queries'],
      summary: 'Query end point for Cube queries  of collection {collectionId} defined by a cube',
      description: 'Return the data values for the data Cube defined by the query parameters',
      operationId: 'PostDataForCube',
    },
  })
  .get('/collections/:collectionId/trajectory', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Collection data queries'],
      summary:
        'Query end point for trajectory queries  of collection {collectionId} defined by a wkt linestring and a iso8601 time period',
      description: 'Return the data values for the data Polygon defined by the query parameters',
      operationId: 'GetDataForTrajectory',
    },
  })
  .post('/collections/:collectionId/trajectory', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsModel.PostDataForTrajectoryBody,
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Collection data queries'],
      summary:
        'Query end point for trajectory queries  of collection {collectionId} defined by a wkt linestring and a iso8601 time period',
      description: 'Return the data values for the data Polygon defined by the query parameters',
      operationId: 'PostDataForTrajectory',
    },
  })
  .get('/collections/:collectionId/corridor', ({ query }) => { throw new Error('Not implemented') }, {
    query: CollectionsModel.GetDataForCorridorQuery,
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Collection data queries'],
      summary:
        'Query end point for Corridor queries  of collection {collectionId} defined by a polygon',
      description: 'Return the data values for the Corridor defined by the query parameters',
      operationId: 'GetDataForCorridor',
    },
  })
  .post('/collections/:collectionId/corridor', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsModel.PostDataForCorridorBody,
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Collection data queries'],
      summary:
        'Query end point for Corridor queries  of collection {collectionId} defined by a polygon',
      description: 'Return the data values for the Corridor defined by the query parameters',
      operationId: 'PostDataForCorridor',
    },
  })
  .get('/collections/:collectionId/items', () => { throw new Error('Not implemented') }, {
    response: {
      200: CollectionsModel.ListDataItemsResponse200,
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Collection data queries'],
      summary: 'List available items',
      description: 'List the items available in the collection accessible via a unique identifier',
      operationId: 'ListDataItems',
    },
  })
  .post('/collections/:collectionId/items', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsModel.PostListDataItemsBody,
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Collection data queries'],
      summary: 'List available items',
      description: 'List the items available in the collection accessible via a unique identifier',
      operationId: 'PostListDataItems',
    },
  })
  .get('/collections/:collectionId/items/:itemId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.GetDataForItemParams,
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Collection data queries'],
      summary: 'Return item {itemId} from collection {collectionId}',
      description:
        'Query end point to retrieve data from collection {collectionId} using a unique identifier',
      operationId: 'GetDataForItem',
    },
  })
  .post('/collections/:collectionId/items/:itemId', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Collection data queries'],
      summary: 'Return item {itemId} from collection {collectionId}',
      description:
        'Query end point to retrieve data from collection {collectionId} using a unique identifier',
      operationId: 'PostDataForItem',
    },
  })
  .get('/collections/:collectionId/instances', () => { throw new Error('Not implemented') }, {
    response: { 200: CollectionsModel.getCollectionInstancesResponse200, default: t.Void() },
    detail: {
      tags: ['Instance metadata'],
      summary: 'List data instances of {collectionId}',
      description:
        'This will provide list of the avalable instances of the collection Use content negotiation to request HTML or JSON.',
      operationId: 'getCollectionInstances',
    },
  })
  .get('/collections/:collectionId/instances/:instanceId/position', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Instance data queries'],
      summary:
        'Query end point for position queries of instance {instanceId} of collection {collectionId}',
      description: 'Query end point for position queries',
      operationId: 'GetInstanceDataForPoint',
    },
  })
  .post('/collections/:collectionId/instances/:instanceId/position', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Instance data queries'],
      summary:
        'Query end point for position queries of instance {instanceId} of collection {collectionId}',
      description: 'Query end point for position queries',
      operationId: 'PostInstanceDataForPoint',
    },
  })
  .get('/collections/:collectionId/instances/:instanceId/radius', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Instance data queries'],
      summary:
        'Query end point to return data within defined radius of a point for an instance {instanceId} of collection {collectionId}',
      description:
        'Query end point to return all data within a defined radius of the defined point location queries',
      operationId: 'GetInstanceDataForRadius',
    },
  })
  .post('/collections/:collectionId/instances/:instanceId/radius', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Instance data queries'],
      summary:
        'Query end point to return data within defined radius of a point for an instance {instanceId} of collection {collectionId}',
      description:
        'Query end point to return all data within a defined radius of the defined point location queries',
      operationId: 'PostInstanceDataForRadius',
    },
  })
  .get('/collections/:collectionId/instances/:instanceId/area', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.GetInstanceDataForAreaParams,
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Instance data queries'],
      summary:
        'Query end point for area queries of instance {instanceId} of collection {collectionId} defined by a polygon',
      description: 'Return the data values for the data area defined by the query parameters',
      operationId: 'GetInstanceDataForArea',
    },
  })
  .post('/collections/:collectionId/instances/:instanceId/area', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Instance data queries'],
      summary:
        'Query end point for area queries of instance {instanceId} of collection {collectionId} defined by a polygon',
      description: 'Return the data values for the data area defined by the query parameters',
      operationId: 'PostInstanceDataForArea',
    },
  })
  .get('/collections/:collectionId/instances/:instanceId/cube', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Instance data queries'],
      summary:
        'Query end point for Cube queries of instance {instanceId} of collection {collectionId} defined by a cube',
      description: 'Return the data values for the data Cube defined by the query parameters',
      operationId: 'GetInstanceDataForCube',
    },
  })
  .post('/collections/:collectionId/instances/:instanceId/cube', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Instance data queries'],
      summary:
        'Query end point for Cube queries of instance {instanceId} of collection {collectionId} defined by a cube',
      description: 'Return the data values for the data Cube defined by the query parameters',
      operationId: 'PostInstanceDataForCube',
    },
  })
  .get('/collections/:collectionId/instances/:instanceId/trajectory', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Instance data queries'],
      summary:
        'Query end point for trajectory queries of instance {instanceId} of collection {collectionId} defined by a wkt linestring and a iso8601 time period',
      description: 'Return the data values for the data Polygon defined by the query parameters',
      operationId: 'GetInstanceDataForTrajectory',
    },
  })
  .post('/collections/:collectionId/instances/:instanceId/trajectory', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Instance data queries'],
      summary:
        'Query end point for trajectory queries of instance {instanceId} of collection {collectionId} defined by a wkt linestring and a iso8601 time period',
      description: 'Return the data values for the data Polygon defined by the query parameters',
      operationId: 'PostInstanceDataForTrajectory',
    },
  })
  .get('/collections/:collectionId/instances/:instanceId/corridor', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Instance data queries'],
      summary:
        'Query end point for Corridor queries of instance {instanceId} of collection {collectionId} defined by a polygon',
      description: 'Return the data values for the Corridor defined by the query parameters',
      operationId: 'GetInstanceDataForCorridor',
    },
  })
  .post('/collections/:collectionId/instances/:instanceId/corridor', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Instance data queries'],
      summary:
        'Query end point for Corridor queries of instance {instanceId} of collection {collectionId} defined by a polygon',
      description: 'Return the data values for the Corridor defined by the query parameters',
      operationId: 'PostInstanceDataForCorridor',
    },
  })
  .get('/collections/:collectionId/locations', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Collection data queries'],
      summary: 'List available location identifers for the collection',
      description: 'List the locations available for the collection',
      operationId: 'ListCollectionDataLocations',
    },
  })
  .post('/collections/:collectionId/locations', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsModel.PostListCollectionDataLocationsBody,
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Collection data queries'],
      summary: 'List available location identifers for the collection',
      description: 'List the locations available for the collection',
      operationId: 'PostListCollectionDataLocations',
    },
  })
  .get('/collections/:collectionId/locations/:locationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.GetCollectionDataForLocationParams,
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Collection data queries'],
      summary: 'Query end point for queries of collection {collectionId} defined by a location id',
      description: 'Return data the for the location defined by locid',
      operationId: 'GetCollectionDataForLocation',
    },
  })
  .post('/collections/:collectionId/locations/:locationId', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsModel.PostCollectionDataForLocationBody,
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Collection data queries'],
      summary: 'Query end point for queries of collection {collectionId} defined by a location id',
      description: 'Return data the for the location defined by locid',
      operationId: 'PostCollectionDataForLocation',
    },
  })
  .get('/collections/:collectionId/instances/:instanceId/locations', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Instance data queries'],
      summary: 'List available location identifers for the instance',
      description: 'List the locations available for the instance of the collection',
      operationId: 'GetListDataInstanceLocations',
    },
  })
  .post('/collections/:collectionId/instances/:instanceId/locations', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Instance data queries'],
      summary: 'List available location identifers for the instance',
      description: 'List the locations available for the instance of the collection',
      operationId: 'PostListDataInstanceLocations',
    },
  })
  .get('/collections/:collectionId/instances/:instanceId/locations/:locationId', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Instance data queries'],
      summary:
        'Query end point for queries of instance {instanceId} of collection {collectionId} defined by a location id',
      description: 'Return data the for the location defined by locid',
      operationId: 'GetInstanceDataForLocation',
    },
  })
  .post('/collections/:collectionId/instances/:instanceId/locations/:locationId', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      202: t.Void(),
      308: t.Void(),
      400: t.Void(),
      404: t.Void(),
      413: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Instance data queries'],
      summary:
        'Query end point for queries of instance {instanceId} of collection {collectionId} defined by a location id',
      description: 'Return data the for the location defined by locid',
      operationId: 'PostInstanceDataForLocation',
    },
  })
