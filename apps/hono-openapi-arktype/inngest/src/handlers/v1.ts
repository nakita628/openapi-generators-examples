import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { WebhookSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/events',
    describeRoute({
      summary: 'List events',
      description: 'Fetches recent events from your environment.',
      operationId: 'ListEvents',
      responses: {
        '200': {
          description: 'The response when listing events.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  data: type(
                    type({
                      internal_id: type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/).describe(
                        'Unique identifier used to represent this event internally and to the API.',
                      ),
                      accountID: type('string.uuid').describe('Your account ID'),
                      environmentID: type('string.uuid').describe('Your environment ID'),
                      source: type('string').describe(
                        'The origin of the event, eg. "key" for an event key.',
                      ),
                      'sourceID?': type('string.uuid').describe(
                        'The ID of the key used to deliver the event',
                      ),
                      receivedAt: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('When the event was received by Inngest'),
                      id: type('string').describe('The `id` field specified in the event'),
                      name: type('string').describe('The `name` field specified in the event'),
                      data: type({}).describe('The `data` field specified in the event'),
                      'user?': type(type({}))
                        .or('null')
                        .describe('The `user` field specified in the event'),
                      ts: type('number.integer').describe('The `ts` field specified in the event'),
                      'v?': type('string | null').describe('The `v` field specified in the event'),
                    }).describe(
                      'An event and metadata attached to the event returned from an API response',
                    ),
                  ).array(),
                  metadata: type({ fetchedAt: 'string', 'cachedUntil?': 'string | null' }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'An error from the API',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'error?': 'string', 'data?': 'string | null', 'status?': 'number.integer' }),
              ),
            },
          },
        },
      },
      tags: ['Events'],
    }),
    validator(
      'query',
      type({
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
      }),
    ),
    validator('header', type({ 'x-inngest-env?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/events/:internalID',
    describeRoute({
      summary: 'Get an event',
      tags: ['Events'],
      responses: {
        '200': {
          description: 'The response when fetching an event',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  data: type({
                    internal_id: type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/).describe(
                      'Unique identifier used to represent this event internally and to the API.',
                    ),
                    accountID: type('string.uuid').describe('Your account ID'),
                    environmentID: type('string.uuid').describe('Your environment ID'),
                    source: type('string').describe(
                      'The origin of the event, eg. "key" for an event key.',
                    ),
                    'sourceID?': type('string.uuid').describe(
                      'The ID of the key used to deliver the event',
                    ),
                    receivedAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('When the event was received by Inngest'),
                    id: type('string').describe('The `id` field specified in the event'),
                    name: type('string').describe('The `name` field specified in the event'),
                    data: type({}).describe('The `data` field specified in the event'),
                    'user?': type(type({}))
                      .or('null')
                      .describe('The `user` field specified in the event'),
                    ts: type('number.integer').describe('The `ts` field specified in the event'),
                    'v?': type('string | null').describe('The `v` field specified in the event'),
                  }).describe(
                    'An event and metadata attached to the event returned from an API response',
                  ),
                  metadata: type({ fetchedAt: 'string', 'cachedUntil?': 'string | null' }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'An error from the API',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'error?': 'string', 'data?': 'string | null', 'status?': 'number.integer' }),
              ),
            },
          },
        },
      },
      operationId: 'GetEvent',
      description: 'Retrieve a single event within your environment, given its internal ID',
    }),
    validator('param', type({ internalID: 'string' })),
    validator('header', type({ 'x-inngest-env?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/events/:internalID/runs',
    describeRoute({
      summary: 'List event function runs',
      tags: ['Events'],
      responses: {
        '200': {
          description: 'The response when fetching function runs',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
        '404': {
          description: 'An error from the API',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'error?': 'string', 'data?': 'string | null', 'status?': 'number.integer' }),
              ),
            },
          },
        },
      },
      operationId: 'ListEventRuns',
      description: 'Returns function runs initialized by the given event',
    }),
    validator('param', type({ internalID: 'string' })),
    validator('header', type({ 'x-inngest-env?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/runs/:runID',
    describeRoute({
      summary: 'Get a function run',
      tags: ['Function runs'],
      responses: {
        '200': {
          description: 'The response when fetching a function run',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
        '404': {
          description: 'An error from the API',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'error?': 'string', 'data?': 'string | null', 'status?': 'number.integer' }),
              ),
            },
          },
        },
      },
      operationId: 'GetRun',
      description: 'Returns a single function run by its run ID',
    }),
    validator('param', type({ runID: 'string' })),
    validator('header', type({ 'x-inngest-env?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/runs/:runID',
    describeRoute({
      summary: 'Cancel a function run',
      operationId: 'CancelRun',
      responses: { '200': { description: 'OK' }, '204': { description: 'No Content' } },
      description:
        'Cancels a running function immediately.  No new steps will run after a function is cancelled.',
      tags: ['Function runs'],
    }),
    validator('param', type({ runID: 'string' })),
    validator('header', type({ 'x-inngest-env?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/runs/:runID/jobs',
    describeRoute({
      summary: 'Fetch function run jobs',
      responses: {
        '200': {
          description: 'The response when fetching function runs',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  data: type(
                    type({
                      'at?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('The time the job is scheduled to run'),
                      'position?': type('number.integer >= 0').describe(
                        'The position of the job within the function queue',
                      ),
                      'attempt?': type('number.integer >= 0').describe(
                        'The attempt number of the job',
                      ),
                    }).describe('A single job returned when listing jobs within a run ID'),
                  ).array(),
                  metadata: type({ fetchedAt: 'string', 'cachedUntil?': 'string | null' }),
                }),
              ),
            },
          },
        },
      },
      operationId: 'GetRunJobs',
      description:
        "An endpoint to fetch a subset of the function run's jobs within the function_id queue, in order of earliest to latest. This primarily allows you to see the order of the run's jobs within the function queue.\n\nA single function enqueues all function run jobs wihtin the same queue.  This endpoint fetches a subset of jobs for a given function run.\n\nThis endpoint is rate limited and cached for 5 seconds.",
      tags: ['Function runs'],
    }),
    validator('param', type({ runID: 'string' })),
    validator('header', type({ 'x-inngest-env?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/signals',
    describeRoute({
      summary: 'Resume signal',
      description: 'Sends data to resume a given signal',
      operationId: 'ResumeSignal',
      responses: {
        '200': {
          description: 'The run ID of the run resumed.',
          content: { 'application/json': { schema: resolver(type({ 'run_id?': 'string' })) } },
        },
        '401': {
          description: 'An error from the API',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'error?': 'string', 'data?': 'string | null', 'status?': 'number.integer' }),
              ),
            },
          },
        },
      },
      tags: ['Signals'],
      security: [{ 'your-signing-key': [] }],
    }),
    validator('header', type({ 'x-inngest-env?': 'string' })),
    validator(
      'json',
      type({
        'signal?': type('string').describe(
          'The signal to resume.  This is a unique string, and represents a single run waiting for the signal via `step.waitForSignal`.',
        ),
        'data?': type('string').describe('The data to be sent to the waiting function run.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/cancellations',
    describeRoute({
      summary: 'List cancellations',
      tags: ['Cancellations'],
      responses: {
        '200': {
          description: 'The response when listing cancellations',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
      operationId: 'ListCancellations',
      description: 'Returns all cancellations in your environment',
    }),
    validator('header', type({ 'x-inngest-env?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/cancellations',
    describeRoute({
      summary: 'Create a cancellation',
      tags: ['Cancellations'],
      operationId: 'CreateCancellation',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
      description:
        'Creates a bulk cancellation, cancelling all functions in the given time range matching an optional expression',
    }),
    validator('header', type({ 'x-inngest-env?': 'string' })),
    validator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/cancellations/:id',
    describeRoute({
      summary: 'Delete a cancellation',
      tags: ['Cancellations'],
      responses: { '200': { description: 'Cancellation deleted' } },
      operationId: 'DeleteCancellation',
      description:
        'Delete a cancellation, preventing the cancellation from stopping function runs between the given dates with a given expression.',
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'x-inngest-env?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks',
    describeRoute({
      operationId: 'ListWebhooks',
      summary: 'Get webhooks',
      description: 'Get all webhook endpoints in the given environment.',
      tags: ['Webhooks'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: { $ref: '#/components/responses/Webhook' },
              examples: {
                clerk: {
                  value: {
                    data: [
                      {
                        id: '5e627760-ce58-4068-861e-bcfe5161382e',
                        name: 'Clerk',
                        transform:
                          'function transform(evt) { return { name: `clerk/${evt.type}`, data: evt.data }; }',
                        url: 'https://inn.gs/e/eRqRM2PcvLbQ8mwmnCq7SnjD3mclZrk5WGBpB-AbIkJY0cBZpiceni8ktSDF3WCjarOHOkciliKjrXLoi7fHqw',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/webhooks',
    describeRoute({
      operationId: 'CreateWebhook',
      summary: 'Create webhook',
      description: 'Create a new webhook endpoint with the given configuration.',
      tags: ['Webhooks'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: { $ref: '#/components/responses/Webhook' },
              examples: {
                clerk: {
                  value: {
                    data: {
                      id: '5e627760-ce58-4068-861e-bcfe5161382e',
                      name: 'Clerk',
                      transform:
                        'function transform(evt) { return { name: `clerk/${evt.type}`, data: evt.data }; }',
                      url: 'https://inn.gs/e/eRqRM2PcvLbQ8mwmnCq7SnjD3mclZrk5WGBpB-AbIkJY0cBZpiceni8ktSDF3WCjarOHOkciliKjrXLoi7fHqw',
                    },
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('json', CreateOrUpdateWebhookRequestBody),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks/:id',
    describeRoute({
      operationId: 'GetWebhook',
      summary: 'Get webhook',
      description: "Get a webhook endpoint's configuration",
      tags: ['Webhooks'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: { $ref: '#/components/responses/Webhook' },
              examples: {
                clerk: {
                  value: {
                    data: {
                      id: '5e627760-ce58-4068-861e-bcfe5161382e',
                      name: 'Clerk',
                      transform:
                        'function transform(evt) { return { name: `clerk/${evt.type}`, data: evt.data }; }',
                      url: 'https://inn.gs/e/eRqRM2PcvLbQ8mwmnCq7SnjD3mclZrk5WGBpB-AbIkJY0cBZpiceni8ktSDF3WCjarOHOkciliKjrXLoi7fHqw',
                    },
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/webhooks/:id',
    describeRoute({
      operationId: 'UpdateWebhook',
      summary: 'Update webhook',
      description: "Update a webhook endpoint's configuration",
      tags: ['Webhooks'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: { $ref: '#/components/responses/Webhook' },
              examples: {
                clerk: {
                  value: {
                    data: {
                      id: '5e627760-ce58-4068-861e-bcfe5161382e',
                      name: 'Clerk',
                      transform:
                        'function transform(evt) { return { name: `clerk/${evt.type}`, data: evt.data }; }',
                      url: 'https://inn.gs/e/eRqRM2PcvLbQ8mwmnCq7SnjD3mclZrk5WGBpB-AbIkJY0cBZpiceni8ktSDF3WCjarOHOkciliKjrXLoi7fHqw',
                    },
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/webhooks/:id',
    describeRoute({
      operationId: 'DeleteWebhook',
      summary: 'Delete webhook',
      description: 'Delete a webhook endpoint',
      tags: ['Webhooks'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'data?': type({
                    'id?': type('string.uuid').describe(
                      'Unique identifier of the webhook endpoint',
                    ),
                  }),
                }),
              ),
              example: { data: { id: '5e627760-ce58-4068-861e-bcfe5161382e' } },
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
