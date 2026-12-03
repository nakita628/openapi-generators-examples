import { Elysia, t } from 'elysia'
import { VModel } from './model'

export const v = new Elysia()
  .get('/_v/cms/api/:builderId', ({ params }) => { throw new Error('Not implemented') }, {
    params: VModel.GetAllContentTypesParams,
    response: { 200: VModel.GetAllContentTypesResponse200, 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Pages'],
      summary: 'Get all Content Types',
      description: 'Gets data from all Content Types.',
      operationId: 'GetAllContentTypes',
    },
  })
  .get('/_v/cms/api/:builderId/:content-type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VModel.GetPagesbyContentTypeParams,
    query: VModel.GetPagesbyContentTypeQuery,
    response: { 200: VModel.GetPagesbyContentTypeResponse200, 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Pages'],
      summary: 'Get all CMS pages by Content Type',
      description: 'Gets data from all pages of a given Content Type.',
      operationId: 'GetPagesbyContentType',
    },
  })
  .get('/_v/cms/api/:builderId/:content-type/:document-id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VModel.GetCMSpageParams,
    query: VModel.GetCMSpageQuery,
    response: { 200: VModel.GetCMSpageResponse200, 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Pages'],
      summary: 'Get CMS page',
      description: 'Gets all data from a given page.',
      operationId: 'GetCMSpage',
    },
  })
