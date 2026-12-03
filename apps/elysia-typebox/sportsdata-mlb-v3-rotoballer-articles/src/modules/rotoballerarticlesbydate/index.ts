import { Elysia } from 'elysia'
import { ArticleSchema, PlayerInfoSchema } from '../../components/schemas'
import { RotoballerarticlesbydateModel } from './model'

export const rotoballerarticlesbydate = new Elysia()
  .model({ Article: ArticleSchema, PlayerInfo: PlayerInfoSchema })
  .get('/:format/RotoBallerArticlesByDate/:date', ({ params }) => { throw new Error('Not implemented') }, {
    params: RotoballerarticlesbydateModel.RotoballerArticlesByDateParams,
    response: { 200: RotoballerarticlesbydateModel.RotoballerArticlesByDateResponse200 },
    detail: {
      tags: [],
      summary: 'RotoBaller Articles By Date',
      operationId: 'RotoballerArticlesByDate',
    },
  })
