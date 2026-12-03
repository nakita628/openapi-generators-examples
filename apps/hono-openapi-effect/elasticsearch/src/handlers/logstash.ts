import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            TypesIdSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesIdSchema)),
            ),
          ]),
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(LogstashTypesPipelineSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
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
