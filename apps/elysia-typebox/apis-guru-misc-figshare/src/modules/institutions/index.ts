import { Elysia, t } from 'elysia'
import { ArticleSchema, TimelineSchema, TimelineUpdateSchema } from '../../components/schemas'
import { InstitutionsModel } from './model'

export const institutions = new Elysia()
  .model({ Article: ArticleSchema, Timeline: TimelineSchema, TimelineUpdate: TimelineUpdateSchema })
  .get('/institutions/:institution_string_id/articles/filter-by', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InstitutionsModel.institution_articlesParams,
    query: InstitutionsModel.institution_articlesQuery,
    response: { 200: InstitutionsModel.institution_articlesResponse200, 500: t.Void() },
    detail: {
      tags: ['institutions'],
      summary: 'Public Licenses',
      description: 'Returns a list of articles belonging to the institution',
      operationId: 'institution_articles',
    },
  })
