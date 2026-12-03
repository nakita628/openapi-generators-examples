import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AssistantManagedConflictResponseDTOSchema,
  TrafficAllocationSchema,
  CreateTrafficAllocationDTOSchema,
  TrafficAllocationPaginatedResponseSchema,
  TrafficAllocationLatestResponseDTOSchema,
  TrafficAllocationStaleConflictResponseDTOSchema,
  TrafficTabMetricsDTOSchema,
} from '../components'

export const trafficAllocationsHandler = new Hono()
  .get(
    '/traffic-allocations',
    describeRoute({
      operationId: 'TrafficAllocationController_findAllPaginated',
      summary: 'List traffic allocations',
      description: "The append-only history of an assistant's allocations, newest first.",
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(TrafficAllocationPaginatedResponseSchema) },
          },
        },
        '403': {
          description:
            'Traffic splitting is not enabled for your organization. The feature is in beta, rolling out to select organizations.',
        },
      },
      tags: ['Traffic Allocations'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          assistantId: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
          sortOrder: v.picklist(['ASC', 'DESC']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/traffic-allocations',
    describeRoute({
      operationId: 'TrafficAllocationController_create',
      summary: 'Create traffic allocation',
      description:
        "Creates a new traffic allocation for an assistant, replacing the one currently in effect. To start or adjust a split, send targets naming published versions (such as \"v7\") with percentages totaling 100; allocationIntent is inferred as 'explicit'. To stop splitting and send every call to the newest published version, send allocationIntent 'follow-latest' with no targets field; stopping always names its intent, so a dropped targets field can never end a split by accident.",
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(TrafficAllocationSchema) } },
        },
        '400': {
          description:
            'Create 400s when the request carries neither targets nor an allocationIntent, when the target set breaks a shape rule (targets combined with follow-latest, an explicit allocation with no targets, duplicate target versions, percentages not totaling 100, no positive percentage), or when a target names a version that does not exist on this assistant.',
        },
        '403': {
          description:
            'Traffic splitting is not enabled for your organization. The feature is in beta, rolling out to select organizations.',
        },
        '404': { description: 'The source assistant does not exist.' },
        '409': {
          description:
            'The provided expectedCurrentAllocationId no longer matches the allocation currently in effect (see TrafficAllocationStaleConflictResponseDTO; omitting the field never conflicts), or Vapi for CX manages the assistant (see AssistantManagedConflictResponseDTO).',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.intersect([
                    TrafficAllocationStaleConflictResponseDTOSchema,
                    v.object({ error: v.literal('stale_allocation') }),
                  ]),
                  v.intersect([
                    AssistantManagedConflictResponseDTOSchema,
                    v.object({ error: v.literal('assistant_managed_by_vapi_agents') }),
                  ]),
                ]),
              ),
            },
          },
        },
      },
      tags: ['Traffic Allocations'],
      security: [{ bearer: [] }],
    }),
    validator('json', CreateTrafficAllocationDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/traffic-allocations/latest',
    describeRoute({
      operationId: 'TrafficAllocationController_latestGet',
      summary: 'Get latest traffic allocation',
      description:
        'The allocation currently in effect for the assistant, with its targets. The response carries no allocation field when traffic splitting has never been configured.',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(TrafficAllocationLatestResponseDTOSchema) },
          },
        },
        '400': { description: 'assistantId is missing or is not a UUID.' },
        '403': {
          description:
            'Traffic splitting is not enabled for your organization. The feature is in beta, rolling out to select organizations.',
        },
      },
      tags: ['Traffic Allocations'],
      security: [{ bearer: [] }],
    }),
    validator('query', v.object({ assistantId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/traffic-allocations/metrics',
    describeRoute({
      operationId: 'TrafficAllocationController_metricsGet',
      summary: 'Get traffic split metrics',
      description:
        "Per-assistant-version call metrics over a time window: call counts, configured vs actual traffic share, duration, cost per minute, latency, ended reasons, a bucketed timeseries, and optional structured output aggregations. Calls with no assistant version are reported as an 'unversioned' row.",
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(TrafficTabMetricsDTOSchema) } },
        },
        '400': {
          description:
            'assistantId is missing or not a UUID, from/to are missing, malformed, or inverted, the window spans more than 2000 buckets, or structuredOutputIds has more than 5 entries or a non-UUID entry.',
        },
        '403': {
          description:
            'Traffic splitting is not enabled for your organization. The feature is in beta, rolling out to select organizations.',
        },
      },
      tags: ['Traffic Allocations'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      v.object({
        assistantId: v.string(),
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        bucket: v.optional(v.picklist(['hour', 'day'])),
        structuredOutputIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
            v.maxLength(5),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/traffic-allocations/:id',
    describeRoute({
      operationId: 'TrafficAllocationController_findOne',
      summary: 'Get traffic allocation',
      description:
        'Returns a single allocation by id, including its targets and actor attribution.',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(TrafficAllocationSchema) } },
        },
        '403': {
          description:
            'Traffic splitting is not enabled for your organization. The feature is in beta, rolling out to select organizations.',
        },
        '404': { description: 'No traffic allocation with this id exists in your organization.' },
      },
      tags: ['Traffic Allocations'],
      security: [{ bearer: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
