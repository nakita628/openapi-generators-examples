import { Elysia } from 'elysia'
import { NewsSchema } from '../../components/schemas'
import { NewsbyplayeridModel } from './model'

export const newsbyplayerid = new Elysia()
  .model({ News: NewsSchema })
  .get('/:format/NewsByPlayerID/:playerid', ({ params }) => { throw new Error('Not implemented') }, {
    params: NewsbyplayeridModel.NewsByPlayerParams,
    response: { 200: NewsbyplayeridModel.NewsByPlayerResponse200 },
    detail: { tags: [], summary: 'News by Player', operationId: 'NewsByPlayer' },
  })
