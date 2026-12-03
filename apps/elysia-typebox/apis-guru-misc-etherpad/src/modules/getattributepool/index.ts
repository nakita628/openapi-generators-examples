import { Elysia } from 'elysia'
import { GetattributepoolModel } from './model'

export const getattributepool = new Elysia()
  .get('/getAttributePool', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetattributepoolModel.getAttributePoolUsingGETQuery,
    response: {
      200: GetattributepoolModel.getAttributePoolUsingGETResponse200,
      400: GetattributepoolModel.getAttributePoolUsingGETResponse400,
      401: GetattributepoolModel.getAttributePoolUsingGETResponse401,
      500: GetattributepoolModel.getAttributePoolUsingGETResponse500,
    },
    detail: { tags: [], operationId: 'getAttributePoolUsingGET' },
  })
  .post('/getAttributePool', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetattributepoolModel.getAttributePoolUsingPOSTQuery,
    response: {
      200: GetattributepoolModel.getAttributePoolUsingPOSTResponse200,
      400: GetattributepoolModel.getAttributePoolUsingPOSTResponse400,
      401: GetattributepoolModel.getAttributePoolUsingPOSTResponse401,
      500: GetattributepoolModel.getAttributePoolUsingPOSTResponse500,
    },
    detail: { tags: [], operationId: 'getAttributePoolUsingPOST' },
  })
