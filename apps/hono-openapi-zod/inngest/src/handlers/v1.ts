import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  data: z.array(
                    z
                      .object({
                        internal_id: z
                          .ulid()
                          .meta({
                            description:
                              'Unique identifier used to represent this event internally and to the API.',
                          }),
                        accountID: z.uuid().meta({ description: 'Your account ID' }),
                        environmentID: z.uuid().meta({ description: 'Your environment ID' }),
                        source: z
                          .string()
                          .meta({
                            description: 'The origin of the event, eg. "key" for an event key.',
                          }),
                        sourceID: z
                          .uuid()
                          .meta({ description: 'The ID of the key used to deliver the event' })
                          .exactOptional(),
                        receivedAt: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'When the event was received by Inngest' }),
                        id: z
                          .string()
                          .meta({ description: 'The `id` field specified in the event' }),
                        name: z
                          .string()
                          .meta({ description: 'The `name` field specified in the event' }),
                        data: z
                          .object({})
                          .meta({ description: 'The `data` field specified in the event' }),
                        user: z
                          .object({})
                          .nullable()
                          .meta({ description: 'The `user` field specified in the event' })
                          .exactOptional(),
                        ts: z.int().meta({ description: 'The `ts` field specified in the event' }),
                        v: z
                          .string()
                          .nullable()
                          .meta({ description: 'The `v` field specified in the event' })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'An event and metadata attached to the event returned from an API response',
                      }),
                  ),
                  metadata: z.object({
                    fetchedAt: z.string(),
                    cachedUntil: z.string().nullable().exactOptional(),
                  }),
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
                z.object({
                  error: z.string().exactOptional(),
                  data: z.string().nullable().exactOptional(),
                  status: z.int().exactOptional(),
                }),
              ),
            },
          },
        },
      },
      tags: ['Events'],
    }),
    validator(
      'query',
      z.object({
        received_before: z.string().exactOptional(),
        received_after: z.string().default('1H ago, as an RFC3339 timestamp').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(100),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-inngest-env': z.string().exactOptional() })),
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
                z.object({
                  data: z
                    .object({
                      internal_id: z
                        .ulid()
                        .meta({
                          description:
                            'Unique identifier used to represent this event internally and to the API.',
                        }),
                      accountID: z.uuid().meta({ description: 'Your account ID' }),
                      environmentID: z.uuid().meta({ description: 'Your environment ID' }),
                      source: z
                        .string()
                        .meta({
                          description: 'The origin of the event, eg. "key" for an event key.',
                        }),
                      sourceID: z
                        .uuid()
                        .meta({ description: 'The ID of the key used to deliver the event' })
                        .exactOptional(),
                      receivedAt: z.iso
                        .datetime({ offset: true })
                        .meta({ description: 'When the event was received by Inngest' }),
                      id: z.string().meta({ description: 'The `id` field specified in the event' }),
                      name: z
                        .string()
                        .meta({ description: 'The `name` field specified in the event' }),
                      data: z
                        .object({})
                        .meta({ description: 'The `data` field specified in the event' }),
                      user: z
                        .object({})
                        .nullable()
                        .meta({ description: 'The `user` field specified in the event' })
                        .exactOptional(),
                      ts: z.int().meta({ description: 'The `ts` field specified in the event' }),
                      v: z
                        .string()
                        .nullable()
                        .meta({ description: 'The `v` field specified in the event' })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'An event and metadata attached to the event returned from an API response',
                    }),
                  metadata: z.object({
                    fetchedAt: z.string(),
                    cachedUntil: z.string().nullable().exactOptional(),
                  }),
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
                z.object({
                  error: z.string().exactOptional(),
                  data: z.string().nullable().exactOptional(),
                  status: z.int().exactOptional(),
                }),
              ),
            },
          },
        },
      },
      operationId: 'GetEvent',
      description: 'Retrieve a single event within your environment, given its internal ID',
    }),
    validator('param', z.object({ internalID: z.string() })),
    validator('header', z.object({ 'x-inngest-env': z.string().exactOptional() })),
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
                z.object({
                  data: z.array(
                    z.object({
                      run_id: z.string().meta({ description: 'The ID of the function run' }),
                      run_started_at: z.iso
                        .datetime({ offset: true })
                        .meta({ description: 'When the function run was scheduled' }),
                      ended_at: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'If the function has ended, the end time.  A function has ended if the status is not Running.',
                        })
                        .exactOptional(),
                      status: z
                        .enum(['Running', 'Completed', 'Failed', 'Cancelled'])
                        .meta({ readOnly: true }),
                      output: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'Data returned from the function handler. The data structure returned will match what the function returns.',
                        })
                        .exactOptional(),
                      function_id: z.string(),
                      function_version: z.int(),
                      environment_id: z.string(),
                      event_id: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'The internal ID of the triggering event, if the function was initialized via an event',
                        })
                        .exactOptional(),
                      batch_id: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'The ID of the batch, if this function was initialized via a batch of events',
                        })
                        .exactOptional(),
                      original_run_id: z
                        .string()
                        .nullable()
                        .meta({
                          description: 'The run ID of the original run, if this is a replay',
                        })
                        .exactOptional(),
                      cron: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'The cron used to initialize this scheduled function, if the function was initialized via a cron',
                        })
                        .exactOptional(),
                    }),
                  ),
                  metadata: z.object({
                    fetchedAt: z.string(),
                    cachedUntil: z.string().nullable().exactOptional(),
                  }),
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
                z.object({
                  error: z.string().exactOptional(),
                  data: z.string().nullable().exactOptional(),
                  status: z.int().exactOptional(),
                }),
              ),
            },
          },
        },
      },
      operationId: 'ListEventRuns',
      description: 'Returns function runs initialized by the given event',
    }),
    validator('param', z.object({ internalID: z.string() })),
    validator('header', z.object({ 'x-inngest-env': z.string().exactOptional() })),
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
                z.object({
                  data: z.object({
                    run_id: z.string().meta({ description: 'The ID of the function run' }),
                    run_started_at: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'When the function run was scheduled' }),
                    ended_at: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'If the function has ended, the end time.  A function has ended if the status is not Running.',
                      })
                      .exactOptional(),
                    status: z
                      .enum(['Running', 'Completed', 'Failed', 'Cancelled'])
                      .meta({ readOnly: true }),
                    output: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'Data returned from the function handler. The data structure returned will match what the function returns.',
                      })
                      .exactOptional(),
                    function_id: z.string(),
                    function_version: z.int(),
                    environment_id: z.string(),
                    event_id: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'The internal ID of the triggering event, if the function was initialized via an event',
                      })
                      .exactOptional(),
                    batch_id: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'The ID of the batch, if this function was initialized via a batch of events',
                      })
                      .exactOptional(),
                    original_run_id: z
                      .string()
                      .nullable()
                      .meta({ description: 'The run ID of the original run, if this is a replay' })
                      .exactOptional(),
                    cron: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'The cron used to initialize this scheduled function, if the function was initialized via a cron',
                      })
                      .exactOptional(),
                  }),
                  metadata: z.object({
                    fetchedAt: z.string(),
                    cachedUntil: z.string().nullable().exactOptional(),
                  }),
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
                z.object({
                  error: z.string().exactOptional(),
                  data: z.string().nullable().exactOptional(),
                  status: z.int().exactOptional(),
                }),
              ),
            },
          },
        },
      },
      operationId: 'GetRun',
      description: 'Returns a single function run by its run ID',
    }),
    validator('param', z.object({ runID: z.string() })),
    validator('header', z.object({ 'x-inngest-env': z.string().exactOptional() })),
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
    validator('param', z.object({ runID: z.string() })),
    validator('header', z.object({ 'x-inngest-env': z.string().exactOptional() })),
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
                z.object({
                  data: z.array(
                    z
                      .object({
                        at: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'The time the job is scheduled to run' })
                          .exactOptional(),
                        position: z
                          .int()
                          .min(0)
                          .meta({
                            description: 'The position of the job within the function queue',
                          })
                          .exactOptional(),
                        attempt: z
                          .int()
                          .min(0)
                          .meta({ description: 'The attempt number of the job' })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'A single job returned when listing jobs within a run ID',
                      }),
                  ),
                  metadata: z.object({
                    fetchedAt: z.string(),
                    cachedUntil: z.string().nullable().exactOptional(),
                  }),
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
    validator('param', z.object({ runID: z.string() })),
    validator('header', z.object({ 'x-inngest-env': z.string().exactOptional() })),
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
          content: {
            'application/json': {
              schema: resolver(z.object({ run_id: z.string().exactOptional() })),
            },
          },
        },
        '401': {
          description: 'An error from the API',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z.string().exactOptional(),
                  data: z.string().nullable().exactOptional(),
                  status: z.int().exactOptional(),
                }),
              ),
            },
          },
        },
      },
      tags: ['Signals'],
      security: [{ 'your-signing-key': [] }],
    }),
    validator('header', z.object({ 'x-inngest-env': z.string().exactOptional() })),
    validator(
      'json',
      z.object({
        signal: z
          .string()
          .meta({
            description:
              'The signal to resume.  This is a unique string, and represents a single run waiting for the signal via `step.waitForSignal`.',
          })
          .exactOptional(),
        data: z
          .string()
          .meta({ description: 'The data to be sent to the waiting function run.' })
          .exactOptional(),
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
                z.object({
                  data: z
                    .array(
                      z.object({
                        id: z.string(),
                        environment_id: z.string(),
                        function_internal_id: z.string(),
                        function_id: z.string(),
                        started_before: z.iso.datetime({ offset: true }),
                        started_after: z.iso.datetime({ offset: true }).exactOptional(),
                        if: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
      operationId: 'ListCancellations',
      description: 'Returns all cancellations in your environment',
    }),
    validator('header', z.object({ 'x-inngest-env': z.string().exactOptional() })),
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
                z.object({
                  data: z
                    .object({
                      id: z.string(),
                      environment_id: z.string(),
                      function_internal_id: z.string(),
                      function_id: z.string(),
                      started_before: z.iso.datetime({ offset: true }),
                      started_after: z.iso.datetime({ offset: true }).exactOptional(),
                      if: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  error: z.string().exactOptional(),
                }),
              ),
            },
          },
        },
      },
      description:
        'Creates a bulk cancellation, cancelling all functions in the given time range matching an optional expression',
    }),
    validator('header', z.object({ 'x-inngest-env': z.string().exactOptional() })),
    validator(
      'json',
      z.object({
        app_id: z
          .string()
          .meta({
            description:
              'The client ID specified via the SDK for the app, eg: `new Inngest({ id: "this-id" })`',
          }),
        function_id: z.string().meta({ description: 'The function ID specified in the SDK' }),
        started_before: z.iso.datetime({ offset: true }),
        started_after: z.iso.datetime({ offset: true }).exactOptional(),
        if: z.string().exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'x-inngest-env': z.string().exactOptional() })),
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
    validator(
      'json',
      z.lazy(() => CreateOrUpdateWebhookRequestBody),
    ),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
                z.object({
                  data: z
                    .object({
                      id: z
                        .uuid()
                        .meta({ description: 'Unique identifier of the webhook endpoint' })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
              example: { data: { id: '5e627760-ce58-4068-861e-bcfe5161382e' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
