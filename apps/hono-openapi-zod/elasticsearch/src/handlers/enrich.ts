import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TypesAcknowledgedResponseBaseSchema,
  TypesNameSchema,
  TypesTaskIdSchema,
  EnrichExecutePolicyExecuteEnrichPolicyStatusSchema,
  EnrichTypesPolicySchema,
  EnrichStatsCoordinatorStatsSchema,
  EnrichStatsExecutingPolicySchema,
  EnrichStatsCacheStatsSchema,
  EnrichGetPolicy200Response,
} from '../components'

export const enrichHandler = new Hono()
  .get(
    '/_enrich/policy/:name',
    describeRoute({
      tags: ['enrich'],
      summary: 'Get an enrich policy',
      description:
        'Returns information about an enrich policy.\n\n## Required authorization\n\n* Cluster privileges: `monitor_enrich`,`manage_enrich`\n',
      operationId: 'enrich-get-policy',
      responses: { '200': EnrichGetPolicy200Response },
    }),
    validator(
      'param',
      z.object({
        name: z.union([
          TypesNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_enrich/policy/:name',
    describeRoute({
      tags: ['enrich'],
      summary: 'Create an enrich policy',
      description:
        'Creates an enrich policy.\n\n## Required authorization\n\n* Cluster privileges: `manage_enrich`\n',
      operationId: 'enrich-put-policy',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(TypesAcknowledgedResponseBaseSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ name: TypesNameSchema })),
    validator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        geo_match: EnrichTypesPolicySchema.meta({
          description: 'Matches enrich data to incoming documents based on a `geo_shape` query.',
        }).exactOptional(),
        match: EnrichTypesPolicySchema.meta({
          description: 'Matches enrich data to incoming documents based on a `term` query.',
        }).exactOptional(),
        range: EnrichTypesPolicySchema.meta({
          description:
            'Matches a number, date, or IP address in incoming documents to a range in the enrich index based on a `term` query.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_enrich/policy/:name',
    describeRoute({
      tags: ['enrich'],
      summary: 'Delete an enrich policy',
      description:
        'Deletes an existing enrich policy and its enrich index.\n\n## Required authorization\n\n* Cluster privileges: `manage_enrich`\n',
      operationId: 'enrich-delete-policy',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(TypesAcknowledgedResponseBaseSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ name: TypesNameSchema })),
    validator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_enrich/policy/:name/_execute',
    describeRoute({
      tags: ['enrich'],
      summary: 'Run an enrich policy',
      description:
        'Create the enrich index for an existing enrich policy.\n\n## Required authorization\n\n* Cluster privileges: `manage_enrich`\n',
      operationId: 'enrich-execute-policy',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  status: EnrichExecutePolicyExecuteEnrichPolicyStatusSchema.exactOptional(),
                  task: TypesTaskIdSchema.exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ name: TypesNameSchema })),
    validator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        wait_for_completion: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_enrich/policy',
    describeRoute({
      tags: ['enrich'],
      summary: 'Get an enrich policy',
      description:
        'Returns information about an enrich policy.\n\n## Required authorization\n\n* Cluster privileges: `monitor_enrich`,`manage_enrich`\n',
      operationId: 'enrich-get-policy-1',
      responses: { '200': EnrichGetPolicy200Response },
    }),
    validator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_enrich/_stats',
    describeRoute({
      tags: ['enrich'],
      summary: 'Get enrich stats',
      description:
        'Returns enrich coordinator statistics and information about enrich policies that are currently executing.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`monitor_enrich`,`manage_enrich`\n',
      operationId: 'enrich-stats',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  coordinator_stats: z
                    .array(EnrichStatsCoordinatorStatsSchema)
                    .meta({
                      description:
                        'Objects containing information about each coordinating ingest node for configured enrich processors.',
                    }),
                  executing_policies: z
                    .array(EnrichStatsExecutingPolicySchema)
                    .meta({
                      description:
                        'Objects containing information about each enrich policy that is currently executing.',
                    }),
                  cache_stats: z
                    .array(EnrichStatsCacheStatsSchema)
                    .meta({
                      description:
                        'Objects containing information about the enrich cache stats on each ingest node.',
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
