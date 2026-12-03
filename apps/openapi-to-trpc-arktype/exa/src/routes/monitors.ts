import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchMonitorsRequestSchema,
  BatchMonitorsResponseSchema,
  CreateSearchMonitorParametersSchema,
  CreateSearchMonitorResponseSchema,
  ListSearchMonitorRunsResponseSchema,
  ListSearchMonitorsResponseSchema,
  SearchMonitorContentsSchema,
  SearchMonitorOutputSchemaSchema,
  SearchMonitorRunSchema,
  SearchMonitorSchema,
  TriggerSearchMonitorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const monitorsRouter = t.router({
  getMonitors: t.procedure
    .input(
      type({
        'status?': type("'active' | 'paused' | 'disabled'").describe('Filter monitors by status'),
        'cursor?': type('string').describe('Pagination cursor from a previous response'),
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Number of results per page',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe('Filter monitors by name (case-insensitive substring match)'),
        'metadata?': type({ '[string]': 'string' }).describe(
          'Filter monitors by metadata key-value pairs (exact match, AND semantics). Use bracket notation: `metadata[key]=value`.',
        ),
      }),
    )
    .output(ListSearchMonitorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMonitors: t.procedure
    .input(CreateSearchMonitorParametersSchema)
    .output(CreateSearchMonitorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMonitorsBatch: t.procedure
    .input(BatchMonitorsRequestSchema)
    .output(BatchMonitorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMonitorsId: t.procedure
    .input(type({ id: type('string').describe('The monitor ID') }))
    .output(SearchMonitorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMonitorsId: t.procedure
    .input(type({ id: type('string').describe('The monitor ID') }))
    .output(SearchMonitorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMonitorsId: t.procedure
    .input(
      type({
        id: type('string').describe('The monitor ID'),
        'name?': type('string | null').describe('Update the monitor name'),
        'status?': type("'active' | 'paused'").describe(
          'Update the monitor status (can only set to `active` or `paused`)',
        ),
        'search?': type({
          'query?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .describe('The query string for the search.'),
          'numResults?': type('number.integer >= 1 & number.integer <= 100').describe(
            'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
          ),
          'includeDomains?': type('string[]').describe('Restrict search results to these domains.'),
          'excludeDomains?': type('string[]').describe(
            'Exclude these domains from search results.',
          ),
          'contents?': SearchMonitorContentsSchema,
        }).describe('Partial search params to merge. All fields are optional for updates.'),
        'trigger?': type(
          type({
            'type?': type("'interval'").describe(
              'The type of trigger. Currently only `interval` is supported.',
            ),
            'period?': type('string').describe(
              'A duration string specifying how often the monitor runs (e.g., "1h", "6h", "1d", "7d"). Single-unit only. Minimum interval is 1 hour.',
            ),
          }),
        )
          .or('null')
          .describe('Update the schedule. Set to null to remove the schedule.'),
        'outputSchema?': SearchMonitorOutputSchemaSchema,
        'metadata?': type(
          type({ '[string]': 'string' }).describe(
            'Caller-provided key-value metadata for your own tracking.',
          ),
        )
          .or('null')
          .describe(
            'Update metadata. Set to null to remove. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
          ),
        'webhook?': type({
          'url?': type('string.url').describe(
            'The HTTPS URL to receive webhook events. Must not point to localhost or private IP ranges.',
          ),
          'events?': type(
            "'monitor.created' | 'monitor.updated' | 'monitor.deleted' | 'monitor.run.created' | 'monitor.run.completed'",
          )
            .array()
            .describe('Which events to subscribe to. Defaults to all events if not specified.'),
        }).describe('Partial webhook params to merge. All fields are optional for updates.'),
      }),
    )
    .output(SearchMonitorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMonitorsIdTrigger: t.procedure
    .input(type({ id: type('string').describe('The monitor ID') }))
    .output(TriggerSearchMonitorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMonitorsIdRuns: t.procedure
    .input(
      type({
        id: type('string').describe('The monitor ID'),
        'cursor?': type('string').describe('Pagination cursor from a previous response'),
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Number of results per page',
        ),
      }),
    )
    .output(ListSearchMonitorRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMonitorsIdRunsRunId: t.procedure
    .input(
      type({
        id: type('string').describe('The monitor ID'),
        runId: type('string').describe('The run ID'),
      }),
    )
    .output(SearchMonitorRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
