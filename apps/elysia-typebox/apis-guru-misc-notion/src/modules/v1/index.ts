import { Elysia } from 'elysia'
import { V1Model } from './model'

export const v1 = new Elysia()
  .get('/v1/blocks/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.retrieveABlockParams,
    headers: V1Model.retrieveABlockHeaders,
    response: { 200: V1Model.retrieveABlockResponse200 },
    detail: {
      tags: ['Blocks'],
      summary: 'Retrieve a block',
      description: 'Retrieve a block',
      operationId: 'retrieveABlock',
    },
  })
  .delete('/v1/blocks/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteABlockParams,
    headers: V1Model.deleteABlockHeaders,
    response: { 200: V1Model.deleteABlockResponse200 },
    detail: {
      tags: ['Blocks'],
      summary: 'Delete a block',
      description: 'Delete a block',
      operationId: 'deleteABlock',
    },
  })
  .patch('/v1/blocks/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateABlockParams,
    headers: V1Model.updateABlockHeaders,
    body: V1Model.updateABlockBody,
    response: { 200: V1Model.updateABlockResponse200 },
    detail: {
      tags: ['Blocks'],
      summary: 'Update a block',
      description:
        'This endpoint allows you to update block content. [See Full Documentation](https://developers.notion.com/reference/update-a-block)',
      operationId: 'updateABlock',
    },
  })
  .get('/v1/blocks/:id/children', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.retrieveBlockChildrenParams,
    query: V1Model.retrieveBlockChildrenQuery,
    headers: V1Model.retrieveBlockChildrenHeaders,
    response: { 200: V1Model.retrieveBlockChildrenResponse200 },
    detail: {
      tags: ['Blocks'],
      summary: 'Retrieve block children',
      description: 'Retrieve block children',
      operationId: 'retrieveBlockChildren',
    },
  })
  .patch('/v1/blocks/:id/children', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.appendBlockChildrenParams,
    headers: V1Model.appendBlockChildrenHeaders,
    body: V1Model.appendBlockChildrenBody,
    response: { 200: V1Model.appendBlockChildrenResponse200 },
    detail: {
      tags: ['Blocks'],
      summary: 'Append block children',
      description: 'Append block children',
      operationId: 'appendBlockChildren',
    },
  })
  .get('/v1/comments', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.retrieveCommentsQuery,
    headers: V1Model.retrieveCommentsHeaders,
    body: V1Model.retrieveCommentsBody,
    response: { 200: V1Model.retrieveCommentsResponse200 },
    detail: {
      tags: ['Comments'],
      summary: 'Retrieve comments',
      description: 'Retrieve a user object using the ID specified in the request path.',
      operationId: 'retrieveComments',
    },
  })
  .get('/v1/databases/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.retrieveADatabaseParams,
    headers: V1Model.retrieveADatabaseHeaders,
    response: { 200: V1Model.retrieveADatabaseResponse200 },
    detail: {
      tags: ['Databases'],
      summary: 'Retrieve a database',
      description: 'Retrieves a database object using the ID specified in the request path. ',
      operationId: 'retrieveADatabase',
    },
  })
  .patch('/v1/databases/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateADatabaseParams,
    headers: V1Model.updateADatabaseHeaders,
    body: V1Model.updateADatabaseBody,
    response: { 200: V1Model.updateADatabaseResponse200 },
    detail: {
      tags: ['Databases'],
      summary: 'Update a database',
      description: 'Update a database',
      operationId: 'updateADatabase',
    },
  })
  .post('/v1/databases/:id/query', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.queryADatabaseParams,
    headers: V1Model.queryADatabaseHeaders,
    body: V1Model.queryADatabaseBody,
    response: { 200: V1Model.queryADatabaseResponse200 },
    detail: {
      tags: ['Databases'],
      summary: 'Query a database',
      description: 'Query a database',
      operationId: 'queryADatabase',
    },
  })
  .get('/v1/pages/:page_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.retrieveAPageParams,
    headers: V1Model.retrieveAPageHeaders,
    response: { 200: V1Model.retrieveAPageResponse200 },
    detail: {
      tags: ['Pages'],
      summary: 'Retrieve a Page',
      description:
        'Retrieves a Page object using the ID in the request path. This endpoint exposes page properties, not page content. ',
      operationId: 'retrieveAPage',
    },
  })
  .patch('/v1/pages/:page_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updatePagePropertiesParams,
    headers: V1Model.updatePagePropertiesHeaders,
    body: V1Model.updatePagePropertiesBody,
    response: { 200: V1Model.updatePagePropertiesResponse200 },
    detail: {
      tags: ['Pages'],
      summary: 'Update Page properties ',
      description:
        'Updates a page by setting the values of any properties specified in the JSON body of the request. Properties not updated via parameters will remain unchanged. ',
      operationId: 'updatePageProperties',
    },
  })
  .get('/v1/pages/:page_id/properties/:property_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.retrieveAPagePropertyItemParams,
    response: { 200: V1Model.retrieveAPagePropertyItemResponse200 },
    detail: {
      tags: ['Pages'],
      summary: 'Retrieve a Page Property Item',
      description: 'Retrieve a Page Property Item',
      operationId: 'retrieveAPagePropertyItem',
    },
  })
  .get('/v1/users/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.retrieveAUserParams,
    headers: V1Model.retrieveAUserHeaders,
    body: V1Model.retrieveAUserBody,
    response: { 200: V1Model.retrieveAUserResponse200 },
    detail: {
      tags: ['Users'],
      summary: 'Retrieve a user',
      description: 'Retrieve a user object using the ID specified in the request path.',
      operationId: 'retrieveAUser',
    },
  })
