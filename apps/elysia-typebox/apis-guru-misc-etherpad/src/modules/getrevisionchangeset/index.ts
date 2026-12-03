import { Elysia } from 'elysia'
import { GetrevisionchangesetModel } from './model'

export const getrevisionchangeset = new Elysia()
  .get('/getRevisionChangeset', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetrevisionchangesetModel.getRevisionChangesetUsingGETQuery,
    response: {
      200: GetrevisionchangesetModel.getRevisionChangesetUsingGETResponse200,
      400: GetrevisionchangesetModel.getRevisionChangesetUsingGETResponse400,
      401: GetrevisionchangesetModel.getRevisionChangesetUsingGETResponse401,
      500: GetrevisionchangesetModel.getRevisionChangesetUsingGETResponse500,
    },
    detail: { tags: [], operationId: 'getRevisionChangesetUsingGET' },
  })
  .post('/getRevisionChangeset', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetrevisionchangesetModel.getRevisionChangesetUsingPOSTQuery,
    response: {
      200: GetrevisionchangesetModel.getRevisionChangesetUsingPOSTResponse200,
      400: GetrevisionchangesetModel.getRevisionChangesetUsingPOSTResponse400,
      401: GetrevisionchangesetModel.getRevisionChangesetUsingPOSTResponse401,
      500: GetrevisionchangesetModel.getRevisionChangesetUsingPOSTResponse500,
    },
    detail: { tags: [], operationId: 'getRevisionChangesetUsingPOST' },
  })
