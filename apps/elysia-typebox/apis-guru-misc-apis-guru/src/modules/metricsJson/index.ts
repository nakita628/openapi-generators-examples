import { Elysia } from 'elysia'
import { MetricsSchema } from '../../components/schemas'
import { MetricsJsonModel } from './model'

export const metricsJson = new Elysia()
  .model({ Metrics: MetricsSchema })
  .get('/metrics.json', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Metrics' },
    detail: {
      tags: ['APIs'],
      summary: 'Get basic metrics',
      description:
        'Some basic metrics for the entire directory.\nJust stunning numbers to put on a front page and are intended purely for WoW effect :)\n',
      operationId: 'getMetrics',
    },
  })
