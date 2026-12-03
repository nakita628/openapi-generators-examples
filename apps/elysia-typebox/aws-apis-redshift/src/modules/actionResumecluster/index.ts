import { Elysia, t } from 'elysia'
import { ActionResumeclusterModel } from './model'

export const actionResumecluster = new Elysia()
  .get('/#Action=ResumeCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResumeclusterModel.GET_ResumeClusterQuery,
    headers: ActionResumeclusterModel.GET_ResumeClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Resumes a paused cluster.',
      operationId: 'GET_ResumeCluster',
    },
  })
  .post('/#Action=ResumeCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResumeclusterModel.POST_ResumeClusterQuery,
    headers: ActionResumeclusterModel.POST_ResumeClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Resumes a paused cluster.',
      operationId: 'POST_ResumeCluster',
    },
  })
