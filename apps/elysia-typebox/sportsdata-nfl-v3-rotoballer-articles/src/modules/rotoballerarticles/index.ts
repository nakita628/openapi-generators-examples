import { Elysia } from 'elysia'
import { ArticleSchema, PlayerInfoSchema } from '../../components/schemas'
import { RotoballerarticlesModel } from './model'

export const rotoballerarticles = new Elysia()
  .model({ Article: ArticleSchema, PlayerInfo: PlayerInfoSchema })
  .get('/:format/RotoBallerArticles', ({ params }) => { throw new Error('Not implemented') }, {
    params: RotoballerarticlesModel.RotoballerArticlesParams,
    response: { 200: RotoballerarticlesModel.RotoballerArticlesResponse200 },
    detail: { tags: [], summary: 'RotoBaller Articles', operationId: 'RotoballerArticles' },
  })
