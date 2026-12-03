import { Elysia } from 'elysia'
import { ProductionCompanySchema } from '../../components/schemas'
import { StudioModel } from './model'

export const studio = new Elysia()
  .model({ ProductionCompany: ProductionCompanySchema })
  .get('/studio/:studioId', ({ params }) => { throw new Error('Not implemented') }, {
    params: StudioModel.getStudioByStudioIdParams,
    response: { 200: 'ProductionCompany' },
    detail: {
      tags: ['tmdb'],
      summary: 'Get movie studio details',
      description: 'Returns movie studio details in a JSON object.',
      operationId: 'getStudioByStudioId',
    },
  })
