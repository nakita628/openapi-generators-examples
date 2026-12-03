import { Elysia } from 'elysia'
import { SummarySchema } from '../../components/schemas'
import { SummaryModel } from './model'

export const summary = new Elysia()
  .model({ Summary: SummarySchema })
  .get('/summary', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Summary' },
    detail: { tags: ['all'], operationId: 'getSummary' },
  })
