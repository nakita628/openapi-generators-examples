import { Elysia, t } from 'elysia'
import { AlmawsModel } from './model'

export const almaws = new Elysia()
  .get('/almaws/v1/task-lists/printouts', ({ query }) => { throw new Error('Not implemented') }, {
    query: AlmawsModel.getAlmawsV1TaskListsPrintoutsQuery,
    response: {
      200: AlmawsModel.getAlmawsV1TaskListsPrintoutsResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Printouts'],
      summary: 'Retrieve Printouts',
      description: 'This API returns a list of Printouts.',
      operationId: 'get/almaws/v1/task-lists/printouts',
    },
  })
  .post('/almaws/v1/task-lists/printouts', ({ query }) => { throw new Error('Not implemented') }, {
    query: AlmawsModel.postAlmawsV1TaskListsPrintoutsQuery,
    response: {
      200: AlmawsModel.postAlmawsV1TaskListsPrintoutsResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Printouts'],
      summary: 'Act on Printouts',
      description:
        'This API performs an action on printouts: mark as printed or canceled. 10,000 records can be handled in one requests. Only printouts which were updated will be returned.',
      operationId: 'post/almaws/v1/task-lists/printouts',
    },
  })
  .get('/almaws/v1/task-lists/printouts/:printout_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AlmawsModel.getAlmawsV1TaskListsPrintoutsPrintoutIdParams,
    response: {
      200: AlmawsModel.getAlmawsV1TaskListsPrintoutsPrintoutIdResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Printouts'],
      summary: 'Retrieve a Printout',
      description: 'This Web service returns a Printout given a Printout ID.',
      operationId: 'get/almaws/v1/task-lists/printouts/{printout_id}',
    },
  })
  .post('/almaws/v1/task-lists/printouts/:printout_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AlmawsModel.postAlmawsV1TaskListsPrintoutsPrintoutIdParams,
    query: AlmawsModel.postAlmawsV1TaskListsPrintoutsPrintoutIdQuery,
    response: {
      200: AlmawsModel.postAlmawsV1TaskListsPrintoutsPrintoutIdResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Printouts'],
      summary: 'Printout Service',
      description: 'This API operates on an printout. given a Printout ID.',
      operationId: 'post/almaws/v1/task-lists/printouts/{printout_id}',
    },
  })
  .get('/almaws/v1/task-lists/requested-resources', ({ query }) => { throw new Error('Not implemented') }, {
    query: AlmawsModel.getAlmawsV1TaskListsRequestedResourcesQuery,
    response: {
      200: AlmawsModel.getAlmawsV1TaskListsRequestedResourcesResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Requested Resources'],
      summary: 'Get Requested Resources',
      description:
        'This API returns a list of requested resources to be picked from the shelf in Alma',
      operationId: 'get/almaws/v1/task-lists/requested-resources',
    },
  })
  .post('/almaws/v1/task-lists/requested-resources', ({ query }) => { throw new Error('Not implemented') }, {
    query: AlmawsModel.postAlmawsV1TaskListsRequestedResourcesQuery,
    response: {
      200: AlmawsModel.postAlmawsV1TaskListsRequestedResourcesResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Requested Resources'],
      summary: 'Act on Requested Resources',
      description:
        'This API performs an action on requested resources that are on the shelf in Alma',
      operationId: 'post/almaws/v1/task-lists/requested-resources',
    },
  })
  .get('/almaws/v1/task-lists/rs/lending-requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: AlmawsModel.getAlmawsV1TaskListsRsLendingRequestsQuery,
    response: {
      200: AlmawsModel.getAlmawsV1TaskListsRsLendingRequestsResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Lending Requests'],
      summary: 'Get Lending Requests',
      description: 'This API returns a list of lending requests in Alma',
      operationId: 'get/almaws/v1/task-lists/rs/lending-requests',
    },
  })
  .post('/almaws/v1/task-lists/rs/lending-requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: AlmawsModel.postAlmawsV1TaskListsRsLendingRequestsQuery,
    response: {
      200: AlmawsModel.postAlmawsV1TaskListsRsLendingRequestsResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Lending Requests'],
      summary: 'Act on Lending Requests',
      description:
        'This API preforms the requested action on a list (specified by given filters) of lending requests in Alma',
      operationId: 'post/almaws/v1/task-lists/rs/lending-requests',
    },
  })
  .get('/almaws/v1/task-lists/test', () => { throw new Error('Not implemented') }, {
    response: {
      200: AlmawsModel.getAlmawsV1TaskListsTestResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Test'],
      summary: 'GET Task-lists Test API',
      description:
        'This API is used to test if the API key was configured correctly.It returns a short XML (no schema available - the output is subject to changes) with the following structure:<test>GET - OK - institutionCode: 01ABC_INST</test>',
      operationId: 'get/almaws/v1/task-lists/test',
    },
  })
  .post('/almaws/v1/task-lists/test', () => { throw new Error('Not implemented') }, {
    response: {
      200: AlmawsModel.postAlmawsV1TaskListsTestResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Test'],
      summary: 'POST Task-lists Test API',
      description:
        'This API is used to test if the API key was configured correctly, including read/write permissions.It returns a short XML (no schema available - the output is subject to changes) with the following structure:<test>POST - OK</test>',
      operationId: 'post/almaws/v1/task-lists/test',
    },
  })
