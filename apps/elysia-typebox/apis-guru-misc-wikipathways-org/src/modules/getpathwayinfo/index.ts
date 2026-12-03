import { Elysia, t } from 'elysia'
import { GetpathwayinfoModel } from './model'

export const getpathwayinfo = new Elysia().get('/getPathwayInfo', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetpathwayinfoModel.getGetPathwayInfoQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['Pathway information', 'All functions'],
    description:
      'getPathwayInfoGet some general info about the pathway, such as the name, species, without downloading the GPML.',
    operationId: 'getGetPathwayInfo',
  },
})
