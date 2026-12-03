import { Elysia, t } from 'elysia'
import { RevisionsModel } from './model'

export const revisions = new Elysia().get('/revisions/:ids', ({ params, query }) => { throw new Error('Not implemented') }, {
  params: RevisionsModel.getRevisionsByIdsParams,
  query: RevisionsModel.getRevisionsByIdsQuery,
  response: {
    200: t.Void(),
    400: t.Void(),
    401: t.Void(),
    402: t.Void(),
    403: t.Void(),
    404: t.Void(),
    405: t.Void(),
    406: t.Void(),
    500: t.Void(),
    502: t.Void(),
    503: t.Void(),
  },
  detail: {
    tags: [],
    description:
      'Returns edit revisions identified by ids in {ids}.\n \n{ids} can contain up to 20 semicolon delimited ids, to find ids programatically look for revision_guid on revision objects. Note that unlike most other id types in the API, revision_guid is a string.\n \nThis method returns a list of revisions.\n',
    operationId: 'getRevisionsByIds',
  },
})
