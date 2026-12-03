import { Elysia } from 'elysia'
import { AreanygamesinprogressModel } from './model'

export const areanygamesinprogress = new Elysia().get(
  '/:format/AreAnyGamesInProgress',
  ({ params }) => { throw new Error('Not implemented') },
  {
    params: AreanygamesinprogressModel.AreGamesInProgressParams,
    response: { 200: AreanygamesinprogressModel.AreGamesInProgressResponse200 },
    detail: {
      tags: [],
      summary: 'Are Games In Progress',
      description:
        'Returns <code>true</code> if there is at least one game being played at the time of the request or <code>false</code> if there are none.',
      operationId: 'AreGamesInProgress',
    },
  },
)
