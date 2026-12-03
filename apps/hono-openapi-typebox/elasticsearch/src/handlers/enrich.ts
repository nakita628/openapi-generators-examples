import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesNameSchema,
  TypesTaskIdSchema,
  TypesNamesSchema,
  EnrichExecutePolicyExecuteEnrichPolicyStatusSchema,
  EnrichTypesPolicySchema,
  EnrichStatsCoordinatorStatsSchema,
  EnrichStatsExecutingPolicySchema,
  EnrichStatsCacheStatsSchema,
  EnrichGetPolicy200Response,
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
    validator('param', toStandardSchemaV1(Type.Object({ name: TypesNamesSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: TypesNameSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          geo_match: Type.Optional(EnrichTypesPolicySchema),
          match: Type.Optional(EnrichTypesPolicySchema),
          range: Type.Optional(EnrichTypesPolicySchema),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: TypesNameSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(EnrichExecutePolicyExecuteEnrichPolicyStatusSchema),
                    task: Type.Optional(TypesTaskIdSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: TypesNameSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
          wait_for_completion: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    coordinator_stats: Type.Array(EnrichStatsCoordinatorStatsSchema, {
                      description:
                        'Objects containing information about each coordinating ingest node for configured enrich processors.',
                    }),
                    executing_policies: Type.Array(EnrichStatsExecutingPolicySchema, {
                      description:
                        'Objects containing information about each enrich policy that is currently executing.',
                    }),
                    cache_stats: Type.Optional(
                      Type.Array(EnrichStatsCacheStatsSchema, {
                        description:
                          'Objects containing information about the enrich cache stats on each ingest node.',
                      }),
                    ),
                  }),
                ),
              ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
