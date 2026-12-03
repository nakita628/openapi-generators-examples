import { Elysia, t } from 'elysia'
import { StatsModel } from './model'

export const stats = new Elysia()
  .get('/stats/usage', ({ query }) => { throw new Error('Not implemented') }, {
    query: StatsModel.get_usage_stats_resourceQuery,
    response: { 200: t.Void() },
    detail: { tags: ['stats'], operationId: 'get_usage_stats_resource' },
  })
  .get('/stats/:inbox_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StatsModel.get_stats_resourceParams,
    query: StatsModel.get_stats_resourceQuery,
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['stats'],
      summary: 'Get inbox statistics',
      description:
        'Compute and return statistics on the given inbox, optionally restricted to a date range and a field.\n\nStats will return per field:\n- accuracy\n- precision\n- f1 score\n- recall\n\n**Note** Depending on the date range and fields, computation might be intensive\n\n**Permission required:** view_statistics',
      operationId: 'get_stats_resource',
    },
  })
  .get('/stats/:inbox_id/automation_blockers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StatsModel.get_automation_blockers_statsParams,
    query: StatsModel.get_automation_blockers_statsQuery,
    response: { 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['stats'],
      summary: 'Get summary or details of automation blockers',
      description: '**Permission required:** view_statistics',
      operationId: 'get_automation_blockers_stats',
    },
  })
  .post('/stats/:inbox_id/blue_dots', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StatsModel.post_blue_dots_resourceParams,
    body: StatsModel.post_blue_dots_resourceBody,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['stats'],
      summary: 'Get the Blue Dots statistics for the inbox',
      description:
        'Compute and return the blue dots statistics, optionally restricted to date range, fields and versions\n\n**Permission required:** submit',
      operationId: 'post_blue_dots_resource',
    },
  })
  .get('/stats/:inbox_id/evaluated_versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StatsModel.get_evaluated_versionsParams,
    query: StatsModel.get_evaluated_versionsQuery,
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['stats'],
      summary: 'Get the documents with evaluated versions',
      description:
        'If filter_on_version_date is True, the document\nversions are filtered by timestamp, otherwise, documents are filtered by receive_time.\n\n**Permission required:** view_statistics',
      operationId: 'get_evaluated_versions',
    },
  })
  .get('/stats/:inbox_id/processing', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StatsModel.get_processing_statsParams,
    query: StatsModel.get_processing_statsQuery,
    response: { 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['stats'],
      summary: 'Get processing runtime stats',
      description:
        '**This endpoint is in _preview_ and its interface may change.**\n\nCompute statistics over the documents in the inbox. These stats include:\n- mean\n- min\n- max\n- standard deviation\n- 50th percentile\n- 95th percentile\n- 99th percentile\n\nDocuments are grouped by their page count: this is currently the *only* supported group by attribute.\n\nDocuments can be further filter by any given start or end date: the filter will apply to the start\nprocessing date, and *not* to the done date.\n\n**Permission required:** view_statistics',
      operationId: 'get_processing_stats',
    },
  })
  .get('/stats/:inbox_id/volume', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StatsModel.get_volume_statsParams,
    query: StatsModel.get_volume_statsQuery,
    response: { 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['stats'],
      summary: '**Permission required:** view_statistics',
      operationId: 'get_volume_stats',
    },
  })
  .get('/stats/:inbox_id/accuracy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StatsModel.get_accuracy_resourceParams,
    query: StatsModel.get_accuracy_resourceQuery,
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['stats'],
      summary: 'Get the Accuracy counts on documents, sections and fields in the given inbox',
      description: '**Permission required:** view_statistics',
      operationId: 'get_accuracy_resource',
    },
  })
  .get('/stats/:inbox_id/stp', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StatsModel.get_stp_resourceParams,
    query: StatsModel.get_stp_resourceQuery,
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['stats'],
      summary: 'Get the STP counts on documents, sections and fields in the given inbox',
      description: '**Permission required:** view_statistics',
      operationId: 'get_stp_resource',
    },
  })
