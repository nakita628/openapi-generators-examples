import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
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
      v.object({
        name: v.union([
          TypesNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    validator('query', v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') })),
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
    validator('param', v.object({ name: TypesNameSchema })),
    validator('query', v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') })),
    validator(
      'json',
      v.partial(
        v.object({
          geo_match: v.pipe(
            EnrichTypesPolicySchema,
            v.description(
              'Matches enrich data to incoming documents based on a `geo_shape` query.',
            ),
          ),
          match: v.pipe(
            EnrichTypesPolicySchema,
            v.description('Matches enrich data to incoming documents based on a `term` query.'),
          ),
          range: v.pipe(
            EnrichTypesPolicySchema,
            v.description(
              'Matches a number, date, or IP address in incoming documents to a range in the enrich index based on a `term` query.',
            ),
          ),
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
            'application/json': { schema: resolver(TypesAcknowledgedResponseBaseSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ name: TypesNameSchema })),
    validator('query', v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') })),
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
                v.partial(
                  v.object({
                    status: EnrichExecutePolicyExecuteEnrichPolicyStatusSchema,
                    task: TypesTaskIdSchema,
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ name: TypesNameSchema })),
    validator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_completion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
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
    validator('query', v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') })),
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
                v.object({
                  coordinator_stats: v.pipe(
                    v.array(EnrichStatsCoordinatorStatsSchema),
                    v.description(
                      'Objects containing information about each coordinating ingest node for configured enrich processors.',
                    ),
                  ),
                  executing_policies: v.pipe(
                    v.array(EnrichStatsExecutingPolicySchema),
                    v.description(
                      'Objects containing information about each enrich policy that is currently executing.',
                    ),
                  ),
                  cache_stats: v.optional(
                    v.pipe(
                      v.array(EnrichStatsCacheStatsSchema),
                      v.description(
                        'Objects containing information about the enrich cache stats on each ingest node.',
                      ),
                    ),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('query', v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') })),
    (c) => { throw new Error('Not implemented') },
  )
