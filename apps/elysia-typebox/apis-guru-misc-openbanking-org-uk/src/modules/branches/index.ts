import { Elysia, t } from 'elysia'
import { BranchesModel } from './model'

export const branches = new Elysia()
  .get('/branches', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: BranchesModel.getBranchesHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      408: t.Void(),
      429: t.Void(),
      500: t.Void(),
      503: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Branch'],
      description: 'Gets a list of all `Branch` objects.',
      operationId: 'getBranches',
    },
  })
  .head('/branches', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: BranchesModel.headBranchesHeaders,
    response: { default: t.Void() },
    detail: {
      tags: ['Branch'],
      description: 'Gets header information on the current set of `Branch` data',
      operationId: 'headBranches',
    },
  })
