import { Elysia, t } from 'elysia'
import { ActionDeregisterdbproxytargetsModel } from './model'

export const actionDeregisterdbproxytargets = new Elysia()
  .get('/#Action=DeregisterDBProxyTargets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeregisterdbproxytargetsModel.GET_DeregisterDBProxyTargetsQuery,
    headers: ActionDeregisterdbproxytargetsModel.GET_DeregisterDBProxyTargetsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Remove the association between one or more <code>DBProxyTarget</code> data structures and a <code>DBProxyTargetGroup</code>.',
      operationId: 'GET_DeregisterDBProxyTargets',
    },
  })
  .post('/#Action=DeregisterDBProxyTargets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeregisterdbproxytargetsModel.POST_DeregisterDBProxyTargetsQuery,
    headers: ActionDeregisterdbproxytargetsModel.POST_DeregisterDBProxyTargetsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Remove the association between one or more <code>DBProxyTarget</code> data structures and a <code>DBProxyTargetGroup</code>.',
      operationId: 'POST_DeregisterDBProxyTargets',
    },
  })
