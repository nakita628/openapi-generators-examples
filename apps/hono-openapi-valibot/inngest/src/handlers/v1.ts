import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  data: v.array(
                    v.pipe(
                      v.object({
                        internal_id: v.pipe(
                          v.pipe(v.string(), v.ulid()),
                          v.description(
                            'Unique identifier used to represent this event internally and to the API.',
                          ),
                        ),
                        accountID: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                            ),
                          ),
                          v.description('Your account ID'),
                        ),
                        environmentID: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                            ),
                          ),
                          v.description('Your environment ID'),
                        ),
                        source: v.pipe(
                          v.string(),
                          v.description('The origin of the event, eg. "key" for an event key.'),
                        ),
                        sourceID: v.optional(
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                              ),
                            ),
                            v.description('The ID of the key used to deliver the event'),
                          ),
                        ),
                        receivedAt: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('When the event was received by Inngest'),
                        ),
                        id: v.pipe(
                          v.string(),
                          v.description('The `id` field specified in the event'),
                        ),
                        name: v.pipe(
                          v.string(),
                          v.description('The `name` field specified in the event'),
                        ),
                        data: v.pipe(
                          v.object({}),
                          v.description('The `data` field specified in the event'),
                        ),
                        user: v.optional(
                          v.pipe(
                            v.nullable(v.object({})),
                            v.description('The `user` field specified in the event'),
                          ),
                        ),
                        ts: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The `ts` field specified in the event'),
                        ),
                        v: v.optional(
                          v.pipe(
                            v.nullable(v.string()),
                            v.description('The `v` field specified in the event'),
                          ),
                        ),
                      }),
                      v.description(
                        'An event and metadata attached to the event returned from an API response',
                      ),
                    ),
                  ),
                  metadata: v.object({
                    fetchedAt: v.string(),
                    cachedUntil: v.optional(v.nullable(v.string())),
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
                v.partial(
                  v.object({
                    error: v.string(),
                    data: v.nullable(v.string()),
                    status: v.pipe(v.number(), v.integer()),
                  }),
                ),
              ),
            },
          },
        },
      },
      tags: ['Events'],
    }),
    validator(
      'query',
      v.object({
        received_before: v.optional(v.string()),
        received_after: v.optional(v.string(), '1H ago, as an RFC3339 timestamp'),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        name: v.optional(v.string()),
        cursor: v.optional(v.string()),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-inngest-env': v.string() }))),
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
                v.object({
                  data: v.pipe(
                    v.object({
                      internal_id: v.pipe(
                        v.pipe(v.string(), v.ulid()),
                        v.description(
                          'Unique identifier used to represent this event internally and to the API.',
                        ),
                      ),
                      accountID: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        v.description('Your account ID'),
                      ),
                      environmentID: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        v.description('Your environment ID'),
                      ),
                      source: v.pipe(
                        v.string(),
                        v.description('The origin of the event, eg. "key" for an event key.'),
                      ),
                      sourceID: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                            ),
                          ),
                          v.description('The ID of the key used to deliver the event'),
                        ),
                      ),
                      receivedAt: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('When the event was received by Inngest'),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('The `id` field specified in the event'),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('The `name` field specified in the event'),
                      ),
                      data: v.pipe(
                        v.object({}),
                        v.description('The `data` field specified in the event'),
                      ),
                      user: v.optional(
                        v.pipe(
                          v.nullable(v.object({})),
                          v.description('The `user` field specified in the event'),
                        ),
                      ),
                      ts: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The `ts` field specified in the event'),
                      ),
                      v: v.optional(
                        v.pipe(
                          v.nullable(v.string()),
                          v.description('The `v` field specified in the event'),
                        ),
                      ),
                    }),
                    v.description(
                      'An event and metadata attached to the event returned from an API response',
                    ),
                  ),
                  metadata: v.object({
                    fetchedAt: v.string(),
                    cachedUntil: v.optional(v.nullable(v.string())),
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
                v.partial(
                  v.object({
                    error: v.string(),
                    data: v.nullable(v.string()),
                    status: v.pipe(v.number(), v.integer()),
                  }),
                ),
              ),
            },
          },
        },
      },
      operationId: 'GetEvent',
      description: 'Retrieve a single event within your environment, given its internal ID',
    }),
    validator('param', v.object({ internalID: v.string() })),
    validator('header', v.partial(v.object({ 'x-inngest-env': v.string() }))),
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
                v.object({
                  data: v.array(
                    v.object({
                      run_id: v.pipe(v.string(), v.description('The ID of the function run')),
                      run_started_at: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('When the function run was scheduled'),
                      ),
                      ended_at: v.optional(
                        v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'If the function has ended, the end time.  A function has ended if the status is not Running.',
                          ),
                        ),
                      ),
                      status: v.pipe(
                        v.picklist(['Running', 'Completed', 'Failed', 'Cancelled']),
                        v.metadata({ readOnly: true }),
                      ),
                      output: v.optional(
                        v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'Data returned from the function handler. The data structure returned will match what the function returns.',
                          ),
                        ),
                      ),
                      function_id: v.string(),
                      function_version: v.pipe(v.number(), v.integer()),
                      environment_id: v.string(),
                      event_id: v.optional(
                        v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'The internal ID of the triggering event, if the function was initialized via an event',
                          ),
                        ),
                      ),
                      batch_id: v.optional(
                        v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'The ID of the batch, if this function was initialized via a batch of events',
                          ),
                        ),
                      ),
                      original_run_id: v.optional(
                        v.pipe(
                          v.nullable(v.string()),
                          v.description('The run ID of the original run, if this is a replay'),
                        ),
                      ),
                      cron: v.optional(
                        v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'The cron used to initialize this scheduled function, if the function was initialized via a cron',
                          ),
                        ),
                      ),
                    }),
                  ),
                  metadata: v.object({
                    fetchedAt: v.string(),
                    cachedUntil: v.optional(v.nullable(v.string())),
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
                v.partial(
                  v.object({
                    error: v.string(),
                    data: v.nullable(v.string()),
                    status: v.pipe(v.number(), v.integer()),
                  }),
                ),
              ),
            },
          },
        },
      },
      operationId: 'ListEventRuns',
      description: 'Returns function runs initialized by the given event',
    }),
    validator('param', v.object({ internalID: v.string() })),
    validator('header', v.partial(v.object({ 'x-inngest-env': v.string() }))),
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
                v.object({
                  data: v.object({
                    run_id: v.pipe(v.string(), v.description('The ID of the function run')),
                    run_started_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('When the function run was scheduled'),
                    ),
                    ended_at: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'If the function has ended, the end time.  A function has ended if the status is not Running.',
                        ),
                      ),
                    ),
                    status: v.pipe(
                      v.picklist(['Running', 'Completed', 'Failed', 'Cancelled']),
                      v.metadata({ readOnly: true }),
                    ),
                    output: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Data returned from the function handler. The data structure returned will match what the function returns.',
                        ),
                      ),
                    ),
                    function_id: v.string(),
                    function_version: v.pipe(v.number(), v.integer()),
                    environment_id: v.string(),
                    event_id: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'The internal ID of the triggering event, if the function was initialized via an event',
                        ),
                      ),
                    ),
                    batch_id: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'The ID of the batch, if this function was initialized via a batch of events',
                        ),
                      ),
                    ),
                    original_run_id: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('The run ID of the original run, if this is a replay'),
                      ),
                    ),
                    cron: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'The cron used to initialize this scheduled function, if the function was initialized via a cron',
                        ),
                      ),
                    ),
                  }),
                  metadata: v.object({
                    fetchedAt: v.string(),
                    cachedUntil: v.optional(v.nullable(v.string())),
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
                v.partial(
                  v.object({
                    error: v.string(),
                    data: v.nullable(v.string()),
                    status: v.pipe(v.number(), v.integer()),
                  }),
                ),
              ),
            },
          },
        },
      },
      operationId: 'GetRun',
      description: 'Returns a single function run by its run ID',
    }),
    validator('param', v.object({ runID: v.string() })),
    validator('header', v.partial(v.object({ 'x-inngest-env': v.string() }))),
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
    validator('param', v.object({ runID: v.string() })),
    validator('header', v.partial(v.object({ 'x-inngest-env': v.string() }))),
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
                v.object({
                  data: v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          at: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description('The time the job is scheduled to run'),
                          ),
                          position: v.pipe(
                            v.pipe(v.number(), v.integer(), v.minValue(0)),
                            v.description('The position of the job within the function queue'),
                          ),
                          attempt: v.pipe(
                            v.pipe(v.number(), v.integer(), v.minValue(0)),
                            v.description('The attempt number of the job'),
                          ),
                        }),
                      ),
                      v.description('A single job returned when listing jobs within a run ID'),
                    ),
                  ),
                  metadata: v.object({
                    fetchedAt: v.string(),
                    cachedUntil: v.optional(v.nullable(v.string())),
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
    validator('param', v.object({ runID: v.string() })),
    validator('header', v.partial(v.object({ 'x-inngest-env': v.string() }))),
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
            'application/json': { schema: resolver(v.partial(v.object({ run_id: v.string() }))) },
          },
        },
        '401': {
          description: 'An error from the API',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    error: v.string(),
                    data: v.nullable(v.string()),
                    status: v.pipe(v.number(), v.integer()),
                  }),
                ),
              ),
            },
          },
        },
      },
      tags: ['Signals'],
      security: [{ 'your-signing-key': [] }],
    }),
    validator('header', v.partial(v.object({ 'x-inngest-env': v.string() }))),
    validator(
      'json',
      v.partial(
        v.object({
          signal: v.pipe(
            v.string(),
            v.description(
              'The signal to resume.  This is a unique string, and represents a single run waiting for the signal via `step.waitForSignal`.',
            ),
          ),
          data: v.pipe(
            v.string(),
            v.description('The data to be sent to the waiting function run.'),
          ),
        }),
      ),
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
                v.partial(
                  v.object({
                    data: v.array(
                      v.object({
                        id: v.string(),
                        environment_id: v.string(),
                        function_internal_id: v.string(),
                        function_id: v.string(),
                        started_before: v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        started_after: v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        if: v.optional(v.string()),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      operationId: 'ListCancellations',
      description: 'Returns all cancellations in your environment',
    }),
    validator('header', v.partial(v.object({ 'x-inngest-env': v.string() }))),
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
                v.partial(
                  v.object({
                    data: v.object({
                      id: v.string(),
                      environment_id: v.string(),
                      function_internal_id: v.string(),
                      function_id: v.string(),
                      started_before: v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      started_after: v.optional(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      if: v.optional(v.string()),
                    }),
                    error: v.string(),
                  }),
                ),
              ),
            },
          },
        },
      },
      description:
        'Creates a bulk cancellation, cancelling all functions in the given time range matching an optional expression',
    }),
    validator('header', v.partial(v.object({ 'x-inngest-env': v.string() }))),
    validator(
      'json',
      v.object({
        app_id: v.pipe(
          v.string(),
          v.description(
            'The client ID specified via the SDK for the app, eg: `new Inngest({ id: "this-id" })`',
          ),
        ),
        function_id: v.pipe(v.string(), v.description('The function ID specified in the SDK')),
        started_before: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        started_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        if: v.optional(v.string()),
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
    validator('param', v.object({ id: v.string() })),
    validator('header', v.partial(v.object({ 'x-inngest-env': v.string() }))),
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
      v.lazy(() => CreateOrUpdateWebhookRequestBody),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
                v.partial(
                  v.object({
                    data: v.partial(
                      v.object({
                        id: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                            ),
                          ),
                          v.description('Unique identifier of the webhook endpoint'),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
              example: { data: { id: '5e627760-ce58-4068-861e-bcfe5161382e' } },
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
