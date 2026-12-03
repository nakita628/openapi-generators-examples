import { Elysia } from 'elysia'
import { ArticleSchema, PlayerInfoSchema } from '../../components/schemas'
import { RotoballerarticlesbyplayeridModel } from './model'

export const rotoballerarticlesbyplayerid = new Elysia()
  .model({ Article: ArticleSchema, PlayerInfo: PlayerInfoSchema })
  .get('/:format/RotoBallerArticlesByPlayerID/:playerid', ({ params }) => { throw new Error('Not implemented') }, {
    params: RotoballerarticlesbyplayeridModel.RotoballerArticlesByPlayerParams,
    response: { 200: RotoballerarticlesbyplayeridModel.RotoballerArticlesByPlayerResponse200 },
    detail: {
      tags: [],
      summary: 'RotoBaller Articles by Player',
      operationId: 'RotoballerArticlesByPlayer',
    },
  })
