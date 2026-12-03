import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const EventSchema = type({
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
}).describe('An event and metadata attached to the event returned from an API response')

export type Event = typeof EventSchema.infer

export const FunctionRunSchema = type({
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
})

export type FunctionRun = typeof FunctionRunSchema.infer

export const JobSchema = type({
  'at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the job is scheduled to run'),
  'position?': type('number.integer >= 0').describe(
    'The position of the job within the function queue',
  ),
  'attempt?': type('number.integer >= 0').describe('The attempt number of the job'),
}).describe('A single job returned when listing jobs within a run ID')

export type Job = typeof JobSchema.infer

export const CancellationSchema = type({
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
})

export type Cancellation = typeof CancellationSchema.infer

export const WebhookSchema = type({
  'name?': type('string').describe('A custom descripter for the webhook endpoint'),
  'transform?': type('string').describe(
    'A JavaScript transform function that accepts the inbound request components and returns an object in the Inngest event payload format.',
  ),
})

export type Webhook = typeof WebhookSchema.infer

export const XInngestEnvParamsSchema = type('string')

export const YourSigningKeySecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description: 'The signing key from your environment',
}

export const CreateOrUpdateWebhookRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'data?': type({
          'id?': type('string.uuid').describe('Unique identifier of the webhook endpoint'),
          'name?': type('string').describe('A custom descripter for the webhook endpoint'),
          'url?': type('string.url').describe('Unique URL endpoint'),
          'transform?': type('string').describe(
            'A JavaScript transform function that accepts the inbound request components and returns an object in the Inngest event payload format.',
          ),
        }),
      }),
    },
  },
}

export const EventListResponse = {
  description: 'The response when listing events.',
  content: {
    'application/json': {
      schema: type({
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
    },
  },
}
export const ErrorResponse = {
  description: 'An error from the API',
  content: {
    'application/json': {
      schema: type({ 'error?': 'string', 'data?': 'string | null', 'status?': 'number.integer' }),
    },
  },
}
export const EventResponse = {
  description: 'The response when fetching an event',
  content: {
    'application/json': {
      schema: type({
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
    },
  },
}
export const FunctionRunResponse = {
  description: 'The response when fetching a function run',
  content: {
    'application/json': {
      schema: type({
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
    },
  },
}
export const FunctionRunListResponse = {
  description: 'The response when fetching function runs',
  content: {
    'application/json': {
      schema: type({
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
    },
  },
}
export const JobListResponse = {
  description: 'The response when fetching function runs',
  content: {
    'application/json': {
      schema: type({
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
    },
  },
}
export const CancellationListResponse = {
  description: 'The response when listing cancellations',
  content: {
    'application/json': {
      schema: type({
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
    },
  },
}
export const WebhookResponse = {
  description: 'A webhook endpoint configuration',
  content: {
    'application/json': {
      schema: type({
        'data?': type({
          'id?': type('string.uuid').describe('Unique identifier of the webhook endpoint'),
          'name?': type('string').describe('A custom descripter for the webhook endpoint'),
          'url?': type('string.url').describe('Unique URL endpoint'),
          'transform?': type('string').describe(
            'A JavaScript transform function that accepts the inbound request components and returns an object in the Inngest event payload format.',
          ),
          'created_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'updated_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      }),
    },
  },
}

export const getV1EventsHandler = defineHandler({
  query: {
    '~standard': type({
      'received_before?': 'string',
      'received_after?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1 & number <= 100'),
      'name?': 'string',
      'cursor?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-inngest-env?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      data: type(
        type({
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
      ).array(),
      metadata: type({ fetchedAt: 'string', 'cachedUntil?': 'string | null' }),
    })['~standard'],
  },
})

export const getV1EventsInternalIDHandler = defineHandler({
  param: { '~standard': type({ internalID: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-inngest-env?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getV1EventsInternalIDRunsHandler = defineHandler({
  param: { '~standard': type({ internalID: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-inngest-env?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getV1RunsRunIDHandler = defineHandler({
  param: { '~standard': type({ runID: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-inngest-env?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const deleteV1RunsRunIDHandler = defineHandler({
  param: { '~standard': type({ runID: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-inngest-env?': 'string' })['~standard'] },
})

export const getV1RunsRunIDJobsHandler = defineHandler({
  param: { '~standard': type({ runID: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-inngest-env?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postV1SignalsHandler = defineHandler({
  header: { '~standard': type({ 'x-inngest-env?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'signal?': type('string').describe(
        'The signal to resume.  This is a unique string, and represents a single run waiting for the signal via `step.waitForSignal`.',
      ),
      'data?': type('string').describe('The data to be sent to the waiting function run.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'run_id?': 'string' })['~standard'] },
})

export const getV1CancellationsHandler = defineHandler({
  header: { '~standard': type({ 'x-inngest-env?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postV1CancellationsHandler = defineHandler({
  header: { '~standard': type({ 'x-inngest-env?': 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const deleteV1CancellationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-inngest-env?': 'string' })['~standard'] },
})

export const getV1WebhooksHandler = defineHandler({
  response: { '~standard': WebhookResponse['~standard'] },
})

export const postV1WebhooksHandler = defineHandler({
  json: { '~standard': CreateOrUpdateWebhookRequestBody['~standard'] },
  response: { '~standard': WebhookResponse['~standard'] },
})

export const getV1WebhooksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': WebhookResponse['~standard'] },
})

export const putV1WebhooksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': WebhookSchema['~standard'] },
  response: { '~standard': WebhookResponse['~standard'] },
})

export const deleteV1WebhooksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'data?': type({
        'id?': type('string.uuid').describe('Unique identifier of the webhook endpoint'),
      }),
    })['~standard'],
  },
})
