import { Elysia } from 'elysia'
import { MocksModel } from './model'

export const mocks = new Elysia()
  .get('/mocks', () => { throw new Error('Not implemented') }, {
    response: { 200: MocksModel.allMocksResponse200 },
    detail: {
      tags: ['Mocks'],
      summary: 'All Mocks',
      description:
        'This endpoint fetches all the mocks that you have created.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'allMocks',
    },
  })
  .post('/mocks', ({ body }) => { throw new Error('Not implemented') }, {
    body: MocksModel.createMockBody,
    response: { 200: MocksModel.createMockResponse200 },
    detail: {
      tags: ['Mocks'],
      summary: 'Create Mock',
      description:
        'This endpoint allows you to create a mock on a collection. You can also provide an environment UID to resolve any environment variables in the collection.\n\nYou can also specify the context of a workspace to create a mock in directly by passing the `workspace` as a query param.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'createMock',
    },
  })
  .get('/mocks/:mock_uid', ({ params }) => { throw new Error('Not implemented') }, {
    params: MocksModel.singleMockParams,
    response: { 200: MocksModel.singleMockResponse200 },
    detail: {
      tags: ['Mocks'],
      summary: 'Single Mock',
      description:
        'This endpoint fetches you the basic information about a single mock using its `uid`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'singleMock',
    },
  })
  .put('/mocks/:mock_uid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MocksModel.updateMockParams,
    body: MocksModel.updateMockBody,
    response: { 200: MocksModel.updateMockResponse200 },
    detail: {
      tags: ['Mocks'],
      summary: 'Update Mock',
      description:
        'This endpoint allows you to update a mock you have created using its `uid`. The endpoint allows you to edit fields,\n* name\n* environment\n* description\n* private\n* versionTag\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'updateMock',
    },
  })
  .delete('/mocks/:mock_uid', ({ params }) => { throw new Error('Not implemented') }, {
    params: MocksModel.deleteMockParams,
    response: { 200: MocksModel.deleteMockResponse200 },
    detail: {
      tags: ['Mocks'],
      summary: 'Delete Mock',
      description:
        'This endpoint allows you to delete an existing mock using its `uid`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
      operationId: 'deleteMock',
    },
  })
  .post('/mocks/:mock_uid/publish', ({ params }) => { throw new Error('Not implemented') }, {
    params: MocksModel.publishMockParams,
    response: { 200: MocksModel.publishMockResponse200 },
    detail: {
      tags: ['Mocks'],
      summary: 'Publish Mock',
      description:
        'This endpoint publishes the mock you have created using its `uid`\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key ` request header or `apikey` URL query parameter.',
      operationId: 'publishMock',
    },
  })
  .delete('/mocks/:mock_uid/unpublish', ({ params }) => { throw new Error('Not implemented') }, {
    params: MocksModel.unpublishMockParams,
    response: { 200: MocksModel.unpublishMockResponse200 },
    detail: {
      tags: ['Mocks'],
      summary: 'Unpublish Mock',
      description:
        'This endpoint unpublishes the mock you have created using its `uid`\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key ` request header or `apikey` URL query parameter.',
      operationId: 'unpublishMock',
    },
  })
