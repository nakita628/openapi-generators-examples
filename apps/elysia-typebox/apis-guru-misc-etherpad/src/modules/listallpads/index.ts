import { Elysia } from 'elysia'
import { ListallpadsModel } from './model'

export const listallpads = new Elysia()
  .get('/listAllPads', () => { throw new Error('Not implemented') }, {
    response: {
      200: ListallpadsModel.listAllPadsUsingGETResponse200,
      400: ListallpadsModel.listAllPadsUsingGETResponse400,
      401: ListallpadsModel.listAllPadsUsingGETResponse401,
      500: ListallpadsModel.listAllPadsUsingGETResponse500,
    },
    detail: { tags: ['pad'], summary: 'list all the pads', operationId: 'listAllPadsUsingGET' },
  })
  .post('/listAllPads', () => { throw new Error('Not implemented') }, {
    response: {
      200: ListallpadsModel.listAllPadsUsingPOSTResponse200,
      400: ListallpadsModel.listAllPadsUsingPOSTResponse400,
      401: ListallpadsModel.listAllPadsUsingPOSTResponse401,
      500: ListallpadsModel.listAllPadsUsingPOSTResponse500,
    },
    detail: { tags: ['pad'], summary: 'list all the pads', operationId: 'listAllPadsUsingPOST' },
  })
