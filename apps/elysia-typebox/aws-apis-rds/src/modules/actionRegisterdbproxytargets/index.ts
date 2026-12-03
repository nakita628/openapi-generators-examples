import { Elysia, t } from 'elysia'
import { ActionRegisterdbproxytargetsModel } from './model'

export const actionRegisterdbproxytargets = new Elysia()
  .get('/#Action=RegisterDBProxyTargets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRegisterdbproxytargetsModel.GET_RegisterDBProxyTargetsQuery,
    headers: ActionRegisterdbproxytargetsModel.GET_RegisterDBProxyTargetsHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Associate one or more <code>DBProxyTarget</code> data structures with a <code>DBProxyTargetGroup</code>.',
      operationId: 'GET_RegisterDBProxyTargets',
    },
  })
  .post('/#Action=RegisterDBProxyTargets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRegisterdbproxytargetsModel.POST_RegisterDBProxyTargetsQuery,
    headers: ActionRegisterdbproxytargetsModel.POST_RegisterDBProxyTargetsHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Associate one or more <code>DBProxyTarget</code> data structures with a <code>DBProxyTargetGroup</code>.',
      operationId: 'POST_RegisterDBProxyTargets',
    },
  })
