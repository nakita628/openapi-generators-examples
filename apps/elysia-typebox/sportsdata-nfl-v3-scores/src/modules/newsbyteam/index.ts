import { Elysia } from 'elysia'
import { NewsSchema } from '../../components/schemas'
import { NewsbyteamModel } from './model'

export const newsbyteam = new Elysia()
  .model({ News: NewsSchema })
  .get('/:format/NewsByTeam/:team', ({ params }) => { throw new Error('Not implemented') }, {
    params: NewsbyteamModel.NewsByTeamParams,
    response: { 200: NewsbyteamModel.NewsByTeamResponse200 },
    detail: { tags: [], summary: 'News by Team', operationId: 'NewsByTeam' },
  })
