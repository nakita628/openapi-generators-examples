import { Elysia } from 'elysia'
import { GetpublicstatusModel } from './model'

export const getpublicstatus = new Elysia()
  .get('/getPublicStatus', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetpublicstatusModel.getPublicStatusUsingGETQuery,
    response: {
      200: GetpublicstatusModel.getPublicStatusUsingGETResponse200,
      400: GetpublicstatusModel.getPublicStatusUsingGETResponse400,
      401: GetpublicstatusModel.getPublicStatusUsingGETResponse401,
      500: GetpublicstatusModel.getPublicStatusUsingGETResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'return true of false',
      operationId: 'getPublicStatusUsingGET',
    },
  })
  .post('/getPublicStatus', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetpublicstatusModel.getPublicStatusUsingPOSTQuery,
    response: {
      200: GetpublicstatusModel.getPublicStatusUsingPOSTResponse200,
      400: GetpublicstatusModel.getPublicStatusUsingPOSTResponse400,
      401: GetpublicstatusModel.getPublicStatusUsingPOSTResponse401,
      500: GetpublicstatusModel.getPublicStatusUsingPOSTResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'return true of false',
      operationId: 'getPublicStatusUsingPOST',
    },
  })
