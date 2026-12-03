import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateCriterionParametersSchema,
  CreateImportParametersSchema,
  CreateImportResponseSchema,
  CreateMonitorParametersSchema,
  CreateWebhookParametersSchema,
  CreateWebsetParametersSchema,
  EntitySchema,
  EventSchema,
  EventTypeSchema,
  GetWebsetResponseSchema,
  ImportSchema,
  ListEventsResponseSchema,
  ListImportsResponseSchema,
  ListMonitorRunsResponseSchema,
  ListMonitorsResponseSchema,
  ListWebhookAttemptsResponseSchema,
  ListWebhooksResponseSchema,
  ListWebsetItemResponseSchema,
  ListWebsetsResponseSchema,
  MonitorBehaviorSchema,
  MonitorCadenceSchema,
  MonitorRunSchema,
  MonitorSchema,
  PreviewWebsetResponseSchema,
  WebhookSchema,
  WebsetEnrichmentFormatSchema,
  WebsetEnrichmentSchema,
  WebsetItemSchema,
  WebsetSchema,
  WebsetSearchBehaviorSchema,
  WebsetSearchSchema,
  WebsetsTeamInfoSchema,
} from '../components'

const t = initTRPC.create()

export const v0Router = t.router({
  getV0TeamsMe: t.procedure.output(WebsetsTeamInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV0Websets: t.procedure
    .input(
      type({
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'limit?': 'number >= 1 & number <= 100',
        'search?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(ListWebsetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0Websets: t.procedure
    .input(CreateWebsetParametersSchema)
    .output(WebsetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0WebsetsId: t.procedure
    .input(type({ id: 'string', 'expand?': "'items'[]" }))
    .output(GetWebsetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0WebsetsId: t.procedure
    .input(
      type({
        id: 'string',
        'metadata?': type(
          type({
            '[string]': type('string').narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
          }),
        )
          .or('null')
          .describe('Set of key-value pairs you want to associate with this object.'),
        'title?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Optional name that appears anywhere the Webset is displayed.'),
      }),
    )
    .output(WebsetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV0WebsetsId: t.procedure
    .input(type({ id: 'string' }))
    .output(WebsetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0WebsetsIdCancel: t.procedure
    .input(type({ id: 'string' }))
    .output(WebsetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0WebsetsWebsetSearches: t.procedure
    .input(
      type({
        webset: 'string',
        count: type('number >= 1').describe(
          'Number of Items the Search will attempt to find.\n\nThe actual number of Items found may be less than this number depending on the query complexity.',
        ),
        query: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe(
            'Natural language search query describing what you are looking for.\n\nBe specific and descriptive about your requirements, characteristics, and any constraints that help narrow down the results.\n\nAny URLs provided will be crawled and used as additional context for the search.',
          ),
        'entity?': EntitySchema.describe(
          'Entity the search returns results for. Detected from the query when omitted.',
        ),
        'criteria?': type(type(CreateCriterionParametersSchema).array())
          .and(type('1 <= unknown[] <= 5'))
          .describe(
            'Criteria every Item is evaluated against. Generated from the query when omitted.',
          ),
        'maxPeoplePerCompany?': type('number.integer >= 1').describe(
          'Optional soft cap for people searches. When set, the search will try to include at most this many matching people from the same current employer company.',
        ),
        'exclude?': type(
          type({
            source: "'import' | 'webset'",
            id: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .describe('The ID of the source to exclude.'),
          }),
        )
          .array()
          .describe("Imports or Websets whose items are left out of this search's results."),
        'scope?': type(
          type({
            source: "'import' | 'webset'",
            id: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .describe('The ID of the source to search.'),
            'relationship?': type({
              definition: type('string').describe(
                'What the relationship of the entities you hope to find is relative to the entities contained in the provided source.',
              ),
              limit: 'number >= 1 & number <= 10',
            }),
          }),
        )
          .array()
          .describe(
            'Limit the search to specific sources (existing imports). Any results found within these sources matching the search criteria will be included in the Webset.',
          ),
        'recall?': type('boolean').describe(
          "Whether to estimate how many relevant results exist for this search. The estimate is returned in the search's `recall` field.",
        ),
        'behavior?': WebsetSearchBehaviorSchema.describe(
          'How this search interacts with existing items in the Webset:\n\n- **override**: Replace existing items and evaluate all items against new criteria\n- **append**: Add new items to existing ones, keeping items that match the new criteria',
        ),
        'metadata?': type({
          '[string]': type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        }).describe('Set of key-value pairs you want to associate with this object.'),
      }),
    )
    .output(WebsetSearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0WebsetsWebsetSearchesId: t.procedure
    .input(type({ webset: 'string', id: 'string' }))
    .output(WebsetSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0WebsetsWebsetSearchesIdCancel: t.procedure
    .input(type({ webset: 'string', id: 'string' }))
    .output(WebsetSearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0WebsetsWebsetEnrichments: t.procedure
    .input(
      type({
        webset: 'string',
        description: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe(
            'Provide a description of the enrichment task you want to perform to each Webset Item.',
          ),
        'format?': WebsetEnrichmentFormatSchema.describe(
          'Format of the enrichment response.\n\nWe automatically select the best format based on the description. If you want to explicitly specify the format, you can do so here.',
        ),
        'options?': type(
          type(type({ label: type('string').describe('The label of the option') })).array(),
        )
          .and(type('1 <= unknown[] <= 150'))
          .describe(
            'When the format is options, the different options for the enrichment agent to choose from.',
          ),
        'metadata?': type({
          '[string]': type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        }).describe('Set of key-value pairs you want to associate with this object.'),
      }),
    )
    .output(WebsetEnrichmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0WebsetsWebsetEnrichmentsId: t.procedure
    .input(type({ webset: 'string', id: 'string' }))
    .output(WebsetEnrichmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV0WebsetsWebsetEnrichmentsId: t.procedure
    .input(type({ webset: 'string', id: 'string' }))
    .output(WebsetEnrichmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV0WebsetsWebsetEnrichmentsId: t.procedure
    .input(
      type({
        webset: 'string',
        id: 'string',
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe(
            'Provide a description of the enrichment task you want to perform to each Webset Item.',
          ),
        'format?': WebsetEnrichmentFormatSchema.describe(
          'Format of the enrichment response.\n\nWe automatically select the best format based on the description. If you want to explicitly specify the format, you can do so here.',
        ),
        'options?': type(
          type(type({ label: type('string').describe('The label of the option') })).array(),
        )
          .and(type('1 <= unknown[] <= 150'))
          .describe(
            'When the format is options, the different options for the enrichment agent to choose from.',
          ),
        'metadata?': type(
          type({
            '[string]': type('string').narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
          }),
        )
          .or('null')
          .describe('Set of key-value pairs you want to associate with this object.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0WebsetsWebsetEnrichmentsIdCancel: t.procedure
    .input(type({ webset: 'string', id: 'string' }))
    .output(WebsetEnrichmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0WebsetsWebsetItemsId: t.procedure
    .input(type({ webset: 'string', id: 'string' }))
    .output(WebsetItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV0WebsetsWebsetItemsId: t.procedure
    .input(type({ webset: 'string', id: 'string' }))
    .output(WebsetItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0WebsetsWebsetItems: t.procedure
    .input(
      type({
        webset: 'string',
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'sourceId?': 'string',
      }),
    )
    .output(ListWebsetItemResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0WebsetsPreview: t.procedure
    .input(type({ 'search?': 'boolean' }))
    .output(PreviewWebsetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0Monitors: t.procedure
    .input(
      type({
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'websetId?': 'string',
      }),
    )
    .output(ListMonitorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0Monitors: t.procedure
    .input(CreateMonitorParametersSchema)
    .output(MonitorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0MonitorsId: t.procedure
    .input(type({ id: 'string' }))
    .output(MonitorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV0MonitorsId: t.procedure
    .input(type({ id: 'string' }))
    .output(MonitorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV0MonitorsId: t.procedure
    .input(
      type({
        id: 'string',
        'metadata?': type({ '[string]': 'string' }),
        'status?': type("'enabled' | 'disabled'").describe('The status of the monitor.'),
        'cadence?': MonitorCadenceSchema,
        'behavior?': MonitorBehaviorSchema,
      }),
    )
    .output(MonitorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0MonitorsMonitorRuns: t.procedure
    .input(type({ monitor: 'string' }))
    .output(ListMonitorRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0MonitorsMonitorRunsId: t.procedure
    .input(type({ monitor: 'string', id: 'string' }))
    .output(MonitorRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0Imports: t.procedure
    .input(
      type({
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'limit?': 'number.integer >= 1 & number.integer <= 200',
      }),
    )
    .output(ListImportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0Imports: t.procedure
    .input(CreateImportParametersSchema)
    .output(CreateImportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0ImportsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ImportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV0ImportsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ImportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV0ImportsId: t.procedure
    .input(type({ id: 'string', 'metadata?': type({ '[string]': 'string' }), 'title?': 'string' }))
    .output(ImportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0Webhooks: t.procedure
    .input(
      type({
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'limit?': 'number.integer >= 1 & number.integer <= 200',
      }),
    )
    .output(ListWebhooksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0Webhooks: t.procedure
    .input(CreateWebhookParametersSchema)
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0WebhooksId: t.procedure
    .input(type({ id: 'string' }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV0WebhooksId: t.procedure
    .input(type({ id: 'string' }))
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV0WebhooksId: t.procedure
    .input(
      type({
        id: 'string',
        'events?': type(type(EventTypeSchema).array())
          .and(type('1 <= unknown[] <= 19'))
          .describe('The events to trigger the webhook'),
        'url?': type('string.url').describe('The URL to send the webhook to'),
        'metadata?': type({
          '[string]': type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        }).describe('Set of key-value pairs you want to associate with this object.'),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0WebhooksIdAttempts: t.procedure
    .input(
      type({
        id: 'string',
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'eventType?': EventTypeSchema,
        'successful?': 'boolean',
      }),
    )
    .output(ListWebhookAttemptsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0Events: t.procedure
    .input(
      type({
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'types?': type(
          type.enumerated(
            'webset.created',
            'webset.deleted',
            'webset.paused',
            'webset.idle',
            'webset.search.created',
            'webset.search.canceled',
            'webset.search.completed',
            'webset.search.updated',
            'import.created',
            'import.completed',
            'webset.item.created',
            'webset.item.enriched',
            'monitor.created',
            'monitor.updated',
            'monitor.deleted',
            'monitor.run.created',
            'monitor.run.completed',
            'webset.export.created',
            'webset.export.completed',
          ),
        ).array(),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(ListEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0EventsId: t.procedure
    .input(type({ id: 'string' }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
