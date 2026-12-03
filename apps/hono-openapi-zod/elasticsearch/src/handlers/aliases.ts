import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  IndicesUpdateAliasesActionSchema,
  IndicesUpdateAliasesIndicesUpdateAliasesResponseBodySchema,
} from '../components'

export const aliasesHandler = new Hono().post(
  '/_aliases',
  describeRoute({
    tags: ['indices'],
    summary: 'Update aliases and delete indices atomically',
    description:
      'Applies one or more actions in a single request:\n\n- Add a data stream or index to an alias.\n- Remove a data stream or index from an alias.\n- Delete an index in that same request, so the deletion and the alias changes are applied together.\n\nFor example, you can replace an index with an alias of the same name.\n\nNOTE: Every `remove_index` action in the request runs first, before any `add` or `remove` actions, no matter where it sits in the `actions` array.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
    operationId: 'indices-update-aliases',
    responses: {
      '200': {
        description: '',
        content: {
          'application/json': {
            schema: resolver(IndicesUpdateAliasesIndicesUpdateAliasesResponseBodySchema),
            examples: {
              IndicesUpdateAliasesExample1: {
                summary: 'A partially successful response',
                description:
                  'When using multiple actions, if some succeed and some fail, the API returns a list of per-action results. For example, if the alias `logs-non-existing` does not exist, the API returns a 404 error for the `remove` action.',
                value:
                  '{\n  "acknowledged": true,\n  "errors": true,\n  "action_results": [\n    {\n      "action": {\n        "type": "remove",\n        "indices": [\n          "logs-nginx.access-prod"\n        ],\n        "aliases": [\n          "logs-non-existing"\n        ]\n      },\n      "status": 404,\n      "error": {\n        "type": "aliases_not_found_exception",\n        "reason": "aliases [logs-non-existing] missing",\n        "resource.type": "aliases",\n        "resource.id": "logs-non-existing"\n      }\n    },\n    {\n      "action": {\n        "type": "add",\n        "indices": [\n          "logs-nginx.access-default"\n        ],\n        "aliases": [\n          "logs-non-existing"\n        ]\n      },\n      "status": 200\n    }\n  ]\n}',
              },
            },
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
      timeout: z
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
      actions: z
        .array(IndicesUpdateAliasesActionSchema)
        .meta({ description: 'Actions to perform.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
