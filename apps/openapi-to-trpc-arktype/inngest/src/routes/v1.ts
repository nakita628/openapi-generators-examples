import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Events: t.procedure
    .input(
      type({
        'received_before?': 'string',
        'received_after?': 'string',
        'limit?': 'number >= 1 & number <= 100',
        'name?': 'string',
        'cursor?': 'string',
      }),
    )
    .output(
      type({
        data: type(
          type({
            internal_id: type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/).describe(
              'Unique identifier used to represent this event internally and to the API.',
            ),
            accountID: type('string.uuid').describe('Your account ID'),
            environmentID: type('string.uuid').describe('Your environment ID'),
            source: type('string').describe('The origin of the event, eg. "key" for an event key.'),
            'sourceID?': type('string.uuid').describe(
              'The ID of the key used to deliver the event',
            ),
            receivedAt: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('When the event was received by Inngest'),
            id: type('string').describe('The `id` field specified in the event'),
            name: type('string').describe('The `name` field specified in the event'),
            data: type({}).describe('The `data` field specified in the event'),
            'user?': type(type({})).or('null').describe('The `user` field specified in the event'),
            ts: type('number.integer').describe('The `ts` field specified in the event'),
            'v?': type('string | null').describe('The `v` field specified in the event'),
          }).describe('An event and metadata attached to the event returned from an API response'),
        ).array(),
        metadata: type({ fetchedAt: 'string', 'cachedUntil?': 'string | null' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EventsInternalID: t.procedure
    .input(type({ internalID: 'string' }))
    .output(
      type({
        data: type({
          internal_id: type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/).describe(
            'Unique identifier used to represent this event internally and to the API.',
          ),
          accountID: type('string.uuid').describe('Your account ID'),
          environmentID: type('string.uuid').describe('Your environment ID'),
          source: type('string').describe('The origin of the event, eg. "key" for an event key.'),
          'sourceID?': type('string.uuid').describe('The ID of the key used to deliver the event'),
          receivedAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('When the event was received by Inngest'),
          id: type('string').describe('The `id` field specified in the event'),
          name: type('string').describe('The `name` field specified in the event'),
          data: type({}).describe('The `data` field specified in the event'),
          'user?': type(type({})).or('null').describe('The `user` field specified in the event'),
          ts: type('number.integer').describe('The `ts` field specified in the event'),
          'v?': type('string | null').describe('The `v` field specified in the event'),
        }).describe('An event and metadata attached to the event returned from an API response'),
        metadata: type({ fetchedAt: 'string', 'cachedUntil?': 'string | null' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EventsInternalIDRuns: t.procedure
    .input(type({ internalID: 'string' }))
    .output(
      type({
        data: type(
          type({
            run_id: type('string').describe('The ID of the function run'),
            run_started_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('When the function run was scheduled'),
            'ended_at?': type('string | null').describe(
              'If the function has ended, the end time.  A function has ended if the status is not Running.',
            ),
            status: "'Running' | 'Completed' | 'Failed' | 'Cancelled'",
            'output?': type('string | null').describe(
              'Data returned from the function handler. The data structure returned will match what the function returns.',
            ),
            function_id: 'string',
            function_version: 'number.integer',
            environment_id: 'string',
            'event_id?': type('string | null').describe(
              'The internal ID of the triggering event, if the function was initialized via an event',
            ),
            'batch_id?': type('string | null').describe(
              'The ID of the batch, if this function was initialized via a batch of events',
            ),
            'original_run_id?': type('string | null').describe(
              'The run ID of the original run, if this is a replay',
            ),
            'cron?': type('string | null').describe(
              'The cron used to initialize this scheduled function, if the function was initialized via a cron',
            ),
          }),
        ).array(),
        metadata: type({ fetchedAt: 'string', 'cachedUntil?': 'string | null' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RunsRunID: t.procedure
    .input(type({ runID: 'string' }))
    .output(
      type({
        data: type({
          run_id: type('string').describe('The ID of the function run'),
          run_started_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('When the function run was scheduled'),
          'ended_at?': type('string | null').describe(
            'If the function has ended, the end time.  A function has ended if the status is not Running.',
          ),
          status: "'Running' | 'Completed' | 'Failed' | 'Cancelled'",
          'output?': type('string | null').describe(
            'Data returned from the function handler. The data structure returned will match what the function returns.',
          ),
          function_id: 'string',
          function_version: 'number.integer',
          environment_id: 'string',
          'event_id?': type('string | null').describe(
            'The internal ID of the triggering event, if the function was initialized via an event',
          ),
          'batch_id?': type('string | null').describe(
            'The ID of the batch, if this function was initialized via a batch of events',
          ),
          'original_run_id?': type('string | null').describe(
            'The run ID of the original run, if this is a replay',
          ),
          'cron?': type('string | null').describe(
            'The cron used to initialize this scheduled function, if the function was initialized via a cron',
          ),
        }),
        metadata: type({ fetchedAt: 'string', 'cachedUntil?': 'string | null' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RunsRunID: t.procedure.input(type({ runID: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1RunsRunIDJobs: t.procedure
    .input(type({ runID: 'string' }))
    .output(
      type({
        data: type(
          type({
            'at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The time the job is scheduled to run'),
            'position?': type('number.integer >= 0').describe(
              'The position of the job within the function queue',
            ),
            'attempt?': type('number.integer >= 0').describe('The attempt number of the job'),
          }).describe('A single job returned when listing jobs within a run ID'),
        ).array(),
        metadata: type({ fetchedAt: 'string', 'cachedUntil?': 'string | null' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Signals: t.procedure
    .input(
      type({
        'signal?': type('string').describe(
          'The signal to resume.  This is a unique string, and represents a single run waiting for the signal via `step.waitForSignal`.',
        ),
        'data?': type('string').describe('The data to be sent to the waiting function run.'),
      }),
    )
    .output(type({ 'run_id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Cancellations: t.procedure
    .output(
      type({
        'data?': type(
          type({
            id: 'string',
            environment_id: 'string',
            function_internal_id: 'string',
            function_id: 'string',
            started_before: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'started_after?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'if?': 'string',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Cancellations: t.procedure
    .input(
      type({
        app_id: type('string').describe(
          'The client ID specified via the SDK for the app, eg: `new Inngest({ id: "this-id" })`',
        ),
        function_id: type('string').describe('The function ID specified in the SDK'),
        started_before: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'started_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'if?': 'string',
      }),
    )
    .output(
      type({
        'data?': type({
          id: 'string',
          environment_id: 'string',
          function_internal_id: 'string',
          function_id: 'string',
          started_before: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'started_after?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'if?': 'string',
        }),
        'error?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CancellationsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Webhooks: t.procedure.output(WebhookResponse).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Webhooks: t.procedure
    .input(CreateOrUpdateWebhookRequestBody)
    .output(WebhookResponse)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WebhooksId: t.procedure
    .input(type({ id: 'string' }))
    .output(WebhookResponse)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WebhooksId: t.procedure
    .input(
      type({
        id: 'string',
        'name?': type('string').describe('A custom descripter for the webhook endpoint'),
        'transform?': type('string').describe(
          'A JavaScript transform function that accepts the inbound request components and returns an object in the Inngest event payload format.',
        ),
      }),
    )
    .output(WebhookResponse)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WebhooksId: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        'data?': type({
          'id?': type('string.uuid').describe('Unique identifier of the webhook endpoint'),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
