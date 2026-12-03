import { Elysia, t } from 'elysia'
import {
  TypesDateTimeSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesUnitMillisSchema,
  LogstashTypesPipelineSchema,
  LogstashTypesPipelineMetadataSchema,
  LogstashTypesPipelineSettingsSchema,
} from '../../components/schemas'
import { LogstashModel } from './model'

export const logstash = new Elysia()
  .model({
    TypesDateTime: TypesDateTimeSchema,
    TypesEpochTimeUnitMillis: TypesEpochTimeUnitMillisSchema,
    TypesUnitMillis: TypesUnitMillisSchema,
    LogstashTypesPipeline: LogstashTypesPipelineSchema,
    LogstashTypesPipelineMetadata: LogstashTypesPipelineMetadataSchema,
    LogstashTypesPipelineSettings: LogstashTypesPipelineSettingsSchema,
  })
  .get('/_logstash/pipeline/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LogstashModel.logstashGetPipeline1Params,
    response: { 200: LogstashModel.logstashGetPipeline1Response200 },
    detail: {
      tags: ['logstash'],
      summary: 'Get Logstash pipelines',
      description:
        'Get pipelines that are used for Logstash Central Management.\n\n## Required authorization\n\n* Cluster privileges: `manage_logstash_pipelines`\n',
      operationId: 'logstash-get-pipeline-1',
    },
  })
  .put('/_logstash/pipeline/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LogstashModel.logstashPutPipelineParams,
    body: 'LogstashTypesPipeline',
    response: { 200: t.Void() },
    detail: {
      tags: ['logstash'],
      summary: 'Create or update a Logstash pipeline',
      description:
        'Create a pipeline that is used for Logstash Central Management.\nIf the specified pipeline exists, it is replaced.\n\n## Required authorization\n\n* Cluster privileges: `manage_logstash_pipelines`\n',
      operationId: 'logstash-put-pipeline',
    },
  })
  .delete('/_logstash/pipeline/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LogstashModel.logstashDeletePipelineParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['logstash'],
      summary: 'Delete a Logstash pipeline',
      description:
        'Delete a pipeline that is used for Logstash Central Management.\nIf the request succeeds, you receive an empty response with an appropriate status code.\n\n## Required authorization\n\n* Cluster privileges: `manage_logstash_pipelines`\n',
      operationId: 'logstash-delete-pipeline',
    },
  })
  .get('/_logstash/pipeline', () => { throw new Error('Not implemented') }, {
    response: { 200: LogstashModel.logstashGetPipelineResponse200 },
    detail: {
      tags: ['logstash'],
      summary: 'Get Logstash pipelines',
      description:
        'Get pipelines that are used for Logstash Central Management.\n\n## Required authorization\n\n* Cluster privileges: `manage_logstash_pipelines`\n',
      operationId: 'logstash-get-pipeline',
    },
  })
