import { Elysia, t } from 'elysia'
import { FindpathwaysbyliteratureModel } from './model'

export const findpathwaysbyliterature = new Elysia().get(
  '/findPathwaysByLiterature',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: FindpathwaysbyliteratureModel.getFindPathwaysByLiteratureQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Search', 'All functions'],
      description: 'findPathwaysByLiterature',
      operationId: 'getFindPathwaysByLiterature',
    },
  },
)
