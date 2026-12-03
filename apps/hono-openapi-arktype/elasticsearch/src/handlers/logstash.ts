import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TypesIdSchema,
  LogstashTypesPipelineSchema,
  LogstashGetPipeline200Response,
} from '../components'

export const logstashHandler = new Hono()
  .get(
    '/_logstash/pipeline/:id',
    describeRoute({
      tags: ['logstash'],
      summary: 'Get Logstash pipelines',
      description:
        'Get pipelines that are used for Logstash Central Management.\n\n## Required authorization\n\n* Cluster privileges: `manage_logstash_pipelines`\n',
      externalDocs: {
        description: 'Centralized pipeline management',
        url: 'https://www.elastic.co/docs/reference/logstash/logstash-centralized-pipeline-management',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/logstash-api-get-pipeline.html',
      },
      operationId: 'logstash-get-pipeline-1',
      responses: { '200': LogstashGetPipeline200Response },
    }),
    validator(
      'param',
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_logstash/pipeline/:id',
    describeRoute({
      tags: ['logstash'],
      summary: 'Create or update a Logstash pipeline',
      description:
        'Create a pipeline that is used for Logstash Central Management.\nIf the specified pipeline exists, it is replaced.\n\n## Required authorization\n\n* Cluster privileges: `manage_logstash_pipelines`\n',
      externalDocs: {
        description: 'Centralized pipeline management',
        url: 'https://www.elastic.co/docs/reference/logstash/logstash-centralized-pipeline-management',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/logstash-api-put-pipeline.html',
      },
      operationId: 'logstash-put-pipeline',
      responses: { '200': { description: '', content: { 'application/json': {} } } },
    }),
    validator('param', type({ id: TypesIdSchema })),
    validator('json', LogstashTypesPipelineSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_logstash/pipeline/:id',
    describeRoute({
      tags: ['logstash'],
      summary: 'Delete a Logstash pipeline',
      description:
        'Delete a pipeline that is used for Logstash Central Management.\nIf the request succeeds, you receive an empty response with an appropriate status code.\n\n## Required authorization\n\n* Cluster privileges: `manage_logstash_pipelines`\n',
      externalDocs: {
        description: 'Centralized pipeline management',
        url: 'https://www.elastic.co/docs/reference/logstash/logstash-centralized-pipeline-management',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/logstash-api-delete-pipeline.html',
      },
      operationId: 'logstash-delete-pipeline',
      responses: { '200': { description: '', content: { 'application/json': {} } } },
    }),
    validator('param', type({ id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_logstash/pipeline',
    describeRoute({
      tags: ['logstash'],
      summary: 'Get Logstash pipelines',
      description:
        'Get pipelines that are used for Logstash Central Management.\n\n## Required authorization\n\n* Cluster privileges: `manage_logstash_pipelines`\n',
      externalDocs: {
        description: 'Centralized pipeline management',
        url: 'https://www.elastic.co/docs/reference/logstash/logstash-centralized-pipeline-management',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/logstash-api-get-pipeline.html',
      },
      operationId: 'logstash-get-pipeline',
      responses: { '200': LogstashGetPipeline200Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
