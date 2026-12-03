import { Elysia, t } from 'elysia'
import { QueryModel } from './model'

export const query = new Elysia()
  .get('/query/jobs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: QueryModel.GET_DataQueryJobsQuery,
    headers: QueryModel.GET_DataQueryJobsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Data Queries'],
      summary: 'List data query jobs',
      description:
        'Returns a list of [data query](https://knowledgecenter.zuora.com/DC_Developers/BA_Data_Query) jobs that have been created in your Zuora tenant. You can filter the list by status.\n\nIf you are an administrator, you can retrieve all the query jobs in your tenant. Otherwise, you can only retrieve your own query jobs.\n',
      operationId: 'GET_DataQueryJobs',
    },
  })
  .post('/query/jobs', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: QueryModel.POST_DataQueryJobHeaders,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Data Queries'],
      summary: 'Submit a data query',
      description:
        'Submits a [data query](https://knowledgecenter.zuora.com/DC_Developers/BA_Data_Query) to be performed by Zuora and creates a query job. You can use [Retrieve a data query job](#operation/GET_DataQueryJob) to track the status of the query job and obtain the URL of the query results.\n',
      operationId: 'POST_DataQueryJob',
    },
  })
  .get('/query/jobs/:job-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: QueryModel.GET_DataQueryJobParams,
    headers: QueryModel.GET_DataQueryJobHeaders,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Data Queries'],
      summary: 'Retrieve a data query job',
      description:
        'Retrieves a [data query](https://knowledgecenter.zuora.com/DC_Developers/BA_Data_Query) job. You can use this operation to track the status of the query job and obtain the URL of the query results.\n\nIf you are an administrator, you can retrieve every query job in your tenant. \n\nIf you are a non-admin user and try to retrieve a query job that you are not the owner of, you will get a 403 response indicating that you are forbidden from viewing this job. As a non-admin user, you can only retrieve your own query job.\n',
      operationId: 'GET_DataQueryJob',
    },
  })
  .delete('/query/jobs/:job-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: QueryModel.DELETE_DataQueryJobParams,
    headers: QueryModel.DELETE_DataQueryJobHeaders,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Data Queries'],
      summary: 'Cancel a data query job',
      description:
        'Cancels a [data query](https://knowledgecenter.zuora.com/DC_Developers/BA_Data_Query) job, which prevents Zuora from performing the query. This operation is only applicable if the status of the query job is `accepted` or `in_progress`.\n',
      operationId: 'DELETE_DataQueryJob',
    },
  })
