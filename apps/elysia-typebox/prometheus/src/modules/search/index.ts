import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { SearchModel } from './model'

export const search = new Elysia()
  .model({ Error: ErrorSchema })
  .get('/search/metric_names', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.searchMetricNamesQuery,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['metadata'],
      summary: 'Search metric names',
      operationId: 'search-metric-names',
    },
  })
  .post('/search/metric_names', ({ body }) => { throw new Error('Not implemented') }, {
    body: SearchModel.searchMetricNamesPostBody,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['metadata'],
      summary: 'Search metric names',
      operationId: 'search-metric-names-post',
    },
  })
  .get('/search/label_names', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.searchLabelNamesQuery,
    response: { 200: t.Void(), default: 'Error' },
    detail: { tags: ['labels'], summary: 'Search label names', operationId: 'search-label-names' },
  })
  .post('/search/label_names', ({ body }) => { throw new Error('Not implemented') }, {
    body: SearchModel.searchLabelNamesPostBody,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['labels'],
      summary: 'Search label names',
      operationId: 'search-label-names-post',
    },
  })
  .get('/search/label_values', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.searchLabelValuesQuery,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['labels'],
      summary: 'Search label values',
      operationId: 'search-label-values',
    },
  })
  .post('/search/label_values', ({ body }) => { throw new Error('Not implemented') }, {
    body: SearchModel.searchLabelValuesPostBody,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['labels'],
      summary: 'Search label values',
      operationId: 'search-label-values-post',
    },
  })
