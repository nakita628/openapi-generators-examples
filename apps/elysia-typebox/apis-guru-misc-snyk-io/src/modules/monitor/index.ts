import { Elysia, t } from 'elysia'
import { MonitorModel } from './model'

export const monitor = new Elysia().post('/monitor/dep-graph', ({ query, body }) => { throw new Error('Not implemented') }, {
  query: MonitorModel.MonitorDepGraphQuery,
  body: MonitorModel.MonitorDepGraphBody,
  response: { 200: t.Void() },
  detail: {
    tags: ['Monitor'],
    summary: 'Monitor Dep Graph',
    description:
      'Use this endpoint to monitor a [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata).',
    operationId: 'Monitor Dep Graph',
  },
})
