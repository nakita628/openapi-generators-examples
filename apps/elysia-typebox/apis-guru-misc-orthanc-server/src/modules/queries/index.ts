import { Elysia, t } from 'elysia'
import { QueriesModel } from './model'

export const queries = new Elysia()
  .get('/queries', () => { throw new Error('Not implemented') }, {
    response: { 200: QueriesModel.getQueriesResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'List query/retrieve operations',
      description:
        'List the identifiers of all the query/retrieve operations on DICOM modalities, as initiated by calls to `/modalities/{id}/query`. The length of this list is bounded by the `QueryRetrieveSize` configuration option of Orthanc. https://book.orthanc-server.com/users/rest.html#performing-query-retrieve-c-find-and-find-with-rest',
      operationId: 'getQueries',
    },
  })
  .get('/queries/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: QueriesModel.getQueriesByIdParams,
    response: { 200: QueriesModel.getQueriesByIdResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'List operations on a query',
      description:
        'List the available operations for the query/retrieve operation whose identifier is provided in the URL',
      operationId: 'getQueriesById',
    },
  })
  .delete('/queries/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: QueriesModel.deleteQueriesByIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Networking'],
      summary: 'Delete a query',
      description: 'Delete the query/retrieve operation whose identifier is provided in the URL',
      operationId: 'deleteQueriesById',
    },
  })
  .get('/queries/:id/answers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: QueriesModel.getQueriesByIdAnswersParams,
    query: QueriesModel.getQueriesByIdAnswersQuery,
    response: { 200: QueriesModel.getQueriesByIdAnswersResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'List answers to a query',
      description:
        'List the indices of all the available answers resulting from a query/retrieve operation on some DICOM modality, whose identifier is provided in the URL',
      operationId: 'getQueriesByIdAnswers',
    },
  })
  .get('/queries/:id/answers/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: QueriesModel.getQueriesByIdAnswersByIndexParams,
    response: { 200: QueriesModel.getQueriesByIdAnswersByIndexResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'List operations on an answer',
      description:
        'List the available operations on an answer associated with the query/retrieve operation whose identifier is provided in the URL',
      operationId: 'getQueriesByIdAnswersByIndex',
    },
  })
  .get('/queries/:id/answers/:index/content', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: QueriesModel.getQueriesByIdAnswersByIndexContentParams,
    query: QueriesModel.getQueriesByIdAnswersByIndexContentQuery,
    response: { 200: QueriesModel.getQueriesByIdAnswersByIndexContentResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'Get one answer',
      description:
        'Get the content (DICOM tags) of one answer associated with the query/retrieve operation whose identifier is provided in the URL',
      operationId: 'getQueriesByIdAnswersByIndexContent',
    },
  })
  .post('/queries/:id/answers/:index/query-instances', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: QueriesModel.postQueriesByIdAnswersByIndexQueryInstancesParams,
    body: QueriesModel.postQueriesByIdAnswersByIndexQueryInstancesBody,
    response: { 200: QueriesModel.postQueriesByIdAnswersByIndexQueryInstancesResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'Query the child instances of an answer',
      description:
        'Issue a second DICOM C-FIND operation, in order to query the child instances associated with one answer to some query/retrieve operation whose identifiers are provided in the URL',
      operationId: 'postQueriesByIdAnswersByIndexQueryInstances',
    },
  })
  .post('/queries/:id/answers/:index/query-series', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: QueriesModel.postQueriesByIdAnswersByIndexQuerySeriesParams,
    body: QueriesModel.postQueriesByIdAnswersByIndexQuerySeriesBody,
    response: { 200: QueriesModel.postQueriesByIdAnswersByIndexQuerySeriesResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'Query the child series of an answer',
      description:
        'Issue a second DICOM C-FIND operation, in order to query the child series associated with one answer to some query/retrieve operation whose identifiers are provided in the URL',
      operationId: 'postQueriesByIdAnswersByIndexQuerySeries',
    },
  })
  .post('/queries/:id/answers/:index/query-studies', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: QueriesModel.postQueriesByIdAnswersByIndexQueryStudiesParams,
    body: QueriesModel.postQueriesByIdAnswersByIndexQueryStudiesBody,
    response: { 200: QueriesModel.postQueriesByIdAnswersByIndexQueryStudiesResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'Query the child studies of an answer',
      description:
        'Issue a second DICOM C-FIND operation, in order to query the child studies associated with one answer to some query/retrieve operation whose identifiers are provided in the URL',
      operationId: 'postQueriesByIdAnswersByIndexQueryStudies',
    },
  })
  .post('/queries/:id/answers/:index/retrieve', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: QueriesModel.postQueriesByIdAnswersByIndexRetrieveParams,
    body: QueriesModel.postQueriesByIdAnswersByIndexRetrieveBody,
    response: { 200: QueriesModel.postQueriesByIdAnswersByIndexRetrieveResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'Retrieve one answer',
      description:
        'Start a C-MOVE SCU command as a job, in order to retrieve one answer associated with the query/retrieve operation whose identifiers are provided in the URL: https://book.orthanc-server.com/users/rest.html#performing-retrieve-c-move',
      operationId: 'postQueriesByIdAnswersByIndexRetrieve',
    },
  })
  .get('/queries/:id/level', ({ params }) => { throw new Error('Not implemented') }, {
    params: QueriesModel.getQueriesByIdLevelParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Networking'],
      summary: 'Get level of original query',
      description:
        'Get the query level (value of the `QueryRetrieveLevel` tag) of the query/retrieve operation whose identifier is provided in the URL',
      operationId: 'getQueriesByIdLevel',
    },
  })
  .get('/queries/:id/modality', ({ params }) => { throw new Error('Not implemented') }, {
    params: QueriesModel.getQueriesByIdModalityParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Networking'],
      summary: 'Get modality of original query',
      description:
        'Get the identifier of the DICOM modality that was targeted by the query/retrieve operation whose identifier is provided in the URL',
      operationId: 'getQueriesByIdModality',
    },
  })
  .get('/queries/:id/query', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: QueriesModel.getQueriesByIdQueryParams,
    query: QueriesModel.getQueriesByIdQueryQuery,
    response: { 200: QueriesModel.getQueriesByIdQueryResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'Get original query arguments',
      description:
        'Get the original DICOM filter associated with the query/retrieve operation whose identifier is provided in the URL',
      operationId: 'getQueriesByIdQuery',
    },
  })
  .post('/queries/:id/retrieve', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: QueriesModel.postQueriesByIdRetrieveParams,
    body: QueriesModel.postQueriesByIdRetrieveBody,
    response: { 200: QueriesModel.postQueriesByIdRetrieveResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'Retrieve all answers',
      description:
        'Start a C-MOVE SCU command as a job, in order to retrieve all the answers associated with the query/retrieve operation whose identifier is provided in the URL: https://book.orthanc-server.com/users/rest.html#performing-retrieve-c-move',
      operationId: 'postQueriesByIdRetrieve',
    },
  })
