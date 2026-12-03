import { Elysia } from 'elysia'
import { GetlasteditedModel } from './model'

export const getlastedited = new Elysia()
  .get('/getLastEdited', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetlasteditedModel.getLastEditedUsingGETQuery,
    response: {
      200: GetlasteditedModel.getLastEditedUsingGETResponse200,
      400: GetlasteditedModel.getLastEditedUsingGETResponse400,
      401: GetlasteditedModel.getLastEditedUsingGETResponse401,
      500: GetlasteditedModel.getLastEditedUsingGETResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'returns the timestamp of the last revision of the pad',
      operationId: 'getLastEditedUsingGET',
    },
  })
  .post('/getLastEdited', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetlasteditedModel.getLastEditedUsingPOSTQuery,
    response: {
      200: GetlasteditedModel.getLastEditedUsingPOSTResponse200,
      400: GetlasteditedModel.getLastEditedUsingPOSTResponse400,
      401: GetlasteditedModel.getLastEditedUsingPOSTResponse401,
      500: GetlasteditedModel.getLastEditedUsingPOSTResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'returns the timestamp of the last revision of the pad',
      operationId: 'getLastEditedUsingPOST',
    },
  })
