import { Elysia } from 'elysia'
import {
  EmptySchema,
  ListTraceSinksResponseSchema,
  OutputConfigSchema,
  TraceSinkSchema,
} from '../../components/schemas'
import { V2beta1Model } from './model'

export const v2beta1 = new Elysia()
  .model({
    Empty: EmptySchema,
    ListTraceSinksResponse: ListTraceSinksResponseSchema,
    OutputConfig: OutputConfigSchema,
    TraceSink: TraceSinkSchema,
  })
  .get('/v2beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.cloudtraceProjectsTraceSinksGetParams,
    query: V2beta1Model.cloudtraceProjectsTraceSinksGetQuery,
    response: { 200: 'TraceSink' },
    detail: {
      tags: ['projects'],
      description: 'Get a trace sink by name under the parent resource (GCP project).',
      operationId: 'cloudtrace.projects.traceSinks.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/trace.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/trace.readonly'],
        },
      ],
    },
  })
  .delete('/v2beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.cloudtraceProjectsTraceSinksDeleteParams,
    query: V2beta1Model.cloudtraceProjectsTraceSinksDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes a sink.',
      operationId: 'cloudtrace.projects.traceSinks.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/trace.append'],
          Oauth2c: ['https://www.googleapis.com/auth/trace.append'],
        },
      ],
    },
  })
  .patch('/v2beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.cloudtraceProjectsTraceSinksPatchParams,
    query: V2beta1Model.cloudtraceProjectsTraceSinksPatchQuery,
    body: 'TraceSink',
    response: { 200: 'TraceSink' },
    detail: {
      tags: ['projects'],
      description:
        "Updates a sink. This method updates fields in the existing sink according to the provided update mask. The sink's name cannot be changed nor any output-only fields (e.g. the writer_identity).",
      operationId: 'cloudtrace.projects.traceSinks.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/trace.append'],
          Oauth2c: ['https://www.googleapis.com/auth/trace.append'],
        },
      ],
    },
  })
  .get('/v2beta1/:parent/traceSinks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.cloudtraceProjectsTraceSinksListParams,
    query: V2beta1Model.cloudtraceProjectsTraceSinksListQuery,
    response: { 200: 'ListTraceSinksResponse' },
    detail: {
      tags: ['projects'],
      description: 'List all sinks for the parent resource (GCP project).',
      operationId: 'cloudtrace.projects.traceSinks.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/trace.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/trace.readonly'],
        },
      ],
    },
  })
  .post('/v2beta1/:parent/traceSinks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.cloudtraceProjectsTraceSinksCreateParams,
    query: V2beta1Model.cloudtraceProjectsTraceSinksCreateQuery,
    body: 'TraceSink',
    response: { 200: 'TraceSink' },
    detail: {
      tags: ['projects'],
      description:
        "Creates a sink that exports trace spans to a destination. The export of newly-ingested traces begins immediately, unless the sink's `writer_identity` is not permitted to write to the destination. A sink can export traces only from the resource owning the sink (the 'parent').",
      operationId: 'cloudtrace.projects.traceSinks.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/trace.append'],
          Oauth2c: ['https://www.googleapis.com/auth/trace.append'],
        },
      ],
    },
  })
