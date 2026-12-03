import { Elysia, t } from 'elysia'
import { GetpathwayasModel } from './model'

export const getpathwayas = new Elysia().get('/getPathwayAs', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetpathwayasModel.getGetPathwayAsQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['Download', 'All functions'],
    description: 'getPathwayAsDownload a pathway in the specified file format.',
    operationId: 'getGetPathwayAs',
  },
})
