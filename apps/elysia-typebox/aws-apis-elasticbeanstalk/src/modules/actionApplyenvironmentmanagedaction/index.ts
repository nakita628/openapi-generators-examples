import { Elysia, t } from 'elysia'
import { ActionApplyenvironmentmanagedactionModel } from './model'

export const actionApplyenvironmentmanagedaction = new Elysia()
  .get('/#Action=ApplyEnvironmentManagedAction', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionApplyenvironmentmanagedactionModel.GET_ApplyEnvironmentManagedActionQuery,
    headers: ActionApplyenvironmentmanagedactionModel.GET_ApplyEnvironmentManagedActionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Applies a scheduled managed action immediately. A managed action can be applied only if its status is <code>Scheduled</code>. Get the status and action ID of a managed action with <a>DescribeEnvironmentManagedActions</a>.',
      operationId: 'GET_ApplyEnvironmentManagedAction',
    },
  })
  .post('/#Action=ApplyEnvironmentManagedAction', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionApplyenvironmentmanagedactionModel.POST_ApplyEnvironmentManagedActionQuery,
    headers: ActionApplyenvironmentmanagedactionModel.POST_ApplyEnvironmentManagedActionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Applies a scheduled managed action immediately. A managed action can be applied only if its status is <code>Scheduled</code>. Get the status and action ID of a managed action with <a>DescribeEnvironmentManagedActions</a>.',
      operationId: 'POST_ApplyEnvironmentManagedAction',
    },
  })
