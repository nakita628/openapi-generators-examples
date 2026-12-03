import { Elysia, t } from 'elysia'
import {
  BucketSchema,
  BucketsSchema,
  ErrorSchema,
  HealthCheckSchema,
  HealthCheckMeasureSchema,
  LabelSchema,
  LabelsSchema,
  LinkSchema,
  LinksSchema,
  RetentionRuleSchema,
  RetentionRulesSchema,
  SchemaTypeSchema,
  SourceSchema,
  SourcesSchema,
} from '../../components/schemas'
import { SourcesModel } from './model'

export const sources = new Elysia()
  .model({
    Bucket: BucketSchema,
    Buckets: BucketsSchema,
    Error: ErrorSchema,
    HealthCheck: HealthCheckSchema,
    HealthCheckMeasure: HealthCheckMeasureSchema,
    Label: LabelSchema,
    Labels: LabelsSchema,
    Link: LinkSchema,
    Links: LinksSchema,
    RetentionRule: RetentionRuleSchema,
    RetentionRules: RetentionRulesSchema,
    SchemaType: SchemaTypeSchema,
    Source: SourceSchema,
    Sources: SourcesSchema,
  })
  .get('/sources', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.GetSourcesQuery,
    headers: SourcesModel.GetSourcesHeaders,
    response: { 200: 'Sources', default: 'Error' },
    detail: { tags: ['Sources'], summary: 'List all sources', operationId: 'GetSources' },
  })
  .post('/sources', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SourcesModel.PostSourcesHeaders,
    body: 'Source',
    response: { 201: 'Source', default: 'Error' },
    detail: { tags: ['Sources'], summary: 'Create a source', operationId: 'PostSources' },
  })
  .get('/sources/:sourceID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.GetSourcesIDParams,
    headers: SourcesModel.GetSourcesIDHeaders,
    response: { 200: 'Source', 404: 'Error', default: 'Error' },
    detail: { tags: ['Sources'], summary: 'Retrieve a source', operationId: 'GetSourcesID' },
  })
  .delete('/sources/:sourceID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.DeleteSourcesIDParams,
    headers: SourcesModel.DeleteSourcesIDHeaders,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: { tags: ['Sources'], summary: 'Delete a source', operationId: 'DeleteSourcesID' },
  })
  .patch('/sources/:sourceID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.PatchSourcesIDParams,
    headers: SourcesModel.PatchSourcesIDHeaders,
    body: 'Source',
    response: { 200: 'Source', 404: 'Error', default: 'Error' },
    detail: { tags: ['Sources'], summary: 'Update a Source', operationId: 'PatchSourcesID' },
  })
  .get('/sources/:sourceID/health', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.GetSourcesIDHealthParams,
    headers: SourcesModel.GetSourcesIDHealthHeaders,
    response: { 200: 'HealthCheck', 503: 'HealthCheck', default: 'Error' },
    detail: {
      tags: ['Sources'],
      summary: 'Get the health of a source',
      operationId: 'GetSourcesIDHealth',
    },
  })
  .get('/sources/:sourceID/buckets', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.GetSourcesIDBucketsParams,
    query: SourcesModel.GetSourcesIDBucketsQuery,
    headers: SourcesModel.GetSourcesIDBucketsHeaders,
    response: { 200: 'Buckets', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Sources', 'Buckets'],
      summary: 'Get buckets in a source',
      operationId: 'GetSourcesIDBuckets',
    },
  })
