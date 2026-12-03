import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TypesIdSchema,
  TypesIdsSchema,
  LogstashTypesPipelineSchema,
  LogstashGetPipeline200Response,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdsSchema }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
    validator('json', toStandardSchemaV1(LogstashTypesPipelineSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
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
