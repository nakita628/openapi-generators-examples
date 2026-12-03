import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import {
  TypesNameSchema,
  TypesUuidSchema,
  TypesElasticsearchVersionInfoSchema,
} from '../components'

export const rootHandler = new Hono()
  .get(
    '/',
    describeRoute({
      tags: ['info'],
      summary: 'Get cluster info',
      description:
        'Get basic build, version, and cluster information.\n::: In Serverless, `version.number` always reports the next target Elasticsearch release version at the time of the request. Serverless does not track to a traditional release versioning model; it is continuously updated. The version number is provided to maintain compatibility with existing clients, but it is not meaningful for assessing feature availability. Clients should detect a Serverless environment by checking for `build_flavor: serverless`.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      externalDocs: {
        description: 'Learn about Serverless differences',
        url: 'https://www.elastic.co/docs/deploy-manage/deploy/elastic-cloud/differences-from-other-elasticsearch-offerings',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/rest-api-root.html',
      },
      operationId: 'info',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    cluster_name: TypesNameSchema.annotate({
                      description: "The responding cluster's name.",
                    }),
                    cluster_uuid: TypesUuidSchema,
                    name: TypesNameSchema.annotate({ description: "The responding node's name." }),
                    tagline: Schema.String,
                    version: TypesElasticsearchVersionInfoSchema.annotate({
                      description:
                        'Version information for the Elasticsearch cluster. In Serverless, `version.number` always reports the next target Elasticsearch release version at the time of the request, not an actual deployed version. The version number is provided to maintain client compatibility but is not meaningful for assessing feature availability. Use `build_flavor: serverless` to detect a Serverless environment.',
                    }),
                  }),
                ),
              ),
              examples: {
                RootNodeInfoResponseExample1: {
                  summary: 'Stack response',
                  description: 'A successful response from `GET /`.',
                  value:
                    '{\n  "name": "instance-0000000000",\n  "cluster_name": "my_test_cluster",\n  "cluster_uuid": "zk-HjQtYQGyL3NFSSu7InA",\n  "version": {\n    "number": "9.1.0",\n    "build_flavor": "default",\n    "build_type": "docker",\n    "build_hash": 0,\n    "build_date": "2025-07-09T22:10:13.578Z",\n    "build_snapshot": false,\n    "lucene_version": "10.2.2",\n    "minimum_wire_compatibility_version": "8.19.0",\n    "minimum_index_compatibility_version": "8.0.0"\n  },\n  "tagline": "You Know, for Search"\n}',
                },
                RootNodeInfoResponseExample2: {
                  summary: 'Serverless response',
                  description:
                    'A successful response from `GET /` on Serverless. The `version.number` shown here is illustrative; Serverless always reports the next target Elasticsearch release version at the time of the request, so the actual value will differ from this example.',
                  value:
                    '{\n  "name": "serverless",\n  "cluster_name": "my_test_serverless_cluster",\n  "cluster_uuid": "8xx0pi24Squnf4PFDOAtwg",\n  "version": {\n    "number": "9.4.0",\n    "build_flavor": "serverless",\n    "build_type": "docker",\n    "build_hash": "6b73650b7c4192d4a7ef1d75a368dad7d28f1ae0",\n    "build_date": "2026-03-31T12:25:05.021Z",\n    "build_snapshot": false,\n    "lucene_version": "10.4.0",\n    "minimum_wire_compatibility_version": "9.4.0",\n    "minimum_index_compatibility_version": "9.4.0"\n  },\n  "tagline": "You Know, for Search"\n}',
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/',
    describeRoute({
      tags: ['cluster'],
      summary: 'Ping the cluster',
      description: 'Get information about whether the cluster is running.',
      operationId: 'ping',
      responses: { '200': { description: '', content: { 'application/json': {} } } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
