import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TypesDurationSchema,
  IndicesUpdateAliasesActionSchema,
  IndicesUpdateAliasesIndicesUpdateAliasesResponseBodySchema,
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
            schema: resolver(
              toStandardSchemaV1(IndicesUpdateAliasesIndicesUpdateAliasesResponseBodySchema),
            ),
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
    toStandardSchemaV1(
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        actions: Type.Optional(
          Type.Array(IndicesUpdateAliasesActionSchema, { description: 'Actions to perform.' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
