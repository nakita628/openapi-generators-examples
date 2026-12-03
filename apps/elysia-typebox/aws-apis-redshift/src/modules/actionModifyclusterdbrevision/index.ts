import { Elysia, t } from 'elysia'
import { ActionModifyclusterdbrevisionModel } from './model'

export const actionModifyclusterdbrevision = new Elysia()
  .get('/#Action=ModifyClusterDbRevision', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyclusterdbrevisionModel.GET_ModifyClusterDbRevisionQuery,
    headers: ActionModifyclusterdbrevisionModel.GET_ModifyClusterDbRevisionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies the database revision of a cluster. The database revision is a unique revision of the database running in a cluster.',
      operationId: 'GET_ModifyClusterDbRevision',
    },
  })
  .post('/#Action=ModifyClusterDbRevision', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyclusterdbrevisionModel.POST_ModifyClusterDbRevisionQuery,
    headers: ActionModifyclusterdbrevisionModel.POST_ModifyClusterDbRevisionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies the database revision of a cluster. The database revision is a unique revision of the database running in a cluster.',
      operationId: 'POST_ModifyClusterDbRevision',
    },
  })
