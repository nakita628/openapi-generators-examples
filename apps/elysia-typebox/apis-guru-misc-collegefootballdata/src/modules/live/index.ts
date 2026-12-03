import { Elysia } from 'elysia'
import { LivePlayByPlaySchema } from '../../components/schemas'
import { LiveModel } from './model'

export const live = new Elysia()
  .model({ LivePlayByPlay: LivePlayByPlaySchema })
  .get('/live/plays', ({ query }) => { throw new Error('Not implemented') }, {
    query: LiveModel.getLivePlaysQuery,
    response: { 200: 'LivePlayByPlay' },
    detail: {
      tags: ['plays'],
      summary: 'Live metrics and PBP (Patreon only)',
      description: 'Get live metrics and PBP',
      operationId: 'getLivePlays',
    },
  })
