import { Elysia } from 'elysia'
import { CreatesessionModel } from './model'

export const createsession = new Elysia()
  .get('/createSession', ({ query }) => { throw new Error('Not implemented') }, {
    query: CreatesessionModel.createSessionUsingGETQuery,
    response: {
      200: CreatesessionModel.createSessionUsingGETResponse200,
      400: CreatesessionModel.createSessionUsingGETResponse400,
      401: CreatesessionModel.createSessionUsingGETResponse401,
      500: CreatesessionModel.createSessionUsingGETResponse500,
    },
    detail: {
      tags: ['session'],
      summary: 'creates a new session. validUntil is an unix timestamp in seconds',
      operationId: 'createSessionUsingGET',
    },
  })
  .post('/createSession', ({ query }) => { throw new Error('Not implemented') }, {
    query: CreatesessionModel.createSessionUsingPOSTQuery,
    response: {
      200: CreatesessionModel.createSessionUsingPOSTResponse200,
      400: CreatesessionModel.createSessionUsingPOSTResponse400,
      401: CreatesessionModel.createSessionUsingPOSTResponse401,
      500: CreatesessionModel.createSessionUsingPOSTResponse500,
    },
    detail: {
      tags: ['session'],
      summary: 'creates a new session. validUntil is an unix timestamp in seconds',
      operationId: 'createSessionUsingPOST',
    },
  })
