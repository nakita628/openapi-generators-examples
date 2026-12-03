import { Elysia, t } from 'elysia'
import { PathwaysModel } from './model'

export const pathways = new Elysia()
  .get('/pathways/diagrams/search/:searchString', ({ params }) => { throw new Error('Not implemented') }, {
    params: PathwaysModel.searchPathwaysUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Pathway'],
      summary: 'Return a list of pathways based on search term',
      operationId: 'searchPathwaysUsingGET',
    },
  })
  .get('/pathways/diagramsForCategory/:category', ({ params }) => { throw new Error('Not implemented') }, {
    params: PathwaysModel.getPathwaysWithDiagramsForCategoryUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Pathway'],
      summary: 'Return a list of pathways based on category provided',
      operationId: 'getPathwaysWithDiagramsForCategoryUsingGET',
    },
  })
